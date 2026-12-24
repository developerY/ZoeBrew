import {AccentTone, ZOEBREW_IMAGES} from './zoebrew-data';
import {RecipeCategoryId} from './signature-recipes-data';

export const ACADEMY_IMAGES = {
  heroBaristaCraft: '/src/assets/images/academy_barista_craft_1798068919268.jpg',
  espressoDial: '/src/assets/images/academy_espresso_dial_1798068921767.jpg',
  matchaWhisk: '/src/assets/images/academy_matcha_whisk_1798068922346.jpg',
  mocktailCraft: '/src/assets/images/academy_mocktail_craft_1798068922560.jpg',
  botanicalLab: '/src/assets/images/academy_botanical_lab_1798068923049.jpg',
  sensoryFlight: '/src/assets/images/academy_sensory_flight_1798068924242.jpg',
} as const;

export type MasterclassId = Exclude<RecipeCategoryId, 'all'>;

export interface AcademyGalleryImage {
  url: string;
  alt: string;
  caption: string;
}

export interface CraftStudioSpotlight {
  id: string;
  discipline: string;
  title: string;
  techniqueNote: string;
  metricLabel: string;
  imageUrl: string;
  imageAlt: string;
  accentTone: AccentTone;
  linkedMasterclassId: MasterclassId;
}

export interface AcademyStep {
  title: string;
  detail: string;
}

export interface QualityDimension {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface SensoryDimensionRow {
  dimension: string;
  whatToAssess: string;
  usefulLanguage: string;
}

export interface FlavorComponent {
  name: string;
  role: string;
  icon: string;
}

export interface ToolkitGroup {
  title: string;
  icon: string;
  items: readonly string[];
}

export interface MasterclassSection {
  heading: string;
  summary?: string;
  bullets: readonly string[];
  ordered?: boolean;
}

export interface FaultRow {
  fault: string;
  cause: string;
  correction: string;
}

export interface RecipeCoachingRow {
  code: string;
  name: string;
  focus: string;
  whatToPerfect: string;
}

export interface CategoryMasterclass {
  id: MasterclassId;
  number: number;
  numberLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  standard: string;
  accentTone: AccentTone;
  icon: string;
  heroImageUrl: string;
  heroImageAlt: string;
  galleryImages: readonly AcademyGalleryImage[];
  keyHighlights: readonly string[];
  sections: readonly MasterclassSection[];
  faults: readonly FaultRow[];
  pairings: readonly string[];
  recipeCoachingMap: readonly RecipeCoachingRow[];
  practiceDrills: readonly string[];
  passStandard: string;
}

export interface ScorecardDimension {
  id: string;
  label: string;
  prompt: string;
}

export interface ScorecardEvaluation {
  ratedCount: number;
  totalDimensions: number;
  averageScore: number;
  flaggedDimensions: readonly ScorecardDimension[];
  verdict: 'incomplete' | 'needs-investigation' | 'acceptable' | 'house-standard' | 'world-class';
  verdictLabel: string;
  summary: string;
}

export interface DevelopmentStage {
  stageNumber: string;
  title: string;
  description: string;
}

export interface MasteryLevel {
  level: string;
  title: string;
  description: string;
}

export interface ThirtyDayBlock {
  period: string;
  focus: string;
  outcome: string;
}

export interface KioskTranslationRow {
  humanSkill: string;
  kioskEquivalent: string;
}

export interface QcChecklistGroup {
  id: 'opening' | 'service' | 'close';
  title: string;
  icon: string;
  items: readonly {id: string; text: string}[];
}

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface AcademySource {
  id: string;
  title: string;
  description: string;
  url: string;
}

export const ACADEMY_OVERVIEW = {
  eyebrow: 'BREWING LIFE · BEVERAGE CRAFT ACADEMY',
  title: 'ZoeBrew Academy.',
  subtitle: 'Learn the Art of Beverage Craft.',
  lead: 'A practical training manual for making, presenting, evaluating, and serving exceptional non-alcoholic beverages across all ten ZoeBrew categories—turning beginners into confident makers and experienced professionals into world-class beverage developers.',
  companionNote:
    'Craft and training companion to ZoeBrew — 100 Signature Recipes. Every masterclass maps directly to its ten companion prototype recipes.',
  safetyNote:
    'Training and safety note: This is an educational craft manual, not a substitute for a food-handler course, local health-department requirements, equipment training, a validated food-safety plan, or professional process-authority review. Commercial recipes, shelf life, time/temperature controls, allergen statements, and nutrition declarations must be validated for the actual ingredients, suppliers, equipment, and jurisdiction.',
  productionLogHabit:
    'The most useful professional habit is a production log. For every drink, record recipe version, ingredient brand and lot where relevant, batch date, weights, equipment settings, temperature, time, yield, sensory notes, waste, and corrective action.',
} as const;

export const HOW_TO_USE_STEPS: readonly AcademyStep[] = [
  {
    title: 'Learn the principle',
    detail: 'Understand what each ingredient or technique contributes before touching a tool.',
  },
  {
    title: 'Measure before improvising',
    detail: 'Record weight, volume, temperature, time, and finished yield in grams wherever practical.',
  },
  {
    title: 'Make a controlled test',
    detail: 'Change only one variable at a time so cause and sensory effect stay unmistakable.',
  },
  {
    title: 'Taste analytically',
    detail: 'Describe aroma, sweetness, acidity, bitterness, texture, temperature, and finish.',
  },
  {
    title: 'Repeat',
    detail: 'A great drink must be repeatable across shifts and operators, not merely a lucky result.',
  },
  {
    title: 'Document the winning method',
    detail: 'Convert the proven build into a versioned recipe card and station procedure.',
  },
  {
    title: 'Teach it back',
    detail: 'A learner is truly competent when they can explain why the method works and diagnose a failure.',
  },
];

export const CRAFT_STUDIO_SPOTLIGHTS: readonly CraftStudioSpotlight[] = [
  {
    id: 'spotlight-espresso',
    discipline: 'Creative Coffee',
    title: 'Precision Espresso Dial-In',
    techniqueNote:
      'Weigh dry dose and brewed output on a timer scale, keep puck prep level, and always let taste overrule time alone.',
    metricLabel: '18–20 g in · 36–40 g out · 25–30 s start',
    imageUrl: ACADEMY_IMAGES.espressoDial,
    imageAlt: 'Macro tiger-striped espresso extracting from a bottomless portafilter onto a precision scale',
    accentTone: 'copper',
    linkedMasterclassId: 'creative-coffee',
  },
  {
    id: 'spotlight-matcha',
    discipline: 'Matcha & Green Tea',
    title: 'Sifted Slurry & Chasen Whisking',
    techniqueNote:
      'Sift bright emerald powder, whisk a clump-free slurry in rapid W/M wrist strokes at 70–80°C, and serve promptly.',
    metricLabel: '70–80°C · Fine microfoam · Zero clumps',
    imageUrl: ACADEMY_IMAGES.matchaWhisk,
    imageAlt: 'Ceremonial emerald matcha whisked with a bamboo chasen beside a brass sifter',
    accentTone: 'sage',
    linkedMasterclassId: 'matcha-green-tea',
  },
  {
    id: 'spotlight-mixology',
    discipline: 'Zero-Proof Mixology',
    title: 'Expressed Citrus & Structure',
    techniqueNote:
      'Shake for chill and aeration, stir for crystal clarity, add carbonation last, and express fresh peel oils over the coupe.',
    metricLabel: '100% Zero-Proof · Double-strained · Measured ice',
    imageUrl: ACADEMY_IMAGES.mocktailCraft,
    imageAlt: 'Hands expressing pink grapefruit zest over a ruby hibiscus mocktail beside copper shaker tins',
    accentTone: 'rose',
    linkedMasterclassId: 'mocktails',
  },
  {
    id: 'spotlight-botanicals',
    discipline: 'Botanical & Floral',
    title: 'Culinary Botanical Restraint',
    techniqueNote:
      'Use only verified food-grade flowers, herbs, and spices; taste infusions at set intervals so fragrance never turns perfumey.',
    metricLabel: 'Food-grade verified · Timed steep · Clean strain',
    imageUrl: ACADEMY_IMAGES.botanicalLab,
    imageAlt: 'Flat-lay of Damascus rosebuds, hibiscus petals, rosemary, green cardamom, and glass infusion carafes',
    accentTone: 'lavender',
    linkedMasterclassId: 'botanical-floral',
  },
  {
    id: 'spotlight-sensory',
    discipline: 'Sensory Calibration',
    title: 'Eight-Dimension Tasting Flights',
    techniqueNote:
      'Serve comparative flights at identical temperature and volume, evaluate blind when possible, and log one strength and one fix.',
    metricLabel: '8 sensory criteria · 1–5 scoring rubric',
    imageUrl: ACADEMY_IMAGES.sensoryFlight,
    imageAlt: 'Sunlit tasting bar with four craft drinks, cupping spoon, water carafe, and tasting notebook',
    accentTone: 'secondary',
    linkedMasterclassId: 'seasonal-creations',
  },
  {
    id: 'spotlight-boba',
    discipline: 'Boba & Texture Craft',
    title: 'Tea-Forward Pearls & Layering',
    techniqueNote:
      'Taste the tea base plain before sweetening, check pearl centers for uniform chew, and calibrate ice and sweetness independently.',
    metricLabel: 'Measured leaf brew · Controlled pearl hold',
    imageUrl: ZOEBREW_IMAGES.amberPearlMilkTea,
    imageAlt: 'Caramelized brown sugar tapioca pearl milk tea swirled in clear glass',
    accentTone: 'copper',
    linkedMasterclassId: 'boba-tea',
  },
];

export const QUALITY_DIMENSIONS: readonly QualityDimension[] = [
  {
    number: '01',
    title: 'Flavor',
    description:
      'Ingredients are balanced so no single element overwhelms the cup unless intentionally designed as the lead.',
    icon: 'restaurant_menu',
  },
  {
    number: '02',
    title: 'Aroma',
    description: 'The guest immediately smells the bright citrus, roasted coffee, tea, or botanicals the recipe promises.',
    icon: 'spa',
  },
  {
    number: '03',
    title: 'Texture',
    description: 'Microfoam, body, viscosity, fine bubbles, chewy pearls, or smooth fruit suit the exact beverage style.',
    icon: 'grain',
  },
  {
    number: '04',
    title: 'Temperature',
    description: 'Hot drinks arrive invitingly hot; chilled drinks are crisp and cold without melting into watery dilution.',
    icon: 'thermostat',
  },
  {
    number: '05',
    title: 'Appearance',
    description: 'Color, visual layering, glassware or cup choice, fill level, and food-safe garnish are deliberate.',
    icon: 'palette',
  },
  {
    number: '06',
    title: 'Consistency',
    description: 'The same documented recipe delivers the same result across different people, shifts, and kiosk locations.',
    icon: 'verified',
  },
  {
    number: '07',
    title: 'Hospitality',
    description: 'The menu is clear, sweetness and allergens are explained honestly, and handoff is calm and accurate.',
    icon: 'volunteer_activism',
  },
];

export const SENSORY_VOCABULARY: readonly SensoryDimensionRow[] = [
  {
    dimension: 'Aroma',
    whatToAssess: 'What you smell before sipping',
    usefulLanguage: 'floral, citrus, roasted, nutty, toasted, herbal, tropical, chocolatey',
  },
  {
    dimension: 'Sweetness',
    whatToAssess: 'Sweet intensity and type',
    usefulLanguage: 'low, moderate, high; honey-like, caramel, fruity',
  },
  {
    dimension: 'Acidity',
    whatToAssess: 'Brightness, not simply sourness',
    usefulLanguage: 'crisp, juicy, tart, sharp, round',
  },
  {
    dimension: 'Bitterness',
    whatToAssess: 'Pleasant structure versus harshness',
    usefulLanguage: 'cocoa-like, tea tannin, grapefruit pith, burnt, medicinal',
  },
  {
    dimension: 'Body',
    whatToAssess: 'Weight and coating in the mouth',
    usefulLanguage: 'light, silky, creamy, dense, thin, syrupy',
  },
  {
    dimension: 'Texture',
    whatToAssess: 'Physical sensation',
    usefulLanguage: 'microfoam, velvety, chewy, pulpy, effervescent, crisp',
  },
  {
    dimension: 'Balance',
    whatToAssess: 'Whether components support one another',
    usefulLanguage: 'integrated, coffee-forward, fruit-led, too sweet, unbalanced',
  },
  {
    dimension: 'Finish',
    whatToAssess: 'Flavor after swallowing',
    usefulLanguage: 'clean, lingering, dry, sticky, refreshing, harsh',
  },
];

export const TASTING_SEQUENCE: readonly string[] = [
  'Look at the drink before touching it: color, clarity, bubbles, foam, separation, and fill level.',
  'Smell it before stirring, especially when the presentation has visual layers or a foam cap.',
  'Take a small first sip and note the immediate opening impression.',
  'Take a second sip to assess body, balance, and serving temperature.',
  'Notice the finish several seconds after swallowing.',
  'Write one clear strength and one specific improvement—avoid vague labels such as “good” or “bad.”',
];

export const PRECISION_TOOLS: readonly string[] = [
  'Calibrated digital scale for coffee dose, espresso yield, tea leaves, powders, syrups, and fruit (grams wherever practical).',
  'Calibrated thermometer for brew water, steamed milk, chilled storage, and equipment checks.',
  'Timers for extraction, tea steeping, blending cycles, and ingredient holding windows.',
  'Refractometer where useful for tracking soluble-solids consistency in fruit bases and syrups.',
  'Calibrated pH meter for R&D acidity checks (remembering pH alone never proves a product is food-safe).',
  'Standard jiggers and weight-calibrated syrup dispensers—always recording both input and finished cup yield.',
];

export const FLAVOR_ARCHITECTURE: readonly FlavorComponent[] = [
  {
    name: 'Base',
    role: 'Espresso, brewed tea, kombucha, fruit, milk, sparkling water, or another principal liquid.',
    icon: 'local_drink',
  },
  {
    name: 'Flavor',
    role: 'Vanilla, warming spice, orchard fruit, floral infusion, cocoa, herbs, or food-grade extracts.',
    icon: 'auto_awesome',
  },
  {
    name: 'Sweetness',
    role: 'Standardized café syrup, sugar, honey, ripe fruit, or another measured sweetener.',
    icon: 'hive',
  },
  {
    name: 'Acidity',
    role: 'Fresh citrus, tart berries, or a carefully specified acid ingredient that lifts the finish.',
    icon: 'water_drop',
  },
  {
    name: 'Structure',
    role: 'Coffee bitterness, tea tannin, ginger warmth, herbal bitterness, or restrained flaky salt.',
    icon: 'architecture',
  },
  {
    name: 'Texture',
    role: 'Silky microfoam, blended fruit body, chewy tapioca, puree, lively carbonation, or clarified liquid.',
    icon: 'layers',
  },
  {
    name: 'Dilution',
    role: 'Controlled water introduced by ice, shaking, stirring, melting, or measured recipe water.',
    icon: 'ac_unit',
  },
  {
    name: 'Aroma',
    role: 'Expressed citrus peel oils, fresh herbs, toasted spices, coffee aromatics, and culinary blossoms.',
    icon: 'air',
  },
];

export const TOOLKIT_GROUPS: readonly ToolkitGroup[] = [
  {
    title: 'Measuring & Preparation',
    icon: 'scale',
    items: [
      'Digital scale with suitable precision and capacity',
      'Calibrated thermometer and station timers',
      'Measuring jugs, calibrated jiggers, bar spoons, and whisks',
      'Fine-mesh strainers and appropriate tea filters',
      'Citrus press, approved cutting tools, and clean labeled storage',
      'Blender with dedicated jars; cocktail shaker tins and mixing glass for mocktails',
    ],
  },
  {
    title: 'Beverage Equipment',
    icon: 'precision_manufacturing',
    items: [
      'Commercial espresso machine, grinder, and milk-steaming system',
      'Water filtration and mineral-monitoring system',
      'Tea brewers, temperature-controlled kettles, and matcha whisk or validated powered whisk',
      'Boba cooker and portion-controlled topping dispensers',
      'Refrigerated ingredient wells, ice machine with approved scoop storage, and smoothie blender',
      'Carbonation system installed and maintained to manufacturer pressure specifications',
    ],
  },
  {
    title: 'Presentation & Service',
    icon: 'room_service',
    items: [
      'Correct cups and lids matched to hot, iced, sparkling, and blended builds',
      'Clear vessels for layered botanical, matcha, and boba presentations',
      'Clean food-safe garnish tweezers and standardized time-labeled garnish trays',
      'Clean service trays and covered displays for pastries and light bites',
    ],
  },
];

export const HOSPITALITY_RULES: readonly string[] = [
  'Guide uncertain guests with one clear question: “Would you prefer coffee-forward, fruity, or creamy?”',
  'Explain sweetness levels honestly—“less sweet” must correspond to a measured reduction, never a guess.',
  'Describe dairy, nuts, caffeine, major allergens, and alcohol-free status accurately.',
  'Never promise caffeine-free, allergen-free, sugar-free, or 0.0% alcohol unless the full recipe and supply chain verify it.',
  'If something is wrong, acknowledge it calmly, remake or resolve per policy, and log the issue.',
  'Maintain a spotless, welcoming handoff across both human café bars and automated self-service kiosks.',
];

export const FOOD_SAFETY_RULES: readonly string[] = [
  'Follow the locally adopted food code and health-authority instructions; the 2022 FDA Food Code cold-holding benchmark for TCS foods is 41°F / 5°C or below, subject to local adoption. [S1]',
  'Wash fresh produce under running water only—never soap or household detergent—and refrigerate cut produce properly. [S2]',
  'Prevent cross-contact across the nine major U.S. food allergens: milk, egg, fish, crustacean shellfish, tree nuts, peanuts, wheat, soy, and sesame. [S3]',
  'Use dedicated, clearly identified tools or validated cleaning procedures for allergen-sensitive preparations.',
  'Use only food-grade ingredients and approved equipment surfaces; keep cleaning and sanitizing distinct with verified sanitizer concentration and contact time.',
  'Label opened and prepped batches with identity, date, time, and discard controls—never judge safety by smell or appearance alone.',
];

export const CATEGORY_MASTERCLASSES: readonly CategoryMasterclass[] = [
  {
    id: 'creative-coffee',
    number: 1,
    numberLabel: '01',
    title: 'Creative Coffee: Become an Exceptional Barista',
    shortTitle: 'Creative Coffee',
    subtitle: 'Espresso dial-in, silky microfoam, water chemistry, and coffee-forward flavor design.',
    standard:
      'Coffee that is expressive, balanced, and consistent. Espresso should be the foundation—not an ingredient buried under syrup.',
    accentTone: 'copper',
    icon: 'coffee',
    heroImageUrl: ACADEMY_IMAGES.espressoDial,
    heroImageAlt: 'Rich tiger-striped espresso extracting from a bottomless portafilter onto a precision scale',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.artisanLatteMocha,
        alt: 'Artisanal oat milk latte with glossy rosetta microfoam and cinnamon-cocoa dusting',
        caption: 'Glossy wet-paint microfoam and clean rosetta contrast',
      },
      {
        url: ZOEBREW_IMAGES.copperCremaColdBrew,
        alt: 'Copper Crema Cold Brew with spiced oat cold foam',
        caption: 'Standardized cold-brew dilution and stable cold foam',
      },
      {
        url: ZOEBREW_IMAGES.honeyLavenderFlatWhite,
        alt: 'Velvety Honey Lavender Flat White with rosette latte art',
        caption: 'Restrained floral syrup calibration without masking espresso',
      },
    ],
    keyHighlights: [
      '18–20 g dose · 1:2 starting ratio · taste leads time',
      'Wet-paint microfoam across dairy & plant milks',
      'Water mineral balance & weight-calibrated syrups',
    ],
    sections: [
      {
        heading: '1.1 Understand the Coffee Bean & Water',
        summary:
          'Origin, variety, processing, roast development, freshness, and water minerals shape every cup before the portafilter locks in. [S4]',
        bullets: [
          'Origin and variety create flavor potential, never a guaranteed note; washed, natural, and honey processes shift texture and fruit character.',
          'Roast changes solubility—darker never automatically means stronger or better.',
          'Store beans sealed, cool, dry, and away from light, heat, and odors; grind close to brewing.',
          'Water mineral composition and alkalinity govern extraction and taste; use consistent filtered water matched to the machine.',
        ],
      },
      {
        heading: '1.2 Espresso Extraction & Dial-In Protocol',
        summary:
          'A common double-shot starting point is 18–20 g coffee in for 36–40 g espresso out in roughly 25–30 seconds—treated as a starting window, with taste as the final judge. [S5][S6]',
        ordered: true,
        bullets: [
          'Start from the roaster recipe or established house target and weigh both dry dose and liquid yield.',
          'Distribute grounds evenly before level tamping—tamping harder never fixes uneven distribution.',
          'Keep variables stable and adjust grind in small steps: finer for fast, sharp/sour shots; coarser for slow, harsh/drying shots.',
          'Manage grinder retention between adjustments and log bean, roast date, dose, yield, time, grinder setting, and sensory result.',
        ],
      },
      {
        heading: '1.3 Milk Texturing & Latte Art',
        summary:
          'Controlled steam aeration creates microfoam while a rolling vortex integrates glossy, wet-paint texture. Test dairy and each plant milk separately. [S7]',
        ordered: true,
        bullets: [
          'Start with cold milk, a properly sized pitcher, and a freshly purged steam wand.',
          'Position the wand tip just below the surface for brief, controlled aeration, then submerge slightly to spin a rolling whirlpool.',
          'Stop at the house temperature target—overheating flattens sweetness and damages foam texture.',
          'Wipe and purge the wand immediately, swirl the pitcher until glossy, and pour promptly (master heart before tulip and rosetta).',
        ],
      },
      {
        heading: '1.4 Drink Builds, Syrups & Signature Coffee',
        summary:
          'Define house specs for latte, cappuccino, cortado, shakerato, cold brew, and espresso tonic so flavor supports coffee rather than hiding it.',
        bullets: [
          'Standardize syrup strength and portion with weight-calibrated pumps; dissolve dense syrups in warm espresso when needed.',
          'Use culinary florals conservatively so drinks smell elegant, never perfumed; enforce strict allergen controls for pistachio and tahini.',
          'For espresso tonic, build ice and chilled tonic first and float espresso gently—never shake carbonated tonic.',
          'Account for ice melt in iced coffee builds so balance holds past the first sip.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Sharp, hollow sourness',
        cause: 'Under-extraction, channeling, or unsuitable recipe',
        correction: 'Check grind fineness, puck distribution, yield weight, and puck integrity.',
      },
      {
        fault: 'Harsh, drying bitterness',
        cause: 'Over-extraction, overly fine grind, uneven flow, or stale coffee',
        correction: 'Coarsen grind slightly, verify yield and brew temperature, and taste plain.',
      },
      {
        fault: 'Fast, watery shot',
        cause: 'Coarse grind, low dose, or channeling',
        correction: 'Weigh dry dose, refine grind step, and level puck distribution.',
      },
      {
        fault: 'Slow, choking shot',
        cause: 'Excessively fine grind, high dose, or blocked basket',
        correction: 'Coarsen grind, verify dose weight, and inspect/clean basket.',
      },
      {
        fault: 'Shot-to-shot variation',
        cause: 'Grinder retention, inconsistent puck prep, or aging beans',
        correction: 'Standardize purge workflow, clean grinder, and weigh every input/output.',
      },
    ],
    pairings: [
      'Chocolate and mocha profiles pair naturally with cocoa, chocolate pastry, and toasted nuts.',
      'Citrus-led espresso drinks complement olive-oil cake, orange loaf, and lighter pastries.',
      'Maple, caramel, and brown sugar echo pecan, oat, and buttery laminated pastries.',
      'Floral coffee drinks work best with restrained almond or shortbread—avoid pairing rose with another perfumed pastry.',
      'A savory pastry balances a rich or sweet latte cleanly.',
    ],
    recipeCoachingMap: [
      {
        code: '01.01',
        name: 'Golden Hour Vanilla Oat Latte',
        focus: 'Espresso and plant-milk texture',
        whatToPerfect: 'Keep vanilla measured; select an oat milk that steams or foams consistently.',
      },
      {
        code: '01.02',
        name: 'Brown Sugar Cardamom Shakerato',
        focus: 'Shaking and spice balance',
        whatToPerfect: 'Dissolve syrup fully; shake hard with cold ice; strain consistently.',
      },
      {
        code: '01.03',
        name: 'Sea-Salt Maple Cold Brew',
        focus: 'Cold-brew strength and sweet-salty balance',
        whatToPerfect: 'Standardize concentrate dilution; use salt as a subtle accent, not a dominant flavor.',
      },
      {
        code: '01.04',
        name: 'Rose-Pistachio Mocha',
        focus: 'Chocolate integration and floral restraint',
        whatToPerfect: 'Dissolve chocolate smoothly; verify pistachio allergen controls; keep rose delicate.',
      },
      {
        code: '01.05',
        name: 'Orange-Blossom Cortado',
        focus: 'Short-format espresso and milk control',
        whatToPerfect: 'Keep coffee prominent; use a very small amount of orange-blossom syrup.',
      },
      {
        code: '01.06',
        name: 'Coconut Cloud Cold Brew',
        focus: 'Cold foam and layering',
        whatToPerfect: 'Use a foam formulation that stays stable; balance coconut sweetness against coffee.',
      },
      {
        code: '01.07',
        name: 'Midnight Cinnamon Mocha',
        focus: 'Spice extraction and chocolate balance',
        whatToPerfect: 'Disperse cocoa and cinnamon evenly; avoid gritty spice deposits.',
      },
      {
        code: '01.08',
        name: 'Lavender-Honey Latte',
        focus: 'Floral infusion and milk texture',
        whatToPerfect: 'Use culinary lavender; calibrate syrup so the drink never tastes like perfume.',
      },
      {
        code: '01.09',
        name: 'Maple-Tahini Iced Latte',
        focus: 'Emulsion and allergen awareness',
        whatToPerfect: 'Smooth tahini with liquid before service; prevent separation; declare sesame.',
      },
      {
        code: '01.10',
        name: 'Citrus Tonic Espresso',
        focus: 'Layered build and carbonation',
        whatToPerfect: 'Add tonic gently; pour espresso slowly; preserve bubbles and citrus aroma.',
      },
    ],
    practiceDrills: [
      'Drill A — Espresso consistency: pull five consecutive shots, log dose/yield/time, taste side by side, and explain any variance.',
      'Drill B — Milk texture: steam dairy plus two approved plant milks; compare gloss, microfoam, pourability, and flavor.',
      'Drill C — Syrup calibration: build the same latte at three measured syrup weights and document the cleanest balance.',
      'Drill D — Rush workflow: execute two hot and two cold drinks simultaneously with accurate labels and station sanitation.',
    ],
    passStandard:
      'The learner can dial in coffee using a written method, produce glossy milk texture, diagnose a flawed shot by taste, build recipes to specification, and explain allergens and caffeine accurately.',
  },
  {
    id: 'kombucha',
    number: 2,
    numberLabel: '02',
    title: 'Kombucha: Master Fermented Tea Service',
    shortTitle: 'Kombucha',
    subtitle: 'Cold-chain discipline, gentle carbonation pours, acid balance, and alcohol verification.',
    standard:
      'Clean, lively, balanced kombucha served at the correct chilled temperature with controlled carbonation and transparent product information.',
    accentTone: 'rose',
    icon: 'bubble_chart',
    heroImageUrl: ZOEBREW_IMAGES.catKombucha,
    heroImageAlt: 'Sparkling orchard berry and botanical kombucha over crystal ice',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.meyerLemonThymeBooch,
        alt: 'Meyer Lemon and Thyme Kombucha garnished with lemon wheel and thyme',
        caption: 'Crisp citrus acidity with restrained garden herbs',
      },
      {
        url: ACADEMY_IMAGES.sensoryFlight,
        alt: 'Sensory tasting flight featuring ruby hibiscus kombucha',
        caption: 'Side-by-side acidity and carbonation calibration',
      },
      {
        url: ACADEMY_IMAGES.botanicalLab,
        alt: 'Culinary botanicals and fruit slices for kombucha infusions',
        caption: 'Measured fruit, herb, and spice framing',
      },
    ],
    keyHighlights: [
      'Approved commercial base · strict cold-chain control',
      'Gentle side-of-cup pour · never shake carbonated tea',
      'Verify supplier lot, pH & residual alcohol claims',
    ],
    sections: [
      {
        heading: '2.1 Understand Kombucha & Commercial Controls',
        summary:
          'Fermented sweetened tea transformed by a symbiotic culture of bacteria and yeast; launch with approved commercial suppliers rather than in-kiosk fermentation. [S8][S9]',
        bullets: [
          'Historical origins are genuinely debated—never present a single disputed legend as established fact.',
          'Know whether each supplier base is raw, pasteurized, filtered, flavored, or ready to serve.',
          'Fermentation can continue after bottling if mishandled, shifting acidity, carbonation, and residual alcohol.',
          'Maintain strict cold-chain storage, lot traceability, and supplier rejection checks.',
        ],
      },
      {
        heading: '2.2 Gentle Service Technique',
        summary: 'Protect fine effervescence and clarity from bottle or tap to guest handoff.',
        ordered: true,
        bullets: [
          'Confirm use-by date, storage temperature, and package integrity before opening.',
          'Chill vessel where appropriate, add measured juice, syrup, or botanical base first, then add recipe ice.',
          'Pour chilled kombucha gently down the side of the cup to preserve carbonation and prevent foam overflow.',
          'Give one or two gentle lifting stirs only if needed, finish with a clean food-grade garnish, and serve immediately.',
        ],
      },
      {
        heading: '2.3 Flavor Balancing & Food-Safety Verification',
        summary: 'Frame natural fermentation tang and tea tannin rather than burying them under syrup.',
        bullets: [
          'Sweet fruits (mango, peach, apple) soften sharpness; tart fruits (raspberry, pomegranate, blood orange) amplify brightness.',
          'Infuse herbs (sage, mint, rosemary) briefly to avoid woody bitterness; disperse ginger and turmeric thoroughly.',
          'Never assume every kombucha is 0.0% alcohol—verify supplier documentation and testing before making any alcohol-free claim.',
          'Never improvise on-site fermentation without a process authority, validated pH/alcohol controls, and regulatory approval.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Too sharp or vinegar-like',
        cause: 'Highly acidic base or excessive added citrus',
        correction: 'Select a milder base or lower added acid; never mask a spoiled batch.',
      },
      {
        fault: 'Flat drink',
        cause: 'Warm storage, aged opened container, or rough agitation',
        correction: 'Verify supplier hold guidance, opening timestamp, and gentle pour technique.',
      },
      {
        fault: 'Excess foam',
        cause: 'Warm product, aggressive pour, or over-carbonated lot',
        correction: 'Chill thoroughly, pour down cup wall, and inspect lot condition.',
      },
      {
        fault: 'Too sweet',
        cause: 'Excess fruit juice or syrup',
        correction: 'Reduce sweetener in measured gram increments.',
      },
      {
        fault: 'Herbal bitterness',
        cause: 'Over-steeped or bruised herb',
        correction: 'Shorten infusion time and standardize herb weight.',
      },
    ],
    pairings: [
      'Bright ginger-lemon and citrus kombuchas cut through buttery croissants and rich olive-oil cakes.',
      'Berry and hibiscus kombuchas pair harmoniously with almond financiers and light berry pastries.',
      'Warm spiced apple-cinnamon kombucha bridges crisp orchard notes with pecan and oat baked goods.',
    ],
    recipeCoachingMap: [
      {
        code: '02.01',
        name: 'Ginger-Lemon Spark',
        focus: 'Acid and ginger balance',
        whatToPerfect: 'Use clean ginger flavor; measure lemon precisely and pour gently.',
      },
      {
        code: '02.02',
        name: 'Raspberry-Hibiscus Bloom',
        focus: 'Fruit acidity and color',
        whatToPerfect: 'Strain puree for a clean finish; balance hibiscus tannin with fruit.',
      },
      {
        code: '02.03',
        name: 'Mango-Chili Sunburst',
        focus: 'Sweetness, heat, and acidity',
        whatToPerfect: 'Dose chili in tiny measured increments so warmth arrives after mango.',
      },
      {
        code: '02.04',
        name: 'Blueberry-Sage Fizz',
        focus: 'Herb infusion and carbonation',
        whatToPerfect: 'Use a short controlled sage infusion; avoid bruised or woody notes.',
      },
      {
        code: '02.05',
        name: 'Cucumber-Mint Cooler',
        focus: 'Delicate aroma',
        whatToPerfect: 'Keep cucumber crisp and mint restrained; avoid over-muddling.',
      },
      {
        code: '02.06',
        name: 'Peach-Jasmine Kombucha',
        focus: 'Floral layering',
        whatToPerfect: 'Keep jasmine subtle so peach softens rather than hides the base.',
      },
      {
        code: '02.07',
        name: 'Pineapple-Turmeric Glow',
        focus: 'Spice dispersion',
        whatToPerfect: 'Whisk turmeric into a smooth base to prevent powder clumps and sediment.',
      },
      {
        code: '02.08',
        name: 'Blood Orange-Rosemary Spark',
        focus: 'Citrus oils and herb aroma',
        whatToPerfect: 'Express peel cleanly; use rosemary purely as an aromatic accent.',
      },
      {
        code: '02.09',
        name: 'Pomegranate-Rose Cooler',
        focus: 'Tannin, floral, and fruit balance',
        whatToPerfect: 'Measure rose precisely and taste for drying pomegranate tannin.',
      },
      {
        code: '02.10',
        name: 'Apple-Cinnamon Orchard Brew',
        focus: 'Warm spice with chilled fermentation',
        whatToPerfect: 'Use a clear cinnamon infusion to avoid gritty spice sediment.',
      },
    ],
    practiceDrills: [
      'Taste three approved kombucha bases at identical chilled temperature; chart acidity, tannin, sweetness, aroma, and sparkle.',
      'Build one fruit kombucha and one botanical kombucha to exact gram weights.',
      'Compare gentle cup-wall pouring against aggressive pouring to measure foam and carbonation loss.',
      'Complete a mock receiving check verifying supplier lot, date, cold temperature, and package integrity.',
    ],
    passStandard:
      'The learner can explain kombucha fundamentals, pour while preserving sparkle, balance fruit/herb additions, trace product lots, and explain cold-chain and alcohol verification rules.',
  },
  {
    id: 'boba-tea',
    number: 3,
    numberLabel: '03',
    title: 'Boba Tea: Master Tea, Texture and Customization',
    shortTitle: 'Boba Tea',
    subtitle: 'Weighted tea extraction, uniform pearl chew, and chaos-free guest customization.',
    standard:
      'Tea-forward flavor, evenly distributed sweetness, pearls with the intended chew, and a consistent drink from first sip to last.',
    accentTone: 'copper',
    icon: 'local_cafe',
    heroImageUrl: ZOEBREW_IMAGES.catBoba,
    heroImageAlt: 'Brown sugar boba milk tea with caramelized tapioca pearls',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.amberPearlMilkTea,
        alt: 'Amber Pearl Milk Tea with roasted oolong and oat milk',
        caption: 'Tea-forward extraction with controlled brown-sugar swirl',
      },
      {
        url: ZOEBREW_IMAGES.lycheeRosePoppingBoba,
        alt: 'Lychee Rose Popping Boba with pearlescent fruit pearls',
        caption: 'Delicate floral restraint and fruit-tea clarity',
      },
      {
        url: ZOEBREW_IMAGES.taroUbeBoba,
        alt: 'Pastel lavender taro and ube milk tea with dark tapioca pearls and coconut cream cap',
        caption: 'Creamy taro & ube layering with calibrated pearl chew',
      },
    ],
    keyHighlights: [
      'Taste brewed tea plain before sweetening',
      'Verify pearl center chew & validated holding windows',
      'Bounded, pre-tested customization matrix',
    ],
    sections: [
      {
        heading: '3.1 Tradition & Tea-Base Precision',
        summary:
          'Born in 1980s Taiwan from shaken iced tea culture (with competing origin claims honored accurately). Great boba starts with real tea craft. [S10][S11][S12]',
        ordered: true,
        bullets: [
          'Weigh dry tea leaves and brew water; match exact temperature and steep timer to black, green, oolong, or jasmine leaf.',
          'Filter cleanly, log finished yield, and cool via an approved rapid-cooling method—never leave tea at ambient room temperature without approved time control.',
          'Taste every tea batch plain before adding milk or syrup; fix harsh or weak brews at the leaf rather than masking them with sugar.',
        ],
      },
      {
        heading: '3.2 Tapioca Pearl Craft & Holding Discipline',
        summary:
          'Follow exact supplier cook, rest, rinse, sweetening, and holding windows—never invent universal holding rules. [S13]',
        bullets: [
          'Cook only the batch volume needed within the validated service window and stir as directed to prevent clumping.',
          'Inspect pearl centers—not just glossy exteriors—to verify uniform tender chew.',
          'Portion with a dedicated clean scoop, keep vessels covered and time-labeled, and discard strictly on schedule.',
          'Provide clear guest descriptions and straw-free or alternative topping options where needed.',
        ],
      },
      {
        heading: '3.3 Build Formats & Customization Without Chaos',
        summary:
          'Offer structured choices (size, tea base, milk/non-dairy, sweetness, ice, topping) where every permitted combination has been stability-tested.',
        bullets: [
          'Shaken milk tea integrates chill, sweetness, and light top foam; built fruit teas layer cleanly with a mix-before-sipping cue.',
          'Apply brown-sugar cup tiger stripes only with measured syrup weights and repeatable presentation.',
          'Test acidic fruit with dairy and plant milks in advance—disable unstable curdling combinations in kiosk menus.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Pearls hard in center',
        cause: 'Under-cooking or insufficient rest phase',
        correction: 'Follow product cook spec strictly and cut-test center pearls.',
      },
      {
        fault: 'Pearls mushy',
        cause: 'Over-cooking or holding past window',
        correction: 'Shorten cook cycle and shrink batch size.',
      },
      {
        fault: 'Pearls clumping',
        cause: 'Poor stirring or wrong holding medium',
        correction: 'Follow supplier syrup/water coating method and monitor hold.',
      },
      {
        fault: 'Weak or astringent tea',
        cause: 'Wrong leaf dose, water temp, steep time, or excess ice melt',
        correction: 'Adjust one brewing variable at a time and recalibrate ice mass.',
      },
      {
        fault: 'Drink overly sweet',
        cause: 'Syrup did not account for sweetened pearls or toppings',
        correction: 'Lower base syrup weight whenever sweetened toppings are selected.',
      },
      {
        fault: 'Milk separates',
        cause: 'High-acid fruit paired with incompatible milk',
        correction: 'Use only pre-validated combinations or fruit-tea milk-free format.',
      },
    ],
    pairings: [
      'Brown sugar and black tea pair with toasted, caramel, and nutty pastries.',
      'Taro and coconut complement vanilla, sesame, and soft bakery textures.',
      'Mango and passion fruit pair cleanly with citrus or coconut bites.',
      'Black sesame oat milk tea shines beside less-sweet laminated or almond pastries.',
    ],
    recipeCoachingMap: [
      {
        code: '03.01',
        name: 'Brown Sugar Pearl Milk Tea',
        focus: 'Pearl texture and brown-sugar integration',
        whatToPerfect: 'Cook pearls to exact chew; coat consistently; keep black tea distinct.',
      },
      {
        code: '03.02',
        name: 'Taro Coconut Cloud',
        focus: 'Powder/puree dispersion and creamy texture',
        whatToPerfect: 'Disperse taro completely; balance coconut richness; eliminate chalkiness.',
      },
      {
        code: '03.03',
        name: 'Mango-Passion Green Tea Boba',
        focus: 'Fruit-tea balance',
        whatToPerfect: 'Preserve jasmine/green-tea aroma while balancing pulp and tart passion fruit.',
      },
      {
        code: '03.04',
        name: 'Strawberry Matcha Boba',
        focus: 'Layering and flavor contrast',
        whatToPerfect: 'Whisk matcha clump-free; calibrate strawberry sweetness; cue guest to stir.',
      },
      {
        code: '03.05',
        name: 'Thai Tea Pearl Velvet',
        focus: 'Tea extraction and color',
        whatToPerfect: 'Brew Thai tea consistently, strain thoroughly, and balance dairy richness.',
      },
      {
        code: '03.06',
        name: 'Lychee-Rose Jasmine Boba',
        focus: 'Floral restraint',
        whatToPerfect: 'Keep jasmine and rose fragrant but delicate with lychee in the lead.',
      },
      {
        code: '03.07',
        name: 'Black Sesame Oat Milk Tea',
        focus: 'Paste dispersion and texture',
        whatToPerfect: 'Emulsify sesame paste smooth to prevent sediment; clearly declare sesame.',
      },
      {
        code: '03.08',
        name: 'Honeydew Garden Milk Tea',
        focus: 'Fruit aroma and milk balance',
        whatToPerfect: 'Use a clean melon base without artificial candy overload.',
      },
      {
        code: '03.09',
        name: 'Yuzu-Passion Fruit Tea Boba',
        focus: 'High-acid fruit balance',
        whatToPerfect: 'Tune syrup to bright citrus acidity in a clean milk-free fruit tea.',
      },
      {
        code: '03.10',
        name: 'Ube Vanilla Milk Tea',
        focus: 'Starch/powder dispersion and color',
        whatToPerfect: 'Eliminate lumps, standardize ube color and body, and keep vanilla subtle.',
      },
    ],
    practiceDrills: [
      'Brew three tea concentrations and blind-taste to select the strongest milk-tea foundation.',
      'Cook a pearl batch and texture-test samples from top, middle, and bottom of the vessel.',
      'Prepare one boba recipe across three documented sweetness levels using exact gram weights.',
      'Execute a milk tea, fruit tea, and layered boba with identical order-label discipline.',
    ],
    passStandard:
      'The learner prepares consistent tea bases, handles pearls under approved procedures, balances customizable builds without losing recipe control, and prevents unstable allergen/acid pairings.',
  },
  {
    id: 'matcha-green-tea',
    number: 4,
    numberLabel: '04',
    title: 'Matcha & Specialty Green Tea: Master Delicate Tea Craft',
    shortTitle: 'Matcha & Green Tea',
    subtitle: 'Temperature discipline, clump-free whisking, and distinct sencha, hojicha, and genmaicha extraction.',
    standard:
      'Clean, fresh tea flavor; controlled extraction; smooth matcha with zero dry clumps; and sweetness that supports rather than masks the tea.',
    accentTone: 'sage',
    icon: 'eco',
    heroImageUrl: ACADEMY_IMAGES.matchaWhisk,
    heroImageAlt: 'Overhead editorial view of vibrant ceremonial matcha being whisked with a bamboo chasen',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.catMatcha,
        alt: 'Layered iced ceremonial matcha latte beside bamboo whisk',
        caption: 'Vivid emerald suspension over chilled milk',
      },
      {
        url: ZOEBREW_IMAGES.velvetOatMatchaPour,
        alt: 'Velvet Oat Matcha pouring into clear ribbed glass',
        caption: 'Controlled layering without bitter sedimentation',
      },
      {
        url: ZOEBREW_IMAGES.yuzuBlossomGreenTea,
        alt: 'Yuzu Blossom Green Tea layered with citrus and fresh mint',
        caption: 'Delicate sencha extraction with bright citrus aroma',
      },
    ],
    keyHighlights: [
      'Sift + warm slurry at 70–80°C · never boiling water',
      'Brisk W/M wrist whisking for fine jade microfoam',
      'Tailored curves for sencha, jasmine, hojicha & genmaicha',
    ],
    sections: [
      {
        heading: '4.1 Matcha Preparation & Chasen Technique',
        summary:
          'Matcha is finely milled green tea suspended in water rather than steeped and strained. Follow supplier temperature targets—typically 70–80°C / 158–176°F—and adjust by taste. [S14]',
        ordered: true,
        bullets: [
          'Evaluate matcha by taste and supplier spec—not marketing labels like “ceremonial” or “culinary” alone.',
          'Weigh powder accurately and sift through fine mesh to eliminate static clumps.',
          'Add a small splash of target-temperature water first to form a completely smooth emerald paste/slurry.',
          'Whisk briskly with quick wrist W- or M-motions (never slow circles or grinding tines on the bowl) until uniform and lightly aerated, then add remaining water or milk and serve immediately.',
        ],
      },
      {
        heading: '4.2 Specialty Green Teas: Sencha, Hojicha, Genmaicha & Jasmine',
        summary:
          'Treat each green tea style as its own recipe—around 80°C / 185°F for 1–3 minutes is a broad starting reference for delicate green leaves. [S12]',
        bullets: [
          'Sencha turns harshly astringent if brewed too hot or too long—start a timer on water contact and strain completely.',
          'Hojicha is roasted green tea offering warm toasted, nutty depth that pairs effortlessly with brown sugar and milk.',
          'Genmaicha blends green tea with toasted popped rice—keep syrup restrained so the savory-toasted aroma shines.',
          'Jasmine green tea depends on volatile floral fragrance—steep gently and cool rapidly for iced builds.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Matcha clumps',
        cause: 'Unsifted powder or too much initial liquid',
        correction: 'Sift powder and whisk into a smooth small-volume slurry first.',
      },
      {
        fault: 'Bitter matcha',
        cause: 'Water too hot, excessive powder dose, or low-grade tea',
        correction: 'Lower water temperature into 70–80°C window and taste powder plain.',
      },
      {
        fault: 'Weak or pale matcha',
        cause: 'Under-dosed powder or excessive milk/water dilution',
        correction: 'Weigh powder accurately and tighten milk/ice ratio.',
      },
      {
        fault: 'Rapid settling',
        cause: 'Incomplete suspension or drink held too long',
        correction: 'Improve whisking vigor and hand off promptly.',
      },
      {
        fault: 'Harsh green tea',
        cause: 'Over-steeping or boiling water',
        correction: 'Follow leaf-specific temperature and strain leaves completely on timer.',
      },
    ],
    pairings: [
      'Matcha harmonizes with vanilla, strawberry, white chocolate, coconut, and toasted almond.',
      'Hojicha pairs naturally with brown sugar, maple, black sesame, caramel, and laminated butter pastries.',
      'Jasmine and pear shine alongside crisp citrus cookies and delicate financiers.',
      'Genmaicha pairs with honey, oat, rice sweets, and lightly salted bites.',
    ],
    recipeCoachingMap: [
      {
        code: '04.01',
        name: 'Classic Ceremonial Matcha',
        focus: 'Traditional whisking and water control',
        whatToPerfect: 'Weigh exact powder-to-water ratio, respect 70–80°C water, and whisk smooth.',
      },
      {
        code: '04.02',
        name: 'Strawberry Matcha Latte',
        focus: 'Layering and fruit balance',
        whatToPerfect: 'Whisk clump-free matcha, calibrate strawberry puree, and keep layers drinkable.',
      },
      {
        code: '04.03',
        name: 'Yuzu Matcha Tonic',
        focus: 'Tea bitterness and carbonation',
        whatToPerfect: 'Add chilled tonic carefully, balance bright yuzu, and preserve crisp fizz.',
      },
      {
        code: '04.04',
        name: 'Hojicha Brown Sugar Latte',
        focus: 'Roasted tea extraction',
        whatToPerfect: 'Dial hojicha concentration so roasted notes cut cleanly through milk and brown sugar.',
      },
      {
        code: '04.05',
        name: 'Jasmine-Pear Green Tea',
        focus: 'Delicate leaf brewing',
        whatToPerfect: 'Protect floral jasmine aroma, avoid over-steeping, and let pear soften the finish.',
      },
      {
        code: '04.06',
        name: 'Genmaicha Honey Oat Latte',
        focus: 'Toasted tea and plant milk',
        whatToPerfect: 'Brew cleanly to preserve roasted-rice aroma while balancing honey and oat sweetness.',
      },
      {
        code: '04.07',
        name: 'Coconut Matcha Cloud',
        focus: 'Matcha slurry and foam',
        whatToPerfect: 'Suspend matcha evenly beneath a stable, lightly sweet coconut cold foam.',
      },
      {
        code: '04.08',
        name: 'Blueberry Matcha Cooler',
        focus: 'Fruit acidity and tea structure',
        whatToPerfect: 'Control blueberry puree texture so vibrant tea flavor stays recognizable.',
      },
      {
        code: '04.09',
        name: 'Mint-Sencha Citrus Cooler',
        focus: 'Green-tea extraction and fresh herb aroma',
        whatToPerfect: 'Steep sencha gently, handle mint without bruising, and tune bright citrus.',
      },
      {
        code: '04.10',
        name: 'Vanilla Bean Matcha Frappé',
        focus: 'Blending and powder dispersion',
        whatToPerfect: 'Dissolve matcha slurry before blending and control ice to prevent watery melt.',
      },
    ],
    practiceDrills: [
      'Whisk identical matcha at three water temperatures (65°C, 75°C, 90°C) and log aroma, umami, and bitterness.',
      'Compare hand-whisked chasen texture against validated kiosk mixing equipment for clumping and foam.',
      'Brew sencha, jasmine green tea, and hojicha side by side using distinct leaf specs.',
      'Execute one hot and one iced matcha preserving unmistakable green-tea character in both.',
    ],
    passStandard:
      'The learner prepares smooth, clump-free matcha, brews delicate green teas without astringency, distinguishes tea varieties accurately, and hits measured standards every shift.',
  },
  {
    id: 'smoothies',
    number: 5,
    numberLabel: '05',
    title: 'Smoothies: Master Texture, Freshness and Ingredient Balance',
    shortTitle: 'Smoothies',
    subtitle: 'Frozen-fruit viscosity, produce food safety, blender load order, and zero-grit emulsions.',
    standard:
      'Vibrant fruit character, silky texture, consistent thickness, and a fresh finish—never icy, watery, or cloyingly sweet.',
    accentTone: 'citrus',
    icon: 'blender',
    heroImageUrl: ZOEBREW_IMAGES.catSmoothies,
    heroImageAlt: 'Layered tropical mango and wild berry fruit smoothies',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.goldenMangoSmoothie,
        alt: 'Golden Mango and Passionfruit Smoothie garnished with mint',
        caption: 'Frozen tropical fruit for thick body without ice dilution',
      },
      {
        url: ZOEBREW_IMAGES.wildBerrySmoothie,
        alt: 'Wild Berry and Hibiscus Cloud Smoothie topped with berries',
        caption: 'Acidity-lifted berry blend with creamy yogurt balance',
      },
      {
        url: ACADEMY_IMAGES.sensoryFlight,
        alt: 'Fresh beverage tasting flight on travertine bar',
        caption: 'Yield, temperature, and separation checks',
      },
    ],
    keyHighlights: [
      'Frozen fruit builds body—never pad with excess ice',
      'Validated blender load order & cycle timing',
      'Strict produce washing & nut/dairy allergen controls',
    ],
    sections: [
      {
        heading: '5.1 Smoothie Formula Architecture',
        summary: 'Balance seven intentional levers so the cup drinks cleanly from first sip to last.',
        bullets: [
          'Liquid (water, milk, plant milk, or measured juice) drives flow; frozen fruit supplies vibrant flavor and chill.',
          'Body builders (banana, yogurt, kefir, avocado, oats) create silkiness without stealing the spotlight unless intended.',
          'Acid (lime, lemon, tart berries) lifts sweet tropical fruit so the finish feels crisp rather than heavy.',
          'Never use extra ice to hide an under-flavored recipe—melting ice dilutes flavor fast.',
        ],
      },
      {
        heading: '5.2 Produce Safety & Precision Blending Sequence',
        summary:
          'Wash fresh produce under running water only (never soap), separate major allergens, and validate load order for each machine. [S2]',
        ordered: true,
        bullets: [
          'Add measured liquid first per blender specification so blades establish a smooth vortex.',
          'Layer soft fruit and purees, followed by powders, oats, yogurt, or nut butters with dedicated scoops.',
          'Top with frozen fruit or measured ice last, lock the lid, and run the programmed blend cycle.',
          'Stop as soon as uniform—over-blending warms the drink and whips excess foam. Inspect for ice chips or unmixed pockets before serving.',
        ],
      },
      {
        heading: '5.3 Texture Tuning',
        summary: 'Adjust texture methodically one variable at a time.',
        bullets: [
          'Too thick: add measured liquid in small increments; too thin: add frozen fruit or body ingredient rather than ice.',
          'Gritty: inspect berry seeds, fibrous greens, or oats; adjust blend profile or strain where intended.',
          'Separation: review acid-dairy compatibility and serve within the validated hold window.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Watery smoothie',
        cause: 'Excess liquid or melting ice',
        correction: 'Anchor thickness with weighed frozen fruit and exact liquid grams.',
      },
      {
        fault: 'Icy chunks',
        cause: 'Wrong load order, under-blending, or overloaded jar',
        correction: 'Verify jar capacity, load liquid first, and validate blend cycle.',
      },
      {
        fault: 'Too sweet or flat',
        cause: 'Overripe fruit + syrup or insufficient acid',
        correction: 'Trim added sweetener and brighten with measured citrus or tart fruit.',
      },
      {
        fault: 'Gritty texture',
        cause: 'Unblended seeds, powders, or fibrous produce',
        correction: 'Pre-hydrate powders, tune blend speed, or strain where specified.',
      },
      {
        fault: 'Warm or foamy blend',
        cause: 'Warm inputs or running blender too long',
        correction: 'Keep chilled inputs cold and stop cycle once velvety.',
      },
    ],
    pairings: [
      'Tropical smoothies pair effortlessly with coconut, macadamia, and citrus pastries.',
      'Berry smoothies complement lemon scones and almond financiers.',
      'Green smoothies pair cleanly with crisp citrus and lighter savory hand pies.',
      'Chocolate-peanut butter banana pairs with dark chocolate cookies (strict peanut allergen protocol).',
    ],
    recipeCoachingMap: [
      {
        code: '05.01',
        name: 'Mango-Pineapple Passion',
        focus: 'Tropical sweetness and acidity',
        whatToPerfect: 'Keep mango dominant, use pineapple for brightness, and avoid excess juice.',
      },
      {
        code: '05.02',
        name: 'Strawberry-Banana Oat',
        focus: 'Body and oat texture',
        whatToPerfect: 'Standardize banana ripeness and oat weight for a silky, drinkable texture.',
      },
      {
        code: '05.03',
        name: 'Blueberry-Kefir Lemon',
        focus: 'Dairy fermentation tang and acidity',
        whatToPerfect: 'Balance kefir tang against blueberry and bright lemon; clearly declare dairy.',
      },
      {
        code: '05.04',
        name: 'Green Glow Pineapple-Kiwi',
        focus: 'Green fruit and acidity',
        whatToPerfect: 'Manage kiwi seeds and tartness while keeping pineapple balanced.',
      },
      {
        code: '05.05',
        name: 'Peach-Raspberry Yogurt',
        focus: 'Creaminess and berry acidity',
        whatToPerfect: 'Balance Greek yogurt tang and avoid heavy puree thickness.',
      },
      {
        code: '05.06',
        name: 'Acai-Berry Garden',
        focus: 'Thick blended texture',
        whatToPerfect: 'Define drinkable vs. spoonable viscosity and standardize frozen acai base.',
      },
      {
        code: '05.07',
        name: 'Tropical Avocado-Lime',
        focus: 'Emulsion and richness',
        whatToPerfect: 'Use ripe sound avocado and sharp lime to prevent a heavy finish.',
      },
      {
        code: '05.08',
        name: 'Orange-Carrot-Ginger',
        focus: 'Root vegetable balance',
        whatToPerfect: 'Use clean carrot base, weigh ginger carefully, and strain only if texture requires.',
      },
      {
        code: '05.09',
        name: 'Chocolate-Peanut Butter Banana',
        focus: 'Richness and allergen handling',
        whatToPerfect: 'Disperse nut butter completely, tune cocoa, and enforce strict peanut separation.',
      },
      {
        code: '05.10',
        name: 'Cherry-Cacao Almond',
        focus: 'Fruit, cocoa, and nut balance',
        whatToPerfect: 'Keep cherry bright, prevent cacao clumping, and clearly declare almond.',
      },
    ],
    practiceDrills: [
      'Blend one recipe at three thicknesses by altering only liquid weight and log pour viscosity.',
      'Compare fresh versus frozen fruit in an identical gram-weighed formula.',
      'Test a dairy, plant-milk, and fruit-only smoothie for texture stability over 10 minutes.',
      'Execute a complete produce receiving, running-water wash, cut, label, and cold-storage drill.',
    ],
    passStandard:
      'The learner consistently hits silky smoothie viscosity, follows running-water produce hygiene, prevents allergen cross-contact, and troubleshoots watery, icy, gritty, or separated blends.',
  },
  {
    id: 'botanical-floral',
    number: 6,
    numberLabel: '06',
    title: 'Botanical & Floral Drinks: Master Aroma, Infusion and Restraint',
    shortTitle: 'Botanical & Floral',
    subtitle: 'Verified food-grade sourcing, timed floral infusions, gentle herb handling, and natural pigment clarity.',
    standard:
      'Delicate, recognizable botanical character; luminous color; zero perfume-like intensity; and absolute certainty that every botanical is food-grade.',
    accentTone: 'lavender',
    icon: 'local_florist',
    heroImageUrl: ACADEMY_IMAGES.botanicalLab,
    heroImageAlt: 'Flat-lay of crimson hibiscus petals, Damascus rosebuds, fresh rosemary, green cardamom, and glass infusion carafes',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.gardenRoseCardamomMist,
        alt: 'Sparkling butterfly pea violet and rosewater drink with green cardamom pods',
        caption: 'Translucent butterfly-pea and rosewater layering with green cardamom',
      },
      {
        url: ZOEBREW_IMAGES.elderflowerMintInfusion,
        alt: 'Elderflower and Mint Infusion with crisp cucumber ribbon',
        caption: 'Crystal clarity and cool garden refreshment',
      },
      {
        url: ZOEBREW_IMAGES.catBotanical,
        alt: 'Rose and hibiscus botanical drink garnished with edible petals',
        caption: 'Luminous crimson hibiscus steep with rosemary restraint',
      },
    ],
    keyHighlights: [
      'Food-grade supplier traceability—never florist flowers',
      'Timed taste-interval infusions to avoid bitterness',
      'Thin colored citrus zest with minimal bitter pith',
    ],
    sections: [
      {
        heading: '6.1 Non-Negotiable Botanical Safety',
        summary:
          'Botanical drinks are culinary and sensory—never make unsupported wellness or detox claims, and never source decorative or florist flowers. [S15]',
        bullets: [
          'Verify exact botanical species, edible plant part, food-grade label, pesticide controls, and supplier lot.',
          'Never use florist bouquets, garden-center blooms, roadside plants, or ornamental displays.',
          'Discard wilted, moldy, or unidentified botanicals immediately and plate garnishes using clean dedicated tweezers.',
        ],
      },
      {
        heading: '6.2 Infusion, Syrup, Herb & Peel Craft',
        summary: 'Restraint separates refined botanical luxury from soapy or medicinal drinks.',
        bullets: [
          'Infusion: weigh botanical-to-liquid ratio, match steep temperature, taste at timed intervals, strain completely, and rapid-cool.',
          'Syrups: weigh sugar and water precisely, keep delicate florals off high boil, and validate shelf life—never guess from sugar level alone.',
          'Herbs: wash and dry cleanly; lightly clap or gently bruise soft leaves to release aromatics without pulverizing stems.',
          'Citrus peel: peel thin colored zest with minimal white pith to capture fragrant oils cleanly.',
        ],
      },
      {
        heading: '6.3 Color, Pigment Stability & Clarity',
        summary: 'Standardize natural pigments across suppliers and acidity windows.',
        bullets: [
          'Hibiscus gives jewel ruby tones and butterfly pea flower shifts hue with acidity—always standardize concentration and pH range.',
          'Never use color shift as a food-safety indicator.',
          'Choose filtration grade intentionally: crystal-clear strained infusions versus purposefully rustic fruit-pulp builds.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Perfume-like floral taste',
        cause: 'Excessive rose, lavender, or jasmine dose',
        correction: 'Dilute infusion strength and lower measured drop/syrup dose.',
      },
      {
        fault: 'Bitter or medicinal herbs',
        cause: 'Over-steeping, harsh muddling, or woody stems',
        correction: 'Shorten steep timer and use weighed clean leaves/flowers only.',
      },
      {
        fault: 'Muddy color or sediment',
        cause: 'Mixed pigments, oxidation, or coarse filtration',
        correction: 'Standardize batch freshness and select finer mesh/tea filter.',
      },
      {
        fault: 'Weak aroma',
        cause: 'Aged dry botanicals or insufficient extraction',
        correction: 'Audit dry storage freshness and refine temperature/time curve.',
      },
      {
        fault: 'Harsh citrus bitterness',
        cause: 'Thick white pith included in zest',
        correction: 'Peel thinner outer zest and express gently over cup.',
      },
    ],
    pairings: [
      'Rose pairs with raspberry, pistachio, lychee, cardamom, and bright citrus.',
      'Hibiscus shines alongside mint, tart berries, ginger, and lime.',
      'Lavender pairs delicately with lemon, wildflower honey, blueberry, and vanilla.',
      'Elderflower complements cucumber, lime, pear, and crisp sparkling mineral water.',
      'Rosemary elevates grapefruit, blood orange, crisp apple, and orchard pear.',
    ],
    recipeCoachingMap: [
      {
        code: '06.01',
        name: 'Persian Rose-Cardamom Sharbat',
        focus: 'Floral syrup and spice infusion',
        whatToPerfect: 'Use verified food-grade rose, extract green cardamom cleanly, and tune sweetness.',
      },
      {
        code: '06.02',
        name: 'Hibiscus Mint Ruby Tea',
        focus: 'Infusion and herb freshness',
        whatToPerfect: 'Time hibiscus steep to avoid harsh tannin and clap mint lightly without bruising.',
      },
      {
        code: '06.03',
        name: 'Lavender-Lemon Honey Cooler',
        focus: 'Floral restraint and acid balance',
        whatToPerfect: 'Use culinary lavender sparingly, dissolve honey smoothly, and keep lemon bright.',
      },
      {
        code: '06.04',
        name: 'Jasmine-Pear Garden Cooler',
        focus: 'Delicate tea and fruit integration',
        whatToPerfect: 'Protect fragrant jasmine tea while letting juicy pear soften the finish.',
      },
      {
        code: '06.05',
        name: 'Elderflower-Cucumber Lime',
        focus: 'Fresh botanical clarity',
        whatToPerfect: 'Keep cucumber ultra-fresh, brighten with lime, and dose elderflower lightly.',
      },
      {
        code: '06.06',
        name: 'Orange Blossom Peach Nectar',
        focus: 'Floral syrup and fruit body',
        whatToPerfect: 'Keep ripe peach in front with culinary orange blossom purely as an aromatic lift.',
      },
      {
        code: '06.07',
        name: 'Violet-Blueberry Lemonade',
        focus: 'Color, floral aroma, and acidity',
        whatToPerfect: 'Verify food-grade violet ingredient and lock crisp citrus-blueberry balance.',
      },
      {
        code: '06.08',
        name: 'Rosemary-Grapefruit Spritz',
        focus: 'Herb extraction and bitter-citrus balance',
        whatToPerfect: 'Infuse rosemary briefly and balance natural pink grapefruit bitterness.',
      },
      {
        code: '06.09',
        name: 'Saffron-Rose Almond Cooler',
        focus: 'High-impact spice and allergen control',
        whatToPerfect: 'Steep saffron gently, keep rose restrained, and declare almond clearly.',
      },
      {
        code: '06.10',
        name: 'Lemon Verbena Peach Iced Tea',
        focus: 'Leaf infusion and iced-tea clarity',
        whatToPerfect: 'Use vibrant clean verbena without over-steeping; balance peach sweetness.',
      },
    ],
    practiceDrills: [
      'Steep one floral infusion at three strengths and pinpoint the exact threshold where aroma turns perfumey.',
      'Compare unbruised herb, lightly clapped herb, and heavily muddled herb side by side.',
      'Prepare both a crystal-filtered infusion and a lightly pulpy build to evaluate fit.',
      'Complete a botanical receiving audit checking species, edible plant part, supplier food-grade cert, and lot.',
    ],
    passStandard:
      'The learner safely verifies culinary botanicals, crafts balanced infusions and syrups with disciplined restraint, and clearly explains why ornamental flowers are never food-safe.',
  },
  {
    id: 'lemonades-refreshers',
    number: 7,
    numberLabel: '07',
    title: 'Lemonades & Sparkling Refreshers: Master Acid, Sweetness and Carbonation',
    shortTitle: 'Lemonades & Refreshers',
    subtitle: 'Standardized citrus batches, dissolved syrups, and cold-preserved effervescence.',
    standard:
      'Bright, refreshing flavor with unmistakable citrus character, measured sweetness, and lively carbonation where specified.',
    accentTone: 'secondary',
    icon: 'water_drop',
    heroImageUrl: ZOEBREW_IMAGES.catRefreshers,
    heroImageAlt: 'Sparkling strawberry basil citrus lemonade refresher',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.bloodOrangeRosemaryFizz,
        alt: 'Blood Orange and Rosemary Fizz sparkling over pebble ice',
        caption: 'Chilled carbonation topped last over crisp citrus',
      },
      {
        url: ZOEBREW_IMAGES.yuzuBlossomGreenTea,
        alt: 'Yuzu citrus iced cooler with fresh mint',
        caption: 'High-acid yuzu calibration with dissolved honey',
      },
      {
        url: ACADEMY_IMAGES.sensoryFlight,
        alt: 'Sunlit beverage tasting flight featuring golden yuzu citrus spritz',
        caption: 'Side-by-side acid-to-sweetness batch calibration',
      },
    ],
    keyHighlights: [
      'Taste every citrus batch—fruit acidity shifts seasonally',
      'Fully dissolved syrups for clean cold integration',
      'Chill everything & add sparkling water last',
    ],
    sections: [
      {
        heading: '7.1 Standardized Citrus Base & Syrup Integration',
        summary:
          'Fresh citrus shifts by season, cultivar, and storage—weigh finished juice, standardize syrup, and taste every new batch.',
        bullets: [
          'Wash whole citrus under running water before slicing or pressing; avoid crushing peel aggressively to prevent bitter pith oils.',
          'Strain seeds and unwanted pulp consistently, weigh finished juice, and combine with a documented syrup formula.',
          'Always use fully dissolved liquid syrup in cold refreshers so sugar crystals never sink unevenly.',
          'A refractometer helps compare soluble solids across batches, though it neither replaces tasting nor validates food safety.',
        ],
      },
      {
        heading: '7.2 Building Lively Sparkling Refreshers',
        summary: 'Cold liquids hold dissolved CO₂ far better than warm liquids—protect every bubble.',
        ordered: true,
        bullets: [
          'Pre-chill citrus base, sparkling water, and glassware where practical.',
          'Add measured citrus base, puree, or syrup first, followed by standard ice mass.',
          'Top gently with chilled sparkling water—never shake a carbonated drink in a sealed shaker.',
          'Give at most one gentle lift stir, add crisp garnish, and serve immediately.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Too sour or too sweet',
        cause: 'Seasonal citrus acidity shift or unmeasured syrup',
        correction: 'Taste batch base and adjust syrup/juice in weighed increments.',
      },
      {
        fault: 'Flat sparkling refresher',
        cause: 'Warm soda, stale open bottle, or vigorous stirring',
        correction: 'Chill all components thoroughly and top with fizz last.',
      },
      {
        fault: 'Bitter finish',
        cause: 'Crushed pith during juicing or over-steeped herb',
        correction: 'Ease press pressure and trim zest/herb contact time.',
      },
      {
        fault: 'Watery flavor',
        cause: 'Excess ice melt or unstandardized water dilution',
        correction: 'Weigh ice portion and calibrate concentrate strength for service dilution.',
      },
    ],
    pairings: [
      'Strawberry-basil lemonade pairs with vanilla shortbread and almond pastries.',
      'Blood orange-rosemary soda elevates olive-oil cake and dark chocolate cookies.',
      'Blackberry-sage lemon fizz pairs harmoniously with lemon cream scones.',
      'Watermelon-lime salt cooler balances savory hand pies and herb croissants.',
    ],
    recipeCoachingMap: [
      {
        code: '07.01',
        name: 'Classic Meyer Lemon Mintade',
        focus: 'Citrus and syrup balance',
        whatToPerfect: 'Standardize Meyer lemon base, keep mint crisp, and control ice dilution.',
      },
      {
        code: '07.02',
        name: 'Strawberry-Basil Lemonade',
        focus: 'Fruit puree and herb handling',
        whatToPerfect: 'Strain puree to target clarity and gently clap sweet basil without muddying.',
      },
      {
        code: '07.03',
        name: 'Mango-Lime Fizz',
        focus: 'Tropical sweetness and carbonation',
        whatToPerfect: 'Sharpen mango with fresh lime and float sparkling water gently at the end.',
      },
      {
        code: '07.04',
        name: 'Cucumber-Elderflower Sparkler',
        focus: 'Delicate botanical integration',
        whatToPerfect: 'Keep cucumber bright, measure elderflower lightly, and avoid over-stirring.',
      },
      {
        code: '07.05',
        name: 'Blood Orange-Rosemary Soda',
        focus: 'Citrus oils and herb restraint',
        whatToPerfect: 'Avoid pith bitterness, use rosemary subtly, and keep fine bubbles lively.',
      },
      {
        code: '07.06',
        name: 'Pineapple-Jalapeño Limeade',
        focus: 'Heat and acidity',
        whatToPerfect: 'Dose jalapeño in controlled increments and strain for repeatable warmth.',
      },
      {
        code: '07.07',
        name: 'Blackberry-Sage Lemon Fizz',
        focus: 'Fruit texture and herb infusion',
        whatToPerfect: 'Strain blackberry seeds cleanly and keep sage infusion crisp and brief.',
      },
      {
        code: '07.08',
        name: 'Yuzu-Honey Citrus Soda',
        focus: 'High-acid citrus and honey integration',
        whatToPerfect: 'Dissolve honey into a pourable syrup and calibrate tart yuzu precision.',
      },
      {
        code: '07.09',
        name: 'Watermelon-Lime Salt Cooler',
        focus: 'Fruit water and salt balance',
        whatToPerfect: 'Use a whisper of flaky salt, manage dilution, and handle cut melon cold-safe.',
      },
      {
        code: '07.10',
        name: 'Peach-Ginger Sparkling Tea',
        focus: 'Tea, fruit, and spice structure',
        whatToPerfect: 'Brew clean tea base, calibrate ginger warmth, and add bubbles last.',
      },
    ],
    practiceDrills: [
      'Taste one standardized citrus base across three weighed syrup levels and pick the crispest balance.',
      'Build both a still lemonade and a sparkling refresher from the same documented base.',
      'Compare gentle versus vigorous sparkling pours for bubble retention over five minutes.',
      'Scale a 1-liter weighed citrus batch cleanly and verify sensory parity.',
    ],
    passStandard:
      'The learner crafts bright, balanced citrus refreshers, preserves crisp carbonation, standardizes weighed batches, and diagnoses sour, sweet, bitter, flat, or watery builds.',
  },
  {
    id: 'mocktails',
    number: 8,
    numberLabel: '08',
    title: 'Mocktails & Non-Alcoholic Mixology: Master the Art of the Crafted Drink',
    shortTitle: 'Zero-Proof Mixology',
    subtitle: 'Shaking, stirring, double straining, bitter structure, purposeful garnishes, and verified 0.0% craft.',
    standard:
      'Complexity without alcohol, precise acid-sweet-bitter balance, deliberate dilution, crisp temperature, and sculptural presentation.',
    accentTone: 'rose',
    icon: 'local_bar',
    heroImageUrl: ACADEMY_IMAGES.mocktailCraft,
    heroImageAlt: 'Zero-proof mixology: expressing pink grapefruit zest over a ruby hibiscus coupe beside copper tins',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.catMocktails,
        alt: 'Non-alcoholic botanical mocktail in coupe glass with edible blossoms',
        caption: 'Grown-up botanical architecture with zero alcohol',
      },
      {
        url: ZOEBREW_IMAGES.hibiscusCoastalSpritz,
        alt: 'Hibiscus Coastal Spritz with pink grapefruit twist',
        caption: 'Bittersweet structure, fine bubbles, and expressed peel oil',
      },
      {
        url: ZOEBREW_IMAGES.smokedPineappleMule,
        alt: 'Zero-proof Smoked Pineapple Mule in copper mug over crushed ice with charred pineapple and jalapeño',
        caption: 'Crushed-ice ginger mule with charred pineapple and fresh jalapeño bite',
      },
    ],
    keyHighlights: [
      'Beginning, middle & finish—never random mixed juice',
      'Master all 10 classic & modern bar techniques [S16]',
      'Audit extracts, bitters & distillates for 0.0% accuracy',
    ],
    sections: [
      {
        heading: '8.1 Composed Zero-Proof Architecture',
        summary:
          'A world-class mocktail delivers a beginning, middle, and clean finish by uniting base, acid, sweetness, bitter/herbal structure, controlled dilution, texture, and aroma.',
        bullets: [
          'Build adult structure with tea tannin, tonic, grapefruit pith, ginger heat, culinary herbs, or verified 0.0% bitter-style ingredients.',
          'Treat ice and dilution as integral recipe weights—never an afterthought. [S16]',
          'Keep compositions focused: too many competing ingredients create muddy flavor.',
        ],
      },
      {
        heading: '8.2 The Ten Core Mixology Techniques',
        summary: 'Match technique to the drink’s ingredients and target clarity or foam.',
        ordered: true,
        bullets: [
          'Shaking: rapid chill, dilution, and aeration for citrus, juices, syrups, and purees; strain over fresh ice.',
          'Dry shaking & foams: build velvety caps using pasteurized or purpose-designed culinary foaming agents—never raw egg white in automated cafés.',
          'Stirring: smooth chill and crystal clarity for spirit-free aperitifs, clear teas, and silky coffee nightcaps.',
          'Building in glass & layering: pour by density or over a bar spoon; always add carbonated mixers last.',
          'Gentle muddling & double straining: press soft herbs lightly without shredding; pair Hawthorne + fine-mesh strainers when clean texture matters.',
          'Swizzling, safe pressure-rated carbonation, and validated modernist R&D (infusions, clarifications, controlled aromatics).',
        ],
      },
      {
        heading: '8.3 Purposeful Garnish & Verified Alcohol-Free Claims',
        summary: 'Garnish is flavor and aroma, not clutter—and 0.0% integrity is non-negotiable.',
        bullets: [
          'Express fresh citrus peel oils over the glass surface, match garnish scale to glassware, and never block the straw or pickup.',
          'Verify every distillate, bitter, extract, and flavoring—many conventional cocktail bitters and extracts contain residual alcohol.',
          'Do not treat “non-alcoholic,” “alcohol-free,” and “0.0%” as interchangeable without verifying supplier specs and local legal definitions.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Flat, sweet juice-like taste',
        cause: 'Missing acid or bitter/herbal backbone',
        correction: 'Lift with measured citrus and add tea tannin, tonic, or verified bitter structure.',
      },
      {
        fault: 'Watery mocktail',
        cause: 'Over-shaking or undersized wet ice',
        correction: 'Use cold dense ice, standardize shake duration, and serve over fresh ice.',
      },
      {
        fault: 'Muted aroma',
        cause: 'Stale garnish, warm glass, or unexpressed peel',
        correction: 'Chill coupe/glass and express fresh citrus zest directly across surface.',
      },
      {
        fault: 'Collapsing foam',
        cause: 'Unvalidated foam ratio or delayed service',
        correction: 'Use tested culinary foamer weights and hand off immediately.',
      },
      {
        fault: 'Muddy flavor profile',
        cause: 'Too many competing syrups and juices',
        correction: 'Trim back to one clear lead flavor and three supporting pillars.',
      },
    ],
    pairings: [
      'Bitter-citrus spritzes pair seamlessly with savory tomato-mozzarella croissants and salty snacks.',
      'Velvet espresso nightcaps shine beside dark-chocolate sea-salt cookies and kouign-amann.',
      'Rose-lychee and blackberry-lavender coupes pair elegantly with almond macarons and financiers.',
    ],
    recipeCoachingMap: [
      {
        code: '08.01',
        name: 'Hibiscus Paloma Zero',
        focus: 'Acid, bitter citrus, and color',
        whatToPerfect: 'Balance grapefruit and hibiscus, apply light flaky salt rim, and verify 0.0% components.',
      },
      {
        code: '08.02',
        name: 'Cucumber-Mint Garden Spritz',
        focus: 'Gentle muddling and carbonation',
        whatToPerfect: 'Release fresh mint aroma without bruising and top with chilled soda last.',
      },
      {
        code: '08.03',
        name: 'Tropical Passion Mojito Zero',
        focus: 'Muddling, citrus, and tropical fruit',
        whatToPerfect: 'Balance lime, passion fruit, and mint using a repeatable swizzle or shake.',
      },
      {
        code: '08.04',
        name: 'Velvet Espresso Nightcap Zero',
        focus: 'Coffee extraction and silky texture',
        whatToPerfect: 'Use balanced espresso/cold brew with smooth body and restrained sweetness.',
      },
      {
        code: '08.05',
        name: 'Ginger-Pear Mule Zero',
        focus: 'Ginger heat and pear body',
        whatToPerfect: 'Pair silky pear with chilled ginger beer while preserving crisp sparkle.',
      },
      {
        code: '08.06',
        name: 'Rose-Lychee Royale Zero',
        focus: 'Floral aroma and sparkling build',
        whatToPerfect: 'Keep rose whisper-light with juicy lychee leading and fine bubbles added last.',
      },
      {
        code: '08.07',
        name: 'Blood Orange Bitter-Style Spritz',
        focus: 'Bitter-sweet structure',
        whatToPerfect: 'Use verified 0.0% bitter aperitif balanced cleanly with blood orange and soda.',
      },
      {
        code: '08.08',
        name: 'Pineapple-Sage Colada Zero',
        focus: 'Creaminess and herb restraint',
        whatToPerfect: 'Control coconut richness and infuse sage briefly for savory-tropical elegance.',
      },
      {
        code: '08.09',
        name: 'Blackberry-Lavender Sour Zero',
        focus: 'Fruit, acid, and foam',
        whatToPerfect: 'Balance tart blackberry, keep lavender subtle, and build a stable validated foam.',
      },
      {
        code: '08.10',
        name: 'Pomegranate-Spice Celebration Punch',
        focus: 'Batch mixing and spice control',
        whatToPerfect: 'Standardize a clear spice-infused batch base and add sparkling top at service.',
      },
    ],
    practiceDrills: [
      'Build one shaken citrus mocktail, one stirred crystal-clear mocktail, and one built sparkling spritz.',
      'Taste single-strained versus double-strained versions of the same fruit mocktail.',
      'Execute three purposeful garnishes: expressed citrus peel, aromatic herb bouquet, and verified edible blossom.',
      'Compose a balanced mocktail using only four flavor components plus controlled dilution and garnish, auditing every label for 0.0% compliance.',
    ],
    passStandard:
      'The learner chooses the exact right bar technique, achieves acid-sweet-bitter balance, preserves carbonation, strains cleanly, garnishes purposefully, and verifies every alcohol-free ingredient claim.',
  },
  {
    id: 'seasonal-creations',
    number: 9,
    numberLabel: '09',
    title: 'Seasonal Signature Creations: Become a Beverage Developer',
    shortTitle: 'Seasonal R&D',
    subtitle: 'Flavor briefs, disciplined bench prototyping, honest naming, and low-waste seasonal rollouts.',
    standard:
      'A seasonal drink should feel fresh, relevant, and memorable while remaining practical to source, cost, explain, and repeat.',
    accentTone: 'gold',
    icon: 'auto_awesome',
    heroImageUrl: ZOEBREW_IMAGES.seasonalFloral,
    heroImageAlt: 'Seasonal floral signature beverage crafted in warm studio sunlight',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.heroDrinkFlight,
        alt: 'Five-drink sunlit seasonal beverage flight across coffee, matcha, hibiscus, mango, and citrus',
        caption: 'Cohesive color stories across spring, summer, autumn, and winter',
      },
      {
        url: ACADEMY_IMAGES.sensoryFlight,
        alt: 'Sensory calibration panel flight on stone tasting bar',
        caption: 'Structured sensory panel scoring before locking a release',
      },
      {
        url: ZOEBREW_IMAGES.storyCraft,
        alt: 'Artisanal beverage studio craft',
        caption: 'Shared-ingredient strategy for zero-waste rotation',
      },
    ],
    keyHighlights: [
      'One-page flavor brief before first bench prototype',
      '10-step controlled R&D & customer-wait-time test',
      'Shared-ingredient calendar prevents seasonal waste',
    ],
    sections: [
      {
        heading: '9.1 Concept & One-Page Flavor Brief',
        summary: 'Great seasonal drinks start on paper—not with random pantry improvisation.',
        bullets: [
          'Define season/occasion, lead ingredient, supporting note, beverage format, visual identity, and guest reason to try.',
          'Document working name, serving size, target sweetness/acidity/body, allergens, caffeine, required equipment, target cost, and prep speed.',
          'Credit cultural inspirations honestly and verify consistent supplier availability before committing to a chain menu.',
        ],
      },
      {
        heading: '9.2 Prototype Like a Product Developer',
        summary: 'Prove repeatability, cup hold-time, and unit economics before launch.',
        ordered: true,
        bullets: [
          'Write the initial formula in grams, build a small batch, taste, and change only one variable at a time.',
          'Repeat the winning build at least three times using the exact cup, ice mass, garnish, and lid.',
          'Taste again after the realistic customer pickup wait time—especially for layered or kiosk-queued drinks.',
          'Calculate portion cost and prep time, gather blind sensory panel feedback, and freeze the versioned recipe before training or kiosk rollout.',
        ],
      },
      {
        heading: '9.3 Honest Naming & Operational Discipline',
        summary: 'Make seasonal menus exhilarating for guests without overwhelming back-of-house inventory.',
        bullets: [
          'Choose clear, pronounceable names that reveal base and lead flavors; avoid vague claims like “detox” or “immune boosting.”',
          'Reuse approved syrups, purees, and garnishes across multiple drinks to prevent orphan perishables.',
          'Lock start/end dates, inventory run-down plans, staff training, and synchronized digital menu updates.',
        ],
      },
    ],
    faults: [
      {
        fault: 'High seasonal waste',
        cause: 'Single-drink perishable SKUs without cross-utilization',
        correction: 'Design shared syrups/purees across 2–3 menu items and enforce run-down plans.',
      },
      {
        fault: 'Great in studio, fails at service',
        cause: 'Never tested in actual cup, lid, ice, or pickup wait window',
        correction: 'Run operational peak-speed and 5-minute wait-time tests before launch.',
      },
      {
        fault: 'Supply stockouts mid-season',
        cause: 'Unverified produce availability or pricing volatility',
        correction: 'Validate secondary suppliers and lead times during brief stage.',
      },
      {
        fault: 'Uncontrolled local recipe drift',
        cause: 'Informal tweaks after launch without version control',
        correction: 'Freeze approved recipe versions centrally across cafés and kiosks.',
      },
    ],
    pairings: [
      'Spring blossom and lemon-verbena drinks pair with light citrus loaves and delicate almond pastries.',
      'Summer stone-fruit and watermelon spritzes pair with bright berry scones and savory bites.',
      'Autumn maple-pumpkin and spiced pear builds echo pecan kouign-amann and butter croissants.',
      'Winter orange-clove and pomegranate-rose releases pair with dark chocolate cookies and macarons.',
    ],
    recipeCoachingMap: [
      {
        code: '09.01',
        name: 'Spring Blossom Strawberry Matcha',
        focus: 'Spring flavor story and matcha technique',
        whatToPerfect: 'Keep strawberry bright, matcha smooth, and floral accents whisper-light.',
      },
      {
        code: '09.02',
        name: 'Spring Lemon-Verbena Cold Brew',
        focus: 'Coffee and herbal aroma',
        whatToPerfect: 'Infuse verbena briefly so cold-brew clarity and cocoa sweetness stay intact.',
      },
      {
        code: '09.03',
        name: 'Summer Peach-Hibiscus Sparkler',
        focus: 'Fruit, floral acidity, and carbonation',
        whatToPerfect: 'Balance ripe peach sweetness against ruby hibiscus and add bubbles last.',
      },
      {
        code: '09.04',
        name: 'Summer Mango-Chili Boba',
        focus: 'Heat, fruit, and texture',
        whatToPerfect: 'Standardize gentle chili warmth, keep tea distinct, and validate pearl hold.',
      },
      {
        code: '09.05',
        name: 'Summer Watermelon-Cucumber Spritz',
        focus: 'Freshness and dilution',
        whatToPerfect: 'Handle cut watermelon cold-safe, control water dilution, and protect sparkle.',
      },
      {
        code: '09.06',
        name: 'Autumn Maple-Pumpkin Chai Latte',
        focus: 'Spice blend and milk texture',
        whatToPerfect: 'Integrate spice cleanly without gritty puree and calibrate real maple sweetness.',
      },
      {
        code: '09.07',
        name: 'Autumn Spiced Pear Cold Brew',
        focus: 'Coffee pairing and spice infusion',
        whatToPerfect: 'Use a clean orchard pear base without letting cinnamon or clove bury coffee.',
      },
      {
        code: '09.08',
        name: 'Winter Orange-Clove Mocha',
        focus: 'Chocolate, citrus oil, and warm spice',
        whatToPerfect: 'Use clove sparingly, avoid pith bitterness, and integrate cocoa smoothly.',
      },
      {
        code: '09.09',
        name: 'Winter Pomegranate-Rose Kombucha',
        focus: 'Tart fruit and floral balance',
        whatToPerfect: 'Keep rose restrained while protecting kombucha cold chain and effervescence.',
      },
      {
        code: '09.10',
        name: 'New-Year Yuzu-Citrus Celebration',
        focus: 'Bright citrus and presentation',
        whatToPerfect: 'Standardize yuzu acidity for a luminous, celebratory finish without over-sweetening.',
      },
    ],
    practiceDrills: [
      'Take one seasonal hero ingredient and prototype it in three formats: still, sparkling, and creamy.',
      'Write a full one-page flavor brief before mixing a single gram.',
      'Run a blind three-person sensory panel using the ZoeBrew Sensory Scorecard.',
      'Cost the recipe to the cent, spot the priciest SKU, and reduce unique ingredients without losing identity.',
    ],
    passStandard:
      'The learner takes a beverage from concept brief to repeatable gram-weighed prototype, evaluates it via sensory scoring, costs it accurately, and prepares a launch-ready brief.',
  },
  {
    id: 'pastries-light-bites',
    number: 10,
    numberLabel: '10',
    title: 'Premium Pastries & Light Bites: Master the Café Finish',
    shortTitle: 'Pastries & Light Bites',
    subtitle: 'Crisp laminated bake-off, precision finishing, savory safety, FIFO display, and beverage pairings.',
    standard:
      'Fresh-tasting, attractive, safely handled pastries and light bites that elevate the beverage menu at the exact intended temperature and texture.',
    accentTone: 'gold',
    icon: 'bakery_dining',
    heroImageUrl: ZOEBREW_IMAGES.catPastries,
    heroImageAlt: 'Artisanal laminated croissants and botanical pastries on travertine platter',
    galleryImages: [
      {
        url: ZOEBREW_IMAGES.matchaSesameCroissant,
        alt: 'Twice-baked French butter croissant drizzled with Uji matcha glaze and black sesame seeds',
        caption: 'Crisp laminated honeycomb crust with Uji matcha and black sesame glaze',
      },
      {
        url: ZOEBREW_IMAGES.rosePistachioMacarons,
        alt: 'Three blush Damascus rose and pistachio French macarons on travertine dish',
        caption: 'Delicate floral restraint and clear tree-nut labeling',
      },
      {
        url: ZOEBREW_IMAGES.butterCroissantsCrop,
        alt: 'Flaky butter croissants plated beside espresso on travertine',
        caption: 'Protected display presentation and FIFO morning rotation',
      },
    ],
    keyHighlights: [
      'Exact supplier thaw, bake-off & steam-rest discipline',
      'Savory cold-holding & validated center reheating',
      'Pair by contrast, harmony, intensity & acidity',
    ],
    sections: [
      {
        heading: '10.1 Laminated Pastry & Café Finishing Craft',
        summary:
          'This module focuses on commercial café receiving, bake-off, warming, finishing, portioning, and pairing from standardized bakery components.',
        bullets: [
          'Know every item’s allergens, storage state (baked, par-baked, chilled, frozen), and approved post-thaw use-by window.',
          'Protect laminated layers—never crush croissants, never overcrowd oven trays, and allow brief post-bake steam rest so crusts stay crisp.',
          'Never trap crisp croissants inside sealed humid containers where condensation softens the exterior.',
          'Glaze thinly without stickiness, dust matcha/cocoa evenly, portion loaves by weight with sharp blades, and keep fillings clear of cut edges.',
        ],
      },
      {
        heading: '10.2 Savory Bites, Protected Displays & FIFO',
        summary: 'Food safety and display hygiene protect both guest trust and pastry crispness.',
        bullets: [
          'Hold feta-spinach hand pies and tomato-mozzarella fillings strictly within cold-holding limits before validated reheating.',
          'Use dedicated utensils and boards for ready-to-eat items; verify center temperatures where required and never misuse warming cabinets for hot-holding.',
          'Protect displays from contamination, rotate strictly FIFO (first in, first out), separate allergens, and log waste to sharpen daily bake forecasting.',
        ],
      },
      {
        heading: '10.3 The Art of Beverage–Pastry Pairing',
        summary: 'Pair by contrast or harmony so neither the drink nor the bite feels heavy.',
        bullets: [
          'Contrast: bright lemonade or citrus cold brew cuts cleanly through a rich butter croissant.',
          'Harmony: pistachio-rose pastry echoes floral, almond, or cardamom notes in the cup.',
          'Intensity & savory balance: dark chocolate cookies stand up to espresso; savory hand pies shine beside unsweetened tea or espresso tonic.',
        ],
      },
    ],
    faults: [
      {
        fault: 'Soggy laminated crust',
        cause: 'Sealed in humid container or skipped post-bake steam rest',
        correction: 'Rest briefly on wire rack after warming and use breathable display protocol.',
      },
      {
        fault: 'Uneven slice weights',
        cause: 'Eyeballed cutting or dull knife',
        correction: 'Use a sharp serrated blade and spot-check portion weights on a scale.',
      },
      {
        fault: 'Cold center on savory hand pie',
        cause: 'Unvalidated warming time or overcrowded oven',
        correction: 'Follow exact supplier reheat profile and verify center temperature.',
      },
      {
        fault: 'Clashing pairing',
        cause: 'Two overly sweet or two strongly perfumed items paired together',
        correction: 'Pair rich/sweet pastries with crisp, acidic, or unsweetened beverages.',
      },
    ],
    pairings: [
      'Orange-cardamom butter croissant + Golden Hour Vanilla Oat Latte or Blood Orange Fizz.',
      'Lemon olive-oil loaf + Classic Ceremonial Matcha or Citrus Tonic Espresso.',
      'Feta-spinach hand pie + Mint-Sencha Citrus Cooler or Cucumber-Mint Kombucha.',
      'Dark-chocolate sea-salt cookie + Velvet Espresso Nightcap Zero or Orange-Blossom Cortado.',
    ],
    recipeCoachingMap: [
      {
        code: '10.01',
        name: 'Orange-Cardamom Butter Croissant',
        focus: 'Bake-off, aroma, and flaky texture',
        whatToPerfect: 'Follow exact supplier bake-off, keep cardamom subtle, and glaze/zest evenly.',
      },
      {
        code: '10.02',
        name: 'Pistachio-Rose Morning Bun',
        focus: 'Filling and floral restraint',
        whatToPerfect: 'Portion filling accurately, enforce pistachio allergen controls, and keep rose soft.',
      },
      {
        code: '10.03',
        name: 'Lemon Olive-Oil Loaf',
        focus: 'Moist crumb and clean slicing',
        whatToPerfect: 'Cut consistent gram-weighed slices and protect tender crumb moisture.',
      },
      {
        code: '10.04',
        name: 'Blueberry-Lemon Cream Scone',
        focus: 'Crumb texture and cream handling',
        whatToPerfect: 'Store cream components safely, standardize portion size, and keep crumb tender.',
      },
      {
        code: '10.05',
        name: 'Maple-Pecan Kouign-Amann Bite',
        focus: 'Caramelization and crisp layers',
        whatToPerfect: 'Follow exact bake-off to protect caramelized crunch and declare tree nuts (pecan).',
      },
      {
        code: '10.06',
        name: 'Matcha White-Chocolate Cookie',
        focus: 'Powder dispersion and bake consistency',
        whatToPerfect: 'Avoid clumped matcha, balance white chocolate sweetness, and standardize size.',
      },
      {
        code: '10.07',
        name: 'Almond-Raspberry Financier',
        focus: 'Moist almond cake texture',
        whatToPerfect: 'Verify almond allergen labeling, portion cleanly, and pair with tea or coffee.',
      },
      {
        code: '10.08',
        name: 'Feta-Spinach Hand Pie',
        focus: 'Savory filling and reheating',
        whatToPerfect: 'Control filling moisture to avoid soggy crust and follow validated reheating.',
      },
      {
        code: '10.09',
        name: 'Tomato-Mozzarella Pesto Croissant',
        focus: 'Savory assembly and moisture control',
        whatToPerfect: 'Drain tomatoes properly and verify dairy and potential pine-nut allergens in pesto.',
      },
      {
        code: '10.10',
        name: 'Dark-Chocolate Sea-Salt Cookie',
        focus: 'Bake consistency and salt balance',
        whatToPerfect: 'Standardize bake texture and finish with restrained flaky salt to pair with espresso.',
      },
    ],
    practiceDrills: [
      'Finish and plate three pastries to identical glaze, dusting, and visual standard.',
      'Slice a lemon olive-oil loaf into equal gram-verified portions.',
      'Compare croissant crust crispness immediately after warming versus after a short hold.',
      'Build one contrast pairing and one harmony pairing, plus run a FIFO receiving/rotation/discard audit.',
    ],
    passStandard:
      'The learner receives, stores, finishes, portions, and presents pastries to house visual standards while declaring allergens accurately and executing safe warming and FIFO rotation.',
  },
];

export const TROUBLESHOOTING_STEPS: readonly AcademyStep[] = [
  {title: 'Check the recipe', detail: 'Confirm the maker followed the exact approved recipe version.'},
  {title: 'Check the measure', detail: 'Verify every dose, syrup pump, and liquid was weighed or measured accurately.'},
  {title: 'Check the input', detail: 'Inspect ingredient freshness, cold-chain storage, and exact supplier specification.'},
  {title: 'Check the process', detail: 'Verify water temperature, extraction time, steep window, blend cycle, or shake.'},
  {title: 'Check dilution', detail: 'Determine whether ice mass, melt rate, or water shifted the finished balance.'},
  {title: 'Check the equipment', detail: 'Confirm grinders, scales, blenders, and brewers are clean and calibrated.'},
  {title: 'Taste and document', detail: 'Name the exact sensory defect and adjust only one variable at a time.'},
];

export const DEVELOPMENT_STAGES: readonly DevelopmentStage[] = [
  {stageNumber: '01', title: 'Concept', description: 'Define guest, occasion, lead flavor, format, and reason to exist.'},
  {stageNumber: '02', title: 'Bench Prototype', description: 'Build a small gram-weighed formula; record temperature, time, and yield.'},
  {stageNumber: '03', title: 'Sensory Review', description: 'Evaluate appearance, aroma, balance, body, finish, temperature, and appeal.'},
  {stageNumber: '04', title: 'Operational Test', description: 'Run on real equipment, cup, lid, and ice under normal and peak rush conditions.'},
  {stageNumber: '05', title: 'Safety & Supplier Review', description: 'Verify allergens, cold holding, use-by windows, sanitation, and regulatory rules.'},
  {stageNumber: '06', title: 'Cost & Menu Review', description: 'Calculate portion cost, packaging, waste, pricing, margin, and prep speed.'},
  {stageNumber: '07', title: 'Pilot', description: 'Test with a controlled panel, log repeatability and feedback, then refine.'},
  {stageNumber: '08', title: 'Release', description: 'Lock recipe version, photos, station settings, and training—no uncontrolled local edits.'},
];

export const RECIPE_CARD_STANDARD: readonly string[] = [
  'Recipe ID, name, version number, and approval date',
  'Category and exact serving size',
  'Ingredients listed in grams and milliliters (plus brand/spec where critical)',
  'Step-by-step preparation method, equipment, and machine settings',
  'Target temperature, brew/blend time, ice mass, and cup/lid specification',
  'Finished yield weight/volume and presentation photograph with garnish spec',
  'Allergen declaration, cross-contact notes, validated caffeine & nutrition status',
  'Storage/discard controls, between-recipe sanitation, target cost & troubleshooting notes',
];

export const SCORECARD_DIMENSIONS: readonly ScorecardDimension[] = [
  {id: 'appearance', label: 'Appearance', prompt: 'Does it match the menu image and meet the fill standard?'},
  {id: 'aroma', label: 'Aroma', prompt: 'Is the intended aroma fresh, clear, and inviting?'},
  {id: 'balance', label: 'Flavor Balance', prompt: 'Are sweetness, acid, bitterness, and lead flavor in harmony?'},
  {id: 'texture', label: 'Texture', prompt: 'Do body, microfoam, pearls, pulp, or bubbles suit the style?'},
  {id: 'temperature', label: 'Temperature', prompt: 'Is it served at the exact intended hot or cold temperature?'},
  {id: 'finish', label: 'Finish', prompt: 'Is the aftertaste clean, refreshing, and pleasant?'},
  {id: 'repeatability', label: 'Repeatability', prompt: 'Can another trained maker reproduce it identically?'},
  {id: 'serviceFit', label: 'Service Fit', prompt: 'Can it be crafted and handed off cleanly at target speed?'},
];

export const MASTERY_LEVELS: readonly MasteryLevel[] = [
  {
    level: 'Level 1',
    title: 'Foundation',
    description: 'Understands ingredients, hygiene, precision weighing, tools, recipe reading, and calm service flow.',
  },
  {
    level: 'Level 2',
    title: 'Practitioner',
    description: 'Prepares core beverages across all categories to exact recipe, operates equipment cleanly, and spots obvious faults.',
  },
  {
    level: 'Level 3',
    title: 'Advanced Maker',
    description: 'Dials in espresso, masters tea extraction, textures milk, balances zero-proof mocktails, troubleshoots defects, and coaches peers.',
  },
  {
    level: 'Level 4',
    title: 'Beverage Developer',
    description: 'Develops seasonal concepts, leads sensory panels, costs recipes, validates equipment compatibility, and authors repeatable SOPs.',
  },
  {
    level: 'Level 5',
    title: 'Master Trainer / Quality Lead',
    description: 'Audits multi-site consistency, calibrates brand standards, trains trainers, approves versioned recipe updates, and resolves deviations.',
  },
];

export const THIRTY_DAY_PROGRAMME: readonly ThirtyDayBlock[] = [
  {period: 'Days 1–3', focus: 'Hygiene, safety, allergens, measuring & sensory vocabulary', outcome: 'Pass food-safety and gram-measurement calibration check.'},
  {period: 'Days 4–7', focus: 'Coffee fundamentals', outcome: 'Dial in balanced espresso and steam glossy microfoam consistently.'},
  {period: 'Days 8–10', focus: 'Kombucha and boba', outcome: 'Handle refrigerated kombucha gently and execute tea/pearl standards.'},
  {period: 'Days 11–13', focus: 'Matcha and green tea', outcome: 'Whisk clump-free matcha and steep delicate leaves to specification.'},
  {period: 'Days 14–16', focus: 'Smoothies', outcome: 'Hit repeatable velvety texture with safe produce handling.'},
  {period: 'Days 17–19', focus: 'Botanical drinks and refreshers', outcome: 'Craft timed infusions, syrups, standardized citrus bases, and lively spritzes.'},
  {period: 'Days 20–22', focus: 'Mocktail technique', outcome: 'Demonstrate shake, stir, build, muddle, double-strain, and purposeful garnish.'},
  {period: 'Days 23–24', focus: 'Seasonal development', outcome: 'Author a flavor brief and document one repeatable seasonal prototype.'},
  {period: 'Days 25–26', focus: 'Pastries and pairings', outcome: 'Finish, portion, display FIFO, and build contrast/harmony pairings.'},
  {period: 'Days 27–30', focus: 'Integrated service and assessment', outcome: 'Execute a mixed multi-category order accurately and explain every station standard.'},
];

export const KIOSK_TRANSLATION_ROWS: readonly KioskTranslationRow[] = [
  {humanSkill: 'Weighing espresso dose', kioskEquivalent: 'Calibrated grinder dose and verification load-cell scale'},
  {humanSkill: 'Dialing in grind', kioskEquivalent: 'Approved grinder setting and central recipe version control'},
  {humanSkill: 'Milk texture', kioskEquivalent: 'Programmed steam/foam profile validated per dairy & plant milk'},
  {humanSkill: 'Tea steeping', kioskEquivalent: 'Controlled water temperature, leaf dose, and precision timer'},
  {humanSkill: 'Matcha whisking', kioskEquivalent: 'Defined powder dose, water dose, mixing speed, and cycle'},
  {humanSkill: 'Pearl cooking', kioskEquivalent: 'Validated cooker cycle and automated batch/hold discard timer'},
  {humanSkill: 'Smoothie blending', kioskEquivalent: 'Ingredient load order, gram weights, blend cycle, and cleaning interlock'},
  {humanSkill: 'Herb infusion', kioskEquivalent: 'Standardized ingredient dose, steep time, and fine filtration'},
  {humanSkill: 'Mocktail shaking', kioskEquivalent: 'Measured dispenser volumes, agitation cycle, and ice dilution control'},
  {humanSkill: 'Garnishing', kioskEquivalent: 'Portion-controlled, food-safe cold garnish station'},
  {humanSkill: 'Visual inspection', kioskEquivalent: 'Optical/sensor checks paired with scheduled human sensory audits'},
];

export const KIOSK_REQUIREMENTS: readonly string[] = [
  'Run one single-source recipe database across mobile app, walk-up touchscreen, drive-through, and production hardware.',
  'Enforce central version control so recipe or pricing updates stay synchronized across every channel.',
  'Automatically block orders whenever an ingredient, temperature reading, cleaning status, or station fault falls out of spec.',
  'Link every cup to its exact order via QR/barcode identity and log ingredient usage, waste, cycle time, and faults.',
  'Build safe failure states for leaks, pressure faults, refrigeration drift, or missed cleaning cycles, allowing instant station pause.',
  'Maintain scheduled human taste audits and servicing—machines can repeat a flawed recipe with 100% precision.',
];

export const QC_CHECKLIST_GROUPS: readonly QcChecklistGroup[] = [
  {
    id: 'opening',
    title: 'Opening & Service-Start Checks',
    icon: 'wb_sunny',
    items: [
      {id: 'open-1', text: 'Equipment clean, sanitized, and assembled to specification'},
      {id: 'open-2', text: 'Required cleaning cycles completed and logged'},
      {id: 'open-3', text: 'Water filtration and mineral/pressure status verified'},
      {id: 'open-4', text: 'Refrigerated storage readings confirmed within approved cold-holding limits'},
      {id: 'open-5', text: 'Ingredients labeled, within approved dates, and rotated FIFO'},
      {id: 'open-6', text: 'Grinder, espresso, tea, and blender settings verified and dial-in tasted'},
      {id: 'open-7', text: 'Cups, lids, straws, and packaging stocked cleanly'},
      {id: 'open-8', text: 'Allergen tools and separation controls staged and verified'},
      {id: 'open-9', text: 'Digital menu availability synced to live inventory and station status'},
    ],
  },
  {
    id: 'service',
    title: 'During Active Service',
    icon: 'schedule',
    items: [
      {id: 'srv-1', text: 'Verify each order’s exact recipe version and cup label'},
      {id: 'srv-2', text: 'Monitor espresso extraction, tea brew, and smoothie blend consistency'},
      {id: 'srv-3', text: 'Audit pearl and garnish holding windows against discard timers'},
      {id: 'srv-4', text: 'Log any temperature deviations or equipment alerts immediately'},
      {id: 'srv-5', text: 'Execute scheduled interval cleaning and sanitizing'},
      {id: 'srv-6', text: 'Pause and remove any ingredient or station that fails safety or quality specs'},
    ],
  },
  {
    id: 'close',
    title: 'Close, Reset & Overnight Handover',
    icon: 'nights_stay',
    items: [
      {id: 'cls-1', text: 'Complete documented deep cleaning and sanitizing cycles'},
      {id: 'cls-2', text: 'Dispose of expired or out-of-window ingredients and log waste'},
      {id: 'cls-3', text: 'Secure, cover, and label retained components per approved plan'},
      {id: 'cls-4', text: 'Review refrigeration and equipment telemetry logs'},
      {id: 'cls-5', text: 'Reconcile inventory variance and waste counts'},
      {id: 'cls-6', text: 'Record hardware faults and open preventive maintenance tasks'},
      {id: 'cls-7', text: 'Confirm overnight autonomous menu lists only safely producible items'},
    ],
  },
];

export const MASTER_PRINCIPLES: readonly AcademyStep[] = [
  {title: 'Measure everything that matters', detail: 'Consistency begins with exact gram inputs and documented yields.'},
  {title: 'Respect the ingredient', detail: 'Premium ingredients cannot survive careless storage or rushed handling.'},
  {title: 'Understand the technique', detail: 'Know why you shake, stir, steep, blend, whisk, or double-strain.'},
  {title: 'Taste with intention', detail: 'Diagnose the exact balance, aroma, or texture issue rather than guessing.'},
  {title: 'Keep recipes repeatable', detail: 'Complexity should elevate the guest experience, never create station confusion.'},
  {title: 'Make presentation purposeful', detail: 'Color, layering, and garnish should reinforce the drink’s flavor.'},
  {title: 'Never compromise safety', detail: 'Cold chain, allergen separation, and sanitation are core parts of craft.'},
  {title: 'Document the winning method', detail: 'A house standard only exists once another maker can read and repeat it.'},
  {title: 'Train through practice', detail: 'Reading builds vocabulary; disciplined repetition builds mastery.'},
  {title: 'Improve continuously', detail: 'Track sensory feedback, waste, prep time, and consistency across every shift.'},
];

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {term: 'Aeration', meaning: 'Introducing air into a liquid or foam.'},
  {term: 'Balance', meaning: 'The relationship between sweetness, acidity, bitterness, aroma, and body.'},
  {term: 'Batch', meaning: 'A measured quantity prepared together under one documented formula.'},
  {term: 'Body', meaning: 'The weight, richness, or coating texture of a beverage in the mouth.'},
  {term: 'Brew ratio', meaning: 'The relationship between dry coffee or tea input and water or finished beverage output, as defined by the method.'},
  {term: 'Channeling', meaning: 'Uneven water flow through an espresso puck causing simultaneous under- and over-extraction.'},
  {term: 'Clarification', meaning: 'A process that removes suspended particles to create a clearer liquid.'},
  {term: 'Cold chain', meaning: 'Controlled chilled storage and transport for temperature-sensitive products.'},
  {term: 'Crema', meaning: 'The golden, aromatic foam layer formed on properly extracted espresso.'},
  {term: 'Dilution', meaning: 'Water added through recipe water, ice melt, shaking, stirring, or blending.'},
  {term: 'Double strain', meaning: 'Straining through both a primary strainer (e.g., Hawthorne) and a fine-mesh strainer.'},
  {term: 'Extraction', meaning: 'Dissolving and carrying soluble flavor compounds from coffee or tea into water.'},
  {term: 'Infusion', meaning: 'Extracting aroma and flavor by steeping botanicals, herbs, spices, or fruit in liquid.'},
  {term: 'Microfoam', meaning: 'Fine, glossy, tightly integrated milk foam used in espresso beverages.'},
  {term: 'Muddling', meaning: 'Gently pressing herbs or fruit to release juice or aromatic oils without harsh pulverizing.'},
  {term: 'pH', meaning: 'A measure related to acidity; useful in R&D, though not by itself a complete food-safety assessment.'},
  {term: 'Refractometer', meaning: 'An optical instrument used to estimate soluble solids in a liquid, syrup, or fruit base.'},
  {term: 'Sensory panel', meaning: 'A trained group evaluating a beverage using a consistent tasting protocol and scorecard.'},
  {term: 'Steeping', meaning: 'Extracting flavor from tea leaves or botanicals submerged in temperature-controlled liquid.'},
  {term: 'TDS', meaning: 'Total dissolved solids; a quantitative measure used in coffee and beverage extraction analysis.'},
  {term: 'Yield', meaning: 'The finished weight or volume produced by a recipe or extraction process.'},
];

export const ACADEMY_SOURCES: readonly AcademySource[] = [
  {
    id: 'S1',
    title: 'U.S. Food and Drug Administration — 2022 Food Code',
    description: 'Model food-code provisions for food safety, cold holding, hygiene, and retail food operations (local adoption governs).',
    url: 'https://www.fda.gov/food/fda-food-code/food-code-2022',
  },
  {
    id: 'S2',
    title: 'FDA — Selecting and Serving Produce Safely',
    description: 'Washing produce under running water, refrigeration, and safe fresh-fruit preparation guidance.',
    url: 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely',
  },
  {
    id: 'S3',
    title: 'FDA — Food Allergies',
    description: 'Nine major U.S. food allergens and consumer allergen communication guidance.',
    url: 'https://www.fda.gov/food/food-labeling-nutrition/food-allergies',
  },
  {
    id: 'S4',
    title: 'Specialty Coffee Association — Water and the Taste of Coffee',
    description: 'Mineral composition, alkalinity, and water’s influence on coffee extraction and cup clarity.',
    url: 'https://sca.coffee/sca-news/news-from-our-partners/water-and-the-taste-of-coffee-ay9gh',
  },
  {
    id: 'S5',
    title: 'Specialty Coffee Association — Defining the Ever-Changing Espresso',
    description: 'Espresso dose, yield, brew ratio, extraction time, and modern measurement practices.',
    url: 'https://sca.coffee/sca-news/25-magazine/issue-3/defining-ever-changing-espresso-25-magazine-issue-3-zyx36',
  },
  {
    id: 'S6',
    title: 'Specialty Coffee Association — The Science of Dialing-In',
    description: 'Sensory-guided coffee dialing-in and systematic control of extraction variables.',
    url: 'https://sca.coffee/sca-news/coffee-decoded-14-dialling-in',
  },
  {
    id: 'S7',
    title: 'Specialty Coffee Association — Why Does Milk Foam?',
    description: 'Milk proteins, fat behavior, and microfoam structure across dairy and plant milks.',
    url: 'https://sca.coffee/sca-news/coffee-decoded-22-microfoam-milk',
  },
  {
    id: 'S8',
    title: 'Clemson University Cooperative Extension — Kombucha Production Guidance',
    description: 'Kombucha process control, pH measurement, testing, and refrigeration safeguards.',
    url: 'https://www.clemson.edu/extension/food/programs/food2market/factsheets.html',
  },
  {
    id: 'S9',
    title: 'Virginia Tech Extension — Selling Kombucha',
    description: 'Fermentation, refrigeration, pH monitoring, and alcohol testing considerations.',
    url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/FST/FST-297/FST-297.html',
  },
  {
    id: 'S10',
    title: "Taiwan Immigrants' Global News Network — Origins of Bubble Tea",
    description: 'Taiwan’s 1980s bubble tea history and competing tea-house origin claims.',
    url: 'https://news.immigration.gov.tw/NewsSection/Detail/8dcaf253-faf4-42c8-87ef-e27eeb7ccee8?lang=EN',
  },
  {
    id: 'S11',
    title: "National Geographic — The Story Behind Taiwan's Iconic Boba Tea",
    description: 'Cultural heritage and modern global evolution of Taiwanese bubble tea.',
    url: 'https://www.nationalgeographic.com/travel/article/what-is-boba-bubble-tea-taiwan',
  },
  {
    id: 'S12',
    title: 'Tea and Herbal Association of Canada — How to Brew Tea',
    description: 'Leaf-to-water ratios, steeping temperature curves, and general brewing guidelines.',
    url: 'https://www.tea.ca/learn/how-to-brew/',
  },
  {
    id: 'S13',
    title: 'NSW Food Authority — Food Risks and Equipment FAQs',
    description: 'Practical regulatory perspective on cooked tapioca pearl texture and holding considerations.',
    url: 'https://www.foodauthority.nsw.gov.au/retail/food-regulation-partnership/eho-resources/food-risks-and-equipment-faqs',
  },
  {
    id: 'S14',
    title: 'Global Japanese Tea Association — How to Prepare Matcha',
    description: 'Traditional matcha preparation principles, water temperature ranges, and cultural nuance.',
    url: 'https://gjtea.org/how-to-prepare-matcha/',
  },
  {
    id: 'S15',
    title: 'Colorado State University Extension — Edible Flowers',
    description: 'Positive botanical identification, pesticide controls, and avoiding ornamental florist flowers.',
    url: 'https://extension.colostate.edu/resource/edible-flowers/',
  },
  {
    id: 'S16',
    title: 'Court of Master Sommeliers, Americas — 2025 Standards and Guidelines',
    description: 'Measured preparation, shaking, stirring, ice handling, and straining adapted to zero-proof mixology.',
    url: 'https://www.mastersommeliers.org/wp-content/uploads/2025/05/2025-ADV-MS-HS-Standards-and-Guidlines-FINAL.pdf',
  },
];

export const EDITORIAL_POLICY_PILLARS: readonly AcademyStep[] = [
  {title: 'Established technique', detail: 'A method documented in recognized coffee, tea, culinary, or food-safety references.'},
  {title: 'House standard', detail: 'A technique or gram ratio tested, calibrated, and approved internally by ZoeBrew.'},
  {title: 'Experimental technique', detail: 'An R&D development concept still undergoing bench testing and sensory validation.'},
  {title: 'Safety requirement', detail: 'A mandatory control governed by local food code, supplier specifications, or a validated safety plan.'},
];

// --- Pure, Unit-Testable Logic Helpers ---

export function getMasterclassById(id: string | null | undefined): CategoryMasterclass | null {
  if (!id) {
    return null;
  }
  return CATEGORY_MASTERCLASSES.find((m) => m.id === id) ?? null;
}

export function getAdjacentMasterclass(
  currentId: MasterclassId,
  direction: 'prev' | 'next',
): CategoryMasterclass | null {
  const index = CATEGORY_MASTERCLASSES.findIndex((m) => m.id === currentId);
  if (index === -1) {
    return null;
  }
  const targetIndex = direction === 'prev' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= CATEGORY_MASTERCLASSES.length) {
    return null;
  }
  return CATEGORY_MASTERCLASSES[targetIndex];
}

export function filterGlossaryTerms(
  terms: readonly GlossaryTerm[],
  rawQuery: string,
): readonly GlossaryTerm[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return terms;
  }
  return terms.filter(
    (entry) =>
      entry.term.toLowerCase().includes(query) || entry.meaning.toLowerCase().includes(query),
  );
}

export function evaluateSensoryScorecard(
  scores: Readonly<Record<string, number>>,
): ScorecardEvaluation {
  const totalDimensions = SCORECARD_DIMENSIONS.length;
  const ratedValues: number[] = [];
  const flaggedDimensions: ScorecardDimension[] = [];

  for (const dim of SCORECARD_DIMENSIONS) {
    const val = scores[dim.id];
    if (typeof val === 'number' && val >= 1 && val <= 5) {
      ratedValues.push(val);
      if (val < 3) {
        flaggedDimensions.push(dim);
      }
    }
  }

  const ratedCount = ratedValues.length;
  const averageScore =
    ratedCount > 0
      ? Math.round((ratedValues.reduce((sum, n) => sum + n, 0) / ratedCount) * 10) / 10
      : 0;

  if (ratedCount === 0) {
    return {
      ratedCount: 0,
      totalDimensions,
      averageScore: 0,
      flaggedDimensions: [],
      verdict: 'incomplete',
      verdictLabel: 'Awaiting Scores',
      summary: 'Rate each sensory dimension from 1 to 5 to evaluate prototype readiness.',
    };
  }

  if (flaggedDimensions.length > 0) {
    const flaggedNames = flaggedDimensions.map((d) => d.label).join(', ');
    return {
      ratedCount,
      totalDimensions,
      averageScore,
      flaggedDimensions,
      verdict: 'needs-investigation',
      verdictLabel: 'Needs Investigation',
      summary: `Scores below 3 require controlled single-variable adjustment: ${flaggedNames}.`,
    };
  }

  if (ratedCount < totalDimensions) {
    return {
      ratedCount,
      totalDimensions,
      averageScore,
      flaggedDimensions: [],
      verdict: 'incomplete',
      verdictLabel: 'In Progress',
      summary: `${ratedCount} of ${totalDimensions} dimensions scored. Complete all 8 criteria for a final readiness verdict.`,
    };
  }

  if (averageScore >= 4.6) {
    return {
      ratedCount,
      totalDimensions,
      averageScore,
      flaggedDimensions: [],
      verdict: 'world-class',
      verdictLabel: 'World-Class Standard',
      summary: 'Exceptional execution across every sensory and operational criterion—ready to freeze and teach.',
    };
  }

  if (averageScore >= 4.0) {
    return {
      ratedCount,
      totalDimensions,
      averageScore,
      flaggedDimensions: [],
      verdict: 'house-standard',
      verdictLabel: 'ZoeBrew House Standard',
      summary: 'Balanced, repeatable build ready for operational pilot and panel sign-off.',
    };
  }

  return {
    ratedCount,
    totalDimensions,
    averageScore,
    flaggedDimensions: [],
    verdict: 'acceptable',
    verdictLabel: 'Acceptable Baseline',
    summary: 'Meets minimum baseline (3+ across all criteria); refine one variable at a time to reach 4.0+ house standard.',
  };
}

export function toggleChecklistItem(
  checkedIds: ReadonlySet<string>,
  itemId: string,
): Set<string> {
  const next = new Set(checkedIds);
  if (next.has(itemId)) {
    next.delete(itemId);
  } else {
    next.add(itemId);
  }
  return next;
}

export function getTotalQcItems(): number {
  return QC_CHECKLIST_GROUPS.reduce((total, group) => total + group.items.length, 0);
}

export function getChecklistProgress(checkedIds: ReadonlySet<string>): {
  completed: number;
  total: number;
  percent: number;
} {
  const total = getTotalQcItems();
  const completed = Math.min(checkedIds.size, total);
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return {completed, total, percent};
}
