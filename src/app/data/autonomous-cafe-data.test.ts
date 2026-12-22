import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHITECTURE_LAYERS,
  AUTONOMOUS_MENU_CATEGORIES,
  BUSINESS_ADVANTAGES,
  CAFE_FORMATS,
  ECONOMICS_COST_DRIVERS,
  ECONOMICS_REVENUE_KPIS,
  EXPANSION_PHASES,
  FAILURE_PLAYBOOKS,
  MOBILE_APP_CAPABILITIES,
  ORDER_ZB1042_TICKETS,
  PHYSICAL_ZONES,
  PRODUCTION_STATIONS,
  calculatePilotEconomics,
  getAutonomousMenuCategory,
  getCafeFormat,
  getProductionStation,
} from './autonomous-cafe-data';

test('autonomous café covers all 3 formats, 10 menu categories, 7 stations, and 5 rollout phases', () => {
  assert.equal(CAFE_FORMATS.length, 3);
  assert.equal(AUTONOMOUS_MENU_CATEGORIES.length, 10);
  assert.equal(PRODUCTION_STATIONS.length, 7);
  assert.equal(EXPANSION_PHASES.length, 5);
  assert.equal(ARCHITECTURE_LAYERS.length, 5);
  assert.equal(PHYSICAL_ZONES.length, 7);
  assert.equal(BUSINESS_ADVANTAGES.length, 8);
  assert.equal(FAILURE_PLAYBOOKS.length, 6);
  assert.equal(MOBILE_APP_CAPABILITIES.length, 8);
  assert.equal(ORDER_ZB1042_TICKETS.length, 4);
  assert.equal(ECONOMICS_COST_DRIVERS.length, 11);
  assert.equal(ECONOMICS_REVENUE_KPIS.length, 9);
});

test('lookup helpers resolve requested items accurately', () => {
  assert.equal(getCafeFormat('beverage-house').code, 'Format C');
  assert.equal(getCafeFormat('drive-through').label, 'Drive-Through Café');
  assert.equal(getAutonomousMenuCategory('mocktails').number, '4.8');
  assert.equal(getProductionStation('coffee').sequenceSteps?.length, 8);
  assert.equal(getProductionStation('food').label, 'Food Module');
});

test('calculatePilotEconomics computes 24/7 daily, monthly, and overnight metrics accurately', () => {
  const result = calculatePilotEconomics({
    peakOrdersPerHour: 18,
    overnightOrdersPerHour: 4,
    averageOrderValue: 8.5,
    peakHoursPerDay: 14,
  });

  // 18 * 14 = 252 daytime + 4 * 10 = 40 overnight = 292 daily orders
  assert.equal(result.dailyOrders, 292);
  assert.equal(result.dailyGrossRevenue, 2482);
  assert.equal(result.monthlyGrossRevenue, 74460);
  assert.equal(result.overnightSharePercent, 14);
});

test('calculatePilotEconomics clamps invalid negative or out-of-range inputs safely', () => {
  const result = calculatePilotEconomics({
    peakOrdersPerHour: -5,
    overnightOrdersPerHour: 0,
    averageOrderValue: -2,
    peakHoursPerDay: 30,
  });

  assert.equal(result.dailyOrders, 0);
  assert.equal(result.dailyGrossRevenue, 0);
  assert.equal(result.monthlyGrossRevenue, 0);
  assert.equal(result.overnightSharePercent, 0);
});
