import {ZOEBREW_IMAGES} from './zoebrew-data';
import type {RecipeCategoryId} from './signature-recipes-data';

export type VesselShape =
  | 'coupe'
  | 'highball'
  | 'rocks'
  | 'boba-cup'
  | 'ceramic-mug'
  | 'matcha-bowl'
  | 'iced-latte'
  | 'fluted-smoothie'
  | 'pastry-croissant'
  | 'pastry-plate';

export type TextureKind =
  | 'tapioca-pearls'
  | 'popping-boba'
  | 'bubbles'
  | 'microfoam'
  | 'ice-cubes'
  | 'crema-swirl'
  | 'herb-leaves'
  | 'glaze-drizzle'
  | 'crumb-flecks';

export type GarnishKind =
  | 'citrus-wheel'
  | 'mint-sprig'
  | 'rose-petals'
  | 'lavender-sprig'
  | 'cinnamon-anise'
  | 'berry-trio'
  | 'cucumber-ribbon'
  | 'chili-lime'
  | 'rosemary-sprig'
  | 'cardamom-pods'
  | 'pineapple-wedge'
  | 'vanilla-bean'
  | 'herb-leaf';

export interface RecipeSpecimenSpec {
  code: string;
  vessel: VesselShape;
  topColor: string;
  midColor: string;
  bottomColor: string;
  backdropFrom: string;
  backdropTo: string;
  accentInk: string;
  texture: TextureKind;
  garnish: GarnishKind;
  serveNote: string;
  botanicalTag: string;
  gradientId: string;
  clipId: string;
  patternSeed: number;
}

/**
 * 70 unique studio photographs across all 10 categories — zero photographs
 * are reused anywhere on the 100 Signature Recipes page.
 */
export const FEATURED_RECIPE_PHOTOS: Readonly<Record<string, string>> = {
  // 01 Creative Coffee (6 unique)
  '01.01': ZOEBREW_IMAGES.artisanLatteMocha,
  '01.02': ZOEBREW_IMAGES.catCoffee,
  '01.03': ZOEBREW_IMAGES.copperCremaColdBrew,
  '01.05': ZOEBREW_IMAGES.espressoPull,
  '01.08': ZOEBREW_IMAGES.honeyLavenderFlatWhite,
  '01.10': ZOEBREW_IMAGES.citrusTonicEspresso,
  // 02 Kombucha (6 unique)
  '02.01': ZOEBREW_IMAGES.meyerLemonThymeBooch,
  '02.02': ZOEBREW_IMAGES.catKombucha,
  '02.03': ZOEBREW_IMAGES.mangoChiliKombucha,
  '02.04': ZOEBREW_IMAGES.blueberrySageKombucha,
  '02.05': ZOEBREW_IMAGES.cucumberMintKombucha,
  '02.09': ZOEBREW_IMAGES.pomegranateRoseKombucha,
  // 03 Boba Tea (7 unique)
  '03.01': ZOEBREW_IMAGES.catBoba,
  '03.02': ZOEBREW_IMAGES.taroUbeBoba,
  '03.03': ZOEBREW_IMAGES.mangoPassionBoba,
  '03.04': ZOEBREW_IMAGES.strawberryMatchaBoba,
  '03.05': ZOEBREW_IMAGES.amberPearlMilkTea,
  '03.06': ZOEBREW_IMAGES.lycheeRosePoppingBoba,
  '03.08': ZOEBREW_IMAGES.honeydewCrystalBoba,
  // 04 Matcha & Specialty Green Tea (7 unique)
  '04.01': ZOEBREW_IMAGES.ceremonialMatchaBowl,
  '04.02': ZOEBREW_IMAGES.strawberryMatchaLatte,
  '04.03': ZOEBREW_IMAGES.yuzuMatchaTonic,
  '04.04': ZOEBREW_IMAGES.hojichaBrownSugarLatte,
  '04.05': ZOEBREW_IMAGES.jasminePearGreenTea,
  '04.07': ZOEBREW_IMAGES.velvetOatMatchaPour,
  '04.08': ZOEBREW_IMAGES.blueberryMatchaCooler,
  // 05 Smoothies (8 unique)
  '05.01': ZOEBREW_IMAGES.goldenMangoSmoothie,
  '05.02': ZOEBREW_IMAGES.wildBerrySmoothie,
  '05.04': ZOEBREW_IMAGES.greenGlowSmoothie,
  '05.05': ZOEBREW_IMAGES.peachRaspberrySmoothie,
  '05.06': ZOEBREW_IMAGES.acaiBerrySmoothie,
  '05.07': ZOEBREW_IMAGES.avocadoLimeSmoothie,
  '05.08': ZOEBREW_IMAGES.citrusCarrotSmoothie,
  '05.09': ZOEBREW_IMAGES.chocolatePbSmoothie,
  // 06 Botanical & Floral (9 unique)
  '06.01': ZOEBREW_IMAGES.gardenRoseCardamomMist,
  '06.02': ZOEBREW_IMAGES.catBotanical,
  '06.03': ZOEBREW_IMAGES.lavenderLemonCooler,
  '06.04': ZOEBREW_IMAGES.jasmineBlossomSpritz,
  '06.05': ZOEBREW_IMAGES.elderflowerMintInfusion,
  '06.06': ZOEBREW_IMAGES.orangeBlossomPeach,
  '06.08': ZOEBREW_IMAGES.rosemaryGrapefruitSpritz,
  '06.09': ZOEBREW_IMAGES.saffronRoseElixir,
  '06.10': ZOEBREW_IMAGES.mintVerbenaCooler,
  // 07 Lemonades & Sparkling Refreshers (10 unique)
  '07.01': ZOEBREW_IMAGES.meyerLemonMintade,
  '07.02': ZOEBREW_IMAGES.catRefreshers,
  '07.03': ZOEBREW_IMAGES.mangoLimeFizz,
  '07.04': ZOEBREW_IMAGES.cucumberElderflowerSparkler,
  '07.05': ZOEBREW_IMAGES.bloodOrangeRosemaryFizz,
  '07.06': ZOEBREW_IMAGES.pineappleJalapenoLimeade,
  '07.07': ZOEBREW_IMAGES.blackberrySageSoda,
  '07.08': ZOEBREW_IMAGES.yuzuBlossomGreenTea,
  '07.09': ZOEBREW_IMAGES.watermelonLimeCooler,
  '07.10': ZOEBREW_IMAGES.peachGingerSparkler,
  // 08 Mocktails (9 unique)
  '08.01': ZOEBREW_IMAGES.hibiscusCoastalSpritz,
  '08.02': ZOEBREW_IMAGES.cucumberMintGardenSpritz,
  '08.03': ZOEBREW_IMAGES.tropicalPassionMojito,
  '08.04': ZOEBREW_IMAGES.velvetEspressoNightcap,
  '08.05': ZOEBREW_IMAGES.smokedPineappleMule,
  '08.06': ZOEBREW_IMAGES.roseLycheeRoyale,
  '08.07': ZOEBREW_IMAGES.bloodOrangeBitterSpritz,
  '08.09': ZOEBREW_IMAGES.blackberryLavenderSour,
  '08.10': ZOEBREW_IMAGES.zeroProofRubyCoupe,
  // 09 Seasonal Creations (3 unique)
  '09.01': ZOEBREW_IMAGES.seasonalFloral,
  '09.06': ZOEBREW_IMAGES.autumnPumpkinChai,
  '09.10': ZOEBREW_IMAGES.catMocktails,
  // 10 Premium Pastries & Light Bites (5 unique)
  '10.01': ZOEBREW_IMAGES.orangeCardamomCroissant,
  '10.02': ZOEBREW_IMAGES.rosePistachioMacarons,
  '10.05': ZOEBREW_IMAGES.catPastries,
  '10.06': ZOEBREW_IMAGES.matchaSesameCroissant,
  '10.10': ZOEBREW_IMAGES.darkChocolateCookie,
};

export function getFeaturedRecipePhoto(code: string): string | null {
  return FEATURED_RECIPE_PHOTOS[code] ?? null;
}

interface RecipeInput {
  code: string;
  name: string;
  categoryId: Exclude<RecipeCategoryId, 'all'>;
  yield: string;
  ingredients: readonly string[];
}

interface PalettePreset {
  topColor: string;
  midColor: string;
  bottomColor: string;
  backdropFrom: string;
  backdropTo: string;
  accentInk: string;
  garnish: GarnishKind;
  botanicalTag: string;
}

function hashCode(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickPalette(recipe: RecipeInput): PalettePreset {
  const text = `${recipe.name} ${recipe.ingredients.join(' ')}`.toLowerCase();

  if (text.includes('ube') || text.includes('taro')) {
    return {
      topColor: '#EFE4F6',
      midColor: '#A988CA',
      bottomColor: '#694A8C',
      backdropFrom: '#F7F3F9',
      backdropTo: '#ECE4F1',
      accentInk: '#5B3E7A',
      garnish: 'vanilla-bean',
      botanicalTag: 'Velvet Ube · Vanilla',
    };
  }
  if (text.includes('lavender') || text.includes('violet')) {
    return {
      topColor: '#E8DFF4',
      midColor: '#9E85C2',
      bottomColor: '#6F5899',
      backdropFrom: '#F6F4FA',
      backdropTo: '#EBE5F3',
      accentInk: '#5C4683',
      garnish: 'lavender-sprig',
      botanicalTag: 'Culinary Lavender',
    };
  }
  if (text.includes('black sesame')) {
    return {
      topColor: '#EDE8E1',
      midColor: '#7B746E',
      bottomColor: '#3A3532',
      backdropFrom: '#F5F3EF',
      backdropTo: '#EAE5DD',
      accentInk: '#3E3935',
      garnish: 'cardamom-pods',
      botanicalTag: 'Toasted Black Sesame',
    };
  }
  if (text.includes('thai tea')) {
    return {
      topColor: '#FBF1E1',
      midColor: '#D97B34',
      bottomColor: '#A64C1A',
      backdropFrom: '#FAF4EB',
      backdropTo: '#F2E5D4',
      accentInk: '#8C3F14',
      garnish: 'cinnamon-anise',
      botanicalTag: 'Spiced Ceylon Amber',
    };
  }
  if (text.includes('blueberry') || text.includes('acai') || text.includes('blackberry')) {
    return {
      topColor: '#DFD2EC',
      midColor: '#6E4C8A',
      bottomColor: '#3D2557',
      backdropFrom: '#F5F2F8',
      backdropTo: '#EAE3F0',
      accentInk: '#4B2F68',
      garnish: 'berry-trio',
      botanicalTag: 'Wild Dark Berry',
    };
  }
  if (text.includes('watermelon')) {
    return {
      topColor: '#FCE3E3',
      midColor: '#E56B6F',
      bottomColor: '#C4454D',
      backdropFrom: '#FCF5F3',
      backdropTo: '#F5E7E4',
      accentInk: '#9E333B',
      garnish: 'mint-sprig',
      botanicalTag: 'Pressed Watermelon · Lime',
    };
  }
  if (text.includes('pomegranate') || text.includes('cherry') || text.includes('hibiscus')) {
    return {
      topColor: '#F3CFD4',
      midColor: '#B5384B',
      bottomColor: '#731A2C',
      backdropFrom: '#FAF2F3',
      backdropTo: '#F1E2E4',
      accentInk: '#7D1F32',
      garnish: 'rose-petals',
      botanicalTag: 'Ruby Botanical Press',
    };
  }
  if (/\brose(?:water|bud|s)?\b/.test(text) || text.includes('lychee') || text.includes('raspberry')) {
    return {
      topColor: '#FBE8EB',
      midColor: '#D87C8F',
      bottomColor: '#A84A60',
      backdropFrom: '#FBF4F5',
      backdropTo: '#F3E6E8',
      accentInk: '#8B384C',
      garnish: 'rose-petals',
      botanicalTag: 'Damascus Rose & Blossom',
    };
  }
  if (text.includes('strawberry')) {
    return {
      topColor: '#FDE8E6',
      midColor: '#DE6E74',
      bottomColor: '#4F774B',
      backdropFrom: '#F8F5F0',
      backdropTo: '#EFE9DF',
      accentInk: '#8F3942',
      garnish: 'berry-trio',
      botanicalTag: 'Macerated Strawberry',
    };
  }
  if (text.includes('cucumber') || text.includes('honeydew') || text.includes('avocado')) {
    return {
      topColor: '#E9F4E8',
      midColor: '#8EBE8B',
      bottomColor: '#4F8453',
      backdropFrom: '#F3F7F2',
      backdropTo: '#E6EFE5',
      accentInk: '#2F5E37',
      garnish: 'cucumber-ribbon',
      botanicalTag: 'Garden Crisp · Cool Green',
    };
  }
  if (text.includes('matcha') || text.includes('sencha') || text.includes('genmaicha')) {
    return {
      topColor: '#EBF3E3',
      midColor: '#699B53',
      bottomColor: '#366030',
      backdropFrom: '#F3F6EF',
      backdropTo: '#E7EEE0',
      accentInk: '#284C26',
      garnish: 'mint-sprig',
      botanicalTag: 'Shade-Grown Green Tea',
    };
  }
  if (text.includes('hojicha') || text.includes('maple') || text.includes('tahini') || text.includes('brown sugar')) {
    return {
      topColor: '#F6EADF',
      midColor: '#A97349',
      bottomColor: '#5C3820',
      backdropFrom: '#F8F4EE',
      backdropTo: '#EFE7DC',
      accentInk: '#6A4123',
      garnish: 'cardamom-pods',
      botanicalTag: 'Roasted Caramel & Spice',
    };
  }
  if (text.includes('chocolate') || text.includes('mocha') || text.includes('cacao') || text.includes('espresso') || text.includes('cold brew')) {
    return {
      topColor: '#EDE0D4',
      midColor: '#7B4E34',
      bottomColor: '#3A2116',
      backdropFrom: '#F7F3EE',
      backdropTo: '#ECE4DA',
      accentInk: '#4A2B1B',
      garnish: 'cinnamon-anise',
      botanicalTag: 'Dark Roast & Cacao',
    };
  }
  if (text.includes('chili') || text.includes('jalapeño') || text.includes('pineapple')) {
    return {
      topColor: '#FDF0CC',
      midColor: '#E3A432',
      bottomColor: '#B86A1E',
      backdropFrom: '#FAF6EC',
      backdropTo: '#F2EADA',
      accentInk: '#8C5214',
      garnish: 'chili-lime',
      botanicalTag: 'Charred Tropical Spice',
    };
  }
  if (text.includes('blood orange') || text.includes('grapefruit') || text.includes('orange') || text.includes('carrot')) {
    return {
      topColor: '#FCE6D4',
      midColor: '#D96B38',
      bottomColor: '#9E3824',
      backdropFrom: '#FAF4EE',
      backdropTo: '#F2E6DB',
      accentInk: '#8A331C',
      garnish: 'rosemary-sprig',
      botanicalTag: 'Pressed Citrus · Herb',
    };
  }
  if (text.includes('peach') || text.includes('mango') || text.includes('passion') || text.includes('saffron') || text.includes('turmeric')) {
    return {
      topColor: '#FDEFD2',
      midColor: '#E69F42',
      bottomColor: '#C26C28',
      backdropFrom: '#FAF6EE',
      backdropTo: '#F2E9DB',
      accentInk: '#8F4F19',
      garnish: 'citrus-wheel',
      botanicalTag: 'Sunlit Stone Fruit & Gold',
    };
  }
  if (text.includes('yuzu') || text.includes('lemon') || text.includes('lime') || text.includes('verbena')) {
    return {
      topColor: '#FAF5D6',
      midColor: '#D5C254',
      bottomColor: '#8B9A46',
      backdropFrom: '#F8F7EE',
      backdropTo: '#EEECE0',
      accentInk: '#5B6725',
      garnish: 'citrus-wheel',
      botanicalTag: 'Bright Citrus Zest',
    };
  }
  if (text.includes('feta') || text.includes('spinach') || text.includes('pesto') || text.includes('tomato')) {
    return {
      topColor: '#F3DFC1',
      midColor: '#C57B45',
      bottomColor: '#5B7A4A',
      backdropFrom: '#F7F4EE',
      backdropTo: '#ECE7DC',
      accentInk: '#3D5632',
      garnish: 'herb-leaf',
      botanicalTag: 'Savory Herb Laminate',
    };
  }
  if (text.includes('pear') || text.includes('apple') || text.includes('jasmine') || text.includes('elderflower')) {
    return {
      topColor: '#F4F2DC',
      midColor: '#C6B97A',
      bottomColor: '#8B8349',
      backdropFrom: '#F7F6EF',
      backdropTo: '#ECEADF',
      accentInk: '#5E582C',
      garnish: 'herb-leaf',
      botanicalTag: 'Orchard & White Blossom',
    };
  }
  return {
    topColor: '#F5E7CE',
    midColor: '#C89252',
    bottomColor: '#8B5A2B',
    backdropFrom: '#F8F4EC',
    backdropTo: '#EFE8DC',
    accentInk: '#6B431E',
    garnish: 'cardamom-pods',
    botanicalTag: 'Artisan House Blend',
  };
}

function pickVessel(recipe: RecipeInput): VesselShape {
  const name = recipe.name.toLowerCase();
  const y = recipe.yield.toLowerCase();

  if (recipe.categoryId === 'pastries-light-bites') {
    if (name.includes('croissant') || name.includes('hand pie') || name.includes('kouign')) {
      return 'pastry-croissant';
    }
    return 'pastry-plate';
  }
  if (recipe.categoryId === 'boba-tea' || name.includes('boba') || name.includes('pearl')) {
    return 'boba-cup';
  }
  if (recipe.categoryId === 'smoothies') {
    return 'fluted-smoothie';
  }
  if (recipe.categoryId === 'mocktails') {
    if (name.includes('mule') || name.includes('mojito') || name.includes('colada') || name.includes('punch')) {
      return 'rocks';
    }
    return 'coupe';
  }
  if (recipe.categoryId === 'creative-coffee') {
    if (name.includes('cortado') || name.includes('mocha') || name.includes('latte')) {
      return y.includes('iced') || name.includes('iced') ? 'iced-latte' : 'ceramic-mug';
    }
    if (name.includes('shakerato') || name.includes('tonic')) {
      return 'rocks';
    }
    return 'iced-latte';
  }
  if (recipe.categoryId === 'matcha-green-tea') {
    if (name.includes('latte')) return 'ceramic-mug';
    if (name.includes('frappé')) return 'fluted-smoothie';
    if (name.includes('tonic') || name.includes('cooler')) return 'highball';
    return 'matcha-bowl';
  }
  if (recipe.categoryId === 'kombucha') {
    return hashCode(recipe.code) % 2 === 0 ? 'rocks' : 'highball';
  }
  if (recipe.categoryId === 'seasonal-creations') {
    if (name.includes('mocha') || name.includes('chai')) return 'ceramic-mug';
    if (name.includes('cold brew')) return 'iced-latte';
    if (name.includes('sparkler') || name.includes('spritz')) return 'coupe';
    return 'highball';
  }
  return hashCode(recipe.code) % 3 === 0 ? 'rocks' : 'highball';
}

function pickTexture(recipe: RecipeInput, vessel: VesselShape): TextureKind {
  const text = `${recipe.name} ${recipe.ingredients.join(' ')}`.toLowerCase();
  if (vessel === 'pastry-croissant') return 'glaze-drizzle';
  if (vessel === 'pastry-plate') return 'crumb-flecks';
  if (text.includes('popping') || text.includes('passion') && vessel === 'boba-cup') return 'popping-boba';
  if (vessel === 'boba-cup' || text.includes('pearl') || text.includes('tapioca')) return 'tapioca-pearls';
  if (vessel === 'ceramic-mug' || text.includes('cloud') || text.includes('frappé') || text.includes('cream')) return 'microfoam';
  if (text.includes('kombucha') || text.includes('spark') || text.includes('fizz') || text.includes('soda') || text.includes('tonic') || text.includes('spritz')) {
    return 'bubbles';
  }
  if (vessel === 'iced-latte' || text.includes('shakerato') || text.includes('cold brew')) return 'crema-swirl';
  if (text.includes('mint') || text.includes('basil') || text.includes('sage') || text.includes('cucumber')) return 'herb-leaves';
  return 'ice-cubes';
}

function deriveServeNote(recipe: RecipeInput): string {
  const lower = `${recipe.name} ${recipe.yield}`.toLowerCase();
  if (recipe.categoryId === 'pastries-light-bites') return 'BAKED FINISH';
  if (lower.includes('hot') && lower.includes('iced')) return 'HOT OR ICED';
  if (lower.includes('hot') || lower.includes('cortado') || lower.includes('mocha') || lower.includes('chai')) {
    return 'SERVED WARM';
  }
  if (recipe.categoryId === 'smoothies') return 'COLD BLENDED';
  if (recipe.categoryId === 'kombucha' || lower.includes('fizz') || lower.includes('soda') || lower.includes('spritz') || lower.includes('spark')) {
    return 'SPARKLING CHILLED';
  }
  if (recipe.categoryId === 'mocktails') return 'ZERO-PROOF 0.0%';
  return 'CRAFTED CHILLED';
}

export function getRecipeSpecimenSpec(recipe: RecipeInput): RecipeSpecimenSpec {
  const palette = pickPalette(recipe);
  const vessel = pickVessel(recipe);
  const texture = pickTexture(recipe, vessel);
  const seed = hashCode(`${recipe.code}:${recipe.name}`);
  const safeId = recipe.code.replace(/[^a-zA-Z0-9]/g, '_');

  return {
    code: recipe.code,
    vessel,
    topColor: palette.topColor,
    midColor: palette.midColor,
    bottomColor: palette.bottomColor,
    backdropFrom: palette.backdropFrom,
    backdropTo: palette.backdropTo,
    accentInk: palette.accentInk,
    texture,
    garnish: palette.garnish,
    serveNote: deriveServeNote(recipe),
    botanicalTag: palette.botanicalTag,
    gradientId: `zb_liq_${safeId}`,
    clipId: `zb_clip_${safeId}`,
    patternSeed: seed,
  };
}
