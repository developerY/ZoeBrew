export type OrderingChannelId = 'app' | 'kiosk';

export type ProductionCategoryId =
  | 'coffee'
  | 'boba-tea'
  | 'matcha'
  | 'smoothies'
  | 'kombucha-refreshers'
  | 'mocktails';

export type KioskFormatId = 'express' | 'full' | 'flagship';

export interface JourneyStep {
  number: string;
  title: string;
  detail: string;
}

export interface OrderingChannel {
  id: OrderingChannelId;
  label: string;
  optionLabel: string;
  headline: string;
  summary: string;
  highlightNote: string;
  steps: JourneyStep[];
}

export interface ProductionCategory {
  id: ProductionCategoryId;
  label: string;
  headline: string;
  summary: string;
  equipment: string[];
  automationBalance: string;
}

export interface KioskFormat {
  id: KioskFormatId;
  name: string;
  tagline: string;
  footprintProfile: string;
  menuScope: string;
  idealSite: string;
  highlights: string[];
}

export interface DaypartMoment {
  window: string;
  label: string;
  featured: string;
}

export interface BrandSwatch {
  name: string;
  hex: string;
  role: string;
  swatchClass: string;
}

export interface BusinessAdvantage {
  index: string;
  title: string;
  summary: string;
}

export interface HomeKioskOption {
  id: OrderingChannelId;
  eyebrow: string;
  title: string;
  icon: string;
  accentTone: 'secondary' | 'copper';
  summary: string;
  steps: {number: string; text: string}[];
}

export interface HomeKioskTier {
  id: KioskFormatId;
  label: string;
  accentTone: 'primary' | 'secondary' | 'copper';
  description: string;
}

export const KIOSK_IMAGES = {
  exteriorHero: '/src/assets/images/kiosk_micro_drivethrough_1797970308858.jpg',
  automationInterior: '/src/assets/images/kiosk_automation_interior_1797968746757.jpg',
} as const;

export const HOME_KIOSK_OPTIONS: readonly HomeKioskOption[] = [
  {
    id: 'app',
    eyebrow: 'Option A · Order Ahead',
    title: 'ZoeBrew Mobile App',
    icon: 'smartphone',
    accentTone: 'secondary',
    summary:
      'Customize your drink before you arrive, pay in-app, and scan your QR or order code at the pickup window. Save favorites, earn rewards, and reorder in a few taps.',
    steps: [
      {number: '01', text: 'Select a nearby 24/7 ZoeBrew kiosk and browse the full menu.'},
      {number: '02', text: 'Customize drink size, flavor, sweetness, milk, and toppings, then pay securely.'},
      {number: '03', text: 'Drive up, scan your QR or order code, and collect from the automated window.'},
    ],
  },
  {
    id: 'kiosk',
    eyebrow: 'Option B · Order On-Site',
    title: 'Kiosk Touchscreen',
    icon: 'touch_app',
    accentTone: 'copper',
    summary:
      'Pull right up to the outdoor digital terminal. Large visual tiles, effortless customization, and contactless tap-to-pay get your order brewing in seconds.',
    steps: [
      {number: '01', text: 'Drive up to the illuminated outdoor touchscreen terminal.'},
      {number: '02', text: 'Tap to select beverages and light bites, customize, and pay contactless.'},
      {number: '03', text: 'Pull forward with your order number to pick up freshly crafted drinks.'},
    ],
  },
];

export const HOME_KIOSK_TIERS: readonly HomeKioskTier[] = [
  {
    id: 'express',
    label: 'Express Kiosk',
    accentTone: 'primary',
    description:
      'Ultra-compact footprint built for high-traffic corridors and rapid everyday coffee, matcha, and refresher runs.',
  },
  {
    id: 'full',
    label: 'Full Beverage Kiosk',
    accentTone: 'secondary',
    description:
      'Expanded automated espresso, tea brewing, boba pearl dosing, matcha whisking, and portioned smoothie blending.',
  },
  {
    id: 'flagship',
    label: 'Flagship Automated Kiosk',
    accentTone: 'copper',
    description:
      'Complete ZoeBrew menu including botanical mocktails, parallel multi-drink production, and dual pickup lanes.',
  },
];

export const ORDERING_CHANNELS: readonly OrderingChannel[] = [
  {
    id: 'app',
    label: 'Mobile App',
    optionLabel: 'Option A · Order Before Arriving',
    headline: 'Order Ahead Through the ZoeBrew App.',
    summary:
      'Skip the screen entirely—customize your exact pour before leaving home and collect your finished order without stepping out of your car.',
    highlightNote:
      'Supports favorite drinks, saved customizations, order history, loyalty rewards, and one-tap repeat ordering.',
    steps: [
      {number: '01', title: 'Open the ZoeBrew Mobile App', detail: 'Launch the app from anywhere before your drive.'},
      {number: '02', title: 'Select a Nearby Kiosk', detail: 'Choose the closest 24/7 ZoeBrew drive-through location.'},
      {number: '03', title: 'Browse the Complete Menu', detail: 'Explore coffee, matcha, boba, kombucha, smoothies, botanicals, and mocktails.'},
      {number: '04', title: 'Customize Every Detail', detail: 'Dial in drink size, flavor notes, milk choice, sweetness, and toppings.'},
      {number: '05', title: 'Add Food or Extra Drinks', detail: 'Pair pastries or add rounds for everyone in the vehicle.'},
      {number: '06', title: 'Pay Securely In-App', detail: 'Complete checkout with saved cards or digital wallets.'},
      {number: '07', title: 'Receive Live Prep & Pickup ETA', detail: 'Track preparation progress and your estimated arrival window.'},
      {number: '08', title: 'Drive to Your Selected Kiosk', detail: 'Pull smoothly into the covered drive-through pickup lane.'},
      {number: '09', title: 'Verify Your Order', detail: 'Identify your order via order code, QR scan, or supported arrival check-in.'},
      {number: '10', title: 'Collect Without Leaving Your Car', detail: 'The secure pickup compartment or service window releases your completed order.'},
    ],
  },
  {
    id: 'kiosk',
    label: 'At the Kiosk',
    optionLabel: 'Option B · Outdoor Touchscreen Terminal',
    headline: 'Drive Up and Order Directly at the Kiosk.',
    summary:
      'Designed for effortless vehicle-side ordering with large touch targets, vivid product photography, and minimal steps from pull-up to pickup.',
    highlightNote:
      'High-visibility weather-resistant outdoor display built for clarity day or night with contactless and card payments.',
    steps: [
      {number: '01', title: 'Drive Up to the Ordering Station', detail: 'Pull alongside the illuminated outdoor touchscreen pedestal.'},
      {number: '02', title: 'Browse the Visual Digital Menu', detail: 'Explore curated beverage categories with bright product photography.'},
      {number: '03', title: 'Select Beverages & Food', detail: 'Tap large, legible controls to build your order.'},
      {number: '04', title: 'Customize Each Drink', detail: 'Adjust size, sweetness, milk, ice level, and toppings in seconds.'},
      {number: '05', title: 'Review Your Order', detail: 'Confirm every drink, modifier, and pairing at a glance.'},
      {number: '06', title: 'Tap to Pay', detail: 'Pay seamlessly via contactless wallet or chip card terminal.'},
      {number: '07', title: 'Receive Your Order Number', detail: 'Your ticket routes immediately to parallel preparation stations.'},
      {number: '08', title: 'Move Forward to Pickup', detail: 'Advance to the covered vehicle-accessible pickup window.'},
      {number: '09', title: 'Collect Your Finished Order', detail: 'Retrieve your drinks from the secure pickup compartment without leaving your vehicle.'},
    ],
  },
];

export const KIOSK_FOOTPRINT_SYSTEMS: readonly string[] = [
  'Automated outdoor ordering terminal',
  'Contactless & card payment terminal',
  'Precision beverage preparation equipment',
  'Refrigerated ingredient storage',
  'Dedicated ice production & storage',
  'Automated dispensing systems where appropriate',
  'Parallel hot & cold beverage stations',
  'Ingredient & topping dispensing stations',
  'QR & order-code verification system',
  'Vehicle-accessible secure pickup window & compartments',
  'Automated cleaning & sanitation systems',
  'Multi-stage water filtration & waste management',
  'Live inventory monitoring & replenishment tracking',
];

export const PRODUCTION_CATEGORIES: readonly ProductionCategory[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    headline: 'Precision Espresso & Cold Brew Automation',
    summary: 'Repeatable extraction temperatures, calibrated dosing, and silky microfoam across every shift.',
    equipment: [
      'Automated commercial espresso machines',
      'Precision coffee grinders & weight-calibrated dosing systems',
      'Temperature-controlled milk refrigeration',
      'Automated milk steaming, texturing & dispensing',
      'Chilled cold brew dispensing lines',
      'Exact flavor & house-syrup dispensing',
    ],
    automationBalance: 'Automates grind-to-pour extraction while preserving crema texture and aromatic clarity.',
  },
  {
    id: 'boba-tea',
    label: 'Boba & Tea',
    headline: 'Specialty Tea Brewing & Topping Systems',
    summary: 'Freshly brewed teas paired with portion-controlled pearls, popping boba, and exact sweetness levels.',
    equipment: [
      'Dedicated specialty tea brewing systems',
      'Temperature-controlled brewed tea holding vessels',
      'Automated tapioca pearl & topping dispensing',
      'Dairy & plant-based alternative-milk dispensing',
      'Calibrated sweetness & botanical flavor customization',
    ],
    automationBalance: 'Maintains consistent pearl chew and tea infusion strength across peak and late-night hours.',
  },
  {
    id: 'matcha',
    label: 'Matcha',
    headline: 'Ceremonial Matcha Dosing & Whisking',
    summary: 'Vibrant first-harvest matcha prepared clump-free at exact water temperatures, hot or over ice.',
    equipment: [
      'Automated matcha preparation module',
      'Precision micro-gram powder dosing',
      'High-speed mixing & whisking systems',
      'Dedicated hot and iced build pathways',
    ],
    automationBalance: 'Eliminates uneven hand-whisking variance while preserving vibrant jade color and umami finish.',
  },
  {
    id: 'smoothies',
    label: 'Smoothies',
    headline: 'Portion-Controlled Fruit Blending',
    summary: 'Real refrigerated fruit blends dispensed, blended smooth, and sealed cleanly for vehicle transit.',
    equipment: [
      'Chilled ingredient & puree storage bays',
      'Portion-controlled fruit dispensing',
      'Automated high-torque blending equipment',
      'Automated cup dispensing & spill-resistant sealing',
    ],
    automationBalance: 'Combines automated blending cycles with integrated rinse sanitation between flavors.',
  },
  {
    id: 'kombucha-refreshers',
    label: 'Kombucha & Refreshers',
    headline: 'Chilled Sparkling & Cultured Dispensing',
    summary: 'Crisp live-culture kombuchas and citrus refreshers poured cold with botanical accents.',
    equipment: [
      'Refrigerated keg & beverage storage',
      'Pressure-controlled draft dispensing',
      'Precision carbonated beverage systems',
      'Fresh fruit & botanical flavor dosing modules',
    ],
    automationBalance: 'Protects delicate carbonation and cold-chain freshness directly to the cup.',
  },
  {
    id: 'mocktails',
    label: 'Mocktails',
    headline: 'Zero-Proof Botanical Mixology',
    summary: 'Layered non-alcoholic mocktails built with measured botanicals, crystal ice, and lively sparkle.',
    equipment: [
      'Automated multi-channel botanical ingredient dispensing',
      'Precision mixing & layering protocols',
      'Automated crystal ice dispensing',
      'Integrated carbonated mixer lines',
      'Automated finishing & garnishing where practical',
    ],
    automationBalance: 'Delivers bar-caliber balance and presentation around the clock without conventional counter wait times.',
  },
];

export const DAYPART_MOMENTS: readonly DaypartMoment[] = [
  {window: '05:00 – 09:30', label: 'Early Morning', featured: 'Single-origin espresso & cold brew'},
  {window: '09:30 – 13:30', label: 'Midday', featured: 'Whisked ceremonial matcha & iced teas'},
  {window: '13:30 – 17:00', label: 'Afternoon', featured: 'Tropical smoothies & sparkling kombucha'},
  {window: '17:00 – 21:00', label: 'Evening', featured: 'Brown sugar boba & zero-proof mocktails'},
  {window: '21:00 – 02:00', label: 'Late Night', featured: 'Caffeine-free botanical mists & refreshers'},
  {window: '24 Hours', label: 'Anytime', featured: 'Full specialty lineup whenever cravings hit'},
];

export const KIOSK_FORMATS: readonly KioskFormat[] = [
  {
    id: 'express',
    name: 'Express Kiosk',
    tagline: 'Ultra-compact footprint built for maximum commuter velocity.',
    footprintProfile: 'Compact single-lane pad',
    menuScope: 'Curated high-volume coffee, matcha & refreshers',
    idealSite: 'Commuter corridors, transit hubs & busy retail pads',
    highlights: [
      'Smallest architectural footprint for tight urban or suburban parcels',
      'Focused high-velocity beverage menu tuned for rapid turnover',
      'Streamlined single ordering and vehicle pickup flow',
      'Lower site-build complexity for rapid regional rollout',
    ],
  },
  {
    id: 'full',
    name: 'Full Beverage Kiosk',
    tagline: 'Balanced neighborhood destination across core ZoeBrew worlds.',
    footprintProfile: 'Standardized modular drive-through unit',
    menuScope: 'Expanded coffee, tea, boba, matcha, smoothies & refreshers',
    idealSite: 'Neighborhood shopping centers, lifestyle plazas & college corridors',
    highlights: [
      'Expanded coffee, specialty tea, boba, and ceremonial matcha bays',
      'Dedicated smoothie blending and sparkling refresher modules',
      'Full drink customization across milk, sweetness, and toppings',
      'Standardized modular shell for repeatable multi-market expansion',
    ],
  },
  {
    id: 'flagship',
    name: 'Flagship Automated Kiosk',
    tagline: 'Complete ZoeBrew menu with high-capacity parallel fulfillment.',
    footprintProfile: 'Dual-position architectural pavilion',
    menuScope: 'Complete ZoeBrew beverage house lineup & seasonal drops',
    idealSite: 'Premier coastal arterials, high-traffic anchors & flagship districts',
    highlights: [
      'Full ZoeBrew menu including zero-proof mocktails and limited releases',
      'Advanced multi-station automation for concurrent parallel production',
      'Expanded refrigeration and ingredient storage for peak 24/7 demand',
      'Multiple ordering and pickup positions to keep vehicle queues moving',
    ],
  },
];

export const MOBILE_APP_FEATURES: readonly string[] = [
  'Browse the complete ZoeBrew menu with live availability',
  'Customize size, milk, sweetness, ice, flavors, and toppings',
  'Order ahead and schedule pickup by nearby kiosk location',
  'Fast, secure in-app checkout with saved payment methods',
  'Real-time preparation alerts and order status tracking',
  'Save favorite drinks for two-tap morning reordering',
  'Full order history with instant repeat-order shortcuts',
  'Earn loyalty rewards across every kiosk and café visit',
  'Early access to seasonal creations and limited-edition drops',
  'Personalized promotional offers and member perks',
];

export const CENTRALIZED_OPERATIONS_METRICS: readonly {category: string; items: string[]}[] = [
  {
    category: 'Live Fulfillment & Commerce',
    items: [
      'Current operating status per kiosk',
      'Incoming mobile & touchscreen order queue',
      'Real-time beverage preparation progress',
      'Sales volume & transaction activity',
    ],
  },
  {
    category: 'Quality, Safety & Cold Chain',
    items: [
      'Ingredient inventory & automated low-stock flags',
      'Continuous refrigeration temperature logs',
      'Cleaning & sanitation cycle completion status',
    ],
  },
  {
    category: 'Fleet Reliability & Maintenance',
    items: [
      'Equipment health diagnostics across stations',
      'Automated equipment fault & exception alerts',
      'Preventive maintenance & replenishment schedules',
    ],
  },
];

export const KIOSK_BRAND_SWATCHES: readonly BrandSwatch[] = [
  {name: 'Deep Botanical Green', hex: '#012D1D', role: 'Primary exterior cladding & structural identity', swatchClass: 'bg-primary'},
  {name: 'Warm Ivory', hex: '#FEF9EE', role: 'Architectural stone panels & luminous signage field', swatchClass: 'bg-surface border border-outline-variant'},
  {name: 'Brushed Copper', hex: '#8C4F23', role: 'Canopy trim, pickup frame & warm metallic detailing', swatchClass: 'bg-copper'},
  {name: 'Coral Floral', hex: '#8E4A53', role: 'Botanical accent details & seasonal highlight cues', swatchClass: 'bg-rose'},
];

export const KIOSK_DESIGN_ELEMENTS: readonly string[] = [
  'Illuminated ZoeBrew signage visible day and night',
  'High-brightness outdoor digital menu displays',
  'Clean architectural lines with weather-resistant construction',
  'Intuitive, unobstructed vehicle circulation and covered pickup lane',
  'Immediate brand recognition within a compact site footprint',
];

export const BUSINESS_ADVANTAGES: readonly BusinessAdvantage[] = [
  {
    index: '01',
    title: 'Smaller Physical Footprint',
    summary: 'Eliminates expensive dining rooms and conventional customer counters, unlocking compact, high-visibility sites.',
  },
  {
    index: '02',
    title: '24/7 Operating Availability',
    summary: 'Serves early commuters, afternoon guests, and late-night drivers without conventional café hour ceilings.',
  },
  {
    index: '03',
    title: 'Standardized, Repeatable Units',
    summary: 'Purpose-built modular kiosk configurations simplify engineering, permitting, and multi-market expansion.',
  },
  {
    index: '04',
    title: 'Streamlined Front-of-House Labor',
    summary: 'Automating ordering, payment, and repetitive beverage prep supports continuous service with smaller on-site staffing.',
  },
  {
    index: '05',
    title: 'Direct Digital Relationships',
    summary: 'The ZoeBrew app drives loyalty rewards, one-tap repeat ordering, and direct seasonal communication.',
  },
  {
    index: '06',
    title: 'Consistent Recipe Execution',
    summary: 'Calibrated dosing, temperature control, and automated recipes improve consistency across every shift and kiosk.',
  },
  {
    index: '07',
    title: 'Centralized Network Management',
    summary: 'Remote operators oversee inventory, sanitation, equipment health, and performance across multiple locations from one platform.',
  },
];

export function getOrderingChannel(id: OrderingChannelId): OrderingChannel {
  return ORDERING_CHANNELS.find((channel) => channel.id === id) ?? ORDERING_CHANNELS[0];
}

export function getProductionCategory(id: ProductionCategoryId): ProductionCategory {
  return PRODUCTION_CATEGORIES.find((category) => category.id === id) ?? PRODUCTION_CATEGORIES[0];
}

export function getKioskFormat(id: KioskFormatId): KioskFormat {
  return KIOSK_FORMATS.find((format) => format.id === id) ?? KIOSK_FORMATS[0];
}
