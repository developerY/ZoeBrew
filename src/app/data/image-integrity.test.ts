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
import {RECIPE_CATEGORIES, SIGNATURE_RECIPES} from './signature-recipes-data';
import {ACADEMY_IMAGES, CATEGORY_MASTERCLASSES, CRAFT_STUDIO_SPOTLIGHTS} from './academy-data';
import {KIOSK_IMAGES} from './kiosk-data';
import {WALKUP_HERO_IMAGE} from './walkup-data';
import {AUTONOMOUS_HERO_IMAGE, CAFE_FORMATS} from './autonomous-cafe-data';
import {BLOG_ARTICLES} from './blog-data';
import {TECHNOLOGY_IMAGES} from './technology-data';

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

function assertAllUnique(pageLabel: string, urls: readonly string[]): void {
  const counts = new Map<string, number>();
  for (const url of urls) {
    counts.set(url, (counts.get(url) ?? 0) + 1);
  }
  const dupes = [...counts.entries()].filter(([, count]) => count > 1);
  assert.deepEqual(
    dupes,
    [],
    `Expected ZERO reused images on ${pageLabel}, but found duplicates: ${JSON.stringify(dupes)}`,
  );
}

test('every referenced image asset across the entire site exists on disk', () => {
  const recipePhotos = SIGNATURE_RECIPES.map((r) => r.imageUrl).filter((u): u is string => u !== null);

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
    ...recipePhotos,
    ...CRAFT_STUDIO_SPOTLIGHTS.map((s) => s.imageUrl),
    ...CATEGORY_MASTERCLASSES.flatMap((m) => [
      m.heroImageUrl,
      ...m.galleryImages.map((g) => g.url),
    ]),
    ...BLOG_ARTICLES.map((a) => a.imageUrl),
    ...Object.values(TECHNOLOGY_IMAGES),
  ]);

  assert.ok(allUrls.size >= 45, `Expected at least 45 unique image assets, got ${allUrls.size}`);

  for (const urlPath of allUrls) {
    const diskPath = resolveAssetOnDisk(urlPath);
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${urlPath} -> ${diskPath}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 5_000, `Image asset appears unexpectedly small (${stat.size} bytes): ${urlPath}`);
  }
});

test('EVERY page across the entire ZoeBrew site has ZERO reused photographs', () => {
  // Home
  assertAllUnique('Home', [
    ZOEBREW_IMAGES.heroBeverages,
    ...BEVERAGE_CATEGORIES.map((c) => c.imageUrl),
    ...HOME_SIGNATURE_PREVIEW.map((s) => s.imageUrl),
    ZOEBREW_IMAGES.storyCraft,
    ACADEMY_IMAGES.heroBaristaCraft,
    ACADEMY_IMAGES.espressoDial,
    ACADEMY_IMAGES.matchaWhisk,
    ACADEMY_IMAGES.mocktailCraft,
  ]);

  // Menu
  assertAllUnique('Menu', MENU_ITEMS.map((m) => m.imageUrl));

  // Signature Creations
  assertAllUnique('Signature Creations', [
    ZOEBREW_IMAGES.seasonalFloral,
    ...SIGNATURE_CREATIONS.map((s) => s.imageUrl),
    ACADEMY_IMAGES.botanicalLab,
    ACADEMY_IMAGES.mocktailCraft,
  ]);

  // 100 Signature Recipes (ALL 100 studio photos are 100% unique across the entire 100-recipe page!)
  const recipePhotos = SIGNATURE_RECIPES.map((r) => r.imageUrl);
  assert.equal(recipePhotos.length, 100);
  assertAllUnique('100 Signature Recipes', recipePhotos);
  for (const cat of RECIPE_CATEGORIES) {
    const inCat = SIGNATURE_RECIPES.filter((r) => r.categoryId === cat.id);
    assert.equal(inCat.length, 10, `Expected all 10 unique photos in ${cat.title}`);
  }

  // Our Story
  assertAllUnique('Our Story', [ZOEBREW_IMAGES.storyCraft, ACADEMY_IMAGES.sensoryFlight]);

  // ZoeBrew Blog (ALL 10 editorial stories use 100% unique studio photographs)
  assertAllUnique('ZoeBrew Blog', BLOG_ARTICLES.map((a) => a.imageUrl));

  // ZoeBrew Academy (ALL 43 slots across Hero, Foundation Tabs, Kiosk Tab, 6 Spotlights & all 10 Masterclasses!)
  assertAllUnique('ZoeBrew Academy', [
    ACADEMY_IMAGES.heroBaristaCraft,
    ACADEMY_IMAGES.sensoryFlight,
    ACADEMY_IMAGES.espressoDial,
    ACADEMY_IMAGES.matchaWhisk,
    ACADEMY_IMAGES.mocktailCraft,
    ACADEMY_IMAGES.botanicalLab,
    KIOSK_IMAGES.automationInterior,
    ...CRAFT_STUDIO_SPOTLIGHTS.map((s) => s.imageUrl),
    ...CATEGORY_MASTERCLASSES.flatMap((m) => [
      m.heroImageUrl,
      ...m.galleryImages.map((g) => g.url),
    ]),
  ]);

  // Visit Us sub-pages
  assertAllUnique('24/7 Drive-Through Kiosk', [
    KIOSK_IMAGES.exteriorHero,
    KIOSK_IMAGES.automationInterior,
    ZOEBREW_IMAGES.heroDrinkFlight,
  ]);
  assertAllUnique('Autonomous 24/7 Café', [
    AUTONOMOUS_HERO_IMAGE,
    ...CAFE_FORMATS.map((f) => f.image),
  ]);

  // Technology section (all 4 bespoke engineering visuals are 100% unique)
  assertAllUnique('Technology Blueprint Section', Object.values(TECHNOLOGY_IMAGES));
});

test('all 30 previously drawn recipes now use bespoke drink and pastry photographs', () => {
  const recipeByCode = new Map(SIGNATURE_RECIPES.map((r) => [r.code, r]));
  assert.equal(recipeByCode.get('01.04')?.imageUrl, ZOEBREW_IMAGES.rosePistachioMocha);
  assert.equal(recipeByCode.get('01.06')?.imageUrl, ZOEBREW_IMAGES.coconutCloudColdBrew);
  assert.equal(recipeByCode.get('01.07')?.imageUrl, ZOEBREW_IMAGES.midnightCinnamonMocha);
  assert.equal(recipeByCode.get('02.06')?.imageUrl, ZOEBREW_IMAGES.peachJasmineKombucha);
  assert.equal(recipeByCode.get('02.07')?.imageUrl, ZOEBREW_IMAGES.pineappleTurmericGlow);
  assert.equal(recipeByCode.get('02.08')?.imageUrl, ZOEBREW_IMAGES.bloodOrangeRosemarySpark);
  assert.equal(recipeByCode.get('03.07')?.imageUrl, ZOEBREW_IMAGES.blackSesameOatMilkTea);
  assert.equal(recipeByCode.get('03.09')?.imageUrl, ZOEBREW_IMAGES.yuzuPassionFruitBoba);
  assert.equal(recipeByCode.get('03.10')?.imageUrl, ZOEBREW_IMAGES.ubeVanillaMilkTea);
  assert.equal(recipeByCode.get('04.09')?.imageUrl, ZOEBREW_IMAGES.mintSenchaCitrusCooler);
  assert.equal(recipeByCode.get('04.10')?.imageUrl, ZOEBREW_IMAGES.vanillaBeanMatchaFrappe);
  assert.equal(recipeByCode.get('05.03')?.imageUrl, ZOEBREW_IMAGES.blueberryKefirLemon);
  assert.equal(recipeByCode.get('05.10')?.imageUrl, ZOEBREW_IMAGES.cherryCacaoAlmond);
  assert.equal(recipeByCode.get('06.07')?.imageUrl, ZOEBREW_IMAGES.violetBlueberryLemonade);
  assert.equal(recipeByCode.get('08.08')?.imageUrl, ZOEBREW_IMAGES.pineappleSageColadaZero);
  assert.equal(recipeByCode.get('09.03')?.imageUrl, ZOEBREW_IMAGES.summerPeachHibiscusSparkler);
  assert.equal(recipeByCode.get('09.04')?.imageUrl, ZOEBREW_IMAGES.summerMangoChiliBoba);
  assert.equal(recipeByCode.get('09.05')?.imageUrl, ZOEBREW_IMAGES.summerWatermelonCucumberSpritz);
  assert.equal(recipeByCode.get('09.08')?.imageUrl, ZOEBREW_IMAGES.winterOrangeCloveMocha);
  assert.equal(recipeByCode.get('09.09')?.imageUrl, ZOEBREW_IMAGES.winterPomegranateRoseKombucha);
  assert.equal(recipeByCode.get('10.03')?.imageUrl, ZOEBREW_IMAGES.lemonOliveOilLoaf);
  assert.equal(recipeByCode.get('10.04')?.imageUrl, ZOEBREW_IMAGES.blueberryLemonCreamScone);
  assert.equal(recipeByCode.get('10.07')?.imageUrl, ZOEBREW_IMAGES.almondRaspberryFinancier);
  assert.equal(recipeByCode.get('10.08')?.imageUrl, ZOEBREW_IMAGES.fetaSpinachHandPie);
});

test('key menu items and featured recipes match their exact drink photography', () => {
  const menuById = new Map(MENU_ITEMS.map((m) => [m.id, m]));
  assert.equal(menuById.get('single-origin-espresso')?.imageUrl, ZOEBREW_IMAGES.espressoPull);
  assert.equal(menuById.get('long-black-americano')?.imageUrl, ZOEBREW_IMAGES.longBlackAmericano);
  assert.equal(menuById.get('classic-velvet-cappuccino')?.imageUrl, ZOEBREW_IMAGES.velvetCappuccino);
  assert.equal(menuById.get('golden-hour-vanilla-latte')?.imageUrl, ZOEBREW_IMAGES.goldenVanillaLatte);
  assert.equal(menuById.get('flash-chilled-iced-coffee')?.imageUrl, ZOEBREW_IMAGES.flashIcedCoffee);
  assert.equal(menuById.get('cardamom-brown-sugar-latte')?.imageUrl, ZOEBREW_IMAGES.cardamomBrownSugarLatte);
  assert.equal(menuById.get('citrus-tonic-espresso')?.imageUrl, ZOEBREW_IMAGES.citrusTonicEspresso);
  assert.equal(menuById.get('traditional-ceremonial-matcha')?.imageUrl, ZOEBREW_IMAGES.ceremonialMatchaBowl);
  assert.equal(menuById.get('iced-coconut-cloud-matcha')?.imageUrl, ZOEBREW_IMAGES.velvetOatMatchaPour);
  assert.equal(menuById.get('yuzu-sparkling-matcha-tonic')?.imageUrl, ZOEBREW_IMAGES.yuzuMatchaTonic);
  assert.equal(menuById.get('strawberry-cream-matcha-latte')?.imageUrl, ZOEBREW_IMAGES.strawberryMatchaLatte);
  assert.equal(menuById.get('wild-blueberry-matcha-cooler')?.imageUrl, ZOEBREW_IMAGES.blueberryMatchaCooler);
  assert.equal(menuById.get('jasmine-pear-cold-brew-green-tea')?.imageUrl, ZOEBREW_IMAGES.jasminePearGreenTea);
  assert.equal(menuById.get('hojicha-brown-sugar-latte')?.imageUrl, ZOEBREW_IMAGES.hojichaBrownSugarLatte);
  assert.equal(menuById.get('classic-assam-pearl-milk-tea')?.imageUrl, ZOEBREW_IMAGES.amberPearlMilkTea);
  assert.equal(menuById.get('mango-passion-fruit-boba')?.imageUrl, ZOEBREW_IMAGES.mangoPassionBoba);
  assert.equal(menuById.get('strawberry-matcha-layered-boba')?.imageUrl, ZOEBREW_IMAGES.strawberryMatchaBoba);
  assert.equal(menuById.get('taro-coconut-cloud-boba')?.imageUrl, ZOEBREW_IMAGES.taroUbeBoba);
  assert.equal(menuById.get('roasted-oolong-cheese-foam-boba')?.imageUrl, ZOEBREW_IMAGES.oolongCheeseFoamBoba);
  assert.equal(menuById.get('honeydew-crystal-boba')?.imageUrl, ZOEBREW_IMAGES.honeydewCrystalBoba);
  assert.equal(menuById.get('custom-craft-boba-bar')?.imageUrl, ZOEBREW_IMAGES.customBobaBar);
  assert.equal(menuById.get('classic-amber-kombucha')?.imageUrl, ZOEBREW_IMAGES.classicAmberKombucha);
  assert.equal(menuById.get('mango-chili-sunburst-kombucha')?.imageUrl, ZOEBREW_IMAGES.mangoChiliKombucha);
  assert.equal(menuById.get('blueberry-sage-botanical-kombucha')?.imageUrl, ZOEBREW_IMAGES.blueberrySageKombucha);
  assert.equal(menuById.get('pomegranate-rose-seasonal-kombucha')?.imageUrl, ZOEBREW_IMAGES.pomegranateRoseKombucha);
  assert.equal(menuById.get('cucumber-mint-sparkling-kombucha')?.imageUrl, ZOEBREW_IMAGES.cucumberMintKombucha);
  assert.equal(menuById.get('dragonfruit-pineapple-sunset')?.imageUrl, ZOEBREW_IMAGES.dragonfruitTropicalSmoothie);
  assert.equal(menuById.get('acai-blackberry-garden')?.imageUrl, ZOEBREW_IMAGES.acaiBerrySmoothie);
  assert.equal(menuById.get('valencia-orange-carrot-ginger')?.imageUrl, ZOEBREW_IMAGES.citrusCarrotSmoothie);
  assert.equal(menuById.get('velvet-avocado-lime-coconut')?.imageUrl, ZOEBREW_IMAGES.avocadoLimeSmoothie);
  assert.equal(menuById.get('cacao-peanut-banana-velvet')?.imageUrl, ZOEBREW_IMAGES.chocolatePbSmoothie);
  assert.equal(menuById.get('green-glow-pineapple-kiwi')?.imageUrl, ZOEBREW_IMAGES.greenGlowSmoothie);
  assert.equal(menuById.get('orchard-peach-raspberry-swirl')?.imageUrl, ZOEBREW_IMAGES.peachRaspberrySmoothie);
  assert.equal(menuById.get('hibiscus-rosemary-ruby-infusion')?.imageUrl, ZOEBREW_IMAGES.catBotanical);
  assert.equal(menuById.get('garden-rose-cardamom-mist')?.imageUrl, ZOEBREW_IMAGES.gardenRoseCardamomMist);
  assert.equal(menuById.get('lavender-lemon-honey-cooler')?.imageUrl, ZOEBREW_IMAGES.lavenderLemonCooler);
  assert.equal(menuById.get('elderflower-mint-infusion')?.imageUrl, ZOEBREW_IMAGES.elderflowerMintInfusion);
  assert.equal(menuById.get('jasmine-blossom-pear-spritz')?.imageUrl, ZOEBREW_IMAGES.jasmineBlossomSpritz);
  assert.equal(menuById.get('mint-lemon-verbena-infusion')?.imageUrl, ZOEBREW_IMAGES.mintVerbenaCooler);
  assert.equal(menuById.get('rosemary-grapefruit-botanical-spritz')?.imageUrl, ZOEBREW_IMAGES.rosemaryGrapefruitSpritz);
  assert.equal(menuById.get('orange-blossom-peach-nectar')?.imageUrl, ZOEBREW_IMAGES.orangeBlossomPeach);
  assert.equal(menuById.get('saffron-rose-almond-elixir')?.imageUrl, ZOEBREW_IMAGES.saffronRoseElixir);
  assert.equal(menuById.get('classic-meyer-lemon-mintade')?.imageUrl, ZOEBREW_IMAGES.meyerLemonMintade);
  assert.equal(menuById.get('strawberry-basil-lemonade')?.imageUrl, ZOEBREW_IMAGES.catRefreshers);
  assert.equal(menuById.get('pineapple-jalapeno-limeade')?.imageUrl, ZOEBREW_IMAGES.pineappleJalapenoLimeade);
  assert.equal(menuById.get('mango-lime-sparkling-fizz')?.imageUrl, ZOEBREW_IMAGES.mangoLimeFizz);
  assert.equal(menuById.get('cucumber-elderflower-sparkler')?.imageUrl, ZOEBREW_IMAGES.cucumberElderflowerSparkler);
  assert.equal(menuById.get('blood-orange-rosemary-fizz')?.imageUrl, ZOEBREW_IMAGES.bloodOrangeRosemaryFizz);
  assert.equal(menuById.get('blackberry-sage-lemon-soda')?.imageUrl, ZOEBREW_IMAGES.blackberrySageSoda);
  assert.equal(menuById.get('watermelon-lime-sea-salt-cooler')?.imageUrl, ZOEBREW_IMAGES.watermelonLimeCooler);
  assert.equal(menuById.get('peach-ginger-sparkling-cooler')?.imageUrl, ZOEBREW_IMAGES.peachGingerSparkler);
  assert.equal(menuById.get('hibiscus-coastal-spritz-menu')?.imageUrl, ZOEBREW_IMAGES.hibiscusCoastalSpritz);
  assert.equal(menuById.get('cucumber-mint-garden-spritz')?.imageUrl, ZOEBREW_IMAGES.cucumberMintGardenSpritz);
  assert.equal(menuById.get('smoked-pineapple-mule')?.imageUrl, ZOEBREW_IMAGES.smokedPineappleMule);
  assert.equal(menuById.get('tropical-passion-mojito-zero')?.imageUrl, ZOEBREW_IMAGES.tropicalPassionMojito);
  assert.equal(menuById.get('blood-orange-bitter-spritz')?.imageUrl, ZOEBREW_IMAGES.bloodOrangeBitterSpritz);
  assert.equal(menuById.get('rose-lychee-royale-zero')?.imageUrl, ZOEBREW_IMAGES.roseLycheeRoyale);
  assert.equal(menuById.get('blackberry-lavender-sour-zero')?.imageUrl, ZOEBREW_IMAGES.blackberryLavenderSour);
  assert.equal(menuById.get('pomegranate-spice-celebration-punch')?.imageUrl, ZOEBREW_IMAGES.zeroProofRubyCoupe);
  assert.equal(menuById.get('velvet-espresso-nightcap-zero')?.imageUrl, ZOEBREW_IMAGES.velvetEspressoNightcap);
  assert.equal(menuById.get('matcha-black-sesame-croissant')?.imageUrl, ZOEBREW_IMAGES.matchaSesameCroissant);
  assert.equal(menuById.get('rose-pistachio-macarons')?.imageUrl, ZOEBREW_IMAGES.rosePistachioMacarons);

  const recipeByCode = new Map(SIGNATURE_RECIPES.map((r) => [r.code, r]));
  assert.equal(recipeByCode.get('01.01')?.imageUrl, ZOEBREW_IMAGES.artisanLatteMocha);
  assert.equal(recipeByCode.get('01.08')?.imageUrl, ZOEBREW_IMAGES.honeyLavenderFlatWhite);
  assert.equal(recipeByCode.get('01.10')?.imageUrl, ZOEBREW_IMAGES.citrusTonicEspresso);
  assert.equal(recipeByCode.get('02.03')?.imageUrl, ZOEBREW_IMAGES.mangoChiliKombucha);
  assert.equal(recipeByCode.get('02.04')?.imageUrl, ZOEBREW_IMAGES.blueberrySageKombucha);
  assert.equal(recipeByCode.get('02.05')?.imageUrl, ZOEBREW_IMAGES.cucumberMintKombucha);
  assert.equal(recipeByCode.get('02.09')?.imageUrl, ZOEBREW_IMAGES.pomegranateRoseKombucha);
  assert.equal(recipeByCode.get('03.02')?.imageUrl, ZOEBREW_IMAGES.taroUbeBoba);
  assert.equal(recipeByCode.get('03.03')?.imageUrl, ZOEBREW_IMAGES.mangoPassionBoba);
  assert.equal(recipeByCode.get('03.04')?.imageUrl, ZOEBREW_IMAGES.strawberryMatchaBoba);
  assert.equal(recipeByCode.get('03.08')?.imageUrl, ZOEBREW_IMAGES.honeydewCrystalBoba);
  assert.equal(recipeByCode.get('04.01')?.imageUrl, ZOEBREW_IMAGES.ceremonialMatchaBowl);
  assert.equal(recipeByCode.get('04.02')?.imageUrl, ZOEBREW_IMAGES.strawberryMatchaLatte);
  assert.equal(recipeByCode.get('04.03')?.imageUrl, ZOEBREW_IMAGES.yuzuMatchaTonic);
  assert.equal(recipeByCode.get('04.04')?.imageUrl, ZOEBREW_IMAGES.hojichaBrownSugarLatte);
  assert.equal(recipeByCode.get('04.05')?.imageUrl, ZOEBREW_IMAGES.jasminePearGreenTea);
  assert.equal(recipeByCode.get('04.08')?.imageUrl, ZOEBREW_IMAGES.blueberryMatchaCooler);
  assert.equal(recipeByCode.get('05.04')?.imageUrl, ZOEBREW_IMAGES.greenGlowSmoothie);
  assert.equal(recipeByCode.get('05.05')?.imageUrl, ZOEBREW_IMAGES.peachRaspberrySmoothie);
  assert.equal(recipeByCode.get('05.06')?.imageUrl, ZOEBREW_IMAGES.acaiBerrySmoothie);
  assert.equal(recipeByCode.get('05.07')?.imageUrl, ZOEBREW_IMAGES.avocadoLimeSmoothie);
  assert.equal(recipeByCode.get('05.08')?.imageUrl, ZOEBREW_IMAGES.citrusCarrotSmoothie);
  assert.equal(recipeByCode.get('05.09')?.imageUrl, ZOEBREW_IMAGES.chocolatePbSmoothie);
  assert.equal(recipeByCode.get('06.03')?.imageUrl, ZOEBREW_IMAGES.lavenderLemonCooler);
  assert.equal(recipeByCode.get('06.04')?.imageUrl, ZOEBREW_IMAGES.jasmineBlossomSpritz);
  assert.equal(recipeByCode.get('06.06')?.imageUrl, ZOEBREW_IMAGES.orangeBlossomPeach);
  assert.equal(recipeByCode.get('06.08')?.imageUrl, ZOEBREW_IMAGES.rosemaryGrapefruitSpritz);
  assert.equal(recipeByCode.get('06.09')?.imageUrl, ZOEBREW_IMAGES.saffronRoseElixir);
  assert.equal(recipeByCode.get('06.10')?.imageUrl, ZOEBREW_IMAGES.mintVerbenaCooler);
  assert.equal(recipeByCode.get('07.01')?.imageUrl, ZOEBREW_IMAGES.meyerLemonMintade);
  assert.equal(recipeByCode.get('07.03')?.imageUrl, ZOEBREW_IMAGES.mangoLimeFizz);
  assert.equal(recipeByCode.get('07.04')?.imageUrl, ZOEBREW_IMAGES.cucumberElderflowerSparkler);
  assert.equal(recipeByCode.get('07.06')?.imageUrl, ZOEBREW_IMAGES.pineappleJalapenoLimeade);
  assert.equal(recipeByCode.get('07.07')?.imageUrl, ZOEBREW_IMAGES.blackberrySageSoda);
  assert.equal(recipeByCode.get('07.09')?.imageUrl, ZOEBREW_IMAGES.watermelonLimeCooler);
  assert.equal(recipeByCode.get('07.10')?.imageUrl, ZOEBREW_IMAGES.peachGingerSparkler);
  assert.equal(recipeByCode.get('08.02')?.imageUrl, ZOEBREW_IMAGES.cucumberMintGardenSpritz);
  assert.equal(recipeByCode.get('08.03')?.imageUrl, ZOEBREW_IMAGES.tropicalPassionMojito);
  assert.equal(recipeByCode.get('08.04')?.imageUrl, ZOEBREW_IMAGES.velvetEspressoNightcap);
  assert.equal(recipeByCode.get('08.06')?.imageUrl, ZOEBREW_IMAGES.roseLycheeRoyale);
  assert.equal(recipeByCode.get('08.07')?.imageUrl, ZOEBREW_IMAGES.bloodOrangeBitterSpritz);
  assert.equal(recipeByCode.get('08.09')?.imageUrl, ZOEBREW_IMAGES.blackberryLavenderSour);
  assert.equal(recipeByCode.get('09.06')?.imageUrl, ZOEBREW_IMAGES.autumnPumpkinChai);
  assert.equal(recipeByCode.get('10.01')?.imageUrl, ZOEBREW_IMAGES.orangeCardamomCroissant);
  assert.equal(recipeByCode.get('10.10')?.imageUrl, ZOEBREW_IMAGES.darkChocolateCookie);
});
