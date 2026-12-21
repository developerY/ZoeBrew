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
  heroBeverages:
    'https://lh3.googleusercontent.com/aida/ALJJyrAcVByCzdn5m8EQBn1ugMHZZbaZxaBkX2kH-CwArE4_nwRv9uTrkr6C6D484uzEJlaI0ujvNAucSOT5ugckbWiSsMIJnb3lMOTC-pIpsKZ0blMQbovmojqibx4dNnURe0Q2QtERMrulCMvrzBEFDKDiZFYzhRYB1lhUuLsrvxsTZKdpxY3T0WHcqB8z3lAlbjZQqkZbke2CV6nCmGt5JyOeLBOvlhUNekZxc5bvnozRCrm61CsaOscU',
  catCoffee:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_BXyfRKkIHEB_lzYEsU4vdxFutfEov_Snqysc65YPIp9sb0JKswikK54fFg2rgNFCpRa-aKVRV9JudleTDonsXhjGGowZqKjWQysY4mNgCo5D_HyBx4vcS4vdt4SRiBalG5xCMFI2Pe9vMJdtYVRbf3qN2NDOqwaTuQyX3dgY-cCMilybYShByJsOTRvEzmSi7e2zlyFCxRDJ8maxCUX-Z0pSZQTqr1YqXs_HE-dvYEnjttI',
  catKombucha:
    'https://lh3.googleusercontent.com/aida/ALJJyrBr54Tx9GcMQ9d8-kc9Ms976m5235_Luu8fkB5FooIPrA6WDmd3xXgyc25cbsj6y0HfVckKeSMxfwyogBCw2xKTZAILPbqYfslGdq30Qzv4KztEUx1jFzzlj2kaScc1AN5s1H9xCUbRor-iteBq58eN2_xRipB5jSFlEeVhUFkyl2s49OlLm1njrNn3Sq2XchKRFoVvfNcGn1QCjnv7nrmLJ6VEBotw4E7my5D-iMUfkKMkxLTrbA',
  catBoba:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOpC5SXZvx9T-AKZ1dX60QPsDfINXZrFkthZxwVnF6kuP6tUrPWUMSJUVWAzDBarW-M4MmsaLRxOTvymc4ucZNkTBdwBxJ5dJW74TZ6VClHV2NO6lIlPdmwK4dWcNvnWaiQnsUxYgCoJmM1oSoJ81xSak9m8uxy4HWhAVZLyvLb3YtLLPpflNgpebmtGirLXYt0H6xdWW_GWom4cDaAx8xYr27euOsXV-Ef53bkupcNa0Q',
  catMatcha:
    'https://lh3.googleusercontent.com/aida/ALJJyrA161GxfaZuSvW8B1d-zL9Qw7tC_3Qegz54EA_jBFsNipBAVUHOOdK4dBIZMgu1B3UEcSBwxPu-eBfRRyS3FMuxulk7ewACatmJWgOPOjJd8-155D-MwQWSIcfijaLatqmhqj-lWvVJxiOiJZMhzsNlXHQvYdVAUJqn__ATSa-cOOXLTNWMh8MJS0O-Duw8mz7lRTdHklwFETCG-g6rL58FLg6h4dnRQcSqgDMVWcW7145BY9I',
  catSmoothies:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_MUYX7k7aIjTrpb2oYulgMG3gp2XqMyYaNJygbvgbSqfvvd3V7Hlv_ft3Nv2ANKZYo9WRVl8Cj0DgexQjvyClSd_u_X682d68SC01Xge0qeeDHxKThiV3WFQb92KMXtuMAsF9eKmIe-laIocFKZvRUd8vyrjhIaZF1LmBUmiJ0NPgPFNeNSXZjw8BaPQ3e0HfMiqdoItYB2szkANMgJtVLAgG6IXiYSiLHeCD3NO962phTaMHN08',
  catBotanical:
    'https://lh3.googleusercontent.com/aida/ALJJyrAFGMQP7OTVnezmWCSFGdT6jicCw3GIborp1P7NcHR9pNqySqroEnoxvG7qn7K29SplWs1Q9kwRuzqHXhlzZ__T-kyx1SOuuMzHKykjTT3WQkD7m5aaaCrF5WYzrmwEliyg1JJRif8DJy3cOAb-AidV21lPLiZBKNwYT_3jQOLmOaqRORm_dBUCB2INFnJXP82vV31A3xNKXC9ckndxy3HXbsCQmshDP9BIZKzBh3cfY3kAJUY8Vo-5',
  catRefreshers:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1UjZo-053TrrBueh629_OaF7p99CnCjcAwbMrDqLqF0anfOYQIac2ldA6jmDkvY99FN_Fi1jPMrk-48FXUVQEKfh6Vwfsn-I_nx0r5OW16ktA24ElVlEfKifd2wg6VtvSnqtQ4--UVsqB1sAV8PWSDfCqAG2HRowaPxwnZyvvwsrAg_jeTEVAdV69OQUrbGj6lC8SrjzH28R-V_-T7HbXWo7O_oQ5EHceniqZjxZqq1rU-UplgV2vBw',
  catMocktails:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzv-ksxo-_4FGLCXkNPs1uVOzQnfkCIucVkhQalmtWPezmSObMTuMpnKu3dimXsKqKHD8caoIz7vLskJ0I08R2DVk7vZ5NAOMHhpXZZGI7FqdNwfJIDrFUFKQg58CBq0tXLUhsimGtsyiBw4JmncARtAoYMbc85BF8LcyyjHQVTcliwVqfL8NHZ2TgXWQ0U7QC3b1btxz8vFILz91j_mp8LF_ooFAcyTJwL6AnYG8v-Wckwl_H5dc',
  catPastries:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrYHFahSkJwqvhFl9I9aLmSIYRbwPnuR1N5Lx1n-plGiKr1avneF2zVvfExEY5JrC9O0Mk5OTcYQS-6cefz1pFqDaanCIlXymcqbMjtQS-GWhrlV5qQhqEOrPNssRKYLVWThAHVHOjhTvgH64TbhOgMe1WiSatUFeHjnfE0mpJ_zlW22HoAAOB-g-k0KXZluINDx8Atciq-Tg_xX4mkOzT3iEv2_aCGPb6Q1QDg3GyAvxpgNYG7w',
  storyCraft:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTB9aSfaU_E7O2xGTAauVxf6igDodsZ0TmoTh-vu0P5EPugDWRMsDFluv1fkEVK_wAO16FVP-_KK38Nvl94O_ovGq0qTHoahar9-yfv2HHVxX7EgxKcTVtLFgHhXn6a_fYN171H5752sS6bUe3Y1HP1a-JkH_Tzn7Rqm2CBDiQHKGz7AlRD2P5F8z0otU_YXYZTGj-ekPgYtSl0MVrKT0a_BDGtYavfDZH5uoORU3Rys043TCA',
  seasonalFloral:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2uQig_3-0JnglYwMYEP73vx3iMbwa-VvDVRnnZuSWX6OrJF8TfbEuXTqWtVunSG2uKZGvDRfkTHOVI0CT2LG0HYJZd9wKXogBQUx2x4hFRDl1jo0PN1eLUtvA7TQ8Xs3OYPRrGgsFiYU-nbvZMZEXYk4tqsPVtSyGjB8T9gUImMR2ZLLuaaEr7Oet8UEiO6Pc1H_rj_PNsbBYyXpHDsHz9GsGDa3Lq-i7B4A0y2q3aJF5WcKnJG5hqhY',
  visitInterior:
    'https://lh3.googleusercontent.com/aida/ALJJyrA1KAm7BXypDhWgmJZdH-2mca8_dnWpwbr03toPYT49woos-7JtcHHLrqcpFd7NvGIBAPXbWkNM8MYsorph4VXSR0VPiY3MGkhVpaQ4TDyix_i6pHttAAWsuCN0m61hOMQG3k9iNj67cyO_96yori7BmocCpjCZvhfxT9zBtBmZvhau0B0JrXbAYKN6EbZninr-MbNCfaGSdfbCcQDSsEPB_Dr03vUb-KWa606fkvv8uXHnjO9xOzDJqQ',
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
    imageUrl: ZOEBREW_IMAGES.catBotanical,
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
    imageUrl: ZOEBREW_IMAGES.catMatcha,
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
    imageUrl: ZOEBREW_IMAGES.catCoffee,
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
    imageUrl: ZOEBREW_IMAGES.catCoffee,
    imageAlt: 'Copper Crema Cold Brew',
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
    imageUrl: ZOEBREW_IMAGES.catCoffee,
    imageAlt: 'Honey Lavender Flat White',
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
    imageAlt: 'Velvet Oat Matcha',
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
    imageUrl: ZOEBREW_IMAGES.catMatcha,
    imageAlt: 'Yuzu Blossom Green Tea',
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
    imageAlt: 'Brown Sugar Tiger Boba',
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
    imageUrl: ZOEBREW_IMAGES.catBoba,
    imageAlt: 'Lychee Rose Popping Boba',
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
    imageAlt: 'Orchard Berry Kombucha',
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
    imageUrl: ZOEBREW_IMAGES.catKombucha,
    imageAlt: 'Meyer Lemon and Thyme Kombucha',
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
    imageUrl: ZOEBREW_IMAGES.catSmoothies,
    imageAlt: 'Golden Mango and Passionfruit Smoothie',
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
    imageUrl: ZOEBREW_IMAGES.catSmoothies,
    imageAlt: 'Wild Berry and Hibiscus Cloud Smoothie',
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
    imageUrl: ZOEBREW_IMAGES.catBotanical,
    imageAlt: 'Garden Rose and Cardamom Mist',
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
    imageUrl: ZOEBREW_IMAGES.catBotanical,
    imageAlt: 'Elderflower and Mint Infusion',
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
    imageAlt: 'Strawberry Basil Lemonade',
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
    imageUrl: ZOEBREW_IMAGES.catRefreshers,
    imageAlt: 'Blood Orange and Rosemary Fizz',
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
    imageUrl: ZOEBREW_IMAGES.catMocktails,
    imageAlt: 'Hibiscus Coastal Spritz',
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
    imageUrl: ZOEBREW_IMAGES.catMocktails,
    imageAlt: 'Smoked Pineapple Mule',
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
    imageUrl: ZOEBREW_IMAGES.catPastries,
    imageAlt: 'Matcha and Black Sesame Croissant',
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
    imageUrl: ZOEBREW_IMAGES.catPastries,
    imageAlt: 'Rosewater and Pistachio Macaron Trio',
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
    imageUrl: ZOEBREW_IMAGES.catCoffee,
    imageAlt: 'Copper Crema Cold Brew',
    linkedCategory: 'coffee',
  },
  {
    id: 'sig-velvet-oat-matcha',
    kicker: 'Signature Matcha · Illustrative',
    name: 'Velvet Oat Matcha',
    description: 'Ceremonial green tea whisked to order over chilled botanical milk with bright fruit notes.',
    accentTone: 'sage',
    imageUrl: ZOEBREW_IMAGES.catMatcha,
    imageAlt: 'Velvet Oat Matcha',
    linkedCategory: 'matcha',
  },
  {
    id: 'sig-amber-pearl',
    kicker: 'Unique Boba · Illustrative',
    name: 'Amber Pearl Milk Tea',
    description: 'Warm caramelized tapioca pearls swirled with roasted oolong tea and creamy oat milk.',
    accentTone: 'copper',
    imageUrl: ZOEBREW_IMAGES.catBoba,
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
