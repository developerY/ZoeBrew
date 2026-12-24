import test from 'node:test';
import assert from 'node:assert/strict';
import {MENU_ITEMS} from './zoebrew-data';
import {DRINK_DETAILS_BY_ID} from './zoebrew-drink-details';
import {
  areAllDetailSectionsExpanded,
  createDefaultExpandedSections,
  findPairedMenuItem,
  formatStepNumber,
  getAdjacentMenuItem,
  getDrinkDetail,
  setAllDetailSections,
  toggleDetailSection,
} from './drink-detail-utils';

test('every menu item has a complete culinary dossier in DRINK_DETAILS_BY_ID', () => {
  assert.equal(MENU_ITEMS.length, 75);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'coffee').length, 12);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'matcha').length, 9);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'boba').length, 9);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'kombucha').length, 7);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'smoothies').length, 9);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'botanical').length, 9);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'refreshers').length, 9);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'mocktails').length, 9);

  for (const item of MENU_ITEMS) {
    const detail = getDrinkDetail(item.id);
    assert.ok(detail, `Missing DrinkDetail for menu item "${item.id}"`);
    assert.ok(detail.inspiration.trim().length > 40, `Short inspiration for "${item.id}"`);
    assert.ok(detail.bestWayToEnjoy.trim().length > 30, `Short bestWayToEnjoy for "${item.id}"`);
    assert.ok(detail.tastingNotes.length >= 3, `Expected >= 3 tasting notes for "${item.id}"`);
    assert.ok(detail.ingredients.length >= 4, `Expected >= 4 ingredients for "${item.id}"`);
    assert.ok(detail.steps.length >= 3, `Expected >= 3 recipe steps for "${item.id}"`);
    assert.ok(detail.pairings.length >= 2, `Expected >= 2 pairings for "${item.id}"`);
    assert.ok(detail.customizations.length >= 2, `Expected >= 2 customizations for "${item.id}"`);

    for (const [metric, score] of Object.entries(detail.sensory)) {
      assert.ok(
        Number.isInteger(score) && score >= 1 && score <= 5,
        `Sensory score ${metric}=${score} out of range 1..5 for "${item.id}"`,
      );
    }

    for (const ingredient of detail.ingredients) {
      assert.ok(ingredient.name.trim().length > 0, `Empty ingredient name in "${item.id}"`);
      assert.ok(ingredient.amount1x.trim().length > 0, `Empty amount1x in "${item.id}"`);
      assert.ok(ingredient.amount2x.trim().length > 0, `Empty amount2x in "${item.id}"`);
    }

    assert.ok(detail.nutrition.calories >= 0, `Negative calories in "${item.id}"`);
    assert.ok(detail.nutrition.caffeineMg >= 0, `Negative caffeine in "${item.id}"`);
    assert.ok(detail.nutrition.allergens.trim().length > 0, `Missing allergens in "${item.id}"`);

    for (const pairing of detail.pairings) {
      if (pairing.itemId) {
        const linked = findPairedMenuItem(MENU_ITEMS, pairing.itemId);
        assert.ok(
          linked,
          `Broken pairing itemId "${pairing.itemId}" referenced by "${item.id}"`,
        );
        assert.notEqual(pairing.itemId, item.id, `Self-pairing detected in "${item.id}"`);
      }
    }
  }

  assert.equal(Object.keys(DRINK_DETAILS_BY_ID).length, MENU_ITEMS.length);
});

test('accordion state helpers default, toggle, and expand/collapse all correctly', () => {
  const initial = createDefaultExpandedSections();
  assert.deepEqual(initial, {
    ingredients: true,
    recipe: false,
    nutrition: false,
    sourcing: false,
  });
  assert.equal(areAllDetailSectionsExpanded(initial), false);

  const toggled = toggleDetailSection(initial, 'recipe');
  assert.equal(toggled.recipe, true);
  assert.equal(toggled.ingredients, true);

  const allOpen = setAllDetailSections(true);
  assert.equal(areAllDetailSectionsExpanded(allOpen), true);

  const allClosed = setAllDetailSections(false);
  assert.equal(areAllDetailSectionsExpanded(allClosed), false);
  assert.equal(allClosed.ingredients, false);
});

test('adjacent menu navigation and step numbering handle bounds cleanly', () => {
  const first = MENU_ITEMS[0];
  const second = MENU_ITEMS[1];
  const last = MENU_ITEMS[MENU_ITEMS.length - 1];

  assert.equal(getAdjacentMenuItem(MENU_ITEMS, first.id, 'prev'), undefined);
  assert.equal(getAdjacentMenuItem(MENU_ITEMS, first.id, 'next')?.id, second.id);
  assert.equal(getAdjacentMenuItem(MENU_ITEMS, second.id, 'prev')?.id, first.id);
  assert.equal(getAdjacentMenuItem(MENU_ITEMS, last.id, 'next'), undefined);

  assert.equal(formatStepNumber(0), '01');
  assert.equal(formatStepNumber(3), '04');
  assert.equal(formatStepNumber(9), '10');
});
