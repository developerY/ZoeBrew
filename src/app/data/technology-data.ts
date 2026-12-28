export const TECHNOLOGY_IMAGES = {
  pavilionHero: '/src/assets/images/tech_pavilion_hero_1798493688176.jpg',
  linearSpineCutaway: '/src/assets/images/tech_linear_spine_cutaway_1798493689453.jpg',
  visionSmartLockers: '/src/assets/images/tech_vision_smart_lockers_1798493690241.jpg',
  mepSanitationCore: '/src/assets/images/tech_mep_sanitation_core_1798493688917.jpg',
} as const;

export interface TechSubnavLink {
  readonly label: string;
  readonly shortLabel: string;
  readonly path: string;
  readonly icon: string;
  readonly exact?: boolean;
}

export const TECHNOLOGY_SUBNAV_LINKS: readonly TechSubnavLink[] = [
  {
    label: 'Pavilion Blueprint',
    shortLabel: 'Blueprint',
    path: '/technology',
    icon: 'architecture',
    exact: true,
  },
  {
    label: '5-Station Hardware',
    shortLabel: 'Hardware',
    path: '/technology/architecture',
    icon: 'precision_manufacturing',
  },
  {
    label: 'Platform & Fleet IoT',
    shortLabel: 'Platform',
    path: '/technology/platform',
    icon: 'hub',
  },
  {
    label: 'Safety, Hygiene & MEP',
    shortLabel: 'Safety & MEP',
    path: '/technology/safety-mep',
    icon: 'verified_user',
  },
  {
    label: 'Economics & Rollout',
    shortLabel: 'Economics',
    path: '/technology/economics',
    icon: 'query_stats',
  },
  {
    label: 'Interactive Infographic',
    shortLabel: 'Infographic',
    path: '/technology/infographic',
    icon: 'insights',
  },
];

export interface TechMetric {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export const EXECUTIVE_KPI_STRIP: readonly TechMetric[] = [
  {
    value: '5.61 m²',
    label: 'Pavilion Footprint',
    detail: '3.40 m W × 1.65 m D × 2.35 m H (~60 sq ft); Core-3 trims to 4.03 m²',
  },
  {
    value: '120–150',
    label: 'Peak Drinks / Hour',
    detail: '88.6 s median wait at 120/hr via 8-mover linear magnetic puck spine',
  },
  {
    value: '350–400',
    label: 'Daily Cup Autonomy',
    detail: 'Single 35–40 min daily field replenishment; 400-cup 4-column magazine',
  },
  {
    value: '18.0 mo',
    label: 'Scale Payback',
    detail: '$119.6K steady-state EBITDA (38.9% margin) on $135.7K deployed CapEx',
  },
];

export interface StructuralReality {
  readonly number: string;
  readonly title: string;
  readonly summary: string;
  readonly engineeringDecision: string;
}

export const STRUCTURAL_REALITIES: readonly StructuralReality[] = [
  {
    number: '01',
    title: 'Linear Motion Beats Articulated Robots',
    summary:
      'Multi-category specialty drinks require simultaneous extraction, whisking, blending, and carbonation. A single 6-axis robot arm creates a serial bottleneck and exposed joints that fail rapid food-safety washdowns.',
    engineeringDecision:
      'Replace articulated arms with an IP65/69K washdown Hygienic Linear Magnetic Puck Spine carrying 8 independent contactless movers past 5 parallel stations.',
  },
  {
    number: '02',
    title: 'Nugget Ice Is the Hidden Rush-Hour Bottleneck',
    summary:
      'With 70–75% of orders served cold (each requiring ~200 g of ice plus blended smoothie ice), a standard 425 lb/day ice head and 25 lb bin exhausts storage above 102 drinks/hr.',
    engineeringDecision:
      'Upgrade the shared ice core to a 580 lb/day Follett Horizon Elite R-290 RIDE unit paired with an automated 50 lb ID50X metered nugget ice dispenser.',
  },
  {
    number: '03',
    title: 'Modular Core-3 De-Risks Initial Deployment',
    summary:
      'Frozen tapioca steam regeneration and dual high-RPM smoothies concentrate mechanical, sanitation, and health-permitting complexity inside two subsystems.',
    engineeringDecision:
      'Engineer one common chassis from day one: launch Phase 1 with Modular Core-3 ($109.4K scale CapEx) before bolting on Smoothies and Frozen Tapioca in Phase 2.',
  },
  {
    number: '04',
    title: 'Metro Route Density Governs Profitability',
    summary:
      'Fixed daily servicing visits dominate five-year total cost of ownership far more than marginal hardware price negotiations.',
    engineeringDecision:
      'Deploy exclusively in tight 6-to-9 pavilion metro clusters within 20 minutes of a licensed commissary hub, slashing field ops 31% from $37.2K to $25.8K/year.',
  },
];

export type CompetitorCategory =
  | 'All'
  | 'Coffee'
  | 'Matcha & Tea'
  | 'Boba'
  | 'Smoothie'
  | 'Mocktail & Multi';

export interface CompetitorBenchmark {
  readonly platform: string;
  readonly category: Exclude<CompetitorCategory, 'All'>;
  readonly footprint: string;
  readonly throughputAndCycle: string;
  readonly architecture: string;
  readonly keyTakeaway: string;
}

export const COMPETITOR_BENCHMARKS: readonly CompetitorBenchmark[] = [
  {
    platform: 'Cafe X (Cibotica)',
    category: 'Coffee',
    footprint: 'Kiosk bar (~100+ sq ft)',
    throughputAndCycle: '40–60 s/drink; 100–120/hr claimed',
    architecture: '6-axis Mitsubishi arm + dual WMF/Eversys super-automatics',
    keyTakeaway:
      'Proven airport visual theatre, but arm serialization limits 5-category multi-station parallelism.',
  },
  {
    platform: 'Artly Coffee',
    category: 'Coffee',
    footprint: 'Compact café bar',
    throughputAndCycle: '60–90 s/drink (latte art)',
    architecture: 'Articulated robot arm + vision-trained pour-over & latte art',
    keyTakeaway:
      'Demonstrates visual storytelling value; validates that high-margin craft justifies premium pricing.',
  },
  {
    platform: 'Briggo / Costa Coffee Bar Bot',
    category: 'Coffee',
    footprint: '~40 sq ft enclosed box',
    throughputAndCycle: '45–60 s/drink; 100/hr peak',
    architecture: 'Internal gantry + super-automatic brewers + mobile pickup cubbies',
    keyTakeaway:
      'Gold standard for enclosed airport throughput and mobile queue management without exposed arms.',
  },
  {
    platform: 'Botrista Pro',
    category: 'Mocktail & Multi',
    footprint: 'Countertop (~4 sq ft)',
    throughputAndCycle: '<20 s/drink; 16-ingredient manifold',
    architecture: 'Closed Bag-in-Box (BiB) chilled rotary manifold + micro-pumps',
    keyTakeaway:
      'Proves closed BiB dosing accuracy and rapid sanitation for syrups, purees, and botanicals.',
  },
  {
    platform: 'Cuzen Matcha Pro',
    category: 'Matcha & Tea',
    footprint: 'Countertop module',
    throughputAndCycle: '60–90 s stone-mill + magnetic whisk',
    architecture: 'Ceramic mill + magnetic whisking chamber (80°C water)',
    keyTakeaway:
      'Fresh-milled tencha preserves vivid emerald color and aroma while preventing oxidation.',
  },
  {
    platform: 'LouJi / Automated Matcha Systems',
    category: 'Matcha & Tea',
    footprint: 'Modular dispense head',
    throughputAndCycle: '25–35 s gravimetric sift + vortex',
    architecture: 'Nitrogen-flushed powder hopper + ±0.1 g dosing + high-shear vortex',
    keyTakeaway:
      'Meets rush-hour speed while protecting 78.2% matcha margin from ±0.5 g manual scoop drift.',
  },
  {
    platform: 'BobaBot / Bobacino',
    category: 'Boba',
    footprint: '~25–45 sq ft kiosk',
    throughputAndCycle: '45–60 s/drink; auto cup sealer',
    architecture: 'Cobot arm or linear rail + syrup/tea manifold + film sealer',
    keyTakeaway:
      'Highlights that tapioca starch retrogradation (hardening within 4–6 hr) is the #1 boba failure mode.',
  },
  {
    platform: 'Heytea / Mixue Smart Tea Bars',
    category: 'Boba',
    footprint: 'Inline modular tea counter',
    throughputAndCycle: '10–15 s liquid dispense; 120+/hr',
    architecture: 'Precision peristaltic tea/syrup rails + QR recipe routing',
    keyTakeaway:
      'Proves high-velocity modular manifold plumbing for cold teas and multi-modifier builds.',
  },
  {
    platform: 'Blendid',
    category: 'Smoothie',
    footprint: '64 sq ft kiosk (8×8 ft)',
    throughputAndCycle: '90–120 s/drink; 45/hr max',
    architecture: 'Cobot arm + refrigerated ingredient bins + Vitamix blenders + rinse',
    keyTakeaway:
      'Validates real-fruit demand, but pitcher-wash cycles and single-arm moves cap peak hourly volume.',
  },
  {
    platform: 'Alberts Smoothie Station',
    category: 'Smoothie',
    footprint: '~16–20 sq ft standalone',
    throughputAndCycle: '65–85 s/drink; zero-pitcher CIP',
    architecture: 'Frozen IQF chambers + direct blend-in-cup spindle + automated rinse',
    keyTakeaway:
      'Direct blend-in-cup eliminates pitcher wash bottlenecks and cuts water/drain load dramatically.',
  },
  {
    platform: 'F’real / Multiplex BIC Blenders',
    category: 'Smoothie',
    footprint: 'Self-contained blending bay',
    throughputAndCycle: '55–75 s blend + 10 s blade sanitize',
    architecture: 'High-torque retractable spindle inside acoustic-damped chamber',
    keyTakeaway:
      'Demonstrates ~64 dBA acoustic shrouding and high-pressure hot-water spindle self-sanitation.',
  },
  {
    platform: 'Makr Shakr / Cecilia.ai',
    category: 'Mocktail & Multi',
    footprint: '60–150 sq ft bar island',
    throughputAndCycle: '45–90 s/drink; theatrical pour',
    architecture: 'Dual KUKA arms or automated spirit dispensing + conversational HMI',
    keyTakeaway:
      'Shows strong hospitality draw; ZoeBrew adapts precise 14-valve micro-dosing for 100% zero-proof craft.',
  },
  {
    platform: 'ZoeBrew Flagship Pavilion (Target)',
    category: 'Mocktail & Multi',
    footprint: '60 sq ft (3.40 m × 1.65 m)',
    throughputAndCycle: '120–150/hr peak; 88.6 s median',
    architecture: 'IP65/69K Linear Magnetic Puck Spine + 5 Parallel Craft Stations + CV QA',
    keyTakeaway:
      'Unifies all five modern beverage pillars in one warm architectural pavilion with sub-18 mo scale payback.',
  },
];

export interface GoverningPrinciple {
  readonly code: string;
  readonly title: string;
  readonly description: string;
}

export const GOVERNING_PRINCIPLES: readonly GoverningPrinciple[] = [
  {
    code: 'P1',
    title: 'Hospitality-First Theatre, Zero Industrial Clutter',
    description:
      'Warm vertical oak slats, forest green powder coat, satin brass lettering, and heated viewing glass showcase the craft while concealing pumps, wiring, and drains.',
  },
  {
    code: 'P2',
    title: 'Parallel Station Execution Over Serial Arms',
    description:
      'Eight contactless magnetic pucks glide cups directly beneath dedicated espresso, matcha, boba, smoothie, and mocktail heads so slow drinks never block fast pours.',
  },
  {
    code: 'P3',
    title: 'Hardware-Enforced Allergen & Compliance Safety',
    description:
      'Physical dual-milk separation, FDA 41°F >30 min health lockouts, ≤150 g R-290 circuits, and 2:00 AM automated CIP/SIP are built into the metal and PLC from day one.',
  },
  {
    code: 'P4',
    title: 'Closed-Loop Cold Chain & Gravimetric Precision',
    description:
      'Barcode-tracked aseptic Bag-in-Box pouches, frozen sous-vide tapioca cartridges, and ±0.1 g matcha dosing hold modeled spoilage near 4% with 35–40 min daily visits.',
  },
  {
    code: 'P5',
    title: 'Clustered Capital Discipline (Core-3 -> Flagship)',
    description:
      'Launch 6-to-8 Core-3 units per metro around a shared commissary to lock in 1:6 field economics before bolting on smoothies and frozen tapioca in Phase 2.',
  },
];

export interface BeverageStation {
  readonly id: 'espresso' | 'matcha' | 'boba' | 'smoothie' | 'mocktail';
  readonly number: string;
  readonly name: string;
  readonly shortName: string;
  readonly phase: 'Phase 1 · Core-3' | 'Phase 2 · Bolt-On';
  readonly cycleTime: string;
  readonly hourlyCapacity: string;
  readonly scaleBom: string;
  readonly headline: string;
  readonly foodScience: string;
  readonly mechanicalArchitecture: readonly string[];
  readonly hygieneAndSafeguards: readonly string[];
  readonly kpis: readonly {readonly label: string; readonly value: string}[];
}

export const BEVERAGE_STATIONS: readonly BeverageStation[] = [
  {
    id: 'espresso',
    number: '01',
    name: 'Specialty Coffee & Allergen-Isolated Espresso',
    shortName: 'Espresso & Coffee',
    phase: 'Phase 1 · Core-3',
    cycleTime: '32–42 s',
    hourlyCapacity: '175–200 drinks/hr',
    scaleBom: '$19,125',
    headline: 'Dual-milk commercial super-automatic extraction with physical allergen plumbing',
    foodScience:
      'Twin ceramic/steel flat burrs paired with automated grind compensation (e’Levelling / iQFlow) hold 9-bar extraction yield steady as beans degas across a 7–10 day hopper window, delivering both 65°C velvety microfoam and chilled cold-foam textures.',
    mechanicalArchitecture: [
      'Commercial OEM engine: Franke SB1200 or Eversys Cameo C2m dual-line architecture',
      '2× 1.2 kg lockable tinted hoppers (single-origin espresso + Swiss Water decaf)',
      'Dedicated cold-brew / flash-chilled concentrate tap for sub-25 s iced coffee builds',
      'Dual independent milk paths: Line A (whole/2% dairy) physically isolated from Line B (barista oat/almond)',
    ],
    hygieneAndSafeguards: [
      'FASTER Act 9-allergen routing locks dairy-free orders strictly to Plant-Based Line B',
      'Automated closed-loop CleanMaster / integrated hot-water + alkaline/acid milk CIP at 2:00 AM',
      'Dual redundant RTD temperature probes enforce FDA 4-204.111 automatic health lockout >41°F for >30 min',
    ],
    kpis: [
      {label: 'Double Shot Dose', value: '18 g (±0.2 g)'},
      {label: 'Milk Cold Chain', value: '4× 10 L BiB @ 2–4°C'},
      {label: 'Daily Autonomy', value: '~416–428 mixed drinks'},
    ],
  },
  {
    id: 'matcha',
    number: '02',
    name: 'Ceremonial Matcha & Artisanal Tea Module',
    shortName: 'Ceremonial Matcha',
    phase: 'Phase 1 · Core-3',
    cycleTime: '28–38 s',
    hourlyCapacity: '95–115 drinks/hr',
    scaleBom: '$4,550',
    headline: 'Nitrogen-guarded gravimetric dosing with 80°C high-shear micro-vortex whisking',
    foodScience:
      'Ceremonial tencha oxidizes rapidly under UV light and humidity, while water above 82°C scorches catechins into astringent bitterness. A dedicated 80°C boiler and 12-second magnetic/vortex shear chamber create dense jade micro-crema without bamboo-whisk wear.',
    mechanicalArchitecture: [
      'Dual-mode option: fresh stone-milled tencha (Cuzen Pro class) or N₂-guarded gravimetric powder sifter (LouJi class)',
      '±0.1 g precision auger prevents manual ±0.5 g scoop drift (worth ~$0.50/cup on 2027 Kyoto matcha pricing)',
      'Dedicated 80°C PID micro-boiler separated from 93°C espresso steam boilers',
      'Secondary hojicha & roasted oolong concentrate manifold for warm and iced tea lattes',
    ],
    hygieneAndSafeguards: [
      'Nitrogen-blanketed opaque hoppers with desiccant locks extend loaded matcha freshness to 14 days',
      'Zero-dead-leg stainless whisking bowl executes a 5-second hot-water jet purge after every serving',
      'Protects 78.2% net matcha margin against 11–22% 2027 Kyoto wholesale inflation',
    ],
    kpis: [
      {label: 'Dosing Tolerance', value: '±0.1 g gravimetric'},
      {label: 'Brew Water Temp', value: '80.0°C ± 0.5°C'},
      {label: 'Canister Autonomy', value: '1,000 g (250–285 pours)'},
    ],
  },
  {
    id: 'boba',
    number: '03',
    name: 'Anti-Retrogradation Boba & Hybrid Closure',
    shortName: 'Boba & Pearls',
    phase: 'Phase 2 · Bolt-On',
    cycleTime: '38–48 s',
    hourlyCapacity: '85–100 drinks/hr',
    scaleBom: '$8,050',
    headline: 'On-demand steam regeneration of frozen sous-vide tapioca pearls with zero discard waste',
    foodScience:
      'Conventional cooked tapioca undergoes amylose starch retrogradation within 4–6 hours, turning chalky and inedible and creating up to 35% batch discard loss. ZoeBrew stores modified-starch (E1422/E1442) brown-sugar pearls frozen at -18°C (1,080-day shelf life) and steam-regenerates single 55 g portions on demand in 25 seconds.',
    mechanicalArchitecture: [
      '80× 55 g portion-packed frozen sous-vide tapioca cartridges held in -18°C rotary cassette',
      'Instantaneous micro-steam regeneration chamber restores chewy Q-texture per order',
      'Dual 4 kg chilled (4°C) crystal agar & popping boba dosing hoppers (included in Core-3)',
      'Hybrid closure station: 500-cup/hr automated heat-seal film platen for boba + snap-lidder for hot/cold cups',
    ],
    hygieneAndSafeguards: [
      'Eliminates open warm-syrup holding pots that pose bacterial growth and starch-hardening hazards',
      'Steam-chamber condensate drains directly to the 10–15 GPM hydromechanical solids trap',
      'Crystal & popping boba chilled at 4°C deliver 14–21 day opened shelf life with barcode expiration lockouts',
    ],
    kpis: [
      {label: 'Frozen Shelf Life', value: 'Up to 1,080 days'},
      {label: 'Regen Cycle', value: '25 s steam + 10 s cool'},
      {label: 'Auto Film Sealer', value: '500 cups/hr platen'},
    ],
  },
  {
    id: 'smoothie',
    number: '04',
    name: 'Dual Quiet Blend-in-Cup Real-Fruit Smoothies',
    shortName: 'Smoothies',
    phase: 'Phase 2 · Bolt-On',
    cycleTime: '68–82 s',
    hourlyCapacity: '65–80 drinks/hr',
    scaleBom: '$14,040',
    headline: 'Dual ~64 dBA acoustic-shrouded direct blend-in-cup bays with zero pitcher washing',
    foodScience:
      'By blending directly inside the customer’s rigid PET cup using IQF whole fruit (-18°C) and chilled aseptic Bag-in-Box fruit purees (3°C), ZoeBrew eliminates fresh-produce bruising, trims water consumption by 65%, and prevents flavor carryover between tropical, berry, and green smoothies.',
    mechanicalArchitecture: [
      'Dual parallel high-torque retractable blending spindles inside STC-damped ~64 dBA acoustic enclosures',
      '4× 3 kg IQF frozen fruit hoppers (-18°C) with anti-bridging stainless augers',
      '4× 2-gal (7.5 L) aseptic BiB fruit puree & oat/coconut base pumps (Liquibox QC/D® II >99% evacuation)',
      'Metered nugget ice from shared 580 lb/day Follett core achieves consistent spoon-thick viscosity',
    ],
    hygieneAndSafeguards: [
      'Zero pitcher transfer: blade assembly retracts into an isolated 180°F high-pressure sanitize collar between every cup (10 s cycle)',
      'Deterministic PLC load-shedding staggers dual motor startups to keep pavilion peak draw ≤11.20 kW',
      'Delivers $5.51 absolute gross profit per cup ($7.55 net ASP vs $1.68 direct ingredient cost)',
    ],
    kpis: [
      {label: 'Acoustic Rating', value: '~64 dBA shrouded'},
      {label: 'Gross Profit / Cup', value: '$5.51 highest in menu'},
      {label: 'Loaded Autonomy', value: '142+ smoothies (~790 mix)'},
    ],
  },
  {
    id: 'mocktail',
    number: '05',
    name: 'Zero-Proof Mocktails, Botanicals & Draft Kombucha',
    shortName: 'Mocktails & Kombucha',
    phase: 'Phase 1 · Core-3',
    cycleTime: '18–26 s',
    hourlyCapacity: '180–220 drinks/hr',
    scaleBom: '$6,624',
    headline: '14-valve micro-dosing manifold, 35°F draft kombucha kegs, and precision carbonation',
    foodScience:
      'Draft kombucha must stay strictly at 35°F (1.67°C) to arrest live SCOBY secondary fermentation and guarantee legal non-alcoholic compliance (<0.5% ABV). Blended 70% N₂ / 30% CO₂ push gas maintains equilibrium carbonation without over-acidifying delicate floral botanicals.',
    mechanicalArchitecture: [
      '14-channel medical/food-grade peristaltic micro-dosing manifold (±0.5 mL repeatability) for hydrosols, botanicals, bitters, and citrus',
      'Commercial McCann-class high-recovery carbonator delivering 4.0+ volumes CO₂ sparkling spritzes',
      '2× 5-gal stainless draft kombucha kegs chilled continuously at 35°F (1.67°C) with 70/30 gas-blend regulation',
      'Shared 580 lb/day Follett Horizon Elite R-290 nugget ice core + 50 lb ID50X metered chute',
    ],
    hygieneAndSafeguards: [
      'Continuous 35°F cold chain + temperature telemetry prevents post-packaging fermentation drift >0.5% ABV',
      'Airless chilled 1.5–3 L botanical pouches preserve delicate terpenes for 3–12 weeks opened',
      'NFPA 55 / IFC 5307 NDIR CO₂ sensor + remote alarm + automated exhaust purge protects enclosed lobbies',
    ],
    kpis: [
      {label: 'Micro-Dose Precision', value: '14 valves (±0.5 mL)'},
      {label: 'Kombucha Hold Temp', value: '35°F / 1.67°C (<0.5% ABV)'},
      {label: 'Shared Ice Core', value: '580 lb/day + 50 lb bin'},
    ],
  },
];

export interface EspressoBenchmarkRow {
  readonly model: string;
  readonly hourlyThroughput: string;
  readonly milkArchitecture: string;
  readonly allergenSafety: string;
  readonly footprintAndPower: string;
  readonly zoebrewVerdict: string;
}

export const ESPRESSO_COMPARISON: readonly EspressoBenchmarkRow[] = [
  {
    model: 'Franke SB1200 (FoamMaster + iQFlow)',
    hourlyThroughput: '~180–200 cups/hr',
    milkArchitecture: 'Dual-milk cold + hot FoamMaster + Flavor Station',
    allergenSafety: 'Separate chilled lines + CleanMaster automated CIP',
    footprintAndPower: '640 mm W · 208 V 3-ph / 6.5 kW',
    zoebrewVerdict: 'Primary Flagship choice for dual-milk cold foam & flavor integration',
  },
  {
    model: 'Eversys Cameo C2m (e’Foam + e’Levelling)',
    hourlyThroughput: '~175 cups/hr (2-step/1-step)',
    milkArchitecture: 'Dual-milk modular telemetry + 1.5-step microfoam',
    allergenSafety: 'Isolated milk pump paths + full API telemetry',
    footprintAndPower: '430 mm W · 208 V 1-ph / 5.4 kW',
    zoebrewVerdict: 'Primary compact choice when minimizing Core-3 chassis width (430 mm)',
  },
  {
    model: 'Eversys Enigma E’4ms (High-Volume Dual)',
    hourlyThroughput: '~350 cups/hr (dual chamber)',
    milkArchitecture: 'Twin brewing chambers + dual steam/milk wands',
    allergenSafety: 'Dedicated milk circuits per side',
    footprintAndPower: '560 mm W · 208 V 3-ph / 7.8 kW',
    zoebrewVerdict: 'Reserved for ultra-peak airside hubs exceeding 250+ espresso cups/hr',
  },
];

export interface TopologyComparisonRow {
  readonly dimension: string;
  readonly sixAxisArm: string;
  readonly rotaryCarousel: string;
  readonly linearMagneticSpine: string;
}

export const TOPOLOGY_COMPARISON: readonly TopologyComparisonRow[] = [
  {
    dimension: 'Peak Mixed Throughput',
    sixAxisArm: '45–75 drinks/hr (serial moves bottleneck)',
    rotaryCarousel: '80–100 drinks/hr (indexed lockstep)',
    linearMagneticSpine: '120–150 drinks/hr (8 independent asynchronous pucks)',
  },
  {
    dimension: 'Parallel Station Execution',
    sixAxisArm: 'Poor — arm idles or queues between stations',
    rotaryCarousel: 'Rigid — fastest cup waits for slowest station',
    linearMagneticSpine: 'Native — iced mocktail overtakes 75 s smoothie seamlessly',
  },
  {
    dimension: 'Food-Safety Washdown (NSF/ANSI 25)',
    sixAxisArm: 'Difficult — cable dress packs & 6 rotary seals trap splashes',
    rotaryCarousel: 'Moderate — central bearing hub collects condensate',
    linearMagneticSpine: 'Superior — sealed IP65/69K stainless stator, zero moving belts/gears',
  },
  {
    dimension: 'Slosh & Foam Stability',
    sixAxisArm: 'High jerk on rapid swings spills layered pours',
    rotaryCarousel: 'Centrifugal slosh during high-speed indexing',
    linearMagneticSpine: 'S-curve electronic acceleration holds microfoam & layered matcha intact',
  },
  {
    dimension: 'Footprint & Expandability',
    sixAxisArm: 'Wide radial safety keep-out zone (~100 sq ft)',
    rotaryCarousel: 'Fixed circular diameter — cannot modularly scale',
    linearMagneticSpine: 'Ultra-slim 3.40 m × 1.65 m; Core-3 shortens cleanly to 2.60 m',
  },
  {
    dimension: 'Scale BOM Cost (50+ Units)',
    sixAxisArm: '$28,000–$42,000 (cobot + gripper + safety PLC)',
    rotaryCarousel: '$16,000–$22,000 (custom turntable + slip rings)',
    linearMagneticSpine: '$12,580 Flagship / $10,480 Core-3 (incl. 4-col droppers + lidder)',
  },
];

export interface SyncOrderDrink {
  readonly id: string;
  readonly name: string;
  readonly station: string;
  readonly thermalProfile: 'Hot (65°C)' | 'Cold Layered (3°C)' | 'Frozen Blended (-2°C)' | 'Sparkling (2°C)';
  readonly prepSeconds: number;
  readonly transitAndQaSeconds: number;
  readonly lockerZone: 'Hot Cubby (62°C)' | 'Cold Cubby (3°C)' | 'Ambient Cubby';
}

export const SYNC_ORDER_DRINKS: readonly SyncOrderDrink[] = [
  {
    id: 'smoothie',
    name: 'Dragonfruit Pineapple Smoothie',
    station: 'Station 04 · Quiet Blend-in-Cup',
    thermalProfile: 'Frozen Blended (-2°C)',
    prepSeconds: 76,
    transitAndQaSeconds: 16,
    lockerZone: 'Cold Cubby (3°C)',
  },
  {
    id: 'boba',
    name: 'Brown Sugar Oat Pearl Tea',
    station: 'Station 03 · Steam-Regen Boba',
    thermalProfile: 'Cold Layered (3°C)',
    prepSeconds: 46,
    transitAndQaSeconds: 14,
    lockerZone: 'Cold Cubby (3°C)',
  },
  {
    id: 'espresso',
    name: 'Velvet Oat Cappuccino',
    station: 'Station 01 · Dual-Milk Espresso',
    thermalProfile: 'Hot (65°C)',
    prepSeconds: 38,
    transitAndQaSeconds: 12,
    lockerZone: 'Hot Cubby (62°C)',
  },
  {
    id: 'matcha',
    name: 'Iced Coconut Cloud Matcha',
    station: 'Station 02 · Matcha Vortex',
    thermalProfile: 'Cold Layered (3°C)',
    prepSeconds: 34,
    transitAndQaSeconds: 12,
    lockerZone: 'Cold Cubby (3°C)',
  },
  {
    id: 'mocktail',
    name: 'Hibiscus Coastal Spritz',
    station: 'Station 05 · 14-Valve Mocktail',
    thermalProfile: 'Sparkling (2°C)',
    prepSeconds: 22,
    transitAndQaSeconds: 10,
    lockerZone: 'Cold Cubby (3°C)',
  },
];

export interface ScheduledDrinkStep {
  readonly drink: SyncOrderDrink;
  readonly totalDurationSeconds: number;
  readonly startOffsetSeconds: number;
  readonly finishSeconds: number;
}

export interface ThermalSyncResult {
  readonly mode: 'synchronized' | 'naive';
  readonly makespanSeconds: number;
  readonly arrivalSpreadSeconds: number;
  readonly items: readonly ScheduledDrinkStep[];
}

export function computeThermalSyncSchedule(
  drinks: readonly SyncOrderDrink[],
  mode: 'synchronized' | 'naive',
): ThermalSyncResult {
  if (drinks.length === 0) {
    return {mode, makespanSeconds: 0, arrivalSpreadSeconds: 0, items: []};
  }

  const durations = drinks.map((d) => d.prepSeconds + d.transitAndQaSeconds);
  const makespanSeconds = Math.max(...durations);

  if (mode === 'naive') {
    const items: ScheduledDrinkStep[] = drinks.map((drink, idx) => {
      const totalDurationSeconds = durations[idx];
      return {
        drink,
        totalDurationSeconds,
        startOffsetSeconds: 0,
        finishSeconds: totalDurationSeconds,
      };
    });
    const minFinish = Math.min(...items.map((i) => i.finishSeconds));
    const maxFinish = Math.max(...items.map((i) => i.finishSeconds));
    return {
      mode,
      makespanSeconds,
      arrivalSpreadSeconds: maxFinish - minFinish,
      items,
    };
  }

  // Backward-scheduled thermal synchronization:
  // Target every drink to cross the Vision QA archway & enter its thermal locker within a <= 12 s window,
  // preserving microfoam, nugget-ice crispness, and smoothie viscosity simultaneously.
  const staggerOffsets = [0, 3, 6, 9, 12];
  const items: ScheduledDrinkStep[] = drinks.map((drink, idx) => {
    const totalDurationSeconds = durations[idx];
    const targetFinish = makespanSeconds - (staggerOffsets[idx % staggerOffsets.length] ?? 0);
    const startOffsetSeconds = Math.max(0, targetFinish - totalDurationSeconds);
    const finishSeconds = startOffsetSeconds + totalDurationSeconds;
    return {
      drink,
      totalDurationSeconds,
      startOffsetSeconds,
      finishSeconds,
    };
  });

  const minFinish = Math.min(...items.map((i) => i.finishSeconds));
  const maxFinish = Math.max(...items.map((i) => i.finishSeconds));

  return {
    mode,
    makespanSeconds: Math.max(...items.map((i) => i.finishSeconds)),
    arrivalSpreadSeconds: maxFinish - minFinish,
    items,
  };
}

export interface QueueTierRow {
  readonly arrivalRate: string;
  readonly spineUtilization: string;
  readonly medianWait: string;
  readonly p90Wait: string;
  readonly operatingState: string;
}

export const QUEUE_PERFORMANCE_TIERS: readonly QueueTierRow[] = [
  {
    arrivalRate: '120 drinks / hr',
    spineUtilization: '54% nominal',
    medianWait: '88.6 s',
    p90Wait: '158.5 s',
    operatingState: 'Optimal steady rush — sub-90 s median hospitality target',
  },
  {
    arrivalRate: '150 drinks / hr',
    spineUtilization: '68% peak design',
    medianWait: '104.5 s',
    p90Wait: '209.7 s',
    operatingState: 'Rated peak capacity — mobile pre-order pacing keeps cubbies clear',
  },
  {
    arrivalRate: '180 drinks / hr',
    spineUtilization: '>74% queueing knee',
    medianWait: '164.0 s',
    p90Wait: '334.9 s',
    operatingState: 'Non-linear queueing knee — app throttle shifts to scheduled pickup slots',
  },
];

export interface FleetCommandLoop {
  readonly number: string;
  readonly name: string;
  readonly stack: string;
  readonly slaTarget: string;
  readonly description: string;
}

export const FLEET_COMMAND_LOOPS: readonly FleetCommandLoop[] = [
  {
    number: '01',
    name: 'Deterministic Safety & Motion Control (Layer 1)',
    stack: 'Industrial Safety PLC + EtherCAT / Modbus TCP',
    slaTarget: '<10 ms cycle',
    description:
      'Governs E-stops, magnetic puck collision avoidance, boiler PID loops, FDA 41°F >30 min health lockouts, and 11.20 kW power load-shedding—immune to cloud outages.',
  },
  {
    number: '02',
    name: 'Edge AI Vision & Orchestration (Layer 2)',
    stack: 'NVIDIA Jetson Orin NX 16 GB (157 TOPS) + AWS IoT Greengrass v2',
    slaTarget: '<120 ms inference',
    description:
      'Runs 4-camera Vision QA inspection (fill meniscus, foam layering, lid/film seal integrity, foreign-object detection) and backward-schedules multi-drink group orders.',
  },
  {
    number: '03',
    name: 'Resilient Fleet Telemetry & Failover',
    stack: 'EMQX MQTT Broker + Dual-Carrier 5G + 1,500 VA LiFePO₄ UPS',
    slaTarget: '99.95% connectivity',
    description:
      'Streams sub-second sensor telemetry, barcode FIFO inventory depletion, and OTA firmware patches over dual-SIM 5G while UPS safely finishes in-progress cups during brownouts.',
  },
  {
    number: '04',
    name: 'Central NOC & Predictive Maintenance',
    stack: '$450/mo per-unit NOC + FieldOps Mobile SOP App',
    slaTarget: '98.5%+ field uptime',
    description:
      'Monitors grinder motor current, pump pressure decay, CO₂ sensor heartbeat, and automated 2:00 AM CIP validation certificates—auto-dispatching pre-kitted spares before failure.',
  },
];

export interface CipStage {
  readonly stage: string;
  readonly window: string;
  readonly chemistryAndTemp: string;
  readonly targetSubsystems: string;
  readonly verificationGate: string;
}

export const CIP_STAGES: readonly CipStage[] = [
  {
    stage: '01 · Pre-Rinse Flush',
    window: '02:00 – 02:10',
    chemistryAndTemp: 'Potable warm water @ 40–45°C (104–113°F)',
    targetSubsystems: 'Dual milk lines, matcha vortex bowl, smoothie spindles, syrup nozzles',
    verificationGate: 'Optical turbidity sensor confirms gross solids cleared before detergent injection',
  },
  {
    stage: '02 · Alkaline Protein & Fat Wash',
    window: '02:10 – 02:28',
    chemistryAndTemp: 'NSF-listed alkaline cleaner @ 65–70°C (149–158°F)',
    targetSubsystems: 'Dairy & oat milk manifolds, espresso brew groups, puree transfer tubes',
    verificationGate: 'Inline conductivity & flow sensors verify chemical concentration + 1.5 m/s turbulent flow',
  },
  {
    stage: '03 · Intermediate Rinse & Acid Descale',
    window: '02:28 – 02:42',
    chemistryAndTemp: 'Potable flush + food-grade citric/phosphoric acid cycle (3× weekly)',
    targetSubsystems: 'Milkstone-prone steam injectors, 80°C matcha boiler, espresso heat exchangers',
    verificationGate: 'pH & conductivity return to potable baseline (<10 µS/cm variance)',
  },
  {
    stage: '04 · Thermal SIP & 275 nm UV-C Polish',
    window: '02:42 – 02:54',
    chemistryAndTemp: '85°C (185°F) sanitizing rinse + 275 nm UV-C LED inline reactor (no ozone)',
    targetSubsystems: 'All beverage-contact lines, ice chute, carbonator water feed, locker surfaces',
    verificationGate: 'RTD thermal hold log ≥82°C for ≥60 s; UV-C photodiode confirms ≥40 mJ/cm² dose',
  },
  {
    stage: '05 · Blow-Dry Purge & Digital Certificate',
    window: '02:54 – 03:00',
    chemistryAndTemp: '0.2 µm HEPA-filtered sterile air purge + automated pressure decay test',
    targetSubsystems: 'Entire fluidic manifold & magnetic puck track drainage',
    verificationGate: 'Signed cryptographic CIP certificate uploaded to NOC; failure locks morning sales',
  },
];

export interface ComplianceStandard {
  readonly code: string;
  readonly authority: string;
  readonly scope: string;
  readonly engineeringImplementation: string;
}

export const COMPLIANCE_MATRIX: readonly ComplianceStandard[] = [
  {
    code: 'UL 751 (Ed. 9)',
    authority: 'Underwriters Laboratories',
    scope: 'Electrical safety for commercial beverage vending & automated food machines',
    engineeringImplementation:
      'Hermetically separated dry electrical bay (Zone D), GFCI/ground-fault protection, dual interlock service doors, and 11.20 kW PLC load-shedding.',
  },
  {
    code: 'NSF/ANSI 25-2023',
    authority: 'NSF International',
    scope: 'Sanitation, cleanability, and food-contact material standards for vending machines',
    engineeringImplementation:
      '316L stainless steel food zones, ≥1/4" coved internal corners, zero exposed threads, IP65/69K linear spine, and validated automated CIP/SIP.',
  },
  {
    code: 'FDA 4-204.111 / .121 / .123',
    authority: 'U.S. FDA Food Code',
    scope: 'TCS food temperature control, automatic shutoff lockouts & sealed cup protection',
    engineeringImplementation:
      'Dual redundant RTDs trigger hardware sales lockout if milk/puree exceeds 41°F (5°C) for >30 min; barcode FIFO enforces 7-day 3-501.17 date-mark lockouts.',
  },
  {
    code: 'CA HSC § 114145(c)',
    authority: 'California Retail Food Code',
    scope: 'Local health-department plan check, HACCP variance & commissary pairing',
    engineeringImplementation:
      'Pre-engineered HACCP dossier for automated multi-beverage dispensing, sealed cup sleeves (§ 114145(d)), and mandatory licensed regional commissary pairing.',
  },
  {
    code: 'UL 60335-2-89',
    authority: 'UL / EPA SNAP',
    scope: 'Commercial refrigeration using low-GWP flammable A3 refrigerants (R-290)',
    engineeringImplementation:
      'Independent hermetically sealed R-290 refrigeration circuits each capped strictly ≤150 g charge, paired with spark-free brushless EC fans.',
  },
  {
    code: 'ASSE 1022',
    authority: 'ASSE / Plumbing Code',
    scope: 'Backflow prevention for carbonated beverage dispensers & potable water tie-ins',
    engineeringImplementation:
      'Dedicated vented dual-check ASSE 1022 backflow preventer ahead of the McCann carbonator to eliminate copper-leaching hazards.',
  },
  {
    code: 'NFPA 55 / IFC 5307',
    authority: 'Fire & Mechanical Code',
    scope: 'Compressed CO₂ & beverage gas safety in enclosed commercial lobbies',
    engineeringImplementation:
      'Continuous NDIR CO₂ gas detector inside utility base with 5,000 ppm low / 30,000 ppm high alarm, solenoid shutoff, and automatic exhaust boost.',
  },
  {
    code: 'ADA 2010 / ICC A117.1-2027 & PCI v4.0.1',
    authority: 'DOJ / ICC / PCI SSC',
    scope: 'Accessible reach ranges, tactile/voice navigation & P2PE payment security',
    engineeringImplementation:
      'Dual 22" HMIs and lower pickup lockers positioned strictly within 15"–48" reach envelopes; PCI PTS v7.0 P2PE contactless readers + tactile Storm-class keypad.',
  },
];

export interface PavilionZone {
  readonly zone: string;
  readonly title: string;
  readonly environment: string;
  readonly contents: string;
  readonly isolationSpec: string;
}

export const PAVILION_ZONES: readonly PavilionZone[] = [
  {
    zone: 'Zone A',
    title: 'Guest Hospitality Facade & Acoustic Theatre',
    environment: 'Ambient lobby · 3000K/5000K layered lighting',
    contents:
      'ASTM E84 Class-A wood-look fluted aluminum slats, forest green #012D1D canopy, satin brass ZoeBrew lettering, dual 22" ADA HMIs, heated STC-42 anti-condensation viewing glass, and 12-cubby thermal pickup wall.',
    isolationSpec: 'Zero guest access to moving machinery; STC-42 acoustic glazing cuts interior blend sound to ambient whisper.',
  },
  {
    zone: 'Zone B',
    title: 'Hygienic Wet Craft Bay & Linear Spine',
    environment: 'Washdown IP65/69K · Positive filtered airflow',
    contents:
      '5 modular beverage stations, 8-mover Hygienic Linear Magnetic Puck Spine, 4-column anti-jam cup droppers, hybrid film sealer / snap-lidder, and 4-camera Vision QA archway.',
    isolationSpec: 'Coved 316L stainless floor pan sloped to central 10–15 GPM hydromechanical solids trap.',
  },
  {
    zone: 'Zone C',
    title: 'Dual-Zone R-290 Cold-Chain & Utility Core',
    environment: '2–4°C Chilled + -18°C Frozen + 35°F Kombucha',
    contents:
      '4× 10 L milk BiBs, 4× 2-gal puree BiBs, 80 frozen sous-vide boba cartridges, 4× 3 kg IQF fruit hoppers, 2× 5-gal kombucha kegs, blended RO + 275 nm UV-C water pack, and 580 lb/day Follett ice core.',
    isolationSpec: 'Independent ≤150 g R-290 circuits; overhead 954–1,272 CFM EC fans isolate 5,000 BTU/hr ice condenser heat.',
  },
  {
    zone: 'Zone D',
    title: 'Hermetically Isolated Dry Electronics & Power Bay',
    environment: 'Sealed dry NEMA cabinet · Filtered cooling',
    contents:
      'Industrial Safety PLC, NVIDIA Jetson Orin NX 16 GB edge node, 11.20 kW load-shedding relays, dual-SIM 5G router, and 1,500 VA LiFePO₄ UPS.',
    isolationSpec: 'Physically bulkheaded above wet lines with UL 751 Ed. 9 drip shields and separate technician access interlock.',
  },
];

export interface MepSpecRow {
  readonly utility: string;
  readonly requirement: string;
  readonly designLoadAndNotes: string;
}

export const MEP_SPECIFICATIONS: readonly MepSpecRow[] = [
  {
    utility: 'Electrical Power Supply',
    requirement: '208 V, 3-Phase, 4-Wire + Neutral, 50 A dedicated circuit (80 A 1-Phase fallback)',
    designLoadAndNotes:
      '18.50 kW connected nameplate; 8.74 kW diversified peak; deterministic PLC load-shedding caps instantaneous draw strictly ≤11.20 kW (34.5 A @ PF 0.90).',
  },
  {
    utility: 'Daily Energy Consumption',
    requirement: '133.7 kWh / day modeled baseline',
    designLoadAndNotes:
      '6.98 kW avg × 18 hr active + 1.35 kW × 6 hr overnight sleep -> $24.07/day ($722/mo) at $0.18/kWh commercial rate.',
  },
  {
    utility: 'Thermal Heat Rejection & Exhaust',
    requirement: '20,600 BTU/hr peak (1.72 tons) · 12,772 BTU/hr avg (1.06 tons)',
    designLoadAndNotes:
      'Overhead EC fans exhaust 954 CFM (@ ΔT = 20°F) to 1,272 CFM (@ ΔT = 15°F) into high-bay ambient air or ceiling return ducting.',
  },
  {
    utility: 'Potable Water & SCA Filtration',
    requirement: '1× 1/2" cold potable line (35–70 psi, <25°C) + ASSE 1022 backflow',
    designLoadAndNotes:
      '36.8–65.0 gal/day (120–300 cups/day). Blended RO + remineralization targets SCA specs: 150 mg/L TDS, 68 mg/L Ca hardness, 40 mg/L alkalinity, pH 7.0 + 275 nm UV-C LED.',
  },
  {
    utility: 'Greywater & Solids Drainage',
    requirement: '26.6–39.4 gal/day outflow · 2" indirect floor drain OR overhead tie-in',
    designLoadAndNotes:
      '10–15 GPM hydromechanical grease/solids interceptor ahead of 180°F-rated 1/2 HP automatic lift pump (3/8" solids) eliminates concrete floor trenching in lobbies.',
  },
  {
    utility: 'Structural Floor Loading',
    requirement: '~1,350 kg (~2,976 lb) wet operating weight across 5.61 m²',
    designLoadAndNotes:
      '~241 kg/m² (~49.6 lb/sq ft) distributed load — clears standard 80–100 psf commercial lobby, hospital, and airport concourse slabs without reinforcement.',
  },
];

export interface AutonomyRow {
  readonly category: string;
  readonly formatAndTemp: string;
  readonly shelfLife: string;
  readonly loadedAutonomy: string;
  readonly controlProtocol: string;
}

export const AUTONOMY_CONSUMABLES: readonly AutonomyRow[] = [
  {
    category: 'Dairy & Barista Oat/Almond Milk',
    formatAndTemp: '4× 10 L aseptic/ESL BiB (20 L dairy + 20 L plant) @ 2–4°C',
    shelfLife: 'Unopened: 2–6+ mo · Connected: 5–7 days max',
    loadedAutonomy: '40 L (~235 milk drinks) -> ~428 mixed drinks',
    controlProtocol: 'Barcode scan at load; FDA 7-day lockout + 41°F >30 min health-lock.',
  },
  {
    category: 'Whole-Bean Espresso & Decaf',
    formatAndTemp: '2× 1.2 kg lockable tinted hoppers (degassing bags)',
    shelfLife: 'Unopened: 3–6 mo · In hopper: 7–10 days optimal',
    loadedAutonomy: '2.4 kg (133 double shots @ 18 g) -> ~416 mixed drinks',
    controlProtocol: 'Optical low-hopper alerts; auto-grind compensation as beans age.',
  },
  {
    category: 'Ceremonial Matcha & Hojicha',
    formatAndTemp: '2× 500 g N₂-flushed opaque pouches w/ desiccant lock',
    shelfLife: 'Unopened: 12 mo · Loaded N₂ canister: 14 days',
    loadedAutonomy: '1,000 g (250–285 servings) -> ~1,785 mixed drinks',
    controlProtocol: 'Blocks UV/humidity oxidation; ±0.1 g dosing stops $0.50/cup scoop drift.',
  },
  {
    category: 'Frozen Sous-Vide & Crystal Boba',
    formatAndTemp: '80× 55 g frozen tapioca (-18°C) + 2× 4 kg crystal/popping (4°C)',
    shelfLife: 'Frozen tapioca: 1,080 days · Opened crystal: 14–21 days',
    loadedAutonomy: '80 tapioca + 100 crystal -> ~444 mixed drinks',
    controlProtocol: 'On-demand steam regeneration eliminates 4–6 hr retrogradation waste.',
  },
  {
    category: 'IQF Whole Fruit & Aseptic Purees',
    formatAndTemp: '4× 3 kg IQF hoppers (-18°C) + 4× 7.5 L aseptic BiBs (3°C)',
    shelfLife: 'IQF: 12–18 mo · Connected BiB chilled: 14–21 days',
    loadedAutonomy: '20+ kg fruit/puree (142+ smoothies) -> ~790 mixed drinks',
    controlProtocol: 'Eliminates fresh-produce trimming & bruising; barrier pouches block oxidation.',
  },
  {
    category: 'Botanicals, Syrups & Draft Kombucha',
    formatAndTemp: '1.5–3 L botanical pouches (3°C) + 2× 5-gal kegs @ 35°F',
    shelfLife: 'Botanicals: 3–12 wk · Kombucha @ 35°F: 30–45 days',
    loadedAutonomy: '~500+ mocktail & kombucha servings',
    controlProtocol: 'Continuous 35°F cold chain arrests secondary fermentation (<0.5% ABV).',
  },
  {
    category: 'Cups, Snap Lids & Sealing Film',
    formatAndTemp: '4× 100-cup magazines + film roll + 250 snap lids',
    shelfLife: 'Original sealed sanitary sleeves (CA HSC § 114145(d))',
    loadedAutonomy: '400 cups -> 380–400 mixed drinks (Binding Limit)',
    controlProtocol: 'Defines clean 350–400 mixed drinks/24h single-visit field replenishment cycle.',
  },
];

export interface FieldOpsPhase {
  readonly step: string;
  readonly duration: string;
  readonly title: string;
  readonly details: string;
}

export const FIELD_OPS_SOP: readonly FieldOpsPhase[] = [
  {
    step: '01',
    duration: '5 min',
    title: 'Pre-Entry Audit & Hygiene Verification',
    details:
      'Unlock service mode via NFC badge, verify signed 2:00 AM automated CIP certificate and uninterrupted cold-chain RTD logs, and run rotating weekly ATP swab on one food-contact nozzle.',
  },
  {
    step: '02',
    duration: '15 min',
    title: 'Barcode-Tracked Replenishment',
    details:
      'Swap depleted BiB milk/puree pouches, frozen boba cassettes, and bean hoppers with mandatory lot-code scans (updating FIFO locks); load sealed cup sleeves; empty grounds and dry reject bins.',
  },
  {
    step: '03',
    duration: '12 min',
    title: 'Preventive Inspection & Hospitality Reset',
    details:
      'Sanitize heated anti-fog glazing, ADA touchscreens, P2PE readers, and thermal locker cubbies; inspect cup-dropper optics, film platen, and solids trap level; restock compostable straw caddy.',
  },
  {
    step: '04',
    duration: '5 min',
    title: 'Automated Calibration & NOC Release',
    details:
      'Run 60-second PLC self-diagnostic (shuttle homing, 4-cam CV clarity, pressure/RTD check, CO₂ detector heartbeat); verify door-latch interlock before remote NOC re-enables guest sales.',
  },
];

export interface BomSubsystemRow {
  readonly code: string;
  readonly subsystem: string;
  readonly flagshipPilot: number;
  readonly flagshipScale: number;
  readonly core3Scale: number | null;
  readonly specNote: string;
}

export const BOM_SUBSYSTEMS: readonly BomSubsystemRow[] = [
  {
    code: '01',
    subsystem: 'Espresso w/ Dual-Milk Allergen Separation',
    flagshipPilot: 25_500,
    flagshipScale: 19_125,
    core3Scale: 19_125,
    specNote: 'Franke SB1200 / Eversys Cameo C2m dual-line OEM',
  },
  {
    code: '02',
    subsystem: 'Automated Matcha Mill/Sifter + Vortex + 80°C Boiler',
    flagshipPilot: 6_500,
    flagshipScale: 4_550,
    core3Scale: 4_550,
    specNote: 'Cuzen Pro / LouJi-class OEM module, N₂ hopper',
  },
  {
    code: '03',
    subsystem: 'Boba Steam-Regen Pearl Doser + Tea Manifold + Film Sealer',
    flagshipPilot: 11_500,
    flagshipScale: 8_050,
    core3Scale: null,
    specNote: 'Frozen sous-vide regeneration + 500/hr auto sealer (Phase 2 Bolt-On)',
  },
  {
    code: '04',
    subsystem: 'Dual Quiet Blend-in-Cup Smoothie Module (-18°C IQF + BiB)',
    flagshipPilot: 19_500,
    flagshipScale: 14_040,
    core3Scale: null,
    specNote: 'Dual ~64 dBA shrouds, IQF augers + BiB pumps (Phase 2 Bolt-On)',
  },
  {
    code: '05',
    subsystem: 'Mocktail/Kombucha 14-Valve Micro-Dose + Carbonator + Chiller',
    flagshipPilot: 9_200,
    flagshipScale: 6_624,
    core3Scale: 9_564,
    specNote: '14 peristaltic pumps, McCann carbonator, 35°F keg (Core-3 +$2,940 crystal/popping boba)',
  },
  {
    code: '06',
    subsystem: 'Shared Ice Core (580 lb/day R-290 + 50 lb Metered Bin)',
    flagshipPilot: 12_200,
    flagshipScale: 9_150,
    core3Scale: 9_150,
    specNote: 'Upgraded Follett Horizon Elite RIDE + ID50X metered nugget ice bin',
  },
  {
    code: '07',
    subsystem: 'Shared Dual-Zone NSF-7 R-290 Cold-Chain Base',
    flagshipPilot: 7_400,
    flagshipScale: 5_328,
    core3Scale: 5_328,
    specNote: 'Independent ≤150 g R-290 circuits, FDA health lockouts',
  },
  {
    code: '08',
    subsystem: 'Hygienic Linear Puck Spine (8 Movers) + Droppers + Snap-Lidder',
    flagshipPilot: 18_500,
    flagshipScale: 12_580,
    core3Scale: 10_480,
    specNote: 'IP65/69K stainless rail, 4-col droppers (shorter Core-3 spine)',
  },
  {
    code: '09',
    subsystem: '12-Cubby Thermal Pass-Through Smart Pickup Lockers',
    flagshipPilot: 13_500,
    flagshipScale: 9_450,
    core3Scale: 9_450,
    specNote: '4 Hot / 4 Cold / 4 Ambient, Hatco/Apex NSF & UL EPH',
  },
  {
    code: '10',
    subsystem: 'Compute, Vision, Payments & UI Stack',
    flagshipPilot: 10_400,
    flagshipScale: 7_800,
    core3Scale: 7_800,
    specNote: 'Safety PLC, Jetson Orin NX 16 GB + 4 cams, 2× 22" ADA HMI, PCI 7.x, UPS, Dual-5G',
  },
  {
    code: '11',
    subsystem: 'Water, Sanitation & MEP Utility Pack',
    flagshipPilot: 6_800,
    flagshipScale: 5_100,
    core3Scale: 5_100,
    specNote: 'Blended RO+remin, 275 nm UV-C LED, ASSE 1022, auto-CIP, solids trap/lift, CO₂ NDIR',
  },
  {
    code: '12',
    subsystem: 'Architectural Warm Café Pavilion Enclosure',
    flagshipPilot: 19_000,
    flagshipScale: 13_300,
    core3Scale: 11_200,
    specNote: 'Steel frame, ASTM E84 wood-look Al slats, STC-42 heated VIG, botanicals (2.6 m Core-3)',
  },
  {
    code: '13',
    subsystem: 'Factory Assembly, Harnessing & 48-Hr QA Burn-In',
    flagshipPilot: 11_000,
    flagshipScale: 7_150,
    core3Scale: 7_150,
    specNote: 'Full thermal, CIP, and multi-cycle cup-drop burn-in prior to shipment',
  },
];

export interface VenueArchetypeRow {
  readonly archetype: string;
  readonly dailyCupsAndDays: string;
  readonly netAsp: string;
  readonly rentStructure: string;
  readonly annualNetRevenue: string;
  readonly annualFieldOps: string;
  readonly annualEbitda: string;
  readonly ebitdaMargin: string;
  readonly paybackWithRamp: string;
  readonly fiveYearIrr: string;
  readonly highlight?: string;
}

export const VENUE_ARCHETYPES: readonly VenueArchetypeRow[] = [
  {
    archetype: 'Tier-1 Airport Concourse (Airside 24/7)',
    dailyCupsAndDays: '220 / 365',
    netAsp: '$7.25',
    rentStructure: '17% / $3,000 mo MAG',
    annualNetRevenue: '$559,121',
    annualFieldOps: '$28,688',
    annualEbitda: '$264,036',
    ebitdaMargin: '47.2%',
    paybackWithRamp: '9.7 mo',
    fiveYearIrr: '144.0%',
    highlight: 'Highest EBITDA upside — requires ACDBE & MAG abatement',
  },
  {
    archetype: 'Major Transit Hub / Luxury Mall',
    dailyCupsAndDays: '175 / 360',
    netAsp: '$6.75',
    rentStructure: '15% / $2,200 mo MAG',
    annualNetRevenue: '$408,410',
    annualFieldOps: '$26,150',
    annualEbitda: '$182,781',
    ebitdaMargin: '44.8%',
    paybackWithRamp: '13.1 mo',
    fiveYearIrr: '105.4%',
  },
  {
    archetype: '24/7 Major Hospital / Medical Center',
    dailyCupsAndDays: '160 / 365',
    netAsp: '$6.40',
    rentStructure: '12% / $1,200 mo MAG',
    annualNetRevenue: '$358,959',
    annualFieldOps: '$26,348',
    annualEbitda: '$161,202',
    ebitdaMargin: '44.9%',
    paybackWithRamp: '14.1 mo',
    fiveYearIrr: '95.1%',
    highlight: 'Strongest risk-adjusted Phase 1 launch venue',
  },
  {
    archetype: 'Flagship University Student Union',
    dailyCupsAndDays: '185 / 245',
    netAsp: '$6.10',
    rentStructure: '14% / $1,000 mo MAG',
    annualNetRevenue: '$265,534',
    annualFieldOps: '$21,598',
    annualEbitda: '$101,990',
    ebitdaMargin: '38.4%',
    paybackWithRamp: '20.4 mo',
    fiveYearIrr: '57.1%',
  },
  {
    archetype: 'Class-A Urban Office Lobby (M–F)',
    dailyCupsAndDays: '130 / 250',
    netAsp: '$6.35',
    rentStructure: '8% / $600 mo MAG',
    annualNetRevenue: '$198,203',
    annualFieldOps: '$19,280',
    annualEbitda: '$79,195',
    ebitdaMargin: '40.0%',
    paybackWithRamp: '24.9 mo',
    fiveYearIrr: '42.3%',
  },
];

export interface RolloutPhase {
  readonly phase: string;
  readonly timeline: string;
  readonly fleetScale: string;
  readonly title: string;
  readonly summary: string;
  readonly milestones: readonly string[];
}

export const ROLLOUT_PHASES: readonly RolloutPhase[] = [
  {
    phase: 'Phase 0',
    timeline: 'Months 1–6',
    fleetScale: 'Certification & Bench Lock',
    title: 'Certification Lock & 1,000-Hour Bench Validation',
    summary:
      'Freeze modular chassis engineering drawings and clear accredited third-party lab testing before installing the first public pavilion.',
    milestones: [
      'Complete UL 751 Ed. 9, NSF/ANSI 25-2023, UL 60335-2-89 (≤150 g R-290), and PCI PTS v7.0 / DSS v4.0.1 certification',
      'Execute 48-hour continuous thermal & 2:00 AM automated CIP/SIP burn-in on production units',
      'Pass multi-thousand-cycle anti-jam cup-dropper and magnetic spine endurance testing',
    ],
  },
  {
    phase: 'Phase 1',
    timeline: 'Months 7–15',
    fleetScale: '6–8 Units · 1 Metro Hub',
    title: 'Modular Core-3 Metro Density Cluster',
    summary:
      'Lock in 1:6 field-ops economics from day one by clustering 6–8 Modular Core-3 pavilions ($109.4K scale / $148.7K pilot CapEx) within 20 minutes of one licensed commissary.',
    milestones: [
      'Launch in 24/7 major hospitals, transit hubs, and flagship corporate campuses',
      'Deliver Allergen-Isolated Espresso, Fresh-Milled Matcha, Cold Mocktails, Draft Kombucha & Crystal/Popping Boba',
      'Target 118 cups/day baseline ($92,502 steady-state EBITDA, 37.5% margin, 18.8-mo payback, 41.9 cups/day break-even)',
    ],
  },
  {
    phase: 'Phase 2',
    timeline: 'Months 16–30',
    fleetScale: '25–100+ Units · Multi-Metro',
    title: 'Flagship 5-Station Expansion & Airside Airport Scale',
    summary:
      'Once core spine uptime, Jetson Vision QA, thermal lockers, and AWS Greengrass telemetry sustain ≥98.5% verified uptime, bolt on Phase 2 stations into pre-wired bays.',
    milestones: [
      'Bolt on Dual Quiet ~64 dBA Blend-in-Cup Smoothies and Frozen Sous-Vide Tapioca Steam-Regen + Film Sealer',
      'Expand into Tier-1 airside airport concourses via certified ACDBE joint ventures & percentage-rent pilots',
      'Combine company-owned flagship hubs with 60-month financed equipment placements + recurring SaaS/NOC/BiB supply',
    ],
  },
];

// ============================================================================
// Pure Unit Economics & Route-Density Calculation Engine (Unit Tested)
// ============================================================================

export type PavilionConfigId = 'flagship-scale' | 'core3-scale' | 'flagship-pilot';
export type RouteDensityId = '1:3' | '1:6' | '1:9';

export interface PavilionConfigSpec {
  readonly id: PavilionConfigId;
  readonly label: string;
  readonly shortLabel: string;
  readonly hardwareBom: number;
  readonly siteCapex: number;
  readonly deployedCapex: number;
  readonly defaultDailyCups: number;
  readonly netAsp: number;
  readonly blendedCogs: number;
  readonly utilitiesAnnual: number;
  readonly operatingDays: number;
}

export const PAVILION_CONFIGS: Readonly<Record<PavilionConfigId, PavilionConfigSpec>> = {
  'flagship-scale': {
    id: 'flagship-scale',
    label: 'Flagship 5-Station (50+ Scale)',
    shortLabel: 'Flagship Scale',
    hardwareBom: 122_247,
    siteCapex: 13_500,
    deployedCapex: 135_747,
    defaultDailyCups: 140,
    netAsp: 6.54,
    blendedCogs: 1.58,
    utilitiesAnnual: 11_400,
    operatingDays: 350,
  },
  'core3-scale': {
    id: 'core3-scale',
    label: 'Modular Core-3 Phase 1 (50+ Scale)',
    shortLabel: 'Core-3 Scale',
    hardwareBom: 98_897,
    siteCapex: 10_500,
    deployedCapex: 109_397,
    defaultDailyCups: 118,
    netAsp: 6.22,
    blendedCogs: 1.4,
    utilitiesAnnual: 9_425,
    operatingDays: 350,
  },
  'flagship-pilot': {
    id: 'flagship-pilot',
    label: 'Flagship 5-Station (Pilot 1–5 Units)',
    shortLabel: 'Flagship Pilot',
    hardwareBom: 171_000,
    siteCapex: 13_500,
    deployedCapex: 184_500,
    defaultDailyCups: 140,
    netAsp: 6.54,
    blendedCogs: 1.58,
    utilitiesAnnual: 11_400,
    operatingDays: 350,
  },
};

export interface RouteDensitySpec {
  readonly id: RouteDensityId;
  readonly label: string;
  readonly annualFieldOps: number;
  readonly dailyFieldOps: number;
  readonly description: string;
}

export const ROUTE_DENSITIES: Readonly<Record<RouteDensityId, RouteDensitySpec>> = {
  '1:3': {
    id: '1:3',
    label: 'Sparse Pilot (1 Tech : 3 Units)',
    annualFieldOps: 37_242,
    dailyFieldOps: 106.4,
    description: 'Early market entry before route clustering matures',
  },
  '1:6': {
    id: '1:6',
    label: 'Metro Cluster (1 Tech : 6 Units)',
    annualFieldOps: 25_754,
    dailyFieldOps: 73.58,
    description: 'Target 20-min commissary radius (-31% field cost vs 1:3)',
  },
  '1:9': {
    id: '1:9',
    label: 'Dense Hub (1 Tech : 9 Units)',
    annualFieldOps: 21_925,
    dailyFieldOps: 62.64,
    description: 'Multi-terminal airport or major medical district cluster',
  },
};

export interface EconomicsInputs {
  readonly configId: PavilionConfigId;
  readonly routeDensity: RouteDensityId;
  readonly dailyCups: number;
  readonly venueRevSharePct: number; // 0 to 20
}

export interface EconomicsResult {
  readonly config: PavilionConfigSpec;
  readonly route: RouteDensitySpec;
  readonly annualActiveCups: number;
  readonly annualNetRevenue: number;
  readonly annualCogs: number;
  readonly annualGrossProfit: number;
  readonly grossMarginPct: number;
  readonly annualVenueRent: number;
  readonly annualProcessingCost: number;
  readonly annualFixedOpEx: number;
  readonly annualEbitda: number;
  readonly ebitdaMarginPct: number;
  readonly year1Ebitda: number;
  readonly paybackMonths: number | null;
  readonly breakEvenCupsPerDay: number;
  readonly monthlyLeasePayment: number;
  readonly monthlyFreeCashFlow: number;
  readonly section179TaxShield: number;
}

const UPTIME_FACTOR = 0.98;
const REMAKE_RATE = 0.02;
const PAYMENT_PCT = 0.026;
const PAYMENT_FIXED_PER_CUP = 0.08;
const MAINTENANCE_RATE = 0.06;
const TELECOM_INSURANCE_ANNUAL = 4_440;
const NOC_ANNUAL = 5_400;
const YEAR1_RAMP = 0.75;
const LEASE_APR = 0.115;
const LEASE_MONTHS = 60;
const FEDERAL_CORP_TAX_RATE = 0.21;

export function calculatePavilionEconomics(inputs: EconomicsInputs): EconomicsResult {
  const config = PAVILION_CONFIGS[inputs.configId];
  const route = ROUTE_DENSITIES[inputs.routeDensity];
  const dailyCups = Math.max(10, Math.min(400, inputs.dailyCups));
  const revShareRate = Math.max(0, Math.min(0.3, inputs.venueRevSharePct / 100));

  const annualActiveCups = dailyCups * config.operatingDays * UPTIME_FACTOR;
  const annualPaidCups = annualActiveCups * (1 - REMAKE_RATE);
  const annualNetRevenue = annualPaidCups * config.netAsp;
  const annualCogs = annualActiveCups * config.blendedCogs;
  const annualGrossProfit = annualNetRevenue - annualCogs;
  const grossMarginPct = annualNetRevenue > 0 ? (annualGrossProfit / annualNetRevenue) * 100 : 0;

  const annualVenueRent = annualNetRevenue * revShareRate;
  const annualProcessingCost =
    annualNetRevenue * PAYMENT_PCT + annualPaidCups * PAYMENT_FIXED_PER_CUP;

  const annualMaintenance = config.hardwareBom * MAINTENANCE_RATE;
  const annualFixedOpEx =
    route.annualFieldOps +
    config.utilitiesAnnual +
    annualMaintenance +
    TELECOM_INSURANCE_ANNUAL +
    NOC_ANNUAL;

  const contributionMargin =
    annualNetRevenue - annualCogs - annualVenueRent - annualProcessingCost;
  const annualEbitda = contributionMargin - annualFixedOpEx;
  const ebitdaMarginPct = annualNetRevenue > 0 ? (annualEbitda / annualNetRevenue) * 100 : 0;

  // Year-1 demand ramp at 75% of steady-state volume against full fixed OpEx
  const year1Ebitda = YEAR1_RAMP * contributionMargin - annualFixedOpEx;

  let paybackMonths: number | null = null;
  if (annualEbitda > 0) {
    if (year1Ebitda >= config.deployedCapex) {
      paybackMonths = (config.deployedCapex / year1Ebitda) * 12;
    } else {
      const remainingCapex = config.deployedCapex - Math.max(0, year1Ebitda);
      const steadyMonthlyEbitda = annualEbitda / 12;
      paybackMonths = 12 + remainingCapex / steadyMonthlyEbitda;
    }
  }

  const netRevPerActiveCup = (1 - REMAKE_RATE) * config.netAsp;
  const variableCostPerActiveCup =
    config.blendedCogs +
    netRevPerActiveCup * (revShareRate + PAYMENT_PCT) +
    (1 - REMAKE_RATE) * PAYMENT_FIXED_PER_CUP;
  const contributionPerActiveCup = netRevPerActiveCup - variableCostPerActiveCup;
  const breakEvenCupsPerDay =
    contributionPerActiveCup > 0
      ? annualFixedOpEx / (config.operatingDays * UPTIME_FACTOR * contributionPerActiveCup)
      : 999;

  const monthlyRate = LEASE_APR / 12;
  const monthlyLeasePayment =
    (config.deployedCapex * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -LEASE_MONTHS));
  const monthlyFreeCashFlow = annualEbitda / 12 - monthlyLeasePayment;
  const section179TaxShield = config.hardwareBom * FEDERAL_CORP_TAX_RATE;

  return {
    config,
    route,
    annualActiveCups: Math.round(annualActiveCups),
    annualNetRevenue: Math.round(annualNetRevenue),
    annualCogs: Math.round(annualCogs),
    annualGrossProfit: Math.round(annualGrossProfit),
    grossMarginPct: Number(grossMarginPct.toFixed(1)),
    annualVenueRent: Math.round(annualVenueRent),
    annualProcessingCost: Math.round(annualProcessingCost),
    annualFixedOpEx: Math.round(annualFixedOpEx),
    annualEbitda: Math.round(annualEbitda),
    ebitdaMarginPct: Number(ebitdaMarginPct.toFixed(1)),
    year1Ebitda: Math.round(year1Ebitda),
    paybackMonths: paybackMonths !== null ? Number(paybackMonths.toFixed(1)) : null,
    breakEvenCupsPerDay: Number(breakEvenCupsPerDay.toFixed(1)),
    monthlyLeasePayment: Math.round(monthlyLeasePayment),
    monthlyFreeCashFlow: Math.round(monthlyFreeCashFlow),
    section179TaxShield: Math.round(section179TaxShield),
  };
}
