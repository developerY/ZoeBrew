import {AccentTone, ZOEBREW_IMAGES} from './zoebrew-data';
import {ACADEMY_IMAGES, MasterclassId} from './academy-data';
import {BLOG_CRAFT_GUIDE_ARTICLES} from './blog-craft-guides';
import {COMPLETE_ZERO_PROOF_MIXOLOGY_GUIDE} from './blog-flagship-guide';

export type BlogCategoryId =
  | 'all'
  | 'brand-launch'
  | 'zoebrew-academy'
  | 'botanical-heritage'
  | 'product-transparency'
  | 'pairing-hospitality';

export interface BlogCategoryFilter {
  readonly id: BlogCategoryId;
  readonly label: string;
}

export interface BlogListItem {
  readonly lead?: string;
  readonly text: string;
}

export interface BlogSubSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bulletItems?: readonly BlogListItem[];
  readonly numberedItems?: readonly BlogListItem[];
}

export interface BlogTable {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export interface BlogSource {
  readonly label: string;
  readonly url: string;
}

export interface BlogSection {
  readonly heading?: string;
  readonly subheading?: string;
  readonly paragraphs: readonly string[];
  readonly bulletItems?: readonly BlogListItem[];
  readonly numberedItems?: readonly BlogListItem[];
  readonly subSections?: readonly BlogSubSection[];
  readonly table?: BlogTable;
}

export interface BlogArticle {
  readonly number: number;
  readonly slug: string;
  readonly isFlagshipGuide?: boolean;
  readonly title: string;
  readonly categoryId: Exclude<BlogCategoryId, 'all'>;
  readonly categoryLabel: string;
  readonly accentTone: AccentTone;
  readonly readingTime: string;
  readonly metaDescription: string;
  readonly imageUrl: string;
  readonly imageAlt: string;
  readonly imageCaption: string;
  readonly introParagraphs: readonly string[];
  readonly sections: readonly BlogSection[];
  readonly closingParagraphs: readonly string[];
  readonly zoebrewThought?: string;
  readonly ctaLabel: string;
  readonly ctaRoute: string;
  readonly ctaQueryParams?: Readonly<Record<string, string>>;
  readonly secondaryCtaLabel?: string;
  readonly secondaryCtaRoute?: string;
  readonly secondaryCtaQueryParams?: Readonly<Record<string, string>>;
  readonly linkedMasterclass?: MasterclassId;
  readonly sources?: readonly BlogSource[];
}

export const BLOG_CATEGORIES: readonly BlogCategoryFilter[] = [
  {id: 'all', label: 'All Stories'},
  {id: 'brand-launch', label: 'Brand & Launch'},
  {id: 'zoebrew-academy', label: 'ZoeBrew Academy'},
  {id: 'botanical-heritage', label: 'Botanical Heritage'},
  {id: 'product-transparency', label: 'Product & Transparency'},
  {id: 'pairing-hospitality', label: 'Pairing & Hospitality'},
];

const CORE_BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    number: 1,
    slug: 'welcome-to-zoebrew',
    title: 'One Craft Beverage World, Three Ways to Sip: Welcome to ZoeBrew',
    categoryId: 'brand-launch',
    categoryLabel: 'Brand & Launch',
    accentTone: 'primary',
    readingTime: '5 min read',
    metaDescription:
      'Meet ZoeBrew—a 100% non-alcoholic botanical beverage brand uniting ten craft drink and pastry families across walk-up kiosks, 24/7 drive-throughs, and flagship cafés.',
    imageUrl: ZOEBREW_IMAGES.heroDrinkFlight,
    imageAlt:
      'An editorial spread of ZoeBrew craft beverages including iced coffee, ceremonial matcha, boba milk tea, and botanical refreshers',
    imageCaption: 'Ten craft families unified under one 100% non-alcoholic house standard.',
    introParagraphs: [
      'For decades, grabbing a great drink has forced an unspoken compromise. If you wanted genuine beverage craft—first-harvest ceremonial matcha whisked to the exact degree, single-origin espresso pulled under calibrated pressure, or a floral zero-proof mocktail with real botanical depth—you planned your morning around a slow sit-down café. If you were rushing to catch a train, driving home late after a shift, or squeezing an afternoon reset between meetings, you settled for whatever came fastest out of a syrup pump.',
      'We built ZoeBrew because speed and craft were never supposed to be opposites.',
      'ZoeBrew is a modern, 100% non-alcoholic beverage house designed around a simple premise: you should be able to explore the full richness of global drink culture—coffee, tea, fermentation, botanical infusions, zero-proof mixology, whole-fruit blending, and laminated bakery craft—at whatever pace your day demands.',
    ],
    sections: [
      {
        heading: 'Ten Craft Families Under One Roof',
        paragraphs: [
          'Walk into most beverage shops and you get one specialty surrounded by afterthoughts: a coffee shop with dusty tea bags, a boba shop with burnt espresso, or a juice bar with nothing warm to sip in winter. ZoeBrew was engineered from day one to treat every beverage family as a first-class craft.',
          'Across our menu, ten curated categories work together to cover every hour, mood, and caffeine preference:',
        ],
        bulletItems: [
          {
            lead: 'Creative Coffee',
            text: 'Single-origin washed Ethiopian double espresso lattes and 18-hour slow-steeped cold brews designed to pair cleanly with plant-based and dairy milks.',
          },
          {
            lead: 'Matcha & Specialty Green Tea',
            text: 'First-harvest Uji ceremonial matcha sifted and whisked to order at strictly 78°C.',
          },
          {
            lead: 'Boba Tea',
            text: 'Malty Assam estate black tea marbled with warm, dark-sugar-braised tapioca pearls held to a strict 4-hour freshness window.',
          },
          {
            lead: 'Kombucha',
            text: 'Small-batch sencha and oolong fermented teas cold-conditioned with whole fruit and botanicals, verified non-alcoholic before kegging.',
          },
          {
            lead: 'Botanical & Floral',
            text: 'Caffeine-free infusions drawing on centuries-old cordial traditions like Damask rose hydrosol and cracked green cardamom.',
          },
          {
            lead: 'Zero-Proof Mocktails',
            text: 'Complex, adult non-alcoholic pours structured around cold-steeped tannins, pressed citrus acid, and 3°C mineral carbonation.',
          },
          {
            lead: 'Seasonal Signatures',
            text: 'Limited-edition creations that showcase peak produce, such as coastal strawberry purée layered beneath ceremonial matcha.',
          },
          {
            lead: 'Craft Smoothies',
            text: 'Whole-fruit tropical blends spun fresh with young coconut water and zero dairy.',
          },
          {
            lead: 'Lemonades & Sparkling Refreshers',
            text: 'Gently pressed California Meyer lemons and clapped garden herbs finished with fine mineral sparkle.',
          },
          {
            lead: 'Premium Pastries & Light Bites',
            text: '72-hour laminated cultured-butter bakery items engineered to contrast or echo the aromatics in your cup.',
          },
        ],
      },
      {
        heading: 'Three Service Experiences, One Standard in the Cup',
        paragraphs: [
          'Your schedule changes from Tuesday morning to Saturday afternoon, and a great beverage brand should meet you in all of those moments without watering down the recipe. Every ZoeBrew location operates under one unified standard of craft across three distinct service formats:',
        ],
        numberedItems: [
          {
            lead: 'Walk-Up Kiosks',
            text: 'Designed for commuters, transit concourses, and dense neighborhood corners. You customize and pay in the ZoeBrew app ahead of time, walk directly to the secure locker bay, scan your rotating pickup QR code or type your 4-digit pickup code, and walk away with a freshly crafted drink in minutes.',
          },
          {
            lead: '24/7 Drive-Through Lanes',
            text: 'Built for early starts, road trips, and late-night cravings when cafés have long locked their doors. Once parked safely at the arrival point, scan your arrival QR or order code so our stations finish your pour at peak temperature, then pull forward to the pickup window.',
          },
          {
            lead: 'Beverage House Cafés',
            text: 'Our hospitality flagships for lingering, catching up, and pairing warmed pastries with seasonal flights. Choose quick counter pickup at the hand-off bar, dine-in service poured into ceramic and glassware, or table delivery by scanning the verified QR token right at your table.',
          },
        ],
      },
      {
        heading: 'A Mobile Experience Built for Honesty and Calm',
        paragraphs: [
          "Technology at ZoeBrew exists to remove friction, never to add noise. Inside the ZoeBrew app, you can browse the menu freely as a guest before ever creating an account. When you pick a location and service mode, the menu automatically adapts to what that specific store's stations are actively crafting—if a blender is temporarily paused for calibration, you see that clearly upfront rather than after you pay.",
          'Even better, the app stays reliable when cellular signal drops in subway concourses or parking garages: your active pickup codes, scannable QR, receipts, and ZoeBrew Academy craft guides remain accessible offline so you are never stranded at a pickup window.',
        ],
      },
    ],
    closingParagraphs: [
      'Whether you have three minutes before a ferry or an entire Sunday morning on the patio, your cup deserves the same precision. Welcome to ZoeBrew—explore all ten craft families and find your first pour today.',
    ],
    ctaLabel: 'Explore the Full ZoeBrew Menu',
    ctaRoute: '/menu',
  },
  {
    number: 2,
    slug: 'art-of-ceremonial-matcha-78c',
    title: 'Why 78°C Changes Everything: Inside Our First-Harvest Uji Ceremonial Matcha',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'primary',
    readingTime: '5 min read',
    metaDescription:
      'Boiling water destroys great matcha. Explore how shade-grown Uji tencha leaves, slow stone milling, and strict 78°C whisking unlock natural umami without bitterness.',
    imageUrl: ZOEBREW_IMAGES.ceremonialMatchaBowl,
    imageAlt:
      'Vibrant emerald first-harvest Uji ceremonial matcha whisked with a bamboo chasen in a ceramic bowl',
    imageCaption: 'Sifted to order and whisked briskly at strictly 78°C to preserve jade micro-foam and L-theanine sweetness.',
    introParagraphs: [
      'Ask ten people why they stopped ordering matcha lattes, and eight of them will describe the exact same experience: a chalky, dull olive-green drink that tasted faintly of lawn clippings masked by three pumps of vanilla syrup.',
      "The tragedy isn't that matcha tastes bad. The tragedy is that most commercial cafés treat ceremonial green tea like ordinary black tea—buying low-grade culinary powder and drowning it in scalding water straight from an espresso machine's hot-water tap.",
      'At ZoeBrew, our Classic Ceremonial Matcha is built on a completely different philosophy. Great matcha requires restraint, respect for agricultural heritage, and obsessive temperature control down to a five-degree window.',
    ],
    sections: [
      {
        heading: 'Traditional Heritage: Shade, Spring, and Stone',
        paragraphs: [
          'True ceremonial matcha begins in Uji, Japan, a region whose misty river valleys and mineral-rich soils have defined Japanese tea craft for centuries. Unlike steeped teas where you discard the leaves, matcha is the entire leaf suspended in water—which means every flaw in farming or processing ends up directly on your tongue.',
          'In the weeks leading up to the spring first harvest, Uji farmers cover tencha tea bushes beneath dark shade canopies. When sunlight is restricted, the tea plant adapts biochemically in two remarkable ways:',
        ],
        bulletItems: [
          {
            text: 'It surges chlorophyll production to capture scarce light, transforming the leaves into a luminous, electric jade green.',
          },
          {
            text: "It preserves high concentrations of L-theanine, a naturally occurring amino acid that produces matcha's savory umami richness, subtle natural sweetness, and calm, sustained alertness—delivering roughly 70 mg of estimated caffeine in a standard 16 oz pour without the sharp spike of heavy roasts.",
          },
        ],
      },
      {
        paragraphs: [
          'Once harvested, the tender young leaves are gently steamed to halt oxidation, air-dried, stripped of stems and veins, and ground slowly between granite stone mills into an ultra-fine jade powder. Fast industrial steel grinding generates heat that cooks the tea before it ever leaves the factory; slow stone milling keeps the aromatics alive.',
        ],
      },
      {
        heading: 'The ZoeBrew Interpretation: Why 78°C Is Non-Negotiable',
        paragraphs: [
          'Even the finest first-harvest Uji powder can be ruined in ten seconds by the wrong water temperature. Tea leaves contain two competing flavor groups: sweet, savory amino acids (which dissolve readily in warm water) and bitter, astringent catechins (which rush out aggressively in boiling water).',
          'At 100°C (212°F), boiling water scorches tender amino acids and extracts harsh bitterness immediately. That is why ZoeBrew matcha stations operate under three strict craft rules:',
        ],
        numberedItems: [
          {
            lead: 'Sifted to order',
            text: 'Matcha powder develops static clumps when exposed to air. Sifting every single portion right before whisking guarantees a silky suspension with zero gritty sediment at the bottom of your cup.',
          },
          {
            lead: 'Strictly 78°C (172°F) water',
            text: 'We hold our matcha brew water squarely inside the 75°C–80°C sweet spot, extracting lush vegetal sweetness and creamy umami while leaving harsh bitterness behind.',
          },
          {
            lead: 'Brisk "W" whisking',
            text: 'Rather than stirring in lazy circles—which just spins powder around the bowl—we whisk briskly in a tight "W" motion until a delicate jade micro-foam crema blankets the surface before pouring over chilled milk.',
          },
        ],
      },
      {
        heading: 'How to Customize Your Pour',
        paragraphs: [
          "Because properly whisked ceremonial matcha already carries natural rounded sweetness, you don't need heavy sugar to enjoy it:",
        ],
        bulletItems: [
          {
            lead: 'The Barista Standard',
            text: "Order the Classic Ceremonial Matcha iced with Oat Milk at 50% sweetness (~140 estimated calories, dairy-free, vegan). Oat milk's gentle maltose sweetness echoes Uji tencha's vegetal notes without coating the palate like heavy dairy.",
          },
          {
            lead: 'The Zero-Sugar Purist',
            text: 'Dial sweetness down to 0% (cutting ~35 estimated calories) with Almond Milk (note: contains tree nuts) for an ultra-clean, crisp jade pour.',
          },
          {
            lead: 'The Seasonal Layer',
            text: 'Try our Spring Blossom Strawberry Matcha, which layers house-macerated coastal strawberry purée beneath whisked Uji matcha and oat milk for bright berry acidity against earthy green tea.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Want to dive even deeper into water chemistry and whisking technique? Explore our Ceremonial Matcha Masterclass in ZoeBrew Academy—and pair your next iced matcha with a warmed Orange-Cardamom Butter Croissant to taste how bright tea umami cuts through laminated butter.',
    ],
    ctaLabel: 'Open Matcha Masterclass in Academy',
    ctaRoute: '/our-story/academy',
    ctaQueryParams: {masterclass: 'matcha-green-tea'},
    linkedMasterclass: 'matcha-green-tea',
  },
  {
    number: 3,
    slug: 'zero-proof-mocktail-architecture',
    title: 'Beyond Sugary Sodas: How Acid, Tannin, and 3°C Fizz Build a True Zero-Proof Mocktail',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'rose',
    readingTime: '5 min read',
    metaDescription:
      "Great non-alcoholic cocktails aren't missing alcohol—they are engineered on structure. Learn how cold-steeped hibiscus tannins, citrus acid, and 3°C carbonation craft our Hibiscus Paloma Zero.",
    imageUrl: ZOEBREW_IMAGES.hibiscusCoastalSpritz,
    imageAlt:
      'Ruby-red non-alcoholic hibiscus citrus mocktail sparkling with fine bubbles over crystal ice',
    imageCaption: 'Built on four structural pillars—acid, tannin, aromatic oils, and champagne-fine 3°C carbonation.',
    introParagraphs: [
      "For a long time, choosing not to drink alcohol at a dinner, afternoon meetup, or late-night hangout meant settling for an awkward consolation prize: either plain sparkling water with a lonely lime wedge or a neon-sweet fruit punch meant for a kids' menu.",
      'The rise of zero-proof culture changed the conversation, yet plenty of modern mocktails still fall into a trap—trying to mimic tequila or gin with synthetic pepper extracts that burn your throat without delivering real flavor satisfaction.',
      "At ZoeBrew, every single drink we serve is 100% non-alcoholic, and our Zero-Proof Mocktails don't pretend to be spirits. Instead, they are built on the true culinary architecture that makes classic cocktails compelling in the first place.",
    ],
    sections: [
      {
        heading: 'Traditional Heritage: Structure Over Ethanol',
        paragraphs: [
          'Ask an experienced mixologist what makes a Negroni, a Paloma, or a classic sour worth sipping slowly, and ethanol is rarely the answer. Alcohol acts mainly as a solvent and a structural brake—it slows you down and carries volatile aromas. The actual pleasure comes from four foundational pillars:',
        ],
        numberedItems: [
          {
            lead: 'Acid',
            text: 'Bright citrus or organic fermentation acids that make your mouth water and keep a drink crisp rather than cloying.',
          },
          {
            lead: 'Tannin & Botanical Bitterness',
            text: 'Subtle drying grip from petals, barks, roots, or teas that gives a beverage a clean, adult finish.',
          },
          {
            lead: 'Aromatic Oils',
            text: 'Volatile top notes from citrus peels, herbs, and spices that reach your nose before the liquid even hits your tongue.',
          },
          {
            lead: 'Effervescence & Texture',
            text: 'Fine bubbles or chilled viscosity that lift aromatics upward and refresh the palate.',
          },
        ],
      },
      {
        paragraphs: [
          'When you build a non-alcoholic drink with all four pillars in balance, you never feel like something is missing—you feel like every sip was engineered with intention.',
        ],
      },
      {
        heading: 'The ZoeBrew Interpretation: Inside the Hibiscus Paloma Zero',
        paragraphs: [
          'Our flagship Hibiscus Paloma Zero (~85 estimated calories, 0 mg caffeine, dairy-free, vegan, gluten-free) shows how these four elements lock together:',
        ],
        bulletItems: [
          {
            lead: 'Cold-Steeped Hibiscus Tannins',
            text: 'Boiling dried hibiscus flowers extracts jammy, heavy flavors that turn muddled over ice. Instead, we steep dried hibiscus petals cold, pulling out luminous ruby color and a brisk, cranberry-like tartness with gentle tannic structure that lingers cleanly on the finish.',
          },
          {
            lead: 'Cold-Pressed Ruby Grapefruit & Key Lime',
            text: 'Ruby red grapefruit provides natural bittersweet citrus depth, while key lime sharpens the edges with bright malic and citric lift.',
          },
          {
            lead: 'Smoked Sea-Salt Rim Aroma',
            text: 'A delicate savory mineral cue wakes up the fruit notes and dials back perceived sweetness—just as a pinch of flaky salt elevates dark chocolate.',
          },
          {
            lead: '3°C Precision Carbonation',
            text: 'Most fountain sodas carbonate lukewarm water, creating oversized, aggressive bubbles that go flat within five minutes. Because carbon dioxide dissolves far more tightly into cold water, we chill our mineral water to 3°C before carbonating, producing tight, persistent, champagne-fine bubbles that carry hibiscus and grapefruit aromatics straight to the surface.',
          },
        ],
      },
      {
        heading: 'Dialing In Your Zero-Proof Ritual',
        paragraphs: [
          'Because zero-proof drinkers span every palate—from crisp aperitivo lovers to fans of lush citrus refreshers—our menu lets you tune the Hibiscus Paloma Zero to the exact moment:',
        ],
        bulletItems: [
          {
            lead: 'Dry Aperitivo Mode',
            text: 'Select 0% sweetness (~50 estimated calories) and Standard Ice for a brisk, tart, wine-adjacent afternoon sip.',
          },
          {
            lead: 'Classic Balanced Pour',
            text: 'Stick with our default 50% sweetness and add the Botanical Herb Garnish (+$0.35) to layer fresh aromatic oils over the citrus fizz.',
          },
          {
            lead: 'More Pour, Less Dilution',
            text: 'Switch to Light Ice if you plan to sip slowly on the patio.',
          },
        ],
      },
    ],
    closingParagraphs: [
      "Explore Zero-Proof Mixology inside ZoeBrew Academy to learn more about acid-tannin-fizz architecture, and discover why 100% non-alcoholic doesn't mean 1% less craft.",
    ],
    ctaLabel: 'Explore Zero-Proof Mixology',
    ctaRoute: '/our-story/academy',
    ctaQueryParams: {masterclass: 'mocktails'},
    linkedMasterclass: 'mocktails',
  },
  {
    number: 4,
    slug: 'espresso-extraction-and-oat-emulsion',
    title: 'The Science of Silky Oat Emulsion and Single-Origin Espresso',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'copper',
    readingTime: '5 min read',
    metaDescription:
      'Why oat milk splits in hot coffee—and how 9-bar 1:2.1 Ethiopian espresso extraction and sub-60°C oat aeration create our Golden Hour Vanilla Oat Latte.',
    imageUrl: ZOEBREW_IMAGES.goldenVanillaLatte,
    imageAlt:
      'Golden Hour Vanilla Oat Latte poured with glossy micro-textured oat milk and single-origin espresso',
    imageCaption: 'Single-origin washed Ethiopian espresso pulled at 9 bars meets oat milk aerated gently below 60°C.',
    introParagraphs: [
      'Oat milk conquered specialty coffee almost overnight, and for good reason: it is creamy, naturally dairy-free, vegan, and carries a subtle toasted grain warmth that complements roasted coffee far better than watery nut milks.',
      'Yet if you order oat lattes regularly, you have probably met the dark side of plant-based milk—a hot cup that tastes faintly scorched, turns thin and watery halfway through, or curdles into tiny pale flecks the second it meets bright, acidic espresso.',
      "Fixing that isn't a trick of heavy syrups. It is pure physics and temperature discipline, and it sits at the heart of our Golden Hour Vanilla Oat Latte.",
    ],
    sections: [
      {
        heading: 'Traditional Heritage: Precision at 9 Bars',
        paragraphs: [
          'Modern specialty espresso is an exercise in controlled pressure. Under 9 bars of pressure—roughly nine times atmospheric sea-level pressure—mineral-balanced hot water forces its way through finely ground coffee in under half a minute, emulsifying aromatic coffee oils and extracting caramelized sugars.',
          'Pull the shot too fast and it tastes sour, thin, and salty. Pull it too long and woody, bitter astringency overwhelms the cup. For our signature espresso base, we use a single-origin washed Ethiopian coffee—prized for its bright floral aromatics and clean stone-fruit clarity—dialed to a 1:2.1 brew ratio over 28 seconds. That tight extraction window yields a syrupy double shot (~150 mg estimated caffeine) with enough structured body to shine brightly through milk instead of vanishing beneath it.',
        ],
      },
      {
        heading: "The ZoeBrew Interpretation: Protecting Oat Milk's Maltose Sweetness",
        paragraphs: [
          "Dairy milk and oat milk behave completely differently under a steam wand. Cow's milk relies on casein and whey proteins that stretch comfortably up to 65°C. Oat milk relies on enzymatically converted maltose sugars and delicate oat starches for its velvety texture.",
          'Push oat milk past 65°C and two things go wrong immediately: the starches break down (turning rich micro-foam thin and watery), and the high heat accentuates acidity when the milk hits single-origin Ethiopian espresso, increasing the risk of splitting.',
          'At ZoeBrew, our espresso bar aerates barista-grade oat milk gently under 60°C. Staying below that threshold preserves natural maltose sweetness and creates a glossy, micro-textured emulsion that folds seamlessly into double espresso and house-steeped Madagascar vanilla bean syrup. The result is a balanced, ~165 estimated calorie latte that is naturally dairy-free and vegan by default—whether poured hot or over crystal-clear ice.',
        ],
      },
      {
        heading: 'Three Ways to Craft Your ZoeBrew Coffee',
        paragraphs: [
          'Dial your coffee ritual to match your morning pace or afternoon lift:',
        ],
        bulletItems: [
          {
            lead: 'The Signature Pour',
            text: 'Order the Golden Hour Vanilla Oat Latte at 50% sweetness—or elevate it with Vanilla Bean Cold Foam (+65 estimated calories; note: contains dairy) for a decadent café finish.',
          },
          {
            lead: 'Need Extra Lift?',
            text: 'Add an Extra Botanical Espresso Shot (+75 mg estimated caffeine, +5 estimated calories) or scale up to a 20 oz pour (+25 mg estimated caffeine).',
          },
          {
            lead: 'Prefer Slow-Steeped Cold Coffee?',
            text: 'Try our Sea-Salt Maple Cold Brew (~135 estimated calories, ~185 mg estimated caffeine)—cold-steeped for 18 hours to unlock smooth chocolatey body, then topped with pure Grade-A dark Vermont maple and a flaky Pacific sea-salt oat cloud.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Explore our Creative Coffee Masterclass in ZoeBrew Academy for a closer look at brew ratios and plant-milk aeration, and taste what happens when espresso science and oat emulsion finally agree.',
    ],
    ctaLabel: 'Open Espresso & Milk Science',
    ctaRoute: '/our-story/academy',
    ctaQueryParams: {masterclass: 'creative-coffee'},
    linkedMasterclass: 'creative-coffee',
  },
  {
    number: 5,
    slug: 'persian-rose-cardamom-sharbat',
    title: 'Centuries in a Glass: Reimagining Persian Rose-Cardamom Sharbat',
    categoryId: 'botanical-heritage',
    categoryLabel: 'Botanical Heritage',
    accentTone: 'rose',
    readingTime: '5 min read',
    metaDescription:
      'Long before modern soft drinks, Persian sharbat mastered cooling botanical craft. Discover how Damask rose distillate, cracked green cardamom, and Meyer lemon inspire our caffeine-free signature.',
    imageUrl: ZOEBREW_IMAGES.gardenRoseCardamomMist,
    imageAlt:
      'Chilled blush Persian rose and green cardamom botanical infusion garnished with delicate rose petals over clear ice',
    imageCaption: 'Damask rose hydrosol dosed by drops, lightly cracked green cardamom, and bright California Meyer lemon.',
    introParagraphs: [
      'Every afternoon around 3:00 PM, millions of people hit the same dilemma: you want something vibrant, aromatic, and special in your hand, yet another shot of espresso will keep you staring at the ceiling at midnight—and plain ice water feels uninspiring.',
      'Centuries before modern energy drinks or canned sodas existed, beverage artisans across Persia and the Levant solved that exact craving with sharbat.',
    ],
    sections: [
      {
        heading: 'Traditional Heritage: The Original Botanical Cordials',
        paragraphs: [
          'The word sharbat—from which English borrowed both sherbet and sorbet—originated as a celebrated tradition of cooling botanical drinks. Pioneered alongside early steam-distillation techniques, historical sharbat makers captured the fleeting essence of rose petals, orange blossoms, willow flowers, and orchard fruits in concentrated hydrosols and cordials, then diluted them with chilled water, bright citrus, and aromatic spices.',
          "Sharbat wasn't an overly sweet novelty; it was hospitality in a glass, formulated to cool the body, revive the senses, and turn an ordinary afternoon pause into a sensory ritual.",
        ],
      },
      {
        heading: 'The ZoeBrew Interpretation: Restraint, Clarity, and Bright Citrus',
        paragraphs: [
          'Floral drinks have an unfair reputation in Western cafés because they are so often done clumsily—heavy artificial rose syrups that taste like soap, or finely ground spice powders that turn a cold glass cloudy and gritty.',
          'Our Persian Rose-Cardamom Sharbat (~95 estimated calories, 0 mg caffeine, dairy-free, vegan, gluten-free, 100% non-alcoholic) takes a lighter, culinary approach rooted in two strict rules:',
        ],
        numberedItems: [
          {
            lead: 'Dose Damask rose distillate by drops',
            text: 'Real steam-distilled Damask rose hydrosol is extraordinarily fragrant. Measured with discipline, it never tastes soapy—instead, it opens like a soft floral breeze right behind the bright, floral acidity of freshly pressed California Meyer lemon.',
          },
          {
            lead: 'Crack green cardamom pods lightly—never grind fine',
            text: 'Whole green cardamom pods hide bright, lemony-eucalyptus essential oils inside their seeds alongside bitter papery husks. Lightly cracking the pods releases vibrant spice aroma while keeping the infusion sparklingly crystal-clear over crushed ice.',
          },
        ],
      },
      {
        heading: 'When to Reach for a Sharbat',
        paragraphs: [
          'Built for clarity, fragrance, and zero caffeine at any hour of the day:',
        ],
        bulletItems: [
          {
            lead: 'The 3:00 PM Zero-Caffeine Reset',
            text: "Cool, crisp, and aromatic with zero caffeine jitters—ideal when you want mental clarity without sacrificing tonight's sleep.",
          },
          {
            lead: 'Post-Lunch Palate Cleanser',
            text: 'Cardamom and Meyer lemon cut effortlessly through rich lunches, leaving a clean, refreshing finish.',
          },
          {
            lead: 'Customizing Your Glass',
            text: 'Keep our default 50% sweetness for classic balance, drop to 0% for a bone-dry floral citrus tonic, or add the Botanical Herb Garnish to amplify the fresh garden aroma.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Explore our Botanical & Floral Infusions Masterclass inside ZoeBrew Academy to read more about floral hydrosol distillation and heritage sharbat traditions—and discover a caffeine-free drink that feels anything but an afterthought.',
    ],
    ctaLabel: 'Browse Botanical & Floral Drinks',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'botanical'},
    linkedMasterclass: 'botanical-floral',
  },
  {
    number: 6,
    slug: 'brown-sugar-tapioca-qq-craft',
    title: 'Mastering "QQ": Why We Retire Our Warm Brown Sugar Tapioca Pearls After 4 Hours',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'copper',
    readingTime: '5 min read',
    metaDescription:
      'In Taiwanese boba culture, texture is everything. Learn what "QQ" really means and why strict 4-hour pearl hold times transform our Brown Sugar Pearl Milk Tea.',
    imageUrl: ZOEBREW_IMAGES.catBoba,
    imageAlt:
      'Brown Sugar Pearl Milk Tea showing warm tiger-stripe caramel marbling and glossy dark tapioca pearls',
    imageCaption: 'Slow-braised in dark muscovado and Okinawa brown sugar and retired strictly after 4 hours.',
    introParagraphs: [
      'If you ask someone who grew up drinking boba in Taipei what makes a cup of milk tea extraordinary, they will spend about five seconds talking about the sweetness and five minutes talking about the chew.',
      'In Taiwanese culinary culture, there is an entire concept dedicated to that ideal bouncy, tender resistance: "QQ". You find it in hand-pulled noodles, fresh mochi, and—above all—properly cooked cassava root tapioca pearls. True QQ isn\'t soft and mushy, and it certainly isn\'t rubbery or chalky in the middle. It gives cleanly to the tooth and bounces gently back.',
    ],
    sections: [
      {
        heading: 'Why Most Boba Misses the Mark',
        paragraphs: [
          "Tapioca pearls are essentially hydrated cassava starch. The instant they finish cooking, a quiet clock starts ticking. As starch cools and ages, water migrates out of the pearl's outer layer in a process called retrogradation—turning tender, glossy spheres dense, gummy, or hard at the core.",
          'Many high-volume shops cook massive vats of boba at opening and keep ladling from the same pot six or eight hours later, relying on heavy caramel syrup to distract from tired texture.',
        ],
      },
      {
        heading: 'The ZoeBrew Interpretation: Four Steps to Perfect Marbling',
        paragraphs: [
          'Every ZoeBrew boba station treats tapioca pearls as a living perishable ingredient, never a bulk pantry topping. Our Brown Sugar Pearl Milk Tea (~310 estimated calories, ~55 mg estimated caffeine) follows a disciplined four-part workflow:',
        ],
        numberedItems: [
          {
            lead: 'Simmer, then rest covered',
            text: 'Pearls are simmered at a steady roll and then rested under a tight lid so heat and moisture equalize all the way to the very center—eliminating raw, chalky cores.',
          },
          {
            lead: 'Dark muscovado & Okinawa brown sugar braise',
            text: 'Rather than dumping plain pearls into watery sugar syrup, we slow-braise them warm in dark muscovado and Okinawa-style brown sugar until deeply caramelized and glossy.',
          },
          {
            lead: 'Strict 4-hour retirement',
            text: 'Once cooked pearls reach the end of their prime 4-hour hold window, they are retired immediately. No exceptions, no stretching batches into the evening rush.',
          },
          {
            lead: 'Warm-meets-cold tiger-stripe marbling',
            text: 'We swirl warm caramelized pearls along the inside of a chilled cup right before pouring cold, malty Assam estate black tea and velvety milk over top—creating natural caramel marbling and a dramatic warm-pearl, cold-tea contrast on your very first sip.',
          },
        ],
      },
      {
        heading: 'Tailoring Your Milk Tea',
        paragraphs: [
          'Whether you want traditional Taipei richness or a lighter plant-based pour:',
        ],
        bulletItems: [
          {
            lead: 'Classic Velvety Richness',
            text: 'Enjoy it with our default Whole Milk (contains dairy) at 75% sweetness for classic caramelized Assam creaminess.',
          },
          {
            lead: 'Plant-Based & Lighter',
            text: 'Swap to Oat Milk (removes dairy) and step down to 50% sweetness—the warm brown sugar braise already brings rich toasted molasses notes, so the malty Assam tea really sings.',
          },
          {
            lead: 'Add Boba Anywhere',
            text: 'Love QQ texture in coffee or matcha? Add Brown Sugar Tapioca Pearls (+$0.95, +110 estimated calories) to almost any customized espresso or ceremonial matcha drink.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Explore our Boba Tea Masterclass in ZoeBrew Academy for the full story behind Assam tea steeping and QQ craft.',
    ],
    ctaLabel: 'Explore Boba Tea Selection',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'boba'},
    linkedMasterclass: 'boba-tea',
  },
  {
    number: 7,
    slug: 'small-batch-kombucha-fermentation',
    title: 'Living Tea, Zero Compromise: How Small-Batch Sencha Kombucha Finds Its Sparkle',
    categoryId: 'botanical-heritage',
    categoryLabel: 'Botanical Heritage',
    accentTone: 'rose',
    readingTime: '5 min read',
    metaDescription:
      'Crisp, fruity, and verified non-alcoholic: see how ZoeBrew blends green sencha and oolong teas, cold-conditions whole raspberries and hibiscus, and pours at 4°C.',
    imageUrl: ZOEBREW_IMAGES.catKombucha,
    imageAlt:
      'Sparkling ruby Raspberry-Hibiscus Bloom kombucha poured at 4°C over crystal ice with fresh berries',
    imageCaption: 'Green sencha and oolong teas cold-conditioned with Pacific Northwest raspberries and verified 100% non-alcoholic.',
    introParagraphs: [
      'Kombucha has a PR problem—and honestly, some bottles earned it. If your first encounter with fermented tea tasted like warm apple cider vinegar with a cloudy splash of fruit juice, you could be forgiven for never trying a second glass.',
      'But when kombucha is brewed with high-grade leaf tea, gentle fermentation control, and cold botanical conditioning, it drinks like something closer to a bright sparkling rosé or a crisp orchard cider—vibrant, dry, aromatic, and refreshing.',
    ],
    sections: [
      {
        heading: 'Traditional Heritage: Turning Tea Tannins into Organic Sparkle',
        paragraphs: [
          'At its core, kombucha is one of the oldest examples of culinary tea transformation. Living tea cultures metabolize sweetened green and black tea infusions into crisp organic acids—like gluconic and mild lactic notes—alongside subtle natural effervescence.',
          'The quality of the finished glass depends almost entirely on the quality of the starting tea and when fermentation is halted. Heavy, low-grade black tea fermented too warm produces sharp acetic vinegar bite. Lighter, aromatic tea leaves fermented patiently produce delicate floral acidity.',
        ],
      },
      {
        heading: 'The ZoeBrew Interpretation: Sencha, Oolong, and Cold Conditioning',
        paragraphs: [
          'Our Raspberry-Hibiscus Bloom (~65 estimated calories, ~18 mg estimated caffeine, dairy-free, vegan, gluten-free) was formulated for people who love crisp sparkling refreshment without vinegar harshness:',
        ],
        bulletItems: [
          {
            lead: 'Green sencha & oolong tea base',
            text: 'Instead of relying solely on heavy black tea, we blend bright Japanese-style green sencha with aromatic oolong, laying down clean floral acidity and delicate tea body.',
          },
          {
            lead: 'Cold conditioning with whole fruit & petals',
            text: 'Rather than boiling fruit into jammy syrups, we cold-condition small batches with whole Pacific Northwest red raspberries and ruby hibiscus petals, capturing fresh berry brightness and vivid ruby color.',
          },
          {
            lead: 'Verified 100% non-alcoholic prior to kegging',
            text: 'Fermentation naturally requires tight quality control. Every ZoeBrew kombucha batch is verified non-alcoholic before it ever enters a keg, keeping our entire menu proudly 100% non-alcoholic.',
          },
          {
            lead: 'Poured at 4°C over clear ice',
            text: 'Serving at a crisp 4°C locks in volatile raspberry aromatics and keeps the natural sparkle lively from first sip to last.',
          },
        ],
      },
      {
        heading: 'How to Enjoy Raspberry-Hibiscus Bloom',
        paragraphs: [
          'Crisp enough for lunch, gentle enough for late afternoon:',
        ],
        bulletItems: [
          {
            lead: 'Zero Added Sweetness (Default)',
            text: 'We default this pour to 0% added sweetness so the tart Pacific Northwest raspberries and brisk sencha organic acids shine cleanly.',
          },
          {
            lead: 'A Touch Softer',
            text: 'Prefer a rounder berry finish? Nudge sweetness to 50% or add our Botanical Herb Garnish for a fresh garden twist.',
          },
          {
            lead: 'Light Afternoon Lift',
            text: 'With ~18 mg of estimated caffeine—roughly a quarter of a cup of matcha and an eighth of a double espresso—it offers the gentlest lift on our menu.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Explore our Kombucha Craft Masterclass inside ZoeBrew Academy to dive deeper into tea fermentation, and try pairing a cold glass of Raspberry-Hibiscus Bloom with a warm butter croissant for one of our favorite contrast pairings.',
    ],
    ctaLabel: 'Browse Craft Kombucha Menu',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'kombucha'},
    linkedMasterclass: 'kombucha',
  },
  {
    number: 8,
    slug: 'sweetness-allergens-honest-nutrition',
    title: 'Sweetness Without Guesswork: 0% to 100% Control, Dynamic Allergens, and Honest Nutrition',
    categoryId: 'product-transparency',
    categoryLabel: 'Product & Transparency',
    accentTone: 'secondary',
    readingTime: '5 min read',
    metaDescription:
      "Customizing your drink shouldn't hide what's inside. Discover how ZoeBrew computes live prices, estimated calories, caffeine, allergens, and dietary labels on every tap.",
    imageUrl: ACADEMY_IMAGES.sensoryFlight,
    imageAlt:
      'Sunlit ZoeBrew tasting flight of four distinct craft beverages alongside calibrated tasting and nutrition notes',
    imageCaption: 'Every tap recalculates live pricing, estimated calories, caffeine, allergens, and dietary tags with zero guesswork.',
    introParagraphs: [
      'Think about the last time you customized a drink at a café chain. The menu board promised 240 calories for the standard recipe. You asked for a larger cup, swapped whole milk for almond milk, asked for half sweet, and added cold foam. Suddenly, nobody in the building—not you, not the menu board, not the receipt—could tell you how many calories, how much caffeine, or which allergens were actually inside your cup.',
      'At ZoeBrew, we believe customization without transparency is only half a feature. When we built the ZoeBrew ordering experience, we wired a live customization calculator directly into every modifier screen so what you see always matches what you are building.',
    ],
    sections: [
      {
        heading: 'Real-Time Recalculation on Every Single Tap',
        paragraphs: [
          'Every drink on the ZoeBrew menu exposes clear, structured controls—Size (12 oz, 16 oz, or 20 oz), Preparation Format (Hot or Iced), Milk or Alternative (Oat, Almond, or Whole Dairy), Sweetness Level (0%, 50%, 75%, or 100%), and Toppings & Add-Ins. Every time you tap an option, five numbers update instantaneously before you ever add the item to your cart:',
        ],
        bulletItems: [
          {
            lead: 'Exact unit & line price',
            text: 'Step down to a 12 oz (-$0.50), size up to a 20 oz (+$0.75), or add Brown Sugar Tapioca Pearls (+$0.95) or an Extra Botanical Espresso Shot (+$1.10) with zero checkout surprises.',
          },
          {
            lead: 'Live estimated calories',
            text: 'Drop sweetness from 50% to 0% (-35 estimated calories) or switch from Oat to Almond Milk (-30 estimated calories) and see the difference immediately.',
          },
          {
            lead: 'Live estimated caffeine',
            text: 'Size down to 12 oz (-15 mg), size up to 20 oz (+25 mg), or add an extra espresso shot (+75 mg) so you can manage your afternoon caffeine budget with precision.',
          },
          {
            lead: 'Dynamic allergen flags',
            text: 'Swap Whole Milk out for Oat Milk on a Brown Sugar Pearl Milk Tea and the Milk allergen flag updates automatically; select Almond Milk and Tree Nuts appears right away; add Vanilla Bean Cold Foam and Milk reappears immediately.',
          },
          {
            lead: 'Recomputed dietary tags',
            text: 'Dairy-Free, Vegan, Gluten-Free, Caffeine-Free, and 100% Non-Alcoholic badges reflect your customized drink, not just the default recipe.',
          },
        ],
      },
      {
        heading: 'Why We Label Estimates Honestly—and Never Hide Allergen Risks',
        paragraphs: [
          'Trust in food and beverage comes from saying exactly what you know and being transparent about limits. That is why ZoeBrew follows two strict honesty commitments across our experience:',
        ],
        numberedItems: [
          {
            lead: '"Estimated" means estimated',
            text: 'Until a product\'s formal laboratory nutrition validation is completed and signed off, calories and caffeine are always clearly marked "Estimated"—never disguised as laboratory-certified clinical figures.',
          },
          {
            lead: 'Visible shared-equipment allergen disclosures',
            text: 'Because our stations prepare dairy, tree nuts, and wheat pastries in shared environments, a persistent severe-allergy disclaimer stays visible on every customization screen so guests with severe allergies are reminded to speak directly with our store team before ordering.',
          },
        ],
      },
      {
        heading: 'Highlighting Without Gatekeeping',
        paragraphs: [
          'In your ZoeBrew Account settings, you can save personal dietary preferences—such as Dairy-Free, Vegan, Gluten-Free, or Caffeine-Free. Rather than silently hiding half the menu from you (which might prevent you from discovering a milk tea that becomes completely dairy-free with one tap to Oat Milk), ZoeBrew highlights compatible options while keeping the entire craft menu open to explore.',
        ],
      },
    ],
    closingParagraphs: [
      'Try the interactive Walk-Up Kiosk customizer or browse any drink on our Menu—because your cup should reflect your exact taste, with zero guesswork.',
    ],
    ctaLabel: 'Try the Interactive Customizer',
    ctaRoute: '/visit-us/walk-up',
  },
  {
    number: 9,
    slug: 'cold-pressed-citrus-and-herb-craft',
    title: "Clap, Don't Shred: The Tiny Botanical Technique Behind Brighter Refreshers and Whole-Fruit Smoothies",
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'citrus',
    readingTime: '5 min read',
    metaDescription:
      'Aggressive muddling turns fresh mint bitter. Learn why ZoeBrew gently presses California Meyer lemons, claps garden spearmint, and blends whole-fruit smoothies fresh.',
    imageUrl: ZOEBREW_IMAGES.meyerLemonMintade,
    imageAlt:
      'Bright sparkling Classic Meyer Lemon Mintade over crystal ice garnished with fresh clapped spearmint sprigs and lemon wheels',
    imageCaption: 'Gently pressed California Meyer lemons and clapped garden spearmint release pure surface oils without bitter chlorophyll.',
    introParagraphs: [
      'If you have ever made a homemade mint lemonade or mojito and wondered why it tasted strangely bitter and murky after five minutes, you probably fell victim to the most common mistake in fresh-herb prep: over-muddling.',
      'Inside every fresh spearmint leaf sits an architectural divide. The bright, cooling, garden-fresh aromatics people love live in microscopic essential-oil glands resting right on the outer surface of the leaf. Locked deeper inside the leaf\'s fibrous veins sits bitter chlorophyll. When you crush, mash, or shred mint leaves with a heavy wooden muddler, you tear open those leaf veins and flood your glass with grassy astringency.',
    ],
    sections: [
      {
        heading: 'Traditional Heritage: Respecting Volatile Oils',
        paragraphs: [
          'Experienced botanical bartenders and herbalists have known for generations that citrus peels and fresh herbs respond best to a light touch. Citrus peel oils carry vibrant perfume while the juice delivers clean malic and citric brightness; fresh garden herbs need only gentle warmth and air pressure to release their perfume.',
        ],
      },
      {
        heading: 'The ZoeBrew Interpretation: Classic Meyer Lemon Mintade',
        paragraphs: [
          'Our Classic Meyer Lemon Mintade (~90 estimated calories, 0 mg caffeine, dairy-free, vegan, gluten-free) puts gentle extraction front and center:',
        ],
        numberedItems: [
          {
            lead: 'California Meyer lemons',
            text: 'Thought to be a natural cross between a classic lemon and a mandarin orange, Meyer lemons carry thinner, intensely fragrant skins and sweeter, rounder acidity than sharp supermarket Eureka lemons. We press whole Meyer lemons gently to balance bright juice with delicate citrus peel oils.',
          },
          {
            lead: 'Clapped fresh spearmint',
            text: 'Rather than shredding leaves, we give fresh garden spearmint a quick, gentle clap to burst the surface oil glands while leaving bitter leaf veins intact.',
          },
          {
            lead: 'Fine mineral sparkle',
            text: 'Finished with crisp micro-carbonated mineral water over clear ice, it delivers pure sunny refreshment without heavy syrups.',
          },
        ],
      },
      {
        heading: 'When You Want Lush Whole-Fruit Body: Craft Smoothies',
        paragraphs: [
          'On days when you crave velvet texture rather than crisp sparkle, our Mango-Pineapple Passion smoothie (~230 estimated calories, 0 mg caffeine, dairy-free, vegan, gluten-free) takes the same whole-ingredient approach: Alphonso mango, Maui gold pineapple, tart passionfruit nectar, and chilled young coconut water blended smooth to order—with zero added dairy or artificial tropical concentrates.',
          "And because real blenders require real upkeep, if a kiosk's smoothie station is ever paused for calibration, the ZoeBrew app surfaces a live station notice upfront and prevents checkout friction before you even walk over.",
        ],
      },
    ],
    closingParagraphs: [
      'Explore our Refreshers and Smoothies collections—and next time you reach for fresh mint at home, try a single gentle clap instead of a muddler.',
    ],
    ctaLabel: 'Explore Lemonades & Refreshers',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'refreshers'},
    linkedMasterclass: 'lemonades-refreshers',
  },
  {
    number: 10,
    slug: 'beverage-and-pastry-pairing-guide',
    title: 'Contrast & Echo: How to Pair a 72-Hour Cardamom Croissant with Every Cup',
    categoryId: 'pairing-hospitality',
    categoryLabel: 'Pairing & Hospitality',
    accentTone: 'gold',
    readingTime: '5 min read',
    metaDescription:
      'Great drink-and-pastry pairings follow two culinary rules: contrast or echo. Learn how to match our 72-hour Orange-Cardamom Butter Croissant with matcha, kombucha, espresso, or sharbat.',
    imageUrl: ZOEBREW_IMAGES.orangeCardamomCroissant,
    imageAlt:
      'Flaky 72-hour laminated Orange-Cardamom Butter Croissant glazed with Seville orange zest on a stoneware plate',
    imageCaption: '72-hour cultured-butter lamination infused with freshly ground cardamom and Seville orange blossom glaze.',
    introParagraphs: [
      'Walk into a great bakery-café and you can tell within one bite whether the pastry program was designed alongside the beverage menu—or dropped in from a distributor catalog as an afterthought.',
      'When food and drink are developed together, something quiet and memorable happens on your palate: a bright sip resets rich butter, or a shared spice note links a flaky crust to warm espresso so both taste deeper together than either did alone.',
      'At ZoeBrew, our flagship bakery anchor—the Orange-Cardamom Butter Croissant (~320 estimated calories, 0 mg caffeine; contains wheat/gluten, milk, and egg)—was crafted specifically to sing across all ten families of our beverage menu.',
    ],
    sections: [
      {
        heading: 'Inside a 72-Hour Laminated Pastry',
        paragraphs: [
          'Before you even choose a drink, our croissant brings two distinct sensory layers to the table:',
        ],
        bulletItems: [
          {
            lead: 'Rich cultured-butter lamination',
            text: 'Three full days (72 hours) of slow fermentation and cold-butter folding build airy, honeycomb layers with a shattering golden crust and tangy cultured-butter depth.',
          },
          {
            lead: 'Warm spice & citrus blossom',
            text: 'Freshly ground cardamom folded directly into the dough meets a delicate Seville orange zest and orange blossom glaze—available Warmed to Order (our default for peak aroma) or at Room Temperature.',
          },
        ],
      },
      {
        heading: 'Two Timeless Pairing Principles: Contrast and Echo',
        subheading: '1. Contrast: Cut Richness with Brisk Acidity or Umami',
        paragraphs: [
          'Culinary flavor pairing doesn\'t require memorizing complex charts. Almost every memorable combination works through one of two simple mechanics taught in ZoeBrew Academy.',
          'Rich cultured butter coats the palate luxuriously—which means pairing it with a bright, crisp, or savory beverage resets your taste buds after every bite so the last flaky corner tastes as vivid as the first.',
        ],
        bulletItems: [
          {
            lead: 'With Classic Ceremonial Matcha',
            text: "First-harvest Uji matcha's brisk, savory umami slices cleanly through laminated butter while its subtle jade sweetness highlights the Seville orange glaze.",
          },
          {
            lead: 'With Raspberry-Hibiscus Bloom Kombucha',
            text: 'Crisp sencha organic acids, tart red raspberries, and 4°C sparkle lift rich pastry layers into a lively midday treat.',
          },
          {
            lead: 'With Classic Meyer Lemon Mintade',
            text: 'Bright Meyer lemon acidity and cool spearmint cut buttery richness with zero caffeine.',
          },
        ],
      },
      {
        subheading: '2. Echo: Bridge Shared Aromatic Compounds',
        paragraphs: [
          'Echo pairings connect a flavor note already living inside the pastry with a matching aromatic note in your glass, creating seamless warmth and harmony.',
        ],
        bulletItems: [
          {
            lead: 'With Golden Hour Vanilla Oat Latte',
            text: "Single-origin washed Ethiopian espresso and Madagascar vanilla echo the croissant's caramelized butter crust and warm cardamom spice for the ultimate cozy morning pairing.",
          },
          {
            lead: 'With Persian Rose-Cardamom Sharbat',
            text: "Want zero caffeine with maximum elegance? Matching the croissant's ground cardamom directly to lightly cracked green cardamom pods—while bridging Seville orange zest with California Meyer lemon—creates a fragrant, unforgettable botanical pairing.",
          },
        ],
      },
      {
        heading: 'Continue Learning in ZoeBrew Academy',
        paragraphs: [
          'Every craft principle across these ten stories lives right inside ZoeBrew Academy—complete with all ten foundational masterclasses, traditional heritage notes, ZoeBrew craft techniques, pairing suggestions, and our live Sensory Lab. Best of all, your Academy guides stay completely readable anytime, whether you are on a flight, commuting underground, or relaxing on the café patio.',
        ],
      },
    ],
    closingParagraphs: [
      'Pick your pairing, choose your service format, and taste what happens when every ingredient in your hand is crafted with intention.',
    ],
    ctaLabel: 'Explore ZoeBrew Academy',
    ctaRoute: '/our-story/academy',
    linkedMasterclass: 'pastries-light-bites',
  },
];

export const BLOG_ARTICLES: readonly BlogArticle[] = [
  ...CORE_BLOG_ARTICLES,
  ...BLOG_CRAFT_GUIDE_ARTICLES,
  COMPLETE_ZERO_PROOF_MIXOLOGY_GUIDE,
];

export function filterBlogArticles(
  articles: readonly BlogArticle[],
  categoryId: BlogCategoryId,
  query: string,
): BlogArticle[] {
  const trimmed = query.trim().toLowerCase();
  return articles.filter((article) => {
    if (categoryId !== 'all' && article.categoryId !== categoryId) {
      return false;
    }
    if (!trimmed) {
      return true;
    }
    const searchable = [
      article.title,
      article.categoryLabel,
      article.metaDescription,
      article.slug,
      article.zoebrewThought ?? '',
      ...article.introParagraphs,
      ...article.sections.flatMap((s) => [
        s.heading ?? '',
        s.subheading ?? '',
        ...s.paragraphs,
        ...(s.bulletItems?.flatMap((b) => [b.lead ?? '', b.text]) ?? []),
        ...(s.numberedItems?.flatMap((n) => [n.lead ?? '', n.text]) ?? []),
        ...(s.subSections?.flatMap((sub) => [
          sub.heading,
          ...sub.paragraphs,
          ...(sub.bulletItems?.flatMap((b) => [b.lead ?? '', b.text]) ?? []),
          ...(sub.numberedItems?.flatMap((n) => [n.lead ?? '', n.text]) ?? []),
        ]) ?? []),
        ...(s.table?.rows.flat() ?? []),
      ]),
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(trimmed);
  });
}

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getAdjacentBlogArticle(
  articles: readonly BlogArticle[],
  currentSlug: string,
  direction: 'prev' | 'next',
): BlogArticle | null {
  const index = articles.findIndex((a) => a.slug === currentSlug);
  if (index === -1) {
    return null;
  }
  const targetIndex = direction === 'prev' ? index - 1 : index + 1;
  return articles[targetIndex] ?? null;
}

export function getRelatedBlogArticles(
  articles: readonly BlogArticle[],
  currentSlug: string,
  limit = 3,
): BlogArticle[] {
  const current = articles.find((a) => a.slug === currentSlug);
  const others = articles.filter((a) => a.slug !== currentSlug);
  if (!current) {
    return others.slice(0, limit);
  }
  const sameCategory = others.filter((a) => a.categoryId === current.categoryId);
  const differentCategory = others.filter((a) => a.categoryId !== current.categoryId);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
