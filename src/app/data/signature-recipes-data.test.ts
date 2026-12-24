import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COLLECTION_NOTES,
  HISTORICAL_REFERENCES,
  LAUNCH_CHECKLIST,
  RECIPE_CATEGORIES,
  SIGNATURE_RECIPES,
  filterSignatureRecipes,
  getAdjacentRecipe,
  getRecipeCategoryById,
  groupRecipesByCategory,
} from './signature-recipes-data';
import {ZOEBREW_IMAGES} from './zoebrew-data';

const validImageUrls = new Set<string>(Object.values(ZOEBREW_IMAGES));

test('contains all 10 categories and exactly 100 unique signature recipes', () => {
  assert.equal(RECIPE_CATEGORIES.length, 10);
  assert.equal(SIGNATURE_RECIPES.length, 100);

  const ids = new Set(SIGNATURE_RECIPES.map((r) => r.id));
  const codes = new Set(SIGNATURE_RECIPES.map((r) => r.code));
  assert.equal(ids.size, 100);
  assert.equal(codes.size, 100);

  for (const cat of RECIPE_CATEGORIES) {
    const inCategory = SIGNATURE_RECIPES.filter((r) => r.categoryId === cat.id);
    assert.equal(inCategory.length, 10, `Expected 10 recipes in ${cat.title}`);
    assert.ok(cat.traditionAndInspiration.length > 40);
    assert.ok(cat.serviceNotes.length > 40);
  }
});

test('every recipe has complete measurements, steps, pairings, nutrition, and unique visual assignment', () => {
  const usedPhotos = new Set<string>();
  let specimenCount = 0;

  for (const recipe of SIGNATURE_RECIPES) {
    assert.match(recipe.code, /^\d{2}\.\d{2}$/);
    assert.ok(recipe.name.length > 2);
    assert.ok(recipe.yield.length > 2);
    assert.ok(recipe.ingredients.length >= 2, `Expected ingredients on ${recipe.code}`);
    assert.ok(recipe.methodSteps.length >= 1, `Expected method steps on ${recipe.code}`);
    assert.ok(recipe.inspiration.length > 10);
    assert.ok(recipe.pairWith.length > 5);
    assert.ok(recipe.nutrition.calories > 0, `Expected calories on ${recipe.code}`);
    if (recipe.imageUrl !== null) {
      assert.ok(validImageUrls.has(recipe.imageUrl), `Invalid image URL on ${recipe.code}: ${recipe.imageUrl}`);
      assert.ok(!usedPhotos.has(recipe.imageUrl), `Reused photo URL on ${recipe.code}: ${recipe.imageUrl}`);
      usedPhotos.add(recipe.imageUrl);
    } else {
      specimenCount++;
    }
  }

  assert.equal(usedPhotos.size, 48, 'Expected exactly 48 unique featured recipe photographs (zero reuse)');
  assert.equal(specimenCount, 52, 'Expected 52 bespoke botanical formula specimen plates');
});

test('includes collection notes, 14 historical references, and 10 launch checklist items', () => {
  assert.equal(COLLECTION_NOTES.conventions.length, 6);
  assert.equal(HISTORICAL_REFERENCES.length, 14);
  assert.equal(LAUNCH_CHECKLIST.length, 10);
  for (const ref of HISTORICAL_REFERENCES) {
    assert.ok(ref.title.length > 0);
    assert.ok(ref.url.startsWith('https://'));
  }
});

test('filterSignatureRecipes filters by category, search query, and caffeine-free flag', () => {
  const boba = filterSignatureRecipes(SIGNATURE_RECIPES, 'boba-tea', '');
  assert.equal(boba.length, 10);
  assert.equal(boba[0].code, '03.01');

  const lavender = filterSignatureRecipes(SIGNATURE_RECIPES, 'all', 'lavender');
  assert.ok(lavender.length >= 3);
  assert.ok(lavender.some((r) => r.code === '01.08'));
  assert.ok(lavender.some((r) => r.code === '06.03'));
  assert.ok(lavender.some((r) => r.code === '08.09'));

  const byCode = filterSignatureRecipes(SIGNATURE_RECIPES, 'all', '10.10');
  assert.equal(byCode.length, 1);
  assert.equal(byCode[0].name, 'Dark-Chocolate Sea-Salt Cookie');

  const caffeineFreeMocktails = filterSignatureRecipes(SIGNATURE_RECIPES, 'mocktails', '', true);
  assert.equal(caffeineFreeMocktails.length, 9); // 08.04 Velvet Espresso Nightcap Zero has 125 mg caffeine
  assert.ok(caffeineFreeMocktails.every((r) => r.nutrition.caffeineMg === 0));
});

test('groupRecipesByCategory preserves category order and omits empty categories', () => {
  const groupedAll = groupRecipesByCategory(SIGNATURE_RECIPES, RECIPE_CATEGORIES);
  assert.equal(groupedAll.length, 10);
  assert.equal(groupedAll[0].category.number, 1);
  assert.equal(groupedAll[9].category.number, 10);

  const onlyMatcha = filterSignatureRecipes(SIGNATURE_RECIPES, 'matcha-green-tea', '');
  const groupedMatcha = groupRecipesByCategory(onlyMatcha, RECIPE_CATEGORIES);
  assert.equal(groupedMatcha.length, 1);
  assert.equal(groupedMatcha[0].recipes.length, 10);
});

test('getAdjacentRecipe and getRecipeCategoryById navigate cleanly without out-of-bounds errors', () => {
  const first = SIGNATURE_RECIPES[0];
  const second = SIGNATURE_RECIPES[1];
  const last = SIGNATURE_RECIPES[99];

  assert.equal(getAdjacentRecipe(SIGNATURE_RECIPES, first.id, 'prev'), null);
  assert.equal(getAdjacentRecipe(SIGNATURE_RECIPES, first.id, 'next')?.id, second.id);
  assert.equal(getAdjacentRecipe(SIGNATURE_RECIPES, second.id, 'prev')?.id, first.id);
  assert.equal(getAdjacentRecipe(SIGNATURE_RECIPES, last.id, 'next'), null);
  assert.equal(getRecipeCategoryById('mocktails')?.title, 'Mocktails');
});
