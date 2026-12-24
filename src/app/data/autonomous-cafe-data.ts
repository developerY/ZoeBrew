export type CafeFormatId = 'walk-up' | 'drive-through' | 'beverage-house';

export type AutonomousMenuCategoryId =
  | 'coffee'
  | 'kombucha'
  | 'boba'
  | 'matcha'
  | 'smoothies'
  | 'botanical'
  | 'refreshers'
  | 'mocktails'
  | 'seasonal'
  | 'pastries';

export type StationModuleId =
  | 'coffee'
  | 'tea-matcha'
  | 'boba'
  | 'smoothie'
  | 'kombucha-refreshers'
  | 'botanical-mocktail'
  | 'food';

export type OperationsDomainId = 'overnight' | 'command-center' | 'safety-service' | 'failure-modes';

export interface CafeFormatSpec {
  id: CafeFormatId;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  idealVenues: readonly string[];
  features: readonly string[];
  orderingNote: string;
  relatedRoute?: string;
  relatedRouteLabel?: string;
}

export interface AutonomousMenuCategory {
  id: AutonomousMenuCategoryId;
  number: string;
  label: string;
  summary: string;
  items: readonly string[];
  highlightNote?: string;
}

export interface ProductionStationSpec {
  id: StationModuleId;
  label: string;
  title: string;
  summary: string;
  capabilities: readonly string[];
  sequenceTitle?: string;
  sequenceSteps?: readonly string[];
  operationalNote: string;
}

export interface OrderSplitTicket {
  ticketId: string;
  item: string;
  station: string;
  channel: string;
}

export interface AppCapability {
  title: string;
  description: string;
  icon: string;
}

export interface FailurePlaybook {
  scenario: string;
  response: string;
  icon: string;
}

export interface PhysicalZone {
  number: string;
  name: string;
  purpose: string;
}

export interface ArchitectureLayer {
  index: string;
  name: string;
  role: string;
  components: readonly string[];
}

export interface ExpansionPhase {
  phase: string;
  title: string;
  focus: string;
  deliverables: readonly string[];
}

export interface PilotEconomicsInput {
  peakOrdersPerHour: number;
  overnightOrdersPerHour: number;
  averageOrderValue: number;
  peakHoursPerDay: number;
}

export interface PilotEconomicsResult {
  dailyOrders: number;
  dailyGrossRevenue: number;
  monthlyGrossRevenue: number;
  overnightSharePercent: number;
}

export const AUTONOMOUS_HERO_IMAGE =
  '/src/assets/images/autonomous_beverage_house_hero_1797978189657.jpg';

export const AUTONOMOUS_EXECUTIVE_PILLARS: readonly {
  index: string;
  title: string;
  detail: string;
}[] = [
  {
    index: '01',
    title: 'Zero Cashier, Zero Counter',
    detail:
      'Guests browse, customize, pay electronically, and collect finished orders via touchscreen or mobile app without waiting on front-of-house staff.',
  },
  {
    index: '02',
    title: '24/7 Around-the-Clock Access',
    detail:
      'Morning commuters, midday shoppers, and overnight guests experience the exact same digital ordering and automated craft quality.',
  },
  {
    index: '03',
    title: 'Complete Beverage House',
    detail:
      'Far beyond automated coffee: ten curated categories spanning specialty espresso, ceremonial matcha, boba, kombucha, smoothies, botanicals, and zero-proof mocktails.',
  },
  {
    index: '04',
    title: 'Centralized Operations Team',
    detail:
      'Customer service is fully automated while a dedicated operations team manages scheduled replenishment, verified sanitation, maintenance, and exceptions.',
  },
];

export const CAFE_FORMATS: readonly CafeFormatSpec[] = [
  {
    id: 'walk-up',
    code: 'Format A',
    label: 'Walk-Up Café',
    title: 'Automated Walk-Up Café',
    subtitle: 'Compact Self-Service Destination',
    description:
      'A sleek, compact pedestrian kiosk where guests walk up, customize beverages on a large interactive touchscreen, pay contactlessly, track live preparation status, and collect from a smart pickup bay.',
    image: '/assets/aistudio/ZoeBrew__Brewing_Life_in_Style__1__1a1edeec.png',
    imageAlt:
      'ZoeBrew Automated Walk-Up Café kiosk featuring fluted wood, botanical green fascia, interactive Order Here touchscreen, and Pick Up Here window',
    idealVenues: [
      'Airports',
      'Shopping Centers',
      'Universities',
      'Hospitals',
      'Business Campuses',
      'Pedestrian Plazas',
    ],
    features: [
      'Large interactive ordering touchscreen & digital menu boards',
      'Contactless payment plus QR and order-code identification',
      'Automated multi-station beverage preparation behind glass',
      'Smart pickup window or temperature-managed compartments',
      'Illuminated ZoeBrew botanical signage & 24/7 pedestrian access',
    ],
    orderingNote:
      'Supports both on-site touchscreen ordering and ahead-of-time ZoeBrew Mobile App orders through one unified engine.',
    relatedRoute: '/visit-us/walk-up',
    relatedRouteLabel: 'Explore Walk-Up Kiosk System',
  },
  {
    id: 'drive-through',
    code: 'Format B',
    label: 'Drive-Through Café',
    title: 'Automated Drive-Through Café',
    subtitle: 'Complete In-Vehicle Convenience',
    description:
      'Designed so guests never leave their car. Order ahead on the ZoeBrew app or pull up to the outdoor digital terminal, pay electronically, verify with QR or order number, and collect at the vehicle-accessible window.',
    image: '/src/assets/images/kiosk_micro_drivethrough_1797970308858.jpg',
    imageAlt:
      'Compact ZoeBrew 24/7 Automated Drive-Through Café exterior at twilight with illuminated signage and drive-up ordering kiosk',
    idealVenues: [
      'Roadside Corridors',
      'Commuter Arteries',
      'Retail Pad Sites',
      'Suburban Plazas',
      'Transportation Hubs',
    ],
    features: [
      'Two frictionless paths: Mobile App pre-order or outdoor drive-up touchscreen',
      'No traditional cashier window or manual payment handoff',
      'QR code, order number, or supported vehicle identification at pickup',
      'Vehicle-accessible automated pickup window with clear lane flow',
      'Compact architectural footprint engineered for rapid deployment',
    ],
    orderingNote:
      'Mobile orders enter preparation automatically for arrival; drive-up touchscreen orders issue an instant order number and live ETA.',
    relatedRoute: '/visit-us/kiosk',
    relatedRouteLabel: 'Explore 24/7 Drive-Through',
  },
  {
    id: 'beverage-house',
    code: 'Format C',
    label: 'Automated Beverage House',
    title: 'Automated Beverage House',
    subtitle: 'High-Volume Flagship Destination',
    description:
      'A larger flagship architectural format combining walk-up access, drive-through service, and an optional guest lounge—powered by the exact same automation platform with expanded multi-station capacity and food variety.',
    image: '/src/assets/images/autonomous_flagship_lounge_1798074714648.jpg',
    imageAlt:
      'Sunlit interior of a ZoeBrew Flagship Automated Beverage House featuring deep green fluted wood, travertine arches, copper automated craft stations, and lounge seating',
    idealVenues: [
      'Flagship Urban Districts',
      'Entertainment Venues',
      'High-Volume Mixed-Use Plazas',
      'Major Transit Hubs',
      'University Town Centers',
    ],
    features: [
      'Combined walk-up pedestrian plaza and separate drive-through circulation',
      'Expanded parallel beverage production modules for peak throughput',
      'Wider signature beverage, seasonal mocktail, and artisan pastry selection',
      'Optional welcoming lounge seating without conventional counter bottlenecks',
      'Unified cloud menu, loyalty, and centralized operations oversight',
    ],
    orderingNote:
      'Walk-up and drive-through customer circulation are architecturally separated while sharing one central production brain.',
  },
];

export const AUTONOMOUS_MENU_CATEGORIES: readonly AutonomousMenuCategory[] = [
  {
    id: 'coffee',
    number: '4.1',
    label: 'Creative Coffee',
    summary: 'Precision-extracted specialty espresso, velvety milk crafts, cold brew, and seasonal signature coffees.',
    items: [
      'Espresso',
      'Americano',
      'Cappuccino',
      'Latte',
      'Flat White',
      'Mocha',
      'Cold Brew',
      'Iced Coffee',
      'Specialty Flavored Lattes',
      'Seasonal Coffee Creations',
    ],
  },
  {
    id: 'kombucha',
    number: '4.2',
    label: 'Kombucha',
    summary: 'Crisp, refrigerated craft kombucha infused with bright orchard fruit and house botanicals.',
    items: [
      'Classic Kombucha',
      'Fruit-Infused Kombucha',
      'Botanical Kombucha',
      'Sparkling Kombucha',
      'Seasonal Varieties',
    ],
  },
  {
    id: 'boba',
    number: '4.3',
    label: 'Boba Tea',
    summary: 'Dedicated boba bar pairing slow-steeped milk and fruit teas with freshness-controlled toppings.',
    items: [
      'Classic Milk Tea',
      'Brown Sugar Milk Tea',
      'Fruit Teas',
      'Specialty Milk Teas',
      'Tapioca Pearls',
      'Popping Boba',
      'Jelly & Custom Toppings',
      'Customizable Sweetness & Ice',
    ],
  },
  {
    id: 'matcha',
    number: '4.4',
    label: 'Matcha & Green Tea',
    summary: 'Ceremonial-grade matcha whisked to exact temperature alongside vibrant fruit matcha fusions.',
    items: [
      'Traditional Matcha',
      'Matcha Lattes',
      'Iced Matcha',
      'Fruit Matcha Combinations',
      'Specialty Green Teas',
      'Seasonal Matcha Creations',
    ],
  },
  {
    id: 'smoothies',
    number: '4.5',
    label: 'Smoothies',
    summary: 'Portion-controlled fruit and botanical smoothies blended on demand with validated rinse cycles.',
    items: [
      'Tropical Fruit',
      'Berry Blends',
      'Citrus Creations',
      'Creamy Smoothies',
      'Fruit & Vegetable Combinations',
      'Seasonal Smoothies',
    ],
  },
  {
    id: 'botanical',
    number: '4.6',
    label: 'Botanical & Floral',
    summary: 'A signature ZoeBrew category establishing the colorful, garden-inspired personality of the house.',
    items: [
      'Hibiscus',
      'Rose',
      'Lavender',
      'Jasmine',
      'Elderflower',
      'Mint',
      'Citrus',
      'Botanical Infusions',
    ],
    highlightNote: 'Signature brand identity category uniting floral aromatics with crystal-clear presentation.',
  },
  {
    id: 'refreshers',
    number: '4.7',
    label: 'Lemonades & Refreshers',
    summary: 'Bright pressed lemonades and crisp sparkling botanical sodas built for all-day refreshment.',
    items: [
      'Fresh Lemonade',
      'Strawberry Lemonade',
      'Citrus Refreshments',
      'Fruit-Infused Sparkling Beverages',
      'Botanical Sparkling Drinks',
      'Creative Soda Combinations',
    ],
  },
  {
    id: 'mocktails',
    number: '4.8',
    label: 'Mocktails',
    summary: 'Sophisticated 100% alcohol-free cocktail-inspired creations presented with elevated craft.',
    items: [
      'Tropical Mocktails',
      'Floral Mocktails',
      'Citrus Combinations',
      'Sparkling Mocktails',
      'Botanical Creations',
      'Beautifully Garnished Signature Drinks',
    ],
    highlightNote: 'Dedicated premium menu category designed for evening and celebratory non-alcoholic moments.',
  },
  {
    id: 'seasonal',
    number: '4.9',
    label: 'Seasonal Creations',
    summary: 'Rotating limited-edition beverages inspired by harvests, holidays, fruit, and botanicals.',
    items: [
      'Spring Floral Releases',
      'Summer Citrus & Tropical Drops',
      'Autumn Spiced Infusions',
      'Winter Holiday Signatures',
      'Limited-Edition Flavor Collabs',
    ],
  },
  {
    id: 'pastries',
    number: '4.10',
    label: 'Pastries & Light Bites',
    summary: 'Temperature-managed artisan bakery pairings curated to complement every drink without a full kitchen.',
    items: [
      'Croissants',
      'Artisan Pastries',
      'Cookies',
      'Cakes',
      'Macarons',
      'Desserts',
      'Small Breakfast Options',
      'Selected Snacks',
    ],
  },
];

export const PRODUCTION_STATIONS: readonly ProductionStationSpec[] = [
  {
    id: 'coffee',
    label: 'Coffee Module',
    title: 'Coffee Production Module',
    summary:
      'Automated equipment handles grinding, dosing, espresso extraction, milk preparation, flavor dispensing, and final beverage assembly.',
    capabilities: [
      'Precision bean grinding and weight-calibrated dosing',
      'Controlled espresso extraction & milk texturing',
      'Automated syrup and botanical flavor dispensing',
      'Cup verification and digital order label identification',
    ],
    sequenceTitle: 'Example Recipe Execution: Iced Vanilla Latte',
    sequenceSteps: [
      'Receives the digital recipe from the Central Brain',
      'Selects and positions the exact cup size',
      'Grinds fresh beans and extracts espresso',
      'Dispenses calibrated vanilla syrup and ice',
      'Prepares and pours selected dairy or oat milk',
      'Combines the layered beverage',
      'Verifies completion against recipe tolerances',
      'Identifies the completed cup with its order label',
    ],
    operationalNote: 'Multiple identical coffee tickets can be intelligently batched during morning peaks.',
  },
  {
    id: 'tea-matcha',
    label: 'Tea & Matcha',
    title: 'Tea and Matcha Module',
    summary:
      'Dedicated brewing and whisking equipment prepares delicate tea bases, ceremonial matcha, milk teas, and fruit-matcha combinations.',
    capabilities: [
      'Exact ingredient portioning & brewing parameters',
      'Calibrated water temperature per tea varietal',
      'Customizable sweetness and milk selection',
      'Controlled ice dosing and thorough mixing',
    ],
    operationalNote: 'Dedicated calibration protects delicate matcha and green tea aromatics from coffee crossover.',
  },
  {
    id: 'boba',
    label: 'Boba Module',
    title: 'Dedicated Boba Module',
    summary:
      'Specialized dispensing hardware handles tea bases, milk, flavors, popping boba, jellies, and freshness-managed tapioca pearls.',
    capabilities: [
      'Controlled tapioca pearl preparation and freshness timers',
      'Accurate dosing for popping boba, jelly, and toppings',
      'Custom sweetness and ice ratio adjustments',
      'Automatic inventory lockout when pearl batch freshness expires',
    ],
    operationalNote: 'Engineered as its own production station because boba prep differs fundamentally from coffee or tea.',
  },
  {
    id: 'smoothie',
    label: 'Smoothie Module',
    title: 'Automated Smoothie Module',
    summary:
      'Controlled fruit, botanical, and liquid dispensing paired with automated high-torque blenders and validated cleaning cycles.',
    capabilities: [
      'Digital recipe-driven fruit and base portioning',
      'Automated blending cycles for consistent velvet texture',
      'Direct dispensing into the verified customer cup',
      'Validated automated rinsing and cleaning between recipes',
    ],
    operationalNote: 'Automated rinse validation maintains allergen separation and crisp flavor clarity between blends.',
  },
  {
    id: 'kombucha-refreshers',
    label: 'Kombucha & Refreshers',
    title: 'Kombucha and Refreshers Module',
    summary:
      'Refrigerated, pressure-controlled dispensers craft crisp kombucha, pressed lemonades, and sparkling fruit refreshments on demand.',
    capabilities: [
      'Chilled beverage base and exact portion sizing',
      'Multi-flavor botanical and citrus infusion blending',
      'Controlled carbonation for sparkling refreshers',
      'Automated ice dosing and clean pour verification',
    ],
    operationalNote: 'Fast dispense cadence allows cold refreshers to run simultaneously with espresso and blended orders.',
  },
  {
    id: 'botanical-mocktail',
    label: 'Botanical & Mocktail',
    title: 'Botanical and Mocktail Module',
    summary:
      'Precision-dosed craft station combining approved juices, floral syrups, botanical infusions, and sparkling bases for signature zero-proof cocktails.',
    capabilities: [
      'Repeatable recipe precision for layered floral infusions',
      'Controlled sparkling and citrus balance',
      'Elevated cup presentation for dedicated mocktail menu',
      'Optional automated garnish systems as modules expand',
    ],
    operationalNote: 'Delivers consistent evening and celebratory mocktail quality at any hour without a bartender.',
  },
  {
    id: 'food',
    label: 'Food Module',
    title: 'Pastries and Light Bites Module',
    summary:
      'Controlled-inventory, temperature-managed holding and pickup compartments deliver artisan pastries without requiring a conventional kitchen.',
    capabilities: [
      'Temperature-monitored storage for croissants, cookies, and macarons',
      'Synchronized release alongside completed beverages',
      'Real-time item count tracking tied to digital menu availability',
      'Future-ready option for specialized reheating on select items',
    ],
    operationalNote: 'Keeps architectural footprint compact while elevating average order value with curated bakery pairings.',
  },
];

export const ORDER_ZB1042_TICKETS: readonly OrderSplitTicket[] = [
  {
    ticketId: 'ZB1042-01',
    item: 'Iced Vanilla Latte',
    station: 'Coffee Production Module',
    channel: 'Parallel Espresso Track',
  },
  {
    ticketId: 'ZB1042-02',
    item: 'Strawberry Matcha',
    station: 'Tea & Matcha Module',
    channel: 'Parallel Matcha Track',
  },
  {
    ticketId: 'ZB1042-03',
    item: 'Mango Boba',
    station: 'Dedicated Boba Module',
    channel: 'Parallel Boba Track',
  },
  {
    ticketId: 'ZB1042-04',
    item: 'Tropical Smoothie',
    station: 'Automated Smoothie Module',
    channel: 'Parallel Blend Track',
  },
];

export const SCHEDULING_SIGNALS: readonly string[] = [
  'Order submission time',
  'Individual beverage preparation time',
  'Real-time machine availability',
  'Live ingredient inventory levels',
  'Smart batching of identical drinks',
  'Scheduled customer pickup time',
  'Station bottleneck balancing so multi-drink orders finish together',
];

export const PAYMENT_METHODS_LIST: readonly string[] = [
  'Credit Cards',
  'Debit Cards',
  'Contactless Tap',
  'Apple Pay',
  'Google Pay',
  'ZoeBrew Mobile Pay',
  'Supported Gift Cards',
];

export const MOBILE_APP_CAPABILITIES: readonly AppCapability[] = [
  {
    title: 'Digital Ordering',
    description: 'Browse the complete menu, customize sweetness, milk, and toppings, and submit orders ahead.',
    icon: 'local_cafe',
  },
  {
    title: 'Location Selection',
    description: 'Discover nearby walk-up kiosks, 24/7 drive-throughs, and flagship Beverage Houses.',
    icon: 'location_on',
  },
  {
    title: 'Personalization',
    description: 'Save favorite drinks, exact sweetness levels, milk choices, and dietary preferences.',
    icon: 'tune',
  },
  {
    title: 'One-Tap Reordering',
    description: 'Recognizes frequently ordered beverages for effortless daily repeat orders.',
    icon: 'bolt',
  },
  {
    title: 'Loyalty & Rewards',
    description: 'Earn points automatically, unlock seasonal offers, and redeem rewards across every location.',
    icon: 'workspace_premium',
  },
  {
    title: 'Live Order Tracking',
    description: 'Follow real-time preparation progress across stations right up to smart pickup release.',
    icon: 'schedule',
  },
  {
    title: 'Smart Notifications',
    description: 'Instant alerts when your order is accepted, actively crafting, and ready for collection.',
    icon: 'notifications_active',
  },
  {
    title: 'Seasonal Discovery',
    description: 'Preview limited-edition botanical releases, fruit drops, and holiday signature drinks.',
    icon: 'auto_awesome',
  },
];

export const CONTINUOUS_MONITORS: readonly string[] = [
  'Equipment availability',
  'Ingredient levels',
  'Refrigeration temperatures',
  'Cleaning schedules',
  'Machine health',
  'Network connectivity',
  'Payment processing',
  'Order status',
];

export const COMMAND_CENTER_METRICS: readonly string[] = [
  'Location operating status',
  'Current live orders',
  'Daily transactions',
  'Real-time revenue',
  'Ingredient inventory',
  'Equipment faults',
  'Cleaning & sanitation status',
  'Temperature alerts',
  'Maintenance requirements',
];

export const AUTOMATED_ALERTS: readonly string[] = [
  'Milk inventory is running low',
  'Tapioca pearls require fresh replenishment',
  'A refrigerator exceeds its permitted temperature range',
  'A blender requires scheduled maintenance',
  'The payment terminal reports offline status',
  'A required cleaning procedure is overdue',
  'A pickup compartment reports a mechanical fault',
];

export const FOOD_SAFETY_PILLARS: readonly string[] = [
  'Full ingredient traceability',
  'Automated expiration-date management',
  'Continuous refrigeration monitoring',
  'Immutable temperature logs',
  'Recipe-locked portion control',
  'Centralized recipe version control',
  'Pre-order ingredient & allergen transparency',
  'Verifiable cleaning completion records',
  'Mandatory equipment sanitation schedules',
  'Auto-disable lockout when cleaning or temperature checks lapse',
];

export const FAILURE_PLAYBOOKS: readonly FailurePlaybook[] = [
  {
    scenario: 'Equipment Failure',
    response:
      'Immediately disables the affected station and removes unavailable beverages from the live menu while healthy stations keep serving.',
    icon: 'build_circle',
  },
  {
    scenario: 'Ingredient Shortage',
    response:
      'Stops accepting orders for impacted recipes and automatically surfaces available in-stock alternatives.',
    icon: 'inventory_2',
  },
  {
    scenario: 'Internet Outage',
    response:
      'Continues permitted local operations using synchronized menu and recipe data while preserving secure payment rules.',
    icon: 'wifi_off',
  },
  {
    scenario: 'Power Failure',
    response:
      'Executes safe equipment stop, safeguards refrigerated ingredients, and preserves all transaction records.',
    icon: 'power_off',
  },
  {
    scenario: 'Customer Pickup Failure',
    response:
      'Notifies the guest automatically and applies temperature holding and freshness expiration policies.',
    icon: 'mark_email_unread',
  },
  {
    scenario: 'Quality Failure',
    response:
      'Holds the flagged order instead of releasing it automatically and routes the event for investigation.',
    icon: 'gpp_maybe',
  },
];

export const PHYSICAL_ZONES: readonly PhysicalZone[] = [
  {number: '01', name: 'Ordering', purpose: 'High-clarity touchscreen and illuminated digital menu boards.'},
  {number: '02', name: 'Payment', purpose: 'Fast contactless card, mobile wallet, and app authorization.'},
  {number: '03', name: 'Beverage Preparation', purpose: 'Modular stations arranged in logical production flow.'},
  {number: '04', name: 'Order Verification', purpose: 'QR cup labeling, sensor checks, and multi-drink assembly.'},
  {number: '05', name: 'Pickup', purpose: 'Secure QR/PIN window or temperature-managed compartments.'},
  {number: '06', name: 'Ingredient Storage', purpose: 'Monitored refrigeration and traced dry ingredient bays.'},
  {number: '07', name: 'Cleaning & Maintenance', purpose: 'Service access built for rapid replenishment and sanitation.'},
];

export const ARCHITECTURE_LAYERS: readonly ArchitectureLayer[] = [
  {
    index: 'Layer 1',
    name: 'Customer Layer',
    role: 'Every guest touchpoint shares one cohesive visual interface and menu catalog.',
    components: [
      'Android App',
      'iOS App',
      'Walk-Up Touchscreen',
      'Drive-Through Touchscreen',
      'Future Website Ordering',
    ],
  },
  {
    index: 'Layer 2',
    name: 'Cloud Platform',
    role: 'Central business brain governing pricing, accounts, loyalty, and fleet locations.',
    components: [
      'Customer Accounts',
      'Menu Management',
      'Dynamic Pricing',
      'Order Lifecycle',
      'Payment Integration',
      'Loyalty & Notifications',
      'Location Management',
    ],
  },
  {
    index: 'Layer 3',
    name: 'Local Kiosk Platform',
    role: 'On-site intelligence executing recipes reliably—even during brief connectivity drops.',
    components: [
      'Order Reception',
      'Production Scheduling',
      'Recipe Execution',
      'Inventory Monitoring',
      'Equipment Communication',
      'Quality Checks',
      'Pickup Control & Offline Ops',
    ],
  },
  {
    index: 'Layer 4',
    name: 'Industrial Automation',
    role: 'Commercial-grade beverage machinery protected by dedicated hardware safety interlocks.',
    components: [
      'Espresso & Coffee Machines',
      'Tea & Matcha Equipment',
      'Automated Blenders',
      'Ingredient Dispensers',
      'Pumps & Valves',
      'Sensors & Refrigeration',
      'Hardware Safety Interlocks',
    ],
  },
  {
    index: 'Layer 5',
    name: 'Central Operations',
    role: 'Single-pane network oversight coordinating field technicians across every city.',
    components: [
      'Fleet Monitoring',
      'Sales Analytics',
      'Network Inventory',
      'Preventive Maintenance',
      'Field Service Schedules',
      'Location Reporting',
    ],
  },
];

export const BUSINESS_ADVANTAGES: readonly {index: string; title: string; detail: string}[] = [
  {
    index: '01',
    title: 'Smaller Footprint',
    detail: 'Compact automated kiosks unlock high-traffic sites without needing costly dining rooms.',
  },
  {
    index: '02',
    title: '24/7 Availability',
    detail: 'Captures early-morning, midday, evening, and late-night beverage demand around the clock.',
  },
  {
    index: '03',
    title: 'Reduced Front-of-House Labor',
    detail: 'Digital ordering, contactless payment, and automated prep remove repetitive counter bottlenecks.',
  },
  {
    index: '04',
    title: 'Recipe Consistency',
    detail: 'Sensor-monitored dosing delivers identical flavor balance and portion accuracy every cup.',
  },
  {
    index: '05',
    title: 'Repeatable Scalability',
    detail: 'Standardized modular kiosks deploy rapidly across shopping centers, campuses, and corridors.',
  },
  {
    index: '06',
    title: 'Centralized Management',
    detail: 'One operations dashboard oversees inventory, sanitation, and equipment health across the fleet.',
  },
  {
    index: '07',
    title: 'Direct Digital Relationships',
    detail: 'The mobile app powers saved favorites, one-tap reordering, loyalty points, and seasonal drops.',
  },
  {
    index: '08',
    title: 'Flexible Menu Expansion',
    detail: 'New seasonal drinks and beverage categories roll out via cloud recipes and plug-in modules.',
  },
];

export const EXPANSION_PHASES: readonly ExpansionPhase[] = [
  {
    phase: 'Phase 1',
    title: 'First Autonomous Café',
    focus: 'Validate the end-to-end customer journey with a compact walk-up kiosk.',
    deliverables: [
      'Digital touchscreen & mobile ordering',
      'Electronic contactless payments',
      'Automated coffee, selected tea/matcha & chilled dispensing',
      'Central order management & QR pickup',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Expanded Beverage Automation',
    focus: 'Add signature high-margin specialty stations and greater throughput.',
    deliverables: [
      'Dedicated boba pearl & topping preparation',
      'Automated smoothie blending & rinse validation',
      'Advanced refreshers & botanical mocktails',
      'Expanded ingredient dispensing & parallel capacity',
    ],
  },
  {
    phase: 'Phase 3',
    title: '24/7 Network Operations',
    focus: 'Scale operational telemetry and multi-site field service workflows.',
    deliverables: [
      'Centralized Operations Center monitoring',
      'Automated inventory & temperature alerting',
      'Scheduled maintenance & sanitation verification',
      'Multi-location loyalty & personalized reordering',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Drive-Through Expansion',
    focus: 'Deploy the exact same automation platform into compact drive-through sites.',
    deliverables: [
      'Mobile pre-order + outdoor drive-up touchscreen',
      'Vehicle-accessible smart pickup window',
      'High-speed commuter lane orchestration',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Network Growth',
    focus: 'Establish ZoeBrew as a recognizable nationwide automated beverage chain.',
    deliverables: [
      'Shopping centers, airports & transportation hubs',
      'Universities, hospitals & office campuses',
      'Entertainment districts & prime roadside sites',
    ],
  },
];

export const ECONOMICS_COST_DRIVERS: readonly string[] = [
  'Site rental or property cost',
  'Kiosk construction and installation',
  'Automated beverage equipment',
  'Software and payment processing costs',
  'Ingredients and sustainable packaging',
  'Electricity and water utilities',
  'Preventive & corrective maintenance',
  'Scheduled cleaning and restocking',
  'Perishable waste control',
  'Centralized & field operations staffing',
  'Insurance and regulatory compliance',
];

export const ECONOMICS_REVENUE_KPIS: readonly string[] = [
  'Orders per hour (peak & off-peak)',
  'Average order value (drinks + pastries)',
  'Mix by beverage category',
  'Gross margin per product',
  'Repeat customer rate',
  'Daily vs. overnight demand share',
  'Sales per square foot',
  'Equipment utilization rate',
  'Station uptime & downtime minutes',
];

export function getCafeFormat(id: CafeFormatId): CafeFormatSpec {
  return CAFE_FORMATS.find((format) => format.id === id) ?? CAFE_FORMATS[0];
}

export function getAutonomousMenuCategory(id: AutonomousMenuCategoryId): AutonomousMenuCategory {
  return AUTONOMOUS_MENU_CATEGORIES.find((cat) => cat.id === id) ?? AUTONOMOUS_MENU_CATEGORIES[0];
}

export function getProductionStation(id: StationModuleId): ProductionStationSpec {
  return PRODUCTION_STATIONS.find((station) => station.id === id) ?? PRODUCTION_STATIONS[0];
}

export function calculatePilotEconomics(input: PilotEconomicsInput): PilotEconomicsResult {
  const safePeakHours = Math.max(0, Math.min(24, Math.round(input.peakHoursPerDay)));
  const overnightHours = 24 - safePeakHours;
  const peakOrders = Math.max(0, input.peakOrdersPerHour) * safePeakHours;
  const overnightOrders = Math.max(0, input.overnightOrdersPerHour) * overnightHours;
  const dailyOrders = Math.round(peakOrders + overnightOrders);
  const aov = Math.max(0, input.averageOrderValue);
  const dailyGrossRevenue = Math.round(dailyOrders * aov * 100) / 100;
  const monthlyGrossRevenue = Math.round(dailyGrossRevenue * 30 * 100) / 100;
  const overnightSharePercent =
    dailyOrders > 0 ? Math.round((overnightOrders / dailyOrders) * 100) : 0;

  return {
    dailyOrders,
    dailyGrossRevenue,
    monthlyGrossRevenue,
    overnightSharePercent,
  };
}
