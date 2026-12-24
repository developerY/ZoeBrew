import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMY_SOURCES,
  CATEGORY_MASTERCLASSES,
  CRAFT_STUDIO_SPOTLIGHTS,
  GLOSSARY_TERMS,
  KIOSK_TRANSLATION_ROWS,
  MASTER_PRINCIPLES,
  MASTERY_LEVELS,
  QUALITY_DIMENSIONS,
  SCORECARD_DIMENSIONS,
  THIRTY_DAY_PROGRAMME,
  evaluateSensoryScorecard,
  filterGlossaryTerms,
  getAdjacentMasterclass,
  getChecklistProgress,
  getMasterclassById,
  getTotalQcItems,
  toggleChecklistItem,
} from './academy-data';
import {SIGNATURE_RECIPES} from './signature-recipes-data';

test('Academy includes all 10 Category Masterclasses with rich imagery and 100 valid recipe coaching links', () => {
  assert.equal(CATEGORY_MASTERCLASSES.length, 10);
  assert.equal(QUALITY_DIMENSIONS.length, 7);
  assert.equal(CRAFT_STUDIO_SPOTLIGHTS.length, 6);
  assert.equal(MASTERY_LEVELS.length, 5);
  assert.equal(THIRTY_DAY_PROGRAMME.length, 10);
  assert.equal(KIOSK_TRANSLATION_ROWS.length, 11);
  assert.equal(MASTER_PRINCIPLES.length, 10);
  assert.equal(GLOSSARY_TERMS.length, 21);
  assert.equal(ACADEMY_SOURCES.length, 16);

  const recipeByCode = new Map(SIGNATURE_RECIPES.map((r) => [r.code, r]));
  let totalCoachingRows = 0;

  for (const masterclass of CATEGORY_MASTERCLASSES) {
    assert.ok(masterclass.heroImageUrl.length > 0, `Missing hero image for ${masterclass.id}`);
    assert.equal(masterclass.galleryImages.length, 2, `Expected 2 unique gallery images for ${masterclass.id}`);
    assert.equal(
      masterclass.recipeCoachingMap.length,
      10,
      `Expected 10 coaching map rows for ${masterclass.id}`,
    );
    assert.ok(masterclass.faults.length >= 4, `Expected fault table for ${masterclass.id}`);
    assert.ok(masterclass.practiceDrills.length >= 4, `Expected practice drills for ${masterclass.id}`);

    for (const row of masterclass.recipeCoachingMap) {
      totalCoachingRows++;
      const matched = recipeByCode.get(row.code);
      assert.ok(matched, `Coaching row ${row.code} (${row.name}) must exist in SIGNATURE_RECIPES`);
      assert.equal(
        matched.categoryId,
        masterclass.id,
        `Recipe ${row.code} category should match masterclass ${masterclass.id}`,
      );
    }
  }

  assert.equal(totalCoachingRows, 100);
});

test('getMasterclassById and getAdjacentMasterclass navigate safely across boundaries', () => {
  const first = getMasterclassById('creative-coffee');
  assert.ok(first);
  assert.equal(first.number, 1);
  assert.equal(getAdjacentMasterclass('creative-coffee', 'prev'), null);
  assert.equal(getAdjacentMasterclass('creative-coffee', 'next')?.id, 'kombucha');

  const last = getMasterclassById('pastries-light-bites');
  assert.ok(last);
  assert.equal(last.number, 10);
  assert.equal(getAdjacentMasterclass('pastries-light-bites', 'next'), null);
  assert.equal(getAdjacentMasterclass('pastries-light-bites', 'prev')?.id, 'seasonal-creations');

  assert.equal(getMasterclassById('unknown-id'), null);
});

test('filterGlossaryTerms searches by term and meaning case-insensitively', () => {
  assert.equal(filterGlossaryTerms(GLOSSARY_TERMS, '').length, 21);

  const microfoam = filterGlossaryTerms(GLOSSARY_TERMS, 'MICROFOAM');
  assert.equal(microfoam.length, 1);
  assert.equal(microfoam[0].term, 'Microfoam');

  const espressoMatches = filterGlossaryTerms(GLOSSARY_TERMS, 'espresso');
  assert.ok(espressoMatches.some((t) => t.term === 'Channeling'));
  assert.ok(espressoMatches.some((t) => t.term === 'Crema'));

  assert.equal(filterGlossaryTerms(GLOSSARY_TERMS, 'nonexistent-term-xyz').length, 0);
});

test('evaluateSensoryScorecard flags any score below 3 and classifies completed builds accurately', () => {
  const empty = evaluateSensoryScorecard({});
  assert.equal(empty.verdict, 'incomplete');
  assert.equal(empty.ratedCount, 0);
  assert.equal(empty.averageScore, 0);

  const flagged = evaluateSensoryScorecard({
    appearance: 5,
    aroma: 4,
    balance: 2,
    texture: 4,
    temperature: 5,
    finish: 2,
    repeatability: 4,
    serviceFit: 4,
  });
  assert.equal(flagged.verdict, 'needs-investigation');
  assert.equal(flagged.flaggedDimensions.length, 2);
  assert.equal(flagged.flaggedDimensions[0].id, 'balance');
  assert.equal(flagged.flaggedDimensions[1].id, 'finish');

  const allFive: Record<string, number> = {};
  for (const dim of SCORECARD_DIMENSIONS) {
    allFive[dim.id] = 5;
  }
  const worldClass = evaluateSensoryScorecard(allFive);
  assert.equal(worldClass.verdict, 'world-class');
  assert.equal(worldClass.averageScore, 5);
  assert.equal(worldClass.flaggedDimensions.length, 0);

  const allFour: Record<string, number> = {};
  for (const dim of SCORECARD_DIMENSIONS) {
    allFour[dim.id] = 4;
  }
  const houseStandard = evaluateSensoryScorecard(allFour);
  assert.equal(houseStandard.verdict, 'house-standard');
  assert.equal(houseStandard.averageScore, 4);

  const allThree: Record<string, number> = {};
  for (const dim of SCORECARD_DIMENSIONS) {
    allThree[dim.id] = 3;
  }
  const acceptable = evaluateSensoryScorecard(allThree);
  assert.equal(acceptable.verdict, 'acceptable');
  assert.equal(acceptable.averageScore, 3);
});

test('QC checklist toggle and progress math stay accurate', () => {
  const total = getTotalQcItems();
  assert.equal(total, 22);

  let checked = new Set<string>();
  assert.deepEqual(getChecklistProgress(checked), {completed: 0, total: 22, percent: 0});

  checked = toggleChecklistItem(checked, 'open-1');
  checked = toggleChecklistItem(checked, 'open-2');
  assert.equal(getChecklistProgress(checked).completed, 2);
  assert.equal(getChecklistProgress(checked).percent, 9);

  checked = toggleChecklistItem(checked, 'open-1');
  assert.equal(getChecklistProgress(checked).completed, 1);
});
