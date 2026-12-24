export type MenuCategoryId =
  | 'all'
  | 'coffee'
  | 'matcha'
  | 'boba'
  | 'kombucha'
  | 'smoothies'
  | 'botanical'
  | 'refreshers'
  | 'mocktails'
  | 'food';

export type AccentTone = 'copper' | 'sage' | 'rose' | 'citrus' | 'lavender' | 'secondary' | 'gold' | 'primary';

export interface BeverageCategory {
  id: Exclude<MenuCategoryId, 'all' | 'food'>;
  name: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  tone: AccentTone;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  price: number;
  description: string;
  serving: string;
  dietary: string;
  dietaryTone: 'primary' | 'secondary';
  accentTone: AccentTone;
  imageUrl: string;
  imageAlt: string;
  notes?: string[];
  caffeine?: string;
}

export interface SignatureCreation {
  id: string;
  kicker: string;
  name: string;
  description: string;
  accentTone: AccentTone;
  imageUrl: string;
  imageAlt: string;
  linkedCategory: MenuCategoryId;
}

export interface SeasonalCollection {
  id: string;
  season: string;
  title: string;
  description: string;
  featuredNotes: string;
  containerClass: string;
}

export const ZOEBREW_IMAGES = {
  // Original Stitch editorial assets
  heroBeverages: '/assets/aistudio/screen_b426d5f0.jpeg',
  catCoffee: '/assets/aistudio/screen_0234d4e2.jpeg',
  catKombucha: '/assets/aistudio/screen_1f944c94.jpeg',
  catBoba: '/assets/aistudio/screen_056765f4.jpeg',
  catMatcha: '/assets/aistudio/screen_87a2401a.jpeg',
  catSmoothies: '/assets/aistudio/screen_3caeac89.jpeg',
  catBotanical: '/assets/aistudio/screen_46a7dbf7.jpeg',
  catRefreshers: '/assets/aistudio/screen_bef05201.jpeg',
  catMocktails: '/assets/aistudio/screen_13962d0c.jpeg',
  catPastries: '/assets/aistudio/screen_c264e0d3.jpeg',
  storyCraft: '/assets/aistudio/screen_5aff8c3a.jpeg',
  seasonalFloral: '/assets/aistudio/screen_d2ece070.jpeg',
  visitInterior: '/assets/aistudio/screen_12f303d2.jpeg',

  // Unique drink-specific photographs
  heroDrinkFlight: '/src/assets/images/zoebrew_hero_spread_1797895731016.jpg',
  copperCremaColdBrew: '/src/assets/images/zoebrew_coffee_1797895731872.jpg',
  honeyLavenderFlatWhite: '/src/assets/images/menu_honey_lavender_flat_white_1797896932904.jpg',
  artisanLatteMocha: '/src/assets/images/recipe_artisan_latte_mocha_1798072501402.jpg',
  velvetOatMatchaPour: '/src/assets/images/zoebrew_matcha_1797895730404.jpg',
  yuzuBlossomGreenTea: '/src/assets/images/menu_yuzu_green_tea_1797896933864.jpg',
  amberPearlMilkTea: '/src/assets/images/zoebrew_boba_1797895733073.jpg',
  lycheeRosePoppingBoba: '/src/assets/images/menu_lychee_rose_boba_1797896933373.jpg',
  taroUbeBoba: '/src/assets/images/recipe_taro_ube_boba_1798072503316.jpg',
  meyerLemonThymeBooch: '/src/assets/images/menu_meyer_lemon_booch_1797896934356.jpg',
  goldenMangoSmoothie: '/src/assets/images/menu_mango_smoothie_crop.jpg',
  wildBerrySmoothie: '/src/assets/images/menu_berry_smoothie_crop.jpg',
  gardenRoseCardamomMist: '/src/assets/images/menu_rose_cardamom_mist_1798072500243.jpg',
  elderflowerMintInfusion: '/src/assets/images/menu_elderflower_mint_1797896934696.jpg',
  bloodOrangeRosemaryFizz: '/src/assets/images/menu_blood_orange_fizz_1797896936028.jpg',
  hibiscusCoastalSpritz: '/src/assets/images/zoebrew_botanical_mocktail_1797895732131.jpg',
  smokedPineappleMule: '/src/assets/images/menu_smoked_pineapple_mule_1798072498755.jpg',
  matchaSesameCroissant: '/src/assets/images/menu_matcha_sesame_croissant_1798072498150.jpg',
  rosePistachioMacarons: '/src/assets/images/menu_rose_pistachio_macarons_1798072499814.jpg',
  butterCroissantsCrop: '/src/assets/images/menu_croissant_crop.jpg',
  berryDanishPlatterCrop: '/src/assets/images/menu_macarons_crop.jpg',
  espressoPull: '/src/assets/images/academy_espresso_dial_1798068921767.jpg',
  ceremonialMatchaBowl: '/src/assets/images/academy_matcha_whisk_1798068922346.jpg',
  zeroProofRubyCoupe: '/src/assets/images/academy_mocktail_craft_1798068922560.jpg',
} as const;

export const ACCENT_TEXT_CLASS: Record<AccentTone, string> = {
  copper: 'text-copper',
  sage: 'text-sage',
  rose: 'text-rose',
  citrus: 'text-citrus',
  lavender: 'text-lavender',
  secondary: 'text-secondary',
  gold: 'text-gold',
  primary: 'text-primary',
};

export const MENU_FILTERS: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'matcha', label: 'Tea & Matcha' },
  { id: 'boba', label: 'Boba' },
  { id: 'kombucha', label: 'Kombucha' },
  { id: 'smoothies', label: 'Smoothies' },
  { id: 'botanical', label: 'Botanical' },
  { id: 'refreshers', label: 'Refreshers' },
  { id: 'mocktails', label: 'Mocktails' },
  { id: 'food', label: 'Food' },
];

export const BEVERAGE_CATEGORIES: BeverageCategory[] = [
  {
    id: 'coffee',
    name: 'Coffee',
    description: 'Espresso, cold brew, flat whites, and seasonal creative coffee pours.',
    imageUrl: ZOEBREW_IMAGES.catCoffee,
    imageAlt: 'Iced specialty coffee in ribbed glass',
    tone: 'copper',
  },
  {
    id: 'kombucha',
    name: 'Kombucha',
    description: 'Crisp fermented teas infused with orchard fruit, herbs, and lively sparkle.',
    imageUrl: ZOEBREW_IMAGES.catKombucha,
    imageAlt: 'Sparkling berry and botanical kombucha',
    tone: 'rose',
  },
  {
    id: 'boba',
    name: 'Boba',
    description: 'Classic and brown sugar milk teas, fruit teas, tapioca pearls, and popping boba.',
    imageUrl: ZOEBREW_IMAGES.catBoba,
    imageAlt: 'Brown sugar boba milk tea with tapioca pearls',
    tone: 'copper',
  },
  {
    id: 'matcha',
    name: 'Matcha',
    description: 'Traditional whisked matcha, iced lattes, and vibrant fruit-layered green teas.',
    imageUrl: ZOEBREW_IMAGES.catMatcha,
    imageAlt: 'Layered iced ceremonial matcha latte',
    tone: 'sage',
  },
  {
    id: 'smoothies',
    name: 'Smoothies',
    description: 'Sun-ripened tropical blends, bright berries, and velvety citrus combinations.',
    imageUrl: ZOEBREW_IMAGES.catSmoothies,
    imageAlt: 'Tropical and berry fruit smoothies',
    tone: 'citrus',
  },
  {
    id: 'botanical',
    name: 'Botanical Drinks',
    description: 'Garden-inspired hibiscus, rose, lavender, jasmine, and elderflower infusions.',
    imageUrl: ZOEBREW_IMAGES.catBotanical,
    imageAlt: 'Rose and hibiscus botanical drink with edible petals',
    tone: 'lavender',
  },
  {
    id: 'refreshers',
    name: 'Lemonades & Refreshers',
    description: 'Pressed lemonades, strawberry citrus coolers, and sparkling botanical sodas.',
    imageUrl: ZOEBREW_IMAGES.catRefreshers,
    imageAlt: 'Sparkling strawberry citrus lemonade refresher',
    tone: 'secondary',
  },
  {
    id: 'mocktails',
    name: 'Mocktails',
    description: 'Sophisticated, 100% non-alcoholic creations with artisan glassware and garnishes.',
    imageUrl: ZOEBREW_IMAGES.catMocktails,
    imageAlt: 'Non-alcoholic botanical mocktail in coupe glass',
    tone: 'rose',
  },
];

export const HOME_SIGNATURE_PREVIEW: SignatureCreation[] = [
  {
    id: 'hibiscus-coastal-spritz',
    kicker: 'Illustrative · Botanical Mocktail',
    name: 'Hibiscus Coastal Spritz',
    description:
      'Sun-steeped hibiscus petals, crisp botanical fizz, and fresh citrus zest—100% non-alcoholic.',
    accentTone: 'rose',
    imageUrl: ZOEBREW_IMAGES.hibiscusCoastalSpritz,
    imageAlt: 'Illustrative Hibiscus Coastal Spritz botanical beverage',
    linkedCategory: 'mocktails',
  },
  {
    id: 'velvet-oat-matcha',
    kicker: 'Illustrative · Specialty Matcha',
    name: 'Velvet Oat Matcha',
    description:
      'Hand-whisked ceremonial green tea poured gently over chilled oat milk and a whisper of vanilla.',
    accentTone: 'sage',
    imageUrl: ZOEBREW_IMAGES.velvetOatMatchaPour,
    imageAlt: 'Illustrative Velvet Oat Matcha layered green tea',
    linkedCategory: 'matcha',
  },
  {
    id: 'copper-crema-cold-brew',
    kicker: 'Illustrative · Creative Coffee',
    name: 'Copper Crema Cold Brew',
    description:
      'Slow-steeped single-origin cold brew crowned with silky cardamom-kissed microfoam.',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.copperCremaColdBrew,
    imageAlt: 'Illustrative Copper Crema Cold Brew',
    linkedCategory: 'coffee',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'copper-crema-cold-brew',
    category: 'coffee',
    categoryLabel: 'Creative Coffee',
    name: 'Copper Crema Cold Brew',
    price: 5.75,
    description:
      '18-hour single-origin cold brew crowned with cardamom-kissed oat microfoam and raw turbinado.',
    serving: '16 oz · Iced',
    dietary: 'Vegan · Nut-Free',
    dietaryTone: 'primary',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.copperCremaColdBrew,
    imageAlt: 'Copper Crema Cold Brew topped with cardamom oat microfoam',
    caffeine: 'High Caffeine',
    notes: ['Single-origin coffee', 'Green cardamom', 'Oat microfoam', 'Raw turbinado sugar'],
  },
  {
    id: 'honey-lavender-flat-white',
    category: 'coffee',
    categoryLabel: 'Creative Coffee',
    name: 'Honey Lavender Flat White',
    price: 6.0,
    description:
      'Double ristretto espresso folded into velvety steamed milk with wildflower honey and culinary lavender.',
    serving: '12 oz · Hot or Iced',
    dietary: 'Contains Dairy · GF',
    dietaryTone: 'primary',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.honeyLavenderFlatWhite,
    imageAlt: 'Honey Lavender Flat White with latte art and culinary lavender',
    caffeine: 'Medium Caffeine',
    notes: ['Double ristretto', 'Steamed whole milk', 'Wildflower honey', 'Culinary lavender'],
  },
  {
    id: 'velvet-oat-matcha',
    category: 'matcha',
    categoryLabel: 'Tea & Matcha',
    name: 'Velvet Oat Matcha',
    price: 6.25,
    description:
      'First-harvest Uji ceremonial matcha hand-whisked with bamboo chasen over oat milk and Madagascar vanilla.',
    serving: '16 oz · Hot or Iced',
    dietary: 'Vegan · Soy-Free',
    dietaryTone: 'primary',
    accentTone: 'sage',
    imageUrl: ZOEBREW_IMAGES.catMatcha,
    imageAlt: 'Velvet Oat Matcha beside a bamboo chasen whisk',
    caffeine: 'Medium Caffeine',
    notes: ['Uji ceremonial matcha', 'Barista oat milk', 'Madagascar vanilla bean', 'Filtered spring water'],
  },
  {
    id: 'yuzu-blossom-green-tea',
    category: 'matcha',
    categoryLabel: 'Tea & Matcha',
    name: 'Yuzu Blossom Green Tea',
    price: 5.5,
    description:
      'Cold-brewed sencha green tea layered with bright Japanese yuzu juice, white peach nectar, and fresh mint.',
    serving: '16 oz · Iced',
    dietary: 'Vegan · Low Sugar',
    dietaryTone: 'primary',
    accentTone: 'sage',
    imageUrl: ZOEBREW_IMAGES.yuzuBlossomGreenTea,
    imageAlt: 'Yuzu Blossom Green Tea layered with yuzu citrus and fresh mint',
    caffeine: 'Light Caffeine',
    notes: ['Cold-brewed sencha', 'Japanese yuzu juice', 'White peach nectar', 'Fresh garden mint'],
  },
  {
    id: 'brown-sugar-tiger-boba',
    category: 'boba',
    categoryLabel: 'Boba Tea',
    name: 'Brown Sugar Tiger Boba',
    price: 6.5,
    description:
      'Warm Okinawa brown sugar tapioca pearls swirled with roasted oolong milk tea and torched cream cap.',
    serving: '16 oz · Iced',
    dietary: 'Contains Dairy',
    dietaryTone: 'primary',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.catBoba,
    imageAlt: 'Brown Sugar Tiger Boba with caramelized tapioca pearls',
    caffeine: 'Medium Caffeine',
    notes: ['Okinawa brown sugar', 'Tapioca pearls', 'Roasted oolong tea', 'Torched cream cap'],
  },
  {
    id: 'lychee-rose-popping-boba',
    category: 'boba',
    categoryLabel: 'Boba Tea',
    name: 'Lychee Rose Popping Boba',
    price: 6.25,
    description:
      'Chilled jasmine green tea shaken with white lychee puree, rosewater mist, and juicy lychee popping pearls.',
    serving: '16 oz · Iced',
    dietary: 'Vegan · Dairy-Free',
    dietaryTone: 'primary',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.lycheeRosePoppingBoba,
    imageAlt: 'Lychee Rose Popping Boba with pearlescent lychee pearls and rose petals',
    caffeine: 'Light Caffeine',
    notes: ['Jasmine green tea', 'White lychee puree', 'Rosewater mist', 'Lychee popping pearls'],
  },
  {
    id: 'orchard-berry-kombucha',
    category: 'kombucha',
    categoryLabel: 'Kombucha',
    name: 'Orchard Berry Kombucha',
    price: 5.75,
    description:
      'Small-batch fermented black tea cultured with crushed blackberry, tart raspberry, and fresh ginger root.',
    serving: '16 oz · Sparkling',
    dietary: 'Vegan · Live Cultures',
    dietaryTone: 'primary',
    accentTone: 'rose',
    imageUrl: ZOEBREW_IMAGES.catKombucha,
    imageAlt: 'Orchard Berry Kombucha with fresh blackberries, raspberries, and mint',
    caffeine: 'Trace Caffeine',
    notes: ['Cultured black tea', 'Crushed blackberry', 'Tart raspberry', 'Fresh ginger root'],
  },
  {
    id: 'meyer-lemon-thyme-booch',
    category: 'kombucha',
    categoryLabel: 'Kombucha',
    name: 'Meyer Lemon & Thyme Booch',
    price: 5.75,
    description:
      'Crisp green-tea kombucha infused with cold-pressed Meyer lemon, garden thyme, and raw blue agave.',
    serving: '16 oz · Sparkling',
    dietary: 'Vegan · Gluten-Free',
    dietaryTone: 'primary',
    accentTone: 'rose',
    imageUrl: ZOEBREW_IMAGES.meyerLemonThymeBooch,
    imageAlt: 'Meyer Lemon and Thyme Kombucha with lemon slices and thyme sprigs',
    caffeine: 'Trace Caffeine',
    notes: ['Green-tea kombucha', 'Meyer lemon juice', 'Garden thyme sprig', 'Raw blue agave'],
  },
  {
    id: 'golden-mango-passionfruit',
    category: 'smoothies',
    categoryLabel: 'Smoothies',
    name: 'Golden Mango & Passionfruit',
    price: 7.25,
    description:
      'Alphonso mango, tart passionfruit pulp, coconut cream, fresh turmeric root, and lime zest blended smooth.',
    serving: '16 oz · Blended',
    dietary: 'Vegan · Dairy-Free',
    dietaryTone: 'primary',
    accentTone: 'citrus',
    imageUrl: ZOEBREW_IMAGES.goldenMangoSmoothie,
    imageAlt: 'Golden Mango and Passionfruit Smoothie garnished with fresh mango and mint',
    caffeine: 'Caffeine-Free',
    notes: ['Alphonso mango', 'Passionfruit pulp', 'Coconut cream', 'Fresh turmeric & lime'],
  },
  {
    id: 'wild-berry-hibiscus-cloud',
    category: 'smoothies',
    categoryLabel: 'Smoothies',
    name: 'Wild Berry & Hibiscus Cloud',
    price: 7.25,
    description:
      'Organic blueberries, strawberries, banana, steeped hibiscus tea, and whipped Greek yogurt swirl.',
    serving: '16 oz · Blended',
    dietary: 'Contains Dairy · GF',
    dietaryTone: 'primary',
    accentTone: 'citrus',
    imageUrl: ZOEBREW_IMAGES.wildBerrySmoothie,
    imageAlt: 'Wild Berry and Hibiscus Cloud Smoothie topped with fresh berries',
    caffeine: 'Caffeine-Free',
    notes: ['Organic blueberries', 'Ripe strawberries', 'Hibiscus infusion', 'Whipped Greek yogurt'],
  },
  {
    id: 'garden-rose-cardamom-mist',
    category: 'botanical',
    categoryLabel: 'Botanical',
    name: 'Garden Rose & Cardamom Mist',
    price: 6.0,
    description:
      'Chilled Damascus rosewater, crushed green cardamom, butterfly pea flower tea, and sparkling spring water.',
    serving: '16 oz · Iced',
    dietary: 'Vegan · Caffeine-Free',
    dietaryTone: 'primary',
    accentTone: 'lavender',
    imageUrl: ZOEBREW_IMAGES.gardenRoseCardamomMist,
    imageAlt: 'Garden Rose and Cardamom Mist layered in violet butterfly pea tea and blush rosewater with green cardamom pods',
    caffeine: 'Caffeine-Free',
    notes: ['Damascus rosewater', 'Green cardamom', 'Butterfly pea flower', 'Sparkling spring water'],
  },
  {
    id: 'elderflower-mint-infusion',
    category: 'botanical',
    categoryLabel: 'Botanical',
    name: 'Elderflower & Mint Infusion',
    price: 5.75,
    description:
      'Crisp elderflower cordial steeped with muddled garden mint, cucumber ribbon, and silver-needle white tea.',
    serving: '16 oz · Iced',
    dietary: 'Vegan · Low Caffeine',
    dietaryTone: 'primary',
    accentTone: 'lavender',
    imageUrl: ZOEBREW_IMAGES.elderflowerMintInfusion,
    imageAlt: 'Elderflower and Mint Infusion with cucumber ribbon and white elderflowers',
    caffeine: 'Low Caffeine',
    notes: ['Elderflower cordial', 'Muddled garden mint', 'Cucumber ribbon', 'Silver-needle white tea'],
  },
  {
    id: 'strawberry-basil-lemonade',
    category: 'refreshers',
    categoryLabel: 'Refreshers',
    name: 'Strawberry Basil Lemonade',
    price: 5.25,
    description:
      'Fresh-pressed Eureka lemon juice shaken with macerated strawberries, sweet garden basil, and cane sugar.',
    serving: '16 oz · Still or Sparkling',
    dietary: 'Vegan · Caffeine-Free',
    dietaryTone: 'primary',
    accentTone: 'secondary',
    imageUrl: ZOEBREW_IMAGES.catRefreshers,
    imageAlt: 'Strawberry Basil Lemonade garnished with fresh lemon wheel and strawberries',
    caffeine: 'Caffeine-Free',
    notes: ['Eureka lemon juice', 'Macerated strawberries', 'Sweet garden basil', 'Unrefined cane sugar'],
  },
  {
    id: 'blood-orange-rosemary-fizz',
    category: 'refreshers',
    categoryLabel: 'Refreshers',
    name: 'Blood Orange & Rosemary Fizz',
    price: 5.5,
    description:
      'Cold-pressed Sicilian blood orange, charred rosemary sprig, and crisp mineral fizz over pebble ice.',
    serving: '16 oz · Sparkling',
    dietary: 'Vegan · Caffeine-Free',
    dietaryTone: 'primary',
    accentTone: 'secondary',
    imageUrl: ZOEBREW_IMAGES.bloodOrangeRosemaryFizz,
    imageAlt: 'Blood Orange and Rosemary Fizz sparkling over pebble ice',
    caffeine: 'Caffeine-Free',
    notes: ['Sicilian blood orange', 'Charred rosemary', 'Mineral soda', 'Pebble ice'],
  },
  {
    id: 'hibiscus-coastal-spritz-menu',
    category: 'mocktails',
    categoryLabel: '100% Non-Alcoholic · Mocktail',
    name: 'Hibiscus Coastal Spritz',
    price: 7.5,
    description:
      'Sun-steeped hibiscus petals, zero-proof botanical distillate, pink grapefruit, and sea-salt rim.',
    serving: '12 oz · Zero-Proof',
    dietary: 'Vegan · Caffeine-Free',
    dietaryTone: 'secondary',
    accentTone: 'rose',
    imageUrl: ZOEBREW_IMAGES.hibiscusCoastalSpritz,
    imageAlt: 'Hibiscus Coastal Spritz in crystal coupe with pink grapefruit twist',
    caffeine: 'Caffeine-Free · Zero-Proof',
    notes: ['Sun-steeped hibiscus', 'Botanical distillate', 'Pink grapefruit', 'Flaky sea-salt rim'],
  },
  {
    id: 'smoked-pineapple-mule',
    category: 'mocktails',
    categoryLabel: '100% Non-Alcoholic · Mocktail',
    name: 'Smoked Pineapple Mule',
    price: 7.75,
    description:
      'Charred pineapple juice, house-brewed ginger beer, fresh lime, and muddled jalapeño over crushed ice.',
    serving: '12 oz · Zero-Proof',
    dietary: 'Vegan · Caffeine-Free',
    dietaryTone: 'secondary',
    accentTone: 'rose',
    imageUrl: ZOEBREW_IMAGES.smokedPineappleMule,
    imageAlt: 'Smoked Pineapple Mule in a hammered copper mug over crushed ice with charred pineapple, fresh lime, and sliced jalapeño',
    caffeine: 'Caffeine-Free · Zero-Proof',
    notes: ['Charred pineapple juice', 'House ginger beer', 'Fresh lime juice', 'Muddled jalapeño'],
  },
  {
    id: 'matcha-black-sesame-croissant',
    category: 'food',
    categoryLabel: 'Pastries & Bites',
    name: 'Matcha Black Sesame Croissant',
    price: 5.25,
    description:
      'Twice-baked French butter croissant filled with Uji matcha frangipane and toasted black sesame glaze.',
    serving: 'Baked Daily',
    dietary: 'Wheat, Dairy, Sesame',
    dietaryTone: 'primary',
    accentTone: 'gold',
    imageUrl: ZOEBREW_IMAGES.matchaSesameCroissant,
    imageAlt: 'Flaky twice-baked butter croissant drizzled with emerald Uji matcha glaze and toasted black sesame seeds',
    notes: ['French cultured butter', 'Uji matcha frangipane', 'Black sesame glaze'],
  },
  {
    id: 'rose-pistachio-macarons',
    category: 'food',
    categoryLabel: 'Pastries & Bites',
    name: 'Rose & Pistachio Macarons',
    price: 6.5,
    description:
      'Three almond-meringue shells filled with Damascus rose buttercream and crushed Bronte pistachios.',
    serving: '3 Pieces · GF',
    dietary: 'Tree Nuts, Dairy, Eggs',
    dietaryTone: 'primary',
    accentTone: 'gold',
    imageUrl: ZOEBREW_IMAGES.rosePistachioMacarons,
    imageAlt: 'Three blush Damascus rose and pale pistachio French macarons garnished with crushed pistachios and dried rose petals',
    notes: ['Almond-meringue shells', 'Damascus rose buttercream', 'Crushed Bronte pistachios'],
  },
];

export const SIGNATURE_CREATIONS: SignatureCreation[] = [
  {
    id: 'sig-copper-crema',
    kicker: 'Specialty Coffee · Illustrative',
    name: 'Copper Crema Cold Brew',
    description: 'Single-origin cold brew layered with velvety spice foam and toasted citrus aroma.',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.copperCremaColdBrew,
    imageAlt: 'Copper Crema Cold Brew',
    linkedCategory: 'coffee',
  },
  {
    id: 'sig-velvet-oat-matcha',
    kicker: 'Signature Matcha · Illustrative',
    name: 'Velvet Oat Matcha',
    description: 'Ceremonial green tea whisked to order over chilled botanical milk with bright fruit notes.',
    accentTone: 'sage',
    imageUrl: ZOEBREW_IMAGES.velvetOatMatchaPour,
    imageAlt: 'Velvet Oat Matcha',
    linkedCategory: 'matcha',
  },
  {
    id: 'sig-amber-pearl',
    kicker: 'Unique Boba · Illustrative',
    name: 'Amber Pearl Milk Tea',
    description: 'Warm caramelized tapioca pearls swirled with roasted oolong tea and creamy oat milk.',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.amberPearlMilkTea,
    imageAlt: 'Caramelized Brown Sugar Boba',
    linkedCategory: 'boba',
  },
  {
    id: 'sig-rose-jasmine',
    kicker: 'Floral & Botanical · Illustrative',
    name: 'Rose & Jasmine Infusion',
    description: 'Fragrant jasmine blossoms, rosewater, and rosemary steeped slowly for crisp clarity.',
    accentTone: 'lavender',
    imageUrl: ZOEBREW_IMAGES.catBotanical,
    imageAlt: 'Rose Hibiscus Garden Tea',
    linkedCategory: 'botanical',
  },
  {
    id: 'sig-sunlit-mango',
    kicker: 'Vibrant Smoothie · Illustrative',
    name: 'Sunlit Mango & Berry',
    description: 'Layered tropical mango, tart wild berries, and bright citrus zest blended smooth.',
    accentTone: 'citrus',
    imageUrl: ZOEBREW_IMAGES.catSmoothies,
    imageAlt: 'Sunlit Mango Berry Smoothie',
    linkedCategory: 'smoothies',
  },
  {
    id: 'sig-coastal-jasmine',
    kicker: '100% Non-Alcoholic Mocktail · Illustrative',
    name: 'Coastal Jasmine Coupe',
    description: 'Botanical distillate, sparkling citrus tonic, and edible blossom garnish—zero alcohol.',
    accentTone: 'rose',
    imageUrl: ZOEBREW_IMAGES.catMocktails,
    imageAlt: 'Coastal Jasmine Zero-Proof Coupe',
    linkedCategory: 'mocktails',
  },
];

export const SEASONAL_COLLECTIONS: SeasonalCollection[] = [
  {
    id: 'spring',
    season: 'Spring',
    title: 'Spring Flowers',
    description: 'Elderflower, jasmine, rosewater, and bright garden herbs.',
    featuredNotes: 'Try Botanical Infusions',
    containerClass: 'bg-rose-container text-on-rose-container',
  },
  {
    id: 'summer',
    season: 'Summer',
    title: 'Summer Fruits',
    description: 'Sun-ripened mango, strawberry citrus coolers, and sparkling teas.',
    featuredNotes: 'Try Refreshers & Smoothies',
    containerClass: 'bg-citrus-container text-on-citrus-container',
  },
  {
    id: 'autumn',
    season: 'Autumn',
    title: 'Autumn Flavors',
    description: 'Warming cardamom, roasted oolong, orchard pear, and spiced lattes.',
    featuredNotes: 'Try Creative Coffee & Boba',
    containerClass: 'bg-copper-container text-on-copper-container',
  },
  {
    id: 'winter',
    season: 'Winter',
    title: 'Winter Specialties',
    description: 'Velvety mochas, rosemary cranberry spritzes, and celebratory mocktails.',
    featuredNotes: 'Try Zero-Proof Mocktails',
    containerClass: 'bg-secondary-container text-on-secondary-container',
  },
];
