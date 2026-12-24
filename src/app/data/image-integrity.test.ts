import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BEVERAGE_CATEGORIES,
  HOME_SIGNATURE_PREVIEW,
  MENU_ITEMS,
  SIGNATURE_CREATIONS,
  ZOEBREW_IMAGES,
} from './zoebrew-data';
import {SIGNATURE_RECIPES} from './signature-recipes-data';
import {ACADEMY_IMAGES, CATEGORY_MASTERCLASSES, CRAFT_STUDIO_SPOTLIGHTS} from './academy-data';
import {KIOSK_IMAGES} from './kiosk-data';
import {WALKUP_HERO_IMAGE} from './walkup-data';
import {AUTONOMOUS_HERO_IMAGE, CAFE_FORMATS} from './autonomous-cafe-data';

function resolveAssetOnDisk(urlPath: string): string {
  const cwd = process.cwd();
  if (urlPath.startsWith('/assets/')) {
    return path.join(cwd, 'public', urlPath.slice(1));
  }
  if (urlPath.startsWith('/src/assets/')) {
    return path.join(cwd, urlPath.slice(1));
  }
  return path.join(cwd, urlPath.replace(/^\/+/, ''));
}

test('every referenced image asset across the entire site exists on disk', () => {
  const allUrls = new Set<string>([
    ...Object.values(ZOEBREW_IMAGES),
    ...Object.values(ACADEMY_IMAGES),
    ...Object.values(KIOSK_IMAGES),
    WALKUP_HERO_IMAGE,
    AUTONOMOUS_HERO_IMAGE,
    ...CAFE_FORMATS.map((card) => card.image),
    ...BEVERAGE_CATEGORIES.map((c) => c.imageUrl),
    ...HOME_SIGNATURE_PREVIEW.map((s) => s.imageUrl),
    ...MENU_ITEMS.map((m) => m.imageUrl),
    ...SIGNATURE_CREATIONS.map((s) => s.imageUrl),
    ...SIGNATURE_RECIPES.map((r) => r.imageUrl),
    ...CRAFT_STUDIO_SPOTLIGHTS.map((s) => s.imageUrl),
    ...CATEGORY_MASTERCLASSES.flatMap((m) => [
      m.heroImageUrl,
      ...m.galleryImages.map((g) => g.url),
    ]),
  ]);

  assert.ok(allUrls.size >= 40, `Expected at least 40 unique image assets, got ${allUrls.size}`);

  for (const urlPath of allUrls) {
    const diskPath = resolveAssetOnDisk(urlPath);
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${urlPath} -> ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 5_000, `Image asset appears unexpectedly small (${stat.size} bytes): ${urlPath}`);
  }
});

test('Menu, Home drink cards, and Signature Creations have zero internal image duplication', () => {
  const menuUrls = MENU_ITEMS.map((m) => m.imageUrl);
  assert.equal(new Set(menuUrls).size, MENU_ITEMS.length, 'Every Menu item must have a unique image');

  const homeDrinkUrls = [
    ...BEVERAGE_CATEGORIES.map((c) => c.imageUrl),
    ...HOME_SIGNATURE_PREVIEW.map((s) => s.imageUrl),
  ];
  assert.equal(
    new Set(homeDrinkUrls).size,
    homeDrinkUrls.length,
    'Home beverage categories and signature preview cards must not reuse images',
  );

  const signatureUrls = SIGNATURE_CREATIONS.map((s) => s.imageUrl);
  assert.equal(
    new Set(signatureUrls).size,
    SIGNATURE_CREATIONS.length,
    'Every Signature Creation card must have a unique image',
  );

  for (const masterclass of CATEGORY_MASTERCLASSES) {
    const galleryUrls = masterclass.galleryImages.map((g) => g.url);
    assert.equal(
      new Set(galleryUrls).size,
      galleryUrls.length,
      `Masterclass ${masterclass.id} gallery images must all be distinct`,
    );
    assert.ok(
      !galleryUrls.includes(masterclass.heroImageUrl),
      `Masterclass ${masterclass.id} should not duplicate its hero image inside its gallery`,
    );
  }
});

test('key menu items and signature recipes match their exact drink photography', () => {
  const menuById = new Map(MENU_ITEMS.map((m) => [m.id, m]));
  assert.equal(menuById.get('smoked-pineapple-mule')?.imageUrl, ZOEBREW_IMAGES.smokedPineappleMule);
  assert.equal(menuById.get('garden-rose-cardamom-mist')?.imageUrl, ZOEBREW_IMAGES.gardenRoseCardamomMist);
  assert.equal(menuById.get('matcha-black-sesame-croissant')?.imageUrl, ZOEBREW_IMAGES.matchaSesameCroissant);
  assert.equal(menuById.get('rose-pistachio-macarons')?.imageUrl, ZOEBREW_IMAGES.rosePistachioMacarons);

  const recipeByCode = new Map(SIGNATURE_RECIPES.map((r) => [r.code, r]));

  const lavenderPhotoRecipes = SIGNATURE_RECIPES.filter(
    (r) => r.imageUrl === ZOEBREW_IMAGES.honeyLavenderFlatWhite,
  );
  assert.deepEqual(
    lavenderPhotoRecipes.map((r) => r.code),
    ['01.08'],
    'Only 01.08 Lavender-Honey Latte should use the lavender-garnished flat white photo',
  );

  assert.notEqual(recipeByCode.get('01.10')?.imageUrl, ZOEBREW_IMAGES.bloodOrangeRosemaryFizz);
  assert.equal(recipeByCode.get('03.02')?.imageUrl, ZOEBREW_IMAGES.taroUbeBoba);
  assert.equal(recipeByCode.get('03.10')?.imageUrl, ZOEBREW_IMAGES.taroUbeBoba);
  assert.equal(recipeByCode.get('04.01')?.imageUrl, ZOEBREW_IMAGES.ceremonialMatchaBowl);
  assert.notEqual(recipeByCode.get('04.08')?.imageUrl, ZOEBREW_IMAGES.catKombucha);
  assert.notEqual(recipeByCode.get('05.09')?.imageUrl, ZOEBREW_IMAGES.catSmoothies);
  assert.equal(recipeByCode.get('06.01')?.imageUrl, ZOEBREW_IMAGES.gardenRoseCardamomMist);
  assert.equal(recipeByCode.get('07.06')?.imageUrl, ZOEBREW_IMAGES.smokedPineappleMule);
  assert.equal(recipeByCode.get('08.05')?.imageUrl, ZOEBREW_IMAGES.smokedPineappleMule);
  assert.equal(recipeByCode.get('08.10')?.imageUrl, ZOEBREW_IMAGES.zeroProofRubyCoupe);
  assert.equal(recipeByCode.get('10.01')?.imageUrl, ZOEBREW_IMAGES.butterCroissantsCrop);
  assert.equal(recipeByCode.get('10.06')?.imageUrl, ZOEBREW_IMAGES.matchaSesameCroissant);

  for (const nonSmoothieCode of ['02.03', '07.03', '08.08']) {
    assert.notEqual(
      recipeByCode.get(nonSmoothieCode)?.imageUrl,
      ZOEBREW_IMAGES.goldenMangoSmoothie,
      `Sparkling/mocktail recipe ${nonSmoothieCode} should not use a thick smoothie photo`,
    );
  }
});
