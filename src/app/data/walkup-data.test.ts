import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CUSTOMIZER_DRINKS,
  DASHBOARD_DOMAINS,
  EXCEPTION_PLAYBOOKS,
  FOOD_SAFETY_CONTROLS,
  HARDWARE_COMPONENTS,
  OMS_ORDER_EXAMPLE,
  OMS_TICKET_STATES,
  PICKUP_MODES,
  PRODUCTION_MODULES,
  ROLLOUT_PHASES,
  SOFTWARE_LAYERS,
  WALKUP_CAPABILITIES,
  WALKUP_MENU_CATEGORIES,
  addOrBatchCartItem,
  calculateCustomDrinkPrice,
  getPickupMode,
  getProductionModule,
} from './walkup-data';

test('walk-up kiosk data covers all capabilities, categories, modules, architecture, and rollout phases', () => {
  assert.equal(WALKUP_CAPABILITIES.length, 5);
  assert.equal(WALKUP_MENU_CATEGORIES.length, 10);
  assert.equal(PRODUCTION_MODULES.length, 5);
  assert.equal(OMS_ORDER_EXAMPLE.items.length, 4);
  assert.equal(OMS_TICKET_STATES.length, 7);
  assert.equal(PICKUP_MODES.length, 2);
  assert.equal(HARDWARE_COMPONENTS.length, 15);
  assert.equal(SOFTWARE_LAYERS.length, 5);
  assert.equal(DASHBOARD_DOMAINS.length, 5);
  assert.equal(FOOD_SAFETY_CONTROLS.length, 12);
  assert.equal(EXCEPTION_PLAYBOOKS.length, 7);
  assert.equal(ROLLOUT_PHASES.length, 4);

  assert.equal(getProductionModule('mocktail').code, 'Module E');
  assert.equal(getPickupMode('window').recommended, true);
  assert.equal(getPickupMode('lockers').recommended, false);
});

test('customizer pricing and intelligent cart batching compute exact totals and group identical drinks', () => {
  const matchaPrice = calculateCustomDrinkPrice({
    drinkId: CUSTOMIZER_DRINKS[0].id,
    size: 'Large',
    milk: 'Oat Milk',
    sweetness: 'Light',
    modifiers: ['Additional Matcha', 'Strawberry Purée'],
  });
  // 5.75 base + 1.50 Large + 1.00 Matcha + 0.75 Strawberry = 9.00
  assert.equal(matchaPrice, 9.0);

  let cart = addOrBatchCartItem([], {
    key: 'iced-matcha|Large|Oat Milk|Light|Additional Matcha',
    name: 'Iced Matcha Latte',
    size: 'Large',
    details: 'Oat Milk · Light · Additional Matcha',
    unitPrice: 8.25,
  });
  cart = addOrBatchCartItem(cart, {
    key: 'iced-matcha|Large|Oat Milk|Light|Additional Matcha',
    name: 'Iced Matcha Latte',
    size: 'Large',
    details: 'Oat Milk · Light · Additional Matcha',
    unitPrice: 8.25,
  });
  cart = addOrBatchCartItem(cart, {
    key: 'mango-boba|Medium|Oat Milk|Regular|Tapioca Pearls',
    name: 'Mango Milk Boba',
    size: 'Medium',
    details: 'Oat Milk · Regular · Tapioca Pearls',
    unitPrice: 7.75,
  });

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);
  assert.equal(cart[1].quantity, 1);
});
