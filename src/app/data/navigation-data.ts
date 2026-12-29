import {ACADEMY_IMAGES} from './academy-data';
import {BLOG_ARTICLES} from './blog-data';
import {MENU_FILTERS, MENU_ITEMS, MenuCategoryId, ZOEBREW_IMAGES} from './zoebrew-data';
import {RECIPE_CATEGORIES, SIGNATURE_RECIPES} from './signature-recipes-data';
import {AUTONOMOUS_HERO_IMAGE} from './autonomous-cafe-data';
import {TECHNOLOGY_IMAGES} from './technology-data';

export type MegaMenuId = 'menu' | 'creations' | 'mixology' | 'story' | 'visit';

export interface BreadcrumbItem {
  readonly label: string;
  readonly path?: string;
  readonly queryParams?: Readonly<Record<string, string>>;
}

export interface NavItemLink {
  readonly label: string;
  readonly description: string;
  readonly path: string;
  readonly queryParams?: Readonly<Record<string, string>>;
  readonly icon: string;
  readonly meta?: string;
}

export interface MenuCategoryNavItem extends NavItemLink {
  readonly id: MenuCategoryId;
  readonly count: number;
}

export interface MegaMenuSpotlight {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly path: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
}

export interface FooterSitemapColumn {
  readonly heading: string;
  readonly links: readonly {
    readonly label: string;
    readonly path: string;
    readonly queryParams?: Readonly<Record<string, string>>;
  }[];
}

const MENU_CATEGORY_META: Readonly<
  Record<Exclude<MenuCategoryId, 'all'>, {description: string; icon: string}>
> = {
  coffee: {
    description: 'Single-origin espresso, velvet lattes, cold brew & seasonal signatures',
    icon: 'coffee',
  },
  matcha: {
    description: 'Stone-milled Uji ceremonial matcha, hojicha & cold-steeped green teas',
    icon: 'eco',
  },
  boba: {
    description: 'Brown sugar pearls, fruit teas, cheese foam & customizable builds',
    icon: 'bubble_chart',
  },
  kombucha: {
    description: 'Crisp fermented botanical teas & fruit-infused sparkling pours',
    icon: 'local_drink',
  },
  smoothies: {
    description: 'Whole tropical fruits, jewel berries, greens & velvety nut blends',
    icon: 'blender',
  },
  botanical: {
    description: 'Steeped petals, culinary hydrosols, fresh herbs & citrus infusions',
    icon: 'local_florist',
  },
  refreshers: {
    description: 'Hand-pressed Meyer lemonades, citrus limeades & botanical sparklers',
    icon: 'water_drop',
  },
  mocktails: {
    description: 'Zero-proof botanical spritzes, sours, mules & evening coupes',
    icon: 'local_bar',
  },
  food: {
    description: 'Laminated pastries, floral macarons & light café accompaniments',
    icon: 'bakery_dining',
  },
};

function countItemsInCategory(id: MenuCategoryId): number {
  if (id === 'all') {
    return MENU_ITEMS.length;
  }
  return MENU_ITEMS.filter((item) => item.category === id).length;
}

export const MENU_CATEGORY_NAV_ITEMS: readonly MenuCategoryNavItem[] = MENU_FILTERS.map((f) => {
  if (f.id === 'all') {
    return {
      id: 'all',
      label: f.label,
      description: 'Browse every handcrafted non-alcoholic drink & pastry',
      path: '/menu',
      icon: 'restaurant_menu',
      count: countItemsInCategory('all'),
      meta: `${countItemsInCategory('all')} items`,
    };
  }
  const meta = MENU_CATEGORY_META[f.id];
  const count = countItemsInCategory(f.id);
  return {
    id: f.id,
    label: f.label,
    description: meta.description,
    path: `/menu/${f.id}`,
    icon: meta.icon,
    count,
    meta: `${count} items`,
  };
});

export const MENU_ONLY_CATEGORIES: readonly MenuCategoryNavItem[] = MENU_CATEGORY_NAV_ITEMS.filter(
  (item) => item.id !== 'all',
);

export const CREATIONS_PRIMARY_LINKS: readonly NavItemLink[] = [
  {
    label: 'Signature Creations',
    description: 'Layered botanical pours, zero-proof mixology & seasonal calendar',
    path: '/signature-creations',
    icon: 'auto_awesome',
    meta: 'Showcase',
  },
  {
    label: '100 Signature Recipes',
    description: 'Measured single-serving prototypes across 10 beverage & pastry disciplines',
    path: '/signature-creations/recipes',
    icon: 'menu_book',
    meta: `${SIGNATURE_RECIPES.length} recipes`,
  },
];

export const CREATIONS_COLLECTION_LINKS: readonly NavItemLink[] = RECIPE_CATEGORIES.slice(0, 6).map(
  (cat) => ({
    label: cat.title,
    description: cat.tagline,
    path: '/signature-creations/recipes',
    queryParams: {category: cat.id},
    icon: cat.icon,
    meta: `${cat.numberLabel} · 10 recipes`,
  }),
);

export const MIXOLOGY_PRIMARY_LINKS: readonly NavItemLink[] = [
  {
    label: 'ZoeBrew Academy',
    description: '10 category masterclasses, craft foundations & visual technique atlas',
    path: '/our-story/academy',
    icon: 'school',
    meta: '10 masterclasses',
  },
  {
    label: 'Sensory Lab & QC',
    description: 'Interactive 8-dimension tasting scorecard, 30-day roadmap & daily QC',
    path: '/our-story/academy/sensory-lab',
    icon: 'analytics',
    meta: 'Interactive Lab',
  },
  {
    label: 'Craft Glossary & Sources',
    description: 'Searchable beverage terminology & 16 verified academic and FDA references',
    path: '/our-story/academy/glossary',
    icon: 'library_books',
    meta: 'Reference',
  },
  {
    label: 'ZoeBrew Blog',
    description: 'In-depth craft essays, botanical heritage, fermentation science & pairings',
    path: '/our-story/blog',
    icon: 'article',
    meta: `${BLOG_ARTICLES.length} stories`,
  },
];

export const TECHNOLOGY_PRIMARY_LINKS: readonly NavItemLink[] = [
  {
    label: 'Pavilion Blueprint',
    description: 'Executive systems architecture, 4 structural realities & 13-platform benchmark',
    path: '/technology',
    icon: 'architecture',
    meta: 'Technology',
  },
  {
    label: '5-Station Hardware',
    description: 'Linear magnetic puck spine, dual-milk espresso, matcha, boba, smoothies & 580 lb ice core',
    path: '/technology/architecture',
    icon: 'precision_manufacturing',
    meta: 'Food Engineering',
  },
  {
    label: 'Platform & Fleet IoT',
    description: '5-drink thermal synchronization, Jetson Orin NX Vision QA, thermal lockers & Greengrass v2',
    path: '/technology/platform',
    icon: 'hub',
    meta: 'Edge AI & IoT',
  },
  {
    label: 'Safety, Hygiene & MEP',
    description: '2:00 AM automated CIP/SIP, 2027 UL/NSF/FDA compliance, 4-zone design & 400-cup cold chain',
    path: '/technology/safety-mep',
    icon: 'verified_user',
    meta: 'Compliance',
  },
  {
    label: 'Economics & Rollout',
    description: 'Interactive route-density EBITDA simulator, 13-subsystem BOM, 5 venue P&Ls & Core-3 rollout',
    path: '/technology/economics',
    icon: 'query_stats',
    meta: 'CapEx & ROI',
  },
  {
    label: 'Interactive Infographic',
    description: 'Visual pavilion canvas with walk-up parallel simulator, 9 live charts & 3D WebGL EBITDA surface',
    path: '/technology/infographic',
    icon: 'insights',
    meta: 'Charts & 3D',
  },
];

export const STORY_PRIMARY_LINKS: readonly NavItemLink[] = [
  {
    label: 'Our Story',
    description: 'The ZOE + BREW philosophy, founding mission, and beverage house vision',
    path: '/our-story',
    icon: 'auto_stories',
    meta: 'Heritage',
  },
  ...TECHNOLOGY_PRIMARY_LINKS,
];

export const VISIT_PRIMARY_LINKS: readonly NavItemLink[] = [
  {
    label: 'Flagship Café',
    description: 'Sunlit modern beverage house, tasting bar & warm hospitality lounge',
    path: '/visit-us/cafe',
    icon: 'storefront',
    meta: 'In-Person Bar',
  },
  {
    label: 'Walk-Up Kiosk',
    description: 'Cashierless self-service automated beverage kiosk with live craft view',
    path: '/visit-us/walk-up',
    icon: 'touch_app',
    meta: 'Self-Service',
  },
  {
    label: '24/7 Drive-Through',
    description: 'Compact round-the-clock drive-through destination built for speed & craft',
    path: '/visit-us/kiosk',
    icon: 'directions_car',
    meta: '24/7 Drive-Thru',
  },
  {
    label: 'Autonomous 24/7 Café',
    description: 'Complete automated café architecture, formats, AI brain & rollout roadmap',
    path: '/visit-us/autonomous-cafe',
    icon: 'smart_toy',
    meta: 'Future Formats',
  },
  {
    label: 'Contact Us',
    description: 'Guest questions, flagship updates, press & automated pavilion partnerships',
    path: '/contact',
    icon: 'mail',
    meta: 'Connect',
  },
];

export const MEGA_MENU_SPOTLIGHTS: Readonly<Record<MegaMenuId, MegaMenuSpotlight>> = {
  menu: {
    eyebrow: 'Featured Beverage Dossier',
    title: 'Iced Coconut Cloud Matcha',
    description:
      'Stone-milled Uji ceremonial matcha poured over chilled organic coconut water with whipped vanilla cream.',
    ctaLabel: 'Open Beverage Dossier',
    path: '/menu/item/iced-coconut-cloud-matcha',
    imageUrl: ZOEBREW_IMAGES.velvetOatMatchaPour,
    imageAlt: 'Layered iced coconut cloud matcha pour in clear fluted glass',
  },
  creations: {
    eyebrow: 'Recipe Prototype 01.01',
    title: 'Signature Artisanal Café Mocha',
    description:
      'Measured single-serving espresso, single-origin dark cacao ganache, and velvety microfoam with pairing notes.',
    ctaLabel: 'Open Full Recipe',
    path: '/signature-creations/recipes/01.01',
    imageUrl: ZOEBREW_IMAGES.artisanLatteMocha,
    imageAlt: 'Signature artisanal mocha with microfoam tulip art',
  },
  mixology: {
    eyebrow: 'ZoeBrew Academy · 10 Masterclasses',
    title: 'Master the Craft Behind Every Cup',
    description:
      'Open-book beverage curriculum covering espresso extraction, ceremonial matcha, sensory calibration, and zero-proof mixology.',
    ctaLabel: 'Enter ZoeBrew Academy',
    path: '/our-story/academy',
    imageUrl: ACADEMY_IMAGES.heroBaristaCraft,
    imageAlt: 'ZoeBrew craftsperson preparing botanical beverages at the sunlit tasting bar',
  },
  story: {
    eyebrow: 'Technology · Systems Blueprint',
    title: 'ZoeBrew Automated Café Pavilion',
    description:
      '5.61 m² washdown 5-station pavilion delivering 120–150 mixed drinks/hr with 18.0-month scale payback.',
    ctaLabel: 'Open Pavilion Blueprint',
    path: '/technology',
    imageUrl: TECHNOLOGY_IMAGES.pavilionHero,
    imageAlt: 'ZoeBrew Automated Café Pavilion with fluted oak slats, forest green brass canopy, and 12 thermal pickup cubbies',
  },
  visit: {
    eyebrow: 'Next-Generation Hospitality',
    title: 'The Fully Autonomous 24/7 Café',
    description:
      'Explore four architectural formats uniting artisanal beverage craft with precision robotics around the clock.',
    ctaLabel: 'Explore Architecture',
    path: '/visit-us/autonomous-cafe',
    imageUrl: AUTONOMOUS_HERO_IMAGE,
    imageAlt: 'Sunlit ZoeBrew autonomous 24/7 café interior',
  },
};

export const FOOTER_SITEMAP_COLUMNS: readonly FooterSitemapColumn[] = [
  {
    heading: 'Menu',
    links: [
      {label: 'All Offerings', path: '/menu'},
      {label: 'Specialty Coffee', path: '/menu/coffee'},
      {label: 'Tea & Matcha', path: '/menu/matcha'},
      {label: 'Boba Tea', path: '/menu/boba'},
      {label: 'Kombucha', path: '/menu/kombucha'},
      {label: 'Smoothies', path: '/menu/smoothies'},
      {label: 'Botanical Infusions', path: '/menu/botanical'},
      {label: 'Refreshers', path: '/menu/refreshers'},
      {label: 'Zero-Proof Mocktails', path: '/menu/mocktails'},
      {label: 'Pastries & Food', path: '/menu/food'},
    ],
  },
  {
    heading: 'Creations & Recipes',
    links: [
      {label: 'Signature Creations', path: '/signature-creations'},
      {label: '100 Signature Recipes', path: '/signature-creations/recipes'},
      {label: 'Creative Coffee Recipes', path: '/signature-creations/recipes', queryParams: {category: 'creative-coffee'}},
      {label: 'Matcha & Tea Recipes', path: '/signature-creations/recipes', queryParams: {category: 'matcha-green-tea'}},
      {label: 'Botanical & Floral Recipes', path: '/signature-creations/recipes', queryParams: {category: 'botanical-floral'}},
      {label: 'Zero-Proof Mocktail Recipes', path: '/signature-creations/recipes', queryParams: {category: 'mocktails'}},
      {label: 'Seasonal Releases', path: '/signature-creations/recipes', queryParams: {category: 'seasonal-creations'}},
    ],
  },
  {
    heading: 'Mixology',
    links: [
      {label: 'ZoeBrew Academy', path: '/our-story/academy'},
      {label: 'Masterclass 01 · Coffee', path: '/our-story/academy/masterclasses/creative-coffee'},
      {label: 'Masterclass 04 · Matcha', path: '/our-story/academy/masterclasses/matcha-green-tea'},
      {label: 'Masterclass 08 · Mocktails', path: '/our-story/academy/masterclasses/mocktails'},
      {label: 'Sensory Lab & QC', path: '/our-story/academy/sensory-lab'},
      {label: 'Glossary & Sources', path: '/our-story/academy/glossary'},
      {label: `ZoeBrew Blog (${BLOG_ARTICLES.length} Stories)`, path: '/our-story/blog'},
    ],
  },
  {
    heading: 'Our Story & Tech',
    links: [
      {label: 'Our Story', path: '/our-story'},
      {label: 'Pavilion Blueprint', path: '/technology'},
      {label: '5-Station Hardware', path: '/technology/architecture'},
      {label: 'Platform & Fleet IoT', path: '/technology/platform'},
      {label: 'Safety, Hygiene & MEP', path: '/technology/safety-mep'},
      {label: 'Economics & Rollout', path: '/technology/economics'},
      {label: 'Interactive Infographic', path: '/technology/infographic'},
    ],
  },
  {
    heading: 'Visit & Connect',
    links: [
      {label: 'Flagship Café', path: '/visit-us/cafe'},
      {label: 'Walk-Up Kiosk', path: '/visit-us/walk-up'},
      {label: '24/7 Drive-Through', path: '/visit-us/kiosk'},
      {label: 'Autonomous 24/7 Café', path: '/visit-us/autonomous-cafe'},
      {label: 'Contact & Partnerships', path: '/contact'},
    ],
  },
];
