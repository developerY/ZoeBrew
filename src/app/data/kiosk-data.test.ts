import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_ADVANTAGES,
  CENTRALIZED_OPERATIONS_METRICS,
  DAYPART_MOMENTS,
  HOME_KIOSK_OPTIONS,
  HOME_KIOSK_TIERS,
  KIOSK_BRAND_SWATCHES,
  KIOSK_FOOTPRINT_SYSTEMS,
  KIOSK_FORMATS,
  MOBILE_APP_FEATURES,
  ORDERING_CHANNELS,
  PRODUCTION_CATEGORIES,
  getKioskFormat,
  getOrderingChannel,
  getProductionCategory,
} from './kiosk-data';

test('customer experience covers both 10-step Mobile App and 9-step Kiosk journeys', () => {
  assert.equal(ORDERING_CHANNELS.length, 2);

  const appChannel = getOrderingChannel('app');
  assert.equal(appChannel.steps.length, 10);
  assert.equal(appChannel.steps[0].number, '01');
  assert.equal(appChannel.steps[9].number, '10');

  const kioskChannel = getOrderingChannel('kiosk');
  assert.equal(kioskChannel.steps.length, 9);
  assert.equal(kioskChannel.steps[0].number, '01');
  assert.equal(kioskChannel.steps[8].number, '09');
});

test('kiosk systems, production categories, formats, operations, and advantages match full brief', () => {
  assert.equal(KIOSK_FOOTPRINT_SYSTEMS.length, 13);
  assert.equal(PRODUCTION_CATEGORIES.length, 6);
  assert.equal(DAYPART_MOMENTS.length, 6);
  assert.equal(KIOSK_FORMATS.length, 3);
  assert.ok(MOBILE_APP_FEATURES.length >= 10);
  assert.equal(KIOSK_BRAND_SWATCHES.length, 4);
  assert.equal(BUSINESS_ADVANTAGES.length, 7);

  const totalOpsItems = CENTRALIZED_OPERATIONS_METRICS.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );
  assert.equal(totalOpsItems, 10);

  assert.equal(getProductionCategory('matcha').label, 'Matcha');
  assert.equal(getProductionCategory('mocktails').label, 'Mocktails');
  assert.equal(getKioskFormat('express').name, 'Express Kiosk');
  assert.equal(getKioskFormat('flagship').name, 'Flagship Automated Kiosk');
});

test('home kiosk feature showcase defines Option A, Option B, and three compact tiers', () => {
  assert.equal(HOME_KIOSK_OPTIONS.length, 2);
  assert.equal(HOME_KIOSK_OPTIONS[0].steps.length, 3);
  assert.equal(HOME_KIOSK_OPTIONS[1].steps.length, 3);
  assert.equal(HOME_KIOSK_TIERS.length, 3);
  assert.deepEqual(
    HOME_KIOSK_TIERS.map((tier) => tier.id),
    ['express', 'full', 'flagship'],
  );
});
