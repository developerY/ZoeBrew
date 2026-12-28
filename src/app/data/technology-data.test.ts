import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTONOMY_CONSUMABLES,
  BEVERAGE_STATIONS,
  BOM_SUBSYSTEMS,
  CIP_STAGES,
  COMPETITOR_BENCHMARKS,
  COMPLIANCE_MATRIX,
  FIELD_OPS_SOP,
  FLEET_COMMAND_LOOPS,
  GOVERNING_PRINCIPLES,
  MEP_SPECIFICATIONS,
  PAVILION_ZONES,
  QUEUE_PERFORMANCE_TIERS,
  ROLLOUT_PHASES,
  SYNC_ORDER_DRINKS,
  TECHNOLOGY_SUBNAV_LINKS,
  TOPOLOGY_COMPARISON,
  VENUE_ARCHETYPES,
  calculatePavilionEconomics,
  computeThermalSyncSchedule,
} from './technology-data';

test('technology blueprint datasets contain complete structured coverage', () => {
  assert.equal(TECHNOLOGY_SUBNAV_LINKS.length, 6);
  assert.equal(COMPETITOR_BENCHMARKS.length, 13);
  assert.equal(GOVERNING_PRINCIPLES.length, 5);
  assert.equal(BEVERAGE_STATIONS.length, 5);
  assert.equal(TOPOLOGY_COMPARISON.length, 6);
  assert.equal(QUEUE_PERFORMANCE_TIERS.length, 3);
  assert.equal(FLEET_COMMAND_LOOPS.length, 4);
  assert.equal(CIP_STAGES.length, 5);
  assert.equal(COMPLIANCE_MATRIX.length, 8);
  assert.equal(PAVILION_ZONES.length, 4);
  assert.equal(MEP_SPECIFICATIONS.length, 6);
  assert.equal(AUTONOMY_CONSUMABLES.length, 7);
  assert.equal(FIELD_OPS_SOP.length, 4);
  assert.equal(BOM_SUBSYSTEMS.length, 13);
  assert.equal(VENUE_ARCHETYPES.length, 5);
  assert.equal(ROLLOUT_PHASES.length, 3);
});

test('itemized 13-subsystem BOM sums match blueprint totals exactly', () => {
  const flagshipPilotSum = BOM_SUBSYSTEMS.reduce((sum, r) => sum + r.flagshipPilot, 0);
  const flagshipScaleSum = BOM_SUBSYSTEMS.reduce((sum, r) => sum + r.flagshipScale, 0);
  const core3ScaleSum = BOM_SUBSYSTEMS.reduce((sum, r) => sum + (r.core3Scale ?? 0), 0);

  assert.equal(flagshipPilotSum, 171_000);
  assert.equal(flagshipScaleSum, 122_247);
  assert.equal(core3ScaleSum, 98_897);
});

test('Flagship Scale baseline @ 140 cups/day, 1:6 route, 15% rev-share matches blueprint model', () => {
  const res = calculatePavilionEconomics({
    configId: 'flagship-scale',
    routeDensity: '1:6',
    dailyCups: 140,
    venueRevSharePct: 15,
  });

  assert.ok(Math.abs(res.annualEbitda - 119_569) <= 150, `Expected ~$119,569 EBITDA, got ${res.annualEbitda}`);
  assert.equal(res.ebitdaMarginPct, 38.9);
  assert.equal(res.paybackMonths, 18.0);
  assert.equal(res.breakEvenCupsPerDay, 43.7);
  assert.equal(res.monthlyLeasePayment, 2_985);
  assert.ok(Math.abs(res.monthlyFreeCashFlow - 6_979) <= 20);
  assert.equal(res.section179TaxShield, 25_672);
});

test('Modular Core-3 Phase 1 @ 118 cups/day, 1:6 route, 15% rev-share matches blueprint model', () => {
  const res = calculatePavilionEconomics({
    configId: 'core3-scale',
    routeDensity: '1:6',
    dailyCups: 118,
    venueRevSharePct: 15,
  });

  assert.ok(Math.abs(res.annualEbitda - 92_502) <= 200, `Expected ~$92,502 EBITDA, got ${res.annualEbitda}`);
  assert.equal(res.ebitdaMarginPct, 37.5);
  assert.ok(res.paybackMonths !== null && Math.abs(res.paybackMonths - 18.8) <= 0.3);
  assert.ok(Math.abs(res.breakEvenCupsPerDay - 41.9) <= 0.3);
});

test('route density scaling improves unit EBITDA monotonically from 1:3 to 1:6 to 1:9', () => {
  const sparse = calculatePavilionEconomics({
    configId: 'flagship-scale',
    routeDensity: '1:3',
    dailyCups: 140,
    venueRevSharePct: 15,
  });
  const metro = calculatePavilionEconomics({
    configId: 'flagship-scale',
    routeDensity: '1:6',
    dailyCups: 140,
    venueRevSharePct: 15,
  });
  const dense = calculatePavilionEconomics({
    configId: 'flagship-scale',
    routeDensity: '1:9',
    dailyCups: 140,
    venueRevSharePct: 15,
  });

  assert.ok(metro.annualEbitda > sparse.annualEbitda);
  assert.ok(dense.annualEbitda > metro.annualEbitda);
  assert.ok((metro.paybackMonths ?? 99) < (sparse.paybackMonths ?? 99));
  assert.ok((dense.paybackMonths ?? 99) < (metro.paybackMonths ?? 99));
});

test('backward-scheduled thermal sync compresses 5-drink group arrival window under 15 seconds', () => {
  const naive = computeThermalSyncSchedule(SYNC_ORDER_DRINKS, 'naive');
  const synced = computeThermalSyncSchedule(SYNC_ORDER_DRINKS, 'synchronized');

  assert.equal(naive.items.length, 5);
  assert.equal(synced.items.length, 5);
  assert.ok(naive.arrivalSpreadSeconds >= 50, `Expected naive spread >=50s, got ${naive.arrivalSpreadSeconds}`);
  assert.ok(synced.arrivalSpreadSeconds <= 15, `Expected synced spread <=15s, got ${synced.arrivalSpreadSeconds}`);
  assert.equal(synced.makespanSeconds, naive.makespanSeconds);
});
