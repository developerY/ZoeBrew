export type WalkupStepId = 'welcome' | 'menu' | 'customize' | 'cart' | 'payment';
export type ProductionModuleId = 'coffee' | 'tea-boba' | 'smoothie' | 'kombucha' | 'mocktail';
export type PickupModeId = 'window' | 'lockers';
export type ArchitectureTabId = 'software' | 'hardware' | 'dashboard';

export interface WalkupCapability {
  index: string;
  title: string;
  summary: string;
}

export interface WalkupMenuCategory {
  name: string;
  examples: string;
}

export interface CustomizerDrinkPreset {
  id: string;
  name: string;
  station: string;
  basePrice: number;
  milks: string[];
  modifiers: {label: string; price: number}[];
}

export interface CustomizerSelection {
  drinkId: string;
  size: 'Small' | 'Medium' | 'Large';
  milk: string;
  sweetness: 'Unsweetened' | 'Light' | 'Regular' | 'Extra';
  modifiers: string[];
}

export interface WalkupCartItem {
  key: string;
  name: string;
  size: string;
  details: string;
  unitPrice: number;
  quantity: number;
}

export interface ProductionModule {
  id: ProductionModuleId;
  code: string;
  name: string;
  shortLabel: string;
  handles: string[];
  steps: string[];
  operationalNote: string;
}

export interface OrderTicketItem {
  cupId: string;
  item: string;
  station: string;
  status: string;
}

export interface PickupMode {
  id: PickupModeId;
  optionLabel: string;
  title: string;
  recommended: boolean;
  summary: string;
  highlights: string[];
  note: string;
}

export interface HardwareSpec {
  hardware: string;
  responsibility: string;
}

export interface SoftwareLayer {
  layer: string;
  title: string;
  components: string[];
}

export interface DashboardDomain {
  title: string;
  items: string[];
}

export interface ExceptionPlaybook {
  scenario: string;
  response: string;
}

export interface RolloutPhase {
  phase: string;
  title: string;
  goal: string;
  deliverables: string[];
}

export const WALKUP_HERO_IMAGE =
  '/assets/aistudio/ZoeBrew__Brewing_Life_in_Style__1__1a1edeec.png';

export const WALKUP_CAPABILITIES: readonly WalkupCapability[] = [
  {
    index: '01',
    title: 'Intelligent Digital Ordering',
    summary: 'Walk-up touchscreen and ZoeBrew mobile app feed into one unified ordering experience.',
  },
  {
    index: '02',
    title: 'Automated Beverage Preparation',
    summary: 'Five specialized beverage stations craft espresso, matcha, boba, smoothies, and mocktails in parallel.',
  },
  {
    index: '03',
    title: 'Real-Time Order Orchestration',
    summary: 'A central software brain splits orders into synchronized station tickets with live queue ETAs.',
  },
  {
    index: '04',
    title: 'Secure, Convenient Pickup',
    summary: 'QR-verified cup tracking connects every finished drink to the illuminated pickup window or locker.',
  },
  {
    index: '05',
    title: 'Centralized Fleet Management',
    summary: 'Remote operators monitor locations, inventory, refrigeration, cleaning cycles, and equipment health.',
  },
];

export const WALKUP_JOURNEY_STAGES: readonly string[] = [
  'Order',
  'Customize',
  'Pay',
  'Prepare',
  'Verify',
  'Pick Up',
];

export const WALKUP_MENU_CATEGORIES: readonly WalkupMenuCategory[] = [
  {name: 'Coffee', examples: 'Espresso, cappuccino, latte, cold brew'},
  {name: 'Kombucha', examples: 'Fruit, botanical and sparkling varieties'},
  {name: 'Boba', examples: 'Milk tea, fruit tea, tapioca and popping boba'},
  {name: 'Matcha', examples: 'Traditional, iced and specialty matcha'},
  {name: 'Smoothies', examples: 'Tropical, berry and fruit blends'},
  {name: 'Botanical', examples: 'Hibiscus, rose, lavender and jasmine'},
  {name: 'Refreshers', examples: 'Lemonades and sparkling beverages'},
  {name: 'Mocktails', examples: 'Tropical, floral and sophisticated alcohol-free creations'},
  {name: 'Seasonal', examples: 'Limited-edition signature drinks'},
  {name: 'Food', examples: 'Croissants, pastries, cookies and small bites'},
];

export const SIZE_UPCHARGES: Readonly<Record<'Small' | 'Medium' | 'Large', number>> = {
  Small: 0,
  Medium: 0.75,
  Large: 1.5,
};

export const CUSTOMIZER_DRINKS: readonly CustomizerDrinkPreset[] = [
  {
    id: 'iced-matcha',
    name: 'Iced Matcha Latte',
    station: 'Module B · Matcha & Tea',
    basePrice: 5.75,
    milks: ['Oat Milk', 'Whole Milk', 'Almond Milk', 'Soy Milk'],
    modifiers: [
      {label: 'Additional Matcha', price: 1.0},
      {label: 'Vanilla', price: 0.5},
      {label: 'Strawberry Purée', price: 0.75},
      {label: 'Extra Ice', price: 0},
    ],
  },
  {
    id: 'mango-boba',
    name: 'Mango Milk Boba',
    station: 'Module B · Boba & Tea',
    basePrice: 6.25,
    milks: ['Oat Milk', 'Whole Milk', 'Almond Milk', 'No Milk (Fruit Tea)'],
    modifiers: [
      {label: 'Tapioca Pearls', price: 0.75},
      {label: 'Popping Boba', price: 0.75},
      {label: 'Lychee Jelly', price: 0.75},
      {label: 'Less Ice', price: 0},
    ],
  },
  {
    id: 'tropical-smoothie',
    name: 'Tropical Sunset Smoothie',
    station: 'Module C · Smoothie Station',
    basePrice: 6.75,
    milks: ['Coconut Water Base', 'Oat Milk', 'Almond Milk'],
    modifiers: [
      {label: 'Plant Protein', price: 1.5},
      {label: 'Extra Mango & Pineapple', price: 0.75},
      {label: 'Chia Boost', price: 0.5},
    ],
  },
];

export const PAYMENT_METHODS: readonly string[] = [
  'Credit & Debit Cards',
  'Contactless Tap-to-Pay',
  'Apple Pay',
  'Google Pay',
  'ZoeBrew App Balance',
  'Supported Gift Cards',
];

export const PRODUCTION_MODULES: readonly ProductionModule[] = [
  {
    id: 'coffee',
    code: 'Module A',
    name: 'Automated Coffee Station',
    shortLabel: 'Coffee',
    handles: [
      'Espresso',
      'Americano',
      'Cappuccino',
      'Latte',
      'Mocha',
      'Iced coffee',
      'Cold brew',
      'Specialty coffee creations',
    ],
    steps: [
      'Dispense the exact coffee bean variety for the recipe',
      'Grind beans on demand to calibrated fineness',
      'Dose and extract espresso at precise pressure and temperature',
      'Dispense the matched hot or iced cup size',
      'Combine espresso base with measured flavor ingredients',
      'Dispense dairy or plant-based alternative milk',
      'Steam microfoam for hot builds or chill for iced builds',
      'Finish beverage with calibrated top-off',
      'Verify preparation sensors and route directly to pickup',
    ],
    operationalNote:
      'Hot and cold coffee builds follow separate handling and dispensing procedures so commercial automated espresso equipment runs without a traditional barista.',
  },
  {
    id: 'tea-boba',
    code: 'Module B',
    name: 'Tea, Matcha & Boba Station',
    shortLabel: 'Tea, Matcha & Boba',
    handles: [
      'Traditional teas',
      'Ceremonial matcha',
      'Matcha lattes',
      'Milk teas',
      'Fruit teas',
      'Boba beverages',
    ],
    steps: [
      'Select the digital recipe and target cup profile',
      'Dispense freshly brewed tea or whisked matcha base',
      'Dispense calibrated milk or chilled fruit infusion',
      'Add exact sweetness level and botanical flavoring',
      'Dispense tapioca pearls, popping boba, or jelly toppings',
      'Add crystal ice when required by build',
      'Mix evenly and hermetically seal the cup',
      'Scan cup ID and verify order completion',
    ],
    operationalNote:
      'Prepared tapioca pearls require controlled cooking, warm holding, and strict expiration tracking to guarantee texture and food safety.',
  },
  {
    id: 'smoothie',
    code: 'Module C',
    name: 'Smoothie Station',
    shortLabel: 'Smoothies',
    handles: [
      'Tropical fruit blends',
      'Berry antioxidant smoothies',
      'Citrus wellness blends',
      'Protein-boosted smoothies',
    ],
    steps: [
      'Receive digital recipe and portion parameters',
      'Dispense pre-portioned chilled or frozen fruit packs',
      'Add measured liquid base ingredients',
      'Add approved protein or botanical boosters',
      'Execute automated high-torque blending cycle',
      'Dispense smooth blend into the assigned cup',
      'Seal or secure the beverage for walk-up carry',
      'Verify completion and trigger automated blender rinse',
    ],
    operationalNote:
      'Every blender executes an automated, validated cleaning cycle between recipes to prevent flavor transfer and allergen cross-contamination.',
  },
  {
    id: 'kombucha',
    code: 'Module D',
    name: 'Kombucha & Refreshers Station',
    shortLabel: 'Kombucha & Refreshers',
    handles: [
      'Live-culture kombucha',
      'Pressed lemonades',
      'Sparkling refreshments',
      'Fruit-infused coolers',
      'Specialty cold beverages',
    ],
    steps: [
      'Select the refrigerated beverage base line',
      'Dispense the calibrated cup quantity',
      'Add measured fruit and botanical accents',
      'Inject controlled carbonation where specified',
      'Add crystal ice to target fill level',
      'Seal the beverage cleanly',
      'Verify sensors and route straight to pickup',
    ],
    operationalNote:
      'Kombucha kegs and lines maintain strict cold-chain temperature and pressure conditions to preserve lively sparkle and freshness.',
  },
  {
    id: 'mocktail',
    code: 'Module E',
    name: 'Mocktail & Botanical Station',
    shortLabel: 'Mocktails & Botanicals',
    handles: [
      'Hibiscus Citrus',
      'Rose Garden Refresher',
      'Lavender Lemonade',
      'Tropical Sunset',
      'Botanical Sparkle',
      'Strawberry Mint Creation',
    ],
    steps: [
      'Select the layered zero-proof botanical recipe',
      'Dispense exact ratios of syrups, juices, and botanical extracts',
      'Combine with chilled sparkling water and approved mixers',
      'Layer over calibrated crystal ice for visual gradient',
      'Apply optional automated garnish finishing where enabled',
      'Verify fill, temperature, and cup ID before pickup release',
    ],
    operationalNote:
      'Recipe-controlled botanical dosing ensures every alcohol-free mocktail looks and tastes like a crafted specialty pour—never ordinary fountain soda.',
  },
];

export const OMS_CAPABILITIES: readonly {code: string; title: string; points: string[]}[] = [
  {
    code: 'A',
    title: 'Validate the Order',
    points: [
      'Confirm every product and ingredient is actively in stock',
      'Verify target production equipment is online and clean',
      'Confirm recipe feasibility and payment authorization',
      'Auto-hide drinks if any required ingredient runs out',
    ],
  },
  {
    code: 'B',
    title: 'Split Into Station Tickets',
    points: [
      'Break multi-drink orders into independent production tickets',
      'Batch identical beverages (e.g., 3 identical iced lattes) smartly',
      'Assign unique QR cup IDs to prevent order mix-ups',
    ],
  },
  {
    code: 'C',
    title: 'Coordinate Parallel Production',
    points: [
      'Dispatch espresso, matcha, boba, and smoothies simultaneously',
      'Balance machine availability and ingredient draw',
      'Synchronize finish times so drinks arrive together without melting',
    ],
  },
  {
    code: 'D',
    title: 'Monitor Live Completion',
    points: [
      'Track every ticket across 7 live execution states',
      'Aggregate drink completions into one overall order status',
      'Trigger pickup notification as soon as the final cup passes QC',
    ],
  },
];

export const OMS_TICKET_STATES: readonly string[] = [
  'Queued',
  'Preparing',
  'Awaiting Ingredient',
  'Quality Check',
  'Completed',
  'Ready for Pickup',
  'Exception',
];

export const OMS_ORDER_EXAMPLE = {
  orderNumber: 'ORDER #B1042',
  eta: 'Est. 2 min 40 sec (Live Queue)',
  labelFields: [
    'Order number & unique drink ID',
    'Drink name & exact customizations',
    'Preparation timestamp',
    'Relevant allergen handling indicators',
  ],
  items: [
    {cupId: 'B1042-01', item: 'Iced Vanilla Latte', station: 'Module A · Coffee', status: 'Ready for Pickup'},
    {cupId: 'B1042-02', item: 'Strawberry Matcha', station: 'Module B · Matcha', status: 'Quality Check'},
    {cupId: 'B1042-03', item: 'Mango Boba', station: 'Module B · Boba', status: 'Preparing'},
    {cupId: 'B1042-04', item: 'Tropical Smoothie', station: 'Module C · Smoothie', status: 'Preparing'},
  ] as readonly OrderTicketItem[],
};

export const QUALITY_CHECKS: readonly string[] = [
  'Precision weight sensors confirming target fill mass',
  'Cup presence and size detection sensors',
  'Liquid-level monitoring across hot and iced vessels',
  'Inline temperature sensors for safe hot & cold holding',
  'QR & barcode cup-ID verification at handoff',
  'Machine vision checking cup alignment and placement',
  'Continuous equipment fault and dispensing status checks',
];

export const PICKUP_MODES: readonly PickupMode[] = [
  {
    id: 'window',
    optionLabel: 'Option A · Recommended for First Walk-Up Kiosk',
    title: 'Smart Pickup Window',
    recommended: true,
    summary:
      'An illuminated pickup display calls out ORDER #B1042 — READY. Guests scan their QR code or enter their order number, unlocking the designated pickup door with zero cashier interaction.',
    highlights: [
      'Clear overhead display showing ready order numbers in real time',
      'Illuminated pickup bay guides guests directly to their window',
      'QR code scan or PIN unlocks the secure pickup door automatically',
      'Faster throughput and simpler footprint for launch walk-up kiosks',
    ],
    note: 'Recommended launch model: pair a shared illuminated smart pickup window with QR/order-number verification, then expand to lockers where unattended volume justifies them.',
  },
  {
    id: 'lockers',
    optionLabel: 'Option B · High-Volume Unattended Format',
    title: 'Smart Pickup Lockers',
    recommended: false,
    summary:
      'Individually controlled electronic compartments isolate each completed order with dedicated locks, compartment sensors, status indicators, and thermal holding windows.',
    highlights: [
      'System assigns a compartment sized for the exact cup count',
      'Electronic lock and occupancy sensors verify deposit & retrieval',
      'Mobile app or receipt QR code opens only the customer’s assigned door',
      'Automated freshness timers prevent hot or iced drinks sitting past policy',
    ],
    note: 'Best suited for high-traffic concourses, transit hubs, airports, and 24-hour unattended walk-up installations.',
  },
];

export const MOBILE_APP_WALKUP_STEPS: readonly string[] = [
  'Open the ZoeBrew app',
  'Select a walk-up or drive-through location',
  'Browse live menu availability',
  'Customize size, milk, sweetness & toppings',
  'Pay securely in-app',
  'Receive live queue-based pickup ETA',
  'Arrive at the kiosk pickup area',
  'Scan QR code or enter pickup ID',
  'Collect your finished order',
];

export const MOBILE_APP_PERKS: readonly string[] = [
  'Saved favorite drinks',
  'Full order history',
  'One-tap reorder',
  'Unified ZoeBrew rewards',
  'Digital receipts',
  'Ready-for-pickup push alerts',
  'Member promotional offers',
  'Early access to seasonal menus',
];

export const HARDWARE_COMPONENTS: readonly HardwareSpec[] = [
  {hardware: 'Large Touchscreen', responsibility: 'Visual menu browsing, customization & ordering'},
  {hardware: 'Payment Terminal', responsibility: 'EMV chip, contactless tap, Apple Pay & Google Pay'},
  {hardware: 'QR / NFC Scanner', responsibility: 'ZoeBrew app check-in & pickup verification'},
  {hardware: 'Receipt Printer', responsibility: 'Optional printed receipt & order pickup code'},
  {hardware: 'Local Edge Computer', responsibility: 'Coordinates kiosk order orchestration & offline continuity'},
  {hardware: 'Industrial Controller', responsibility: 'Directly drives beverage machinery with safety interlocks'},
  {hardware: 'Espresso Machine', responsibility: 'Automated bean grinding, extraction & milk texturing'},
  {hardware: 'Tea & Matcha Equipment', responsibility: 'Temperature-controlled brewing, whisking & tea holding'},
  {hardware: 'Commercial Blenders', responsibility: 'Automated smoothie blending & between-recipe rinse'},
  {hardware: 'Ingredient Dispensers', responsibility: 'Recipe-controlled syrups, purees, pearls & botanicals'},
  {hardware: 'Refrigeration Units', responsibility: 'Cold-chain dairy, fruit, kombucha & botanical storage'},
  {hardware: 'Ice Machine', responsibility: 'Continuous crystal ice production & sanitary dosing'},
  {hardware: 'Quality & Safety Sensors', responsibility: 'Weight, temperature, liquid-level & vision monitoring'},
  {hardware: 'Pickup Controller', responsibility: 'Unlocks smart pickup windows or electronic lockers'},
  {hardware: 'Network Equipment', responsibility: 'Resilient cloud sync & remote fleet telemetry'},
];

export const SOFTWARE_LAYERS: readonly SoftwareLayer[] = [
  {
    layer: 'Layer 1',
    title: 'Customer Interfaces',
    components: [
      'ZoeBrew Android app',
      'ZoeBrew iOS app',
      'Walk-up kiosk touchscreen',
      'Drive-through ordering terminal',
      'Future web ordering portal',
    ],
  },
  {
    layer: 'Layer 2',
    title: 'Cloud Platform',
    components: [
      'Customer accounts & loyalty',
      'Centralized menu & pricing',
      'Unified order management',
      'Authorized payment processing',
      'Push notifications & location directory',
    ],
  },
  {
    layer: 'Layer 3',
    title: 'Kiosk Edge System',
    components: [
      'Local order reception & scheduling',
      'Recipe execution & cup-ID tracking',
      'Real-time ingredient availability',
      'Pickup window / locker control',
      'Resilient offline completion of accepted orders',
    ],
  },
  {
    layer: 'Layer 4',
    title: 'Equipment Control',
    components: [
      'Coffee & tea machinery interfaces',
      'Blenders, pumps & precision valves',
      'Topping & syrup dispensers',
      'Quality sensors & refrigeration logs',
      'Hardware safety interlocks',
    ],
  },
  {
    layer: 'Layer 5',
    title: 'Central Operations',
    components: [
      'Multi-location fleet monitoring',
      'Sales, customization & prep analytics',
      'Inventory & expiration tracking',
      'Remote menu updates & station pause',
      'Preventive maintenance & fault alerts',
    ],
  },
];

export const DASHBOARD_DOMAINS: readonly DashboardDomain[] = [
  {
    title: 'Locations',
    items: [
      'Operating kiosks count & online/offline status',
      'Live orders in progress per site',
      'Daily sales & equipment readiness',
    ],
  },
  {
    title: 'Inventory',
    items: [
      'Available ingredients & automated low-stock alerts',
      'Expiration & freshness tracking (FIFO)',
      'Replenishment forecasts & usage rates',
    ],
  },
  {
    title: 'Equipment',
    items: [
      'Espresso, tea, blender & dispenser health',
      'Continuous refrigeration temperature logs',
      'Sanitation cycle & maintenance status',
    ],
  },
  {
    title: 'Sales & Analytics',
    items: [
      'Best-selling drinks & sales by hour/category',
      'Average order value & repeat purchase rate',
      'Popular customizations & actual prep times',
    ],
  },
  {
    title: 'Remote Controls',
    items: [
      'Disable unavailable drinks or update menus/prices',
      'Pause individual production stations',
      'Enable maintenance mode or safe equipment shutdown',
    ],
  },
];

export const FOOD_SAFETY_CONTROLS: readonly string[] = [
  'Continuous refrigeration temperature monitoring',
  'Digital ingredient expiration & freshness tracking',
  'Strict FIFO (First-In, First-Out) inventory rotation',
  'Automated approved cleaning & sanitation cycles',
  'Validated blender rinse cycles between recipes',
  'Scheduled milk-system thermal & chemical sanitation',
  'Strict tea and tapioca pearl holding-period enforcement',
  'Multi-stage water filtration health monitoring',
  'Dedicated allergen separation protocols',
  'Sanitation verification logs & trained replenishment staff',
  'Preventive mechanical maintenance schedules',
  'Automatic equipment lockout whenever a cleaning cycle is overdue',
];

export const EXCEPTION_PLAYBOOKS: readonly ExceptionPlaybook[] = [
  {
    scenario: 'Ingredient Unavailable',
    response: 'Automatically removes affected drinks from the menu and surfaces available alternatives.',
  },
  {
    scenario: 'Machine Failure',
    response: 'Disables the affected station, stops accepting dependent orders, and triggers a safe shutdown for critical faults.',
  },
  {
    scenario: 'Order Preparation Failure',
    response: 'Holds the affected order, alerts the operating team, and initiates an appropriate customer resolution.',
  },
  {
    scenario: 'Payment Failure',
    response: 'Never releases an order into production until secure payment authorization succeeds.',
  },
  {
    scenario: 'Pickup Not Collected',
    response: 'Keeps the order identified, sends a customer reminder, and enforces freshness holding limits.',
  },
  {
    scenario: 'Internet Outage',
    response: 'Edge controller completes accepted orders using local recipes and equipment state under approved offline rules.',
  },
  {
    scenario: 'Power Failure',
    response: 'Stops machinery safely, protects refrigerated cold-chain storage, and preserves all order records.',
  },
];

export const ROLLOUT_PHASES: readonly RolloutPhase[] = [
  {
    phase: 'Phase 01',
    title: 'Smart Walk-Up Ordering',
    goal: 'Validate guest ordering flow and unified ZoeBrew software.',
    deliverables: [
      'Walk-up touchscreen & digital menu',
      'Drink customization & shopping cart',
      'Authorized payment & order status board',
      'Manual or assisted pickup validation',
    ],
  },
  {
    phase: 'Phase 02',
    title: 'Automated Core Beverages',
    goal: 'Automate highest-volume daily beverages end-to-end.',
    deliverables: [
      'Automated commercial espresso & coffee',
      'Tea & matcha preparation modules',
      'Chilled kombucha & refresher dispensing',
      'QR cup IDs & automated pickup alerts',
    ],
  },
  {
    phase: 'Phase 03',
    title: 'Advanced Beverage Automation',
    goal: 'Unlock the complete specialty beverage house lineup.',
    deliverables: [
      'Boba pearl & topping dispensing systems',
      'Automated smoothie blending with rinse cycles',
      'Precision mocktail & botanical dosing',
      'Sensor & vision-assisted quality verification',
    ],
  },
  {
    phase: 'Phase 04',
    title: 'Network Expansion',
    goal: 'Scale one shared platform across walk-up, drive-through & flagships.',
    deliverables: [
      'Central multi-location fleet dashboard',
      'Cross-site inventory & replenishment sync',
      'Unified mobile app, loyalty & rewards',
      'Drive-through integration & fleet analytics',
    ],
  },
];

export function getProductionModule(id: ProductionModuleId): ProductionModule {
  return PRODUCTION_MODULES.find((module) => module.id === id) ?? PRODUCTION_MODULES[0];
}

export function getPickupMode(id: PickupModeId): PickupMode {
  return PICKUP_MODES.find((mode) => mode.id === id) ?? PICKUP_MODES[0];
}

export function calculateCustomDrinkPrice(selection: CustomizerSelection): number {
  const drink = CUSTOMIZER_DRINKS.find((d) => d.id === selection.drinkId) ?? CUSTOMIZER_DRINKS[0];
  const sizeAdd = SIZE_UPCHARGES[selection.size];
  const modifiersAdd = selection.modifiers.reduce((sum, label) => {
    const match = drink.modifiers.find((m) => m.label === label);
    return sum + (match ? match.price : 0);
  }, 0);
  return Number((drink.basePrice + sizeAdd + modifiersAdd).toFixed(2));
}

export function addOrBatchCartItem(
  cart: readonly WalkupCartItem[],
  incoming: Omit<WalkupCartItem, 'quantity'>,
): WalkupCartItem[] {
  const existingIndex = cart.findIndex((item) => item.key === incoming.key);
  if (existingIndex === -1) {
    return [...cart, {...incoming, quantity: 1}];
  }
  return cart.map((item, idx) =>
    idx === existingIndex ? {...item, quantity: item.quantity + 1} : item,
  );
}
