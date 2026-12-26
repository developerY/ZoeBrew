import {ZOEBREW_IMAGES} from './zoebrew-data';
import {ACADEMY_IMAGES} from './academy-data';
import type {BlogArticle} from './blog-data';

export const BLOG_CRAFT_GUIDE_ARTICLES: readonly BlogArticle[] = [
  {
    number: 11,
    slug: 'how-to-make-better-espresso-drinks',
    title: 'Espresso, Elevated: How to Build a Better Coffee Drink',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'copper',
    readingTime: '6 min read',
    metaDescription:
      'Learn the foundations of great espresso drinks: dialing in coffee, balancing extraction, steaming milk, building iced coffee, and creating signature café flavors.',
    imageUrl: ACADEMY_IMAGES.espressoDial,
    imageAlt:
      'Barista dialing in a fresh single-origin espresso shot on a precision scale with rich tiger-striped crema',
    imageCaption:
      'Consistent espresso starts with measured dose, calibrated grind, and tasting before adding flavor.',
    introParagraphs: [
      'A memorable coffee drink is rarely the result of one secret ingredient. It comes from a series of controlled decisions: choosing coffee that suits the drink, grinding appropriately, measuring the dose, extracting consistently, texturing milk with care, and serving at the right temperature.',
      'At ZoeBrew, we think of coffee as both craft and hospitality. A Golden Hour Vanilla Oat Latte should be comforting and rounded. A Brown Sugar Cardamom Shakerato should feel lively, aromatic, and chilled. A Sea-Salt Maple Cold Brew should remain coffee-forward rather than becoming a cup of syrup. Different drinks need different techniques, but they all depend on balance.',
    ],
    sections: [
      {
        heading: 'Start with the Coffee, Not the Syrup',
        paragraphs: [
          'Coffee has a long and layered history. The coffee plant is associated with the highlands of Ethiopia, while Yemen played a major role in the early cultivation, roasting, brewing, and trade of coffee as a beverage. The familiar story of a goatherd named Kaldi is a legend rather than a verified account of discovery; from the Arabian Peninsula, coffee travelled through commercial and cultural networks into the wider world.',
          'For café work, begin by identifying what the coffee itself contributes. Is it chocolatey and nutty, bright and citrus-like, floral, or deeply roasted? Match the coffee to the drink: a bold, chocolate-forward espresso holds up beautifully in a mocha, while a brighter coffee shines in an espresso tonic or lightly sweetened iced drink.',
        ],
      },
      {
        heading: 'Dial in Espresso Methodically',
        paragraphs: [
          'A good espresso workflow is repeatable. Use a clean, dry basket; weigh the coffee dose; distribute grounds evenly; tamp level; lock in the portafilter; and start extraction promptly. Record the dose, beverage yield, extraction time, and taste result.',
          'Do not treat a single ratio or shot time as a universal law—coffee age, roast, grinder, basket, water, and the intended drink all matter. A useful starting point for many modern double espressos is a brew ratio near 1:2, yet the right recipe is always the one that tastes balanced in the finished cup. Taste before making adjustments:',
        ],
        bulletItems: [
          {
            lead: 'Sour, sharp, or thin',
            text: 'The shot may be under-extracted. Consider a finer grind, a longer yield, or a recipe adjustment—changing one variable at a time.',
          },
          {
            lead: 'Dry, harsh, or hollow',
            text: 'The shot may be over-extracted or uneven. Check grind, distribution, channeling, yield, and machine cleanliness.',
          },
          {
            lead: 'Flat or muted',
            text: 'Check bean freshness, water quality, grinder cleanliness, and whether the drink is being diluted too heavily.',
          },
        ],
      },
      {
        heading: 'Milk Texture Is a Skill of Its Own',
        paragraphs: [
          'For a latte, aim for glossy microfoam: integrated milk with fine, even bubbles rather than a stiff cap of foam. Begin with cold milk and a clean pitcher, introduce a brief stretch of air near the surface, then build a rolling vortex to polish the foam. Stop at the target temperature for the recipe and avoid scorching milk. Wipe and purge the steam wand immediately after every pour.',
          'Alternative milks are not interchangeable. Barista-formulated oat, soy, and nut beverages behave differently from standard cartons—test each brand for flavor, steaming, separation, and allergen handling, and never assume a non-dairy option is free from cross-contact without verified controls.',
        ],
      },
      {
        heading: 'Shaken, Stirred, Layered, or Built?',
        paragraphs: [
          'Coffee drinks benefit from the same thoughtful mixing choices used across broader beverage craft:',
        ],
        bulletItems: [
          {
            lead: 'Shake',
            text: 'Combine espresso with ice and syrup when you want rapid chilling, controlled dilution, and a light foam, as in a shakerato-inspired drink.',
          },
          {
            lead: 'Stir',
            text: 'Blend cold brew with syrup or concentrate gently when you want a clean, even integration without introducing excess air.',
          },
          {
            lead: 'Build',
            text: 'Assemble an espresso tonic directly in the serving glass to preserve lively carbonation and create a crisp visual layer.',
          },
          {
            lead: 'Layer',
            text: 'Pour espresso over milk intentionally for visual contrast—and let guests know to stir before sipping when the drink is meant to blend.',
          },
        ],
      },
      {
        heading: 'The ZoeBrew Barista Checklist',
        paragraphs: [
          'Keep a dial-in log and follow a repeatable station rhythm rather than relying on memory:',
        ],
        numberedItems: [
          {text: 'Weigh coffee and record the exact dose, yield, and shot time.'},
          {text: 'Keep the grinder, basket, shower screen, and steam wand spotless.'},
          {text: 'Taste the espresso neat before adding milk or flavor.'},
          {text: 'Change only one extraction variable at a time when dialing in.'},
          {text: 'Texture milk to a glossy, pourable microfoam consistency.'},
          {text: 'Measure syrups accurately—never free-pour by habit.'},
          {text: 'Serve promptly in the right vessel with clean, properly sized ice.'},
        ],
      },
      {
        heading: 'Common Mistakes & How to Practice',
        paragraphs: [
          'Too much syrup hides coffee character, wet or uneven pucks trigger inconsistent channeling, stale coffee oils taint every shot, and overheated milk loses natural sweetness. To train your palate, start with one coffee base and build three expressions—a hot milk drink, a chilled shaken drink, and a sparkling coffee—keeping the espresso recipe constant while varying texture and supporting notes.',
        ],
      },
    ],
    closingParagraphs: [
      'When every small decision is measured and intentional, the coffee speaks clearly whether served hot in stoneware or chilled over crystal ice.',
    ],
    zoebrewThought: 'The best coffee drink does not bury the coffee. It gives the coffee a better stage.',
    ctaLabel: 'Explore Coffee Menu',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'coffee'},
    secondaryCtaLabel: 'Coffee Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'creative-coffee',
    sources: [
      {
        label: 'International Trade Centre — The Coffee Guide (Historical Overview)',
        url: 'https://www.intracen.org/sites/default/files/uploadedFiles/intracenorg/Content/Publications/ITC_Coffee_4th_Report_20210930_web_pages.pdf',
      },
      {
        label: 'Specialty Coffee Association — Defining the Ever-Changing Espresso',
        url: 'https://sca.coffee/sca-news/25-magazine/issue-3/defining-ever-changing-espresso-25-magazine-issue-3-zyx36',
      },
    ],
  },
  {
    number: 12,
    slug: 'how-to-prepare-matcha',
    title: 'Matcha Without the Clumps: A Guide to Color, Aroma and Texture',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'sage',
    readingTime: '6 min read',
    metaDescription:
      'Learn how to prepare smooth matcha, avoid clumps, and build balanced matcha lattes, iced matcha, and creative café drinks.',
    imageUrl: ZOEBREW_IMAGES.velvetOatMatchaPour,
    imageAlt:
      'Velvety emerald iced ceremonial matcha latte poured cleanly over chilled oat milk in clear glassware',
    imageCaption:
      'Fine sifting, controlled water temperature, and brisk whisking create an even, luminous suspension.',
    introParagraphs: [
      'Matcha looks deceptively simple: green tea powder and water. Yet a velvety bowl or vibrant café drink depends entirely on small details—powder quality, freshness, storage, water temperature, sifting, whisking, and measured sweetness all shape the cup.',
      'True matcha is milled from specially cultivated tea leaves called tencha, shaded before harvest, steamed, and dried without rolling before slow milling into an ultra-fine powder. It is a distinct tea craft, never ordinary green tea ground at the last minute.',
    ],
    sections: [
      {
        heading: 'A Tradition with Deep Roots',
        paragraphs: [
          'Powdered tea entered Japan from China, and Japanese matcha culture matured over centuries as Buddhist monks, tea practitioners, and tea masters shaped the hospitality traditions of chanoyu—the way of tea.',
          'ZoeBrew’s matcha lattes, sparkling tonics, and fruit-layered builds are modern café interpretations. We honor the ingredient’s provenance and preparation discipline without presenting contemporary café drinks as traditional tea ceremony.',
        ],
      },
      {
        heading: 'Choose and Store Matcha Thoughtfully',
        paragraphs: [
          'Partner with suppliers that document origin, harvest, processing, lot number, and storage handling. Vivid green color offers a clue, yet aroma is equally telling: fresh matcha should smell clean, verdant, and inviting rather than stale, dusty, or strongly hay-like.',
          'Store matcha tightly sealed away from heat, light, moisture, and strong aromas. Open only the quantity required for active service and keep tins completely dry—oxygen and humidity quickly dull flavor and color.',
        ],
      },
      {
        heading: 'The Reliable Five-Step Preparation Method',
        paragraphs: [
          'Follow a disciplined workflow so every bowl and iced latte finishes silky and clump-free:',
        ],
        numberedItems: [
          {
            lead: 'Measure',
            text: 'Weigh the matcha rather than eyeballing spoons. A common single-drink starting range is around 2 grams, tuned to the powder and recipe.',
          },
          {
            lead: 'Sift',
            text: 'Pass the powder through a fine tea sieve into a dry bowl or mixing vessel to break up static clumps before adding water.',
          },
          {
            lead: 'Add Water',
            text: 'Start with a small splash of water rather than a full cup. Many café recipes begin around 70–80°C (158–176°F) to keep bitterness in check, adjusting to the specific harvest.',
          },
          {
            lead: 'Whisk',
            text: 'Use a bamboo chasen or calibrated whisk in brisk W- or M-shaped strokes—not slow circles—until you achieve a smooth suspension with fine surface microfoam.',
          },
          {
            lead: 'Build the Drink',
            text: 'Combine prepared matcha with chilled milk and measured sweetener for lattes, or dissolve the shot fully before pouring over ice.',
          },
        ],
      },
      {
        heading: 'Troubleshooting Common Matcha Issues',
        paragraphs: [
          'When a cup falls short, diagnose the root variable instead of masking it with extra syrup:',
        ],
        bulletItems: [
          {
            lead: 'Clumps',
            text: 'Always sift into a dry vessel and whisk a smooth paste with a small splash of water first.',
          },
          {
            lead: 'Harsh bitterness',
            text: 'Check powder freshness, water temperature, and gram dose before reaching for sweetener.',
          },
          {
            lead: 'Weak flavor in a latte',
            text: 'Strengthen the matcha concentrate; milk and melting ice dilute delicate tea aromatics.',
          },
          {
            lead: 'Separation',
            text: 'Matcha is a botanical suspension rather than an instant powder—whisk immediately before service.',
          },
          {
            lead: 'Dull color',
            text: 'Audit harvest freshness, airtight storage, and exposure to warm lighting or steam.',
          },
        ],
      },
      {
        heading: 'Design a Balanced Matcha Menu',
        paragraphs: [
          'Matcha brings vegetal, savory, gently bitter, and naturally sweet nuances that pair effortlessly with oat, coconut, vanilla, strawberry, blueberry, and bright citrus when measured carefully:',
        ],
        bulletItems: [
          {
            lead: 'Classic',
            text: 'Ceremonial matcha, silky milk, and a whisper of vanilla bean.',
          },
          {
            lead: 'Fruit-forward',
            text: 'Layered strawberry or wild blueberry purée balanced so fruit brightness lifts the tea without drowning it.',
          },
          {
            lead: 'Refreshing',
            text: 'Whisked matcha over chilled citrus and sparkling or still water for a crisp afternoon pour.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Keep your whisk spotless and dry between uses, weigh every portion, control water temperature, and taste the tea base before adding a single drop of sweetener.',
    ],
    zoebrewThought:
      'Matcha is not a green flavor to add to milk. It is the ingredient the rest of the drink should respect.',
    ctaLabel: 'Explore Matcha & Tea',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'matcha'},
    secondaryCtaLabel: 'Matcha Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'matcha-green-tea',
    sources: [
      {
        label: 'JETRO — Matcha & Tencha Processing Overview',
        url: 'https://www.jetro.go.jp/en/trends/foods/ingredients/greentea.html',
      },
      {
        label: 'Japan Tourism Agency — Chanoyu (The Art of Preparing Tea)',
        url: 'https://www.mlit.go.jp/tagengo-db/en/R4-00603.html',
      },
    ],
  },
  {
    number: 13,
    slug: 'how-to-make-better-boba-tea',
    title: 'Boba Tea: The Art of the Perfect Pearl',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'copper',
    readingTime: '6 min read',
    metaDescription:
      'Discover how to build excellent boba tea with balanced brewed tea, chewy tapioca pearls, controlled sweetness, ice, and thoughtful toppings.',
    imageUrl: ZOEBREW_IMAGES.amberPearlMilkTea,
    imageAlt:
      'Classic Assam amber pearl milk tea with glossy dark tapioca pearls settled cleanly at the base of the glass',
    imageCaption:
      'Great boba unites an expressive brewed tea foundation with freshly held, evenly chewy pearls.',
    introParagraphs: [
      'A great boba tea is far more than sweet milk with pearls at the bottom. It is a multi-sensory drink where brewed tea aroma, dairy or oat creaminess, measured sweetness, clean ice, and resilient tapioca texture work in harmony.',
      'Modern bubble tea emerged in Taiwan in the 1980s and grew into a global beverage category. Because more than one Taiwanese tea house holds a well-known claim to pioneering the pairing of tea and tapioca pearls, the most accurate framing honors Taiwan’s 1980s tea-house culture as its creative birthplace.',
    ],
    sections: [
      {
        heading: 'Start with Tea That Can Be Tasted',
        paragraphs: [
          'Tea is the structural spine of every milk tea and fruit tea. Brew a consistent black, green, or oolong concentrate using recorded leaf weight, water temperature, steep duration, and finished yield. Over-steeping breeds astringency; under-strength tea disappears the moment milk and ice enter the shaker.',
          'Chill brewed tea promptly through an approved food-service process, label every container with batch and discard timestamps, and never top up an aging batch with fresh tea.',
        ],
      },
      {
        heading: 'Tapioca Pearls: The Texture Test',
        paragraphs: [
          'Ideal pearls are pleasantly chewy right through to the core—never firm or chalky inside, mushy outside, or clumped together. Follow each pearl supplier’s exact cooking and holding rules, and enforce strict batch habits:',
        ],
        bulletItems: [
          {
            lead: 'Right-size your batches',
            text: 'Cook manageable quantities matched to service velocity rather than over-batching.',
          },
          {
            lead: 'Timer every batch',
            text: 'Start a hold timer immediately and test texture from the center of a pearl, not just the exterior.',
          },
          {
            lead: 'Never mix old and new',
            text: 'Discard pearls once they reach their approved holding window or fall below texture standards.',
          },
          {
            lead: 'Build controls into automation',
            text: 'For walk-up or drive-through kiosks, pearl hold-time alerts and automatic lockouts keep texture trustworthy around the clock.',
          },
        ],
      },
      {
        heading: 'Build the Drink in Deliberate Order',
        paragraphs: [
          'A standardized build order protects both flavor integration and speed:',
        ],
        numberedItems: [
          {text: 'Portion the measured tapioca pearls or topping into the cup.'},
          {text: 'Add the measured syrup or flavor base if specified by the recipe.'},
          {text: 'Pour the calibrated brewed tea concentrate.'},
          {text: 'Add milk, oat beverage, or whole-fruit components.'},
          {text: 'Add ice to the defined fill line.'},
          {text: 'Shake still builds to chill and aerate evenly—never shake carbonated liquids in a sealed shaker.'},
          {text: 'Seal, label clearly, and advise guests when a layered build is designed to be stirred before sipping.'},
        ],
      },
      {
        heading: 'Sweetness Standards & Flavor Architecture',
        paragraphs: [
          'Offer a clear set of sweetness tiers—such as unsweetened, light, regular, and extra—defined in exact grams or milliliters per cup size so “half sweet” tastes identical across every visit. Remember that fruit purées contribute natural sugars and acidity, while milk teas rely on stronger tea concentration to stay expressive.',
          'Think of every boba build in three purposeful layers: Base (black, green, oolong, milk, or fruit tea), Character (brown sugar, taro, mango, strawberry, jasmine), and Texture (tapioca pearls, popping boba, or crystal jelly). Keep toppings focused so competing textures never crowd the sip, and always communicate the presence of chewy pearls clearly for guests who prefer an alternative topping.',
        ],
      },
    ],
    closingParagraphs: [
      'Avoid weak tea bases, excess ice dilution, unmeasured syrup pours, and aging pearls—get the tea and chew right, and every sip stays balanced down to the last pearl.',
    ],
    zoebrewThought: 'The perfect pearl is not an accessory. It is part of the recipe.',
    ctaLabel: 'Explore Boba Menu',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'boba'},
    secondaryCtaLabel: 'Boba Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'boba-tea',
    sources: [
      {
        label: 'Taiwan Immigrants’ Global News Network — The Origins of Bubble Tea',
        url: 'https://news.immigration.gov.tw/NewsSection/Detail/8dcaf253-faf4-42c8-87ef-e27eeb7ccee8?lang=EN',
      },
      {
        label: 'Chun Shui Tang — Bubble Milk Tea Origin Account',
        url: 'https://www.chunshuitang.com.tw/en/bubble-milk-tea/',
      },
    ],
  },
  {
    number: 14,
    slug: 'how-to-serve-kombucha',
    title: 'Kombucha, Reimagined: How to Build Bright, Balanced Fermented-Tea Drinks',
    categoryId: 'botanical-heritage',
    categoryLabel: 'Botanical Heritage',
    accentTone: 'rose',
    readingTime: '6 min read',
    metaDescription:
      'Learn how to balance kombucha with fruit, citrus, herbs, and bubbles, plus the storage and service practices that preserve sparkle and quality.',
    imageUrl: ZOEBREW_IMAGES.blueberrySageKombucha,
    imageAlt:
      'Jewel-toned blueberry and fresh sage sparkling kombucha poured chilled over clear ice in glass',
    imageCaption:
      'Balanced fruit, bright citrus, and garden herbs elevate fermented tea without masking its lively tang.',
    introParagraphs: [
      'Kombucha brings something rare to a non-alcoholic beverage bar: lively fermentation acidity, subtle tea tannins, and fine natural effervescence. Depending on the tea base, time, temperature, and botanicals, it can read gently tart and crisp or deeply complex.',
      'Because kombucha’s earliest origin remains historically debated, ZoeBrew focuses on what matters in the glass—clean tea character, measured acidity, refreshing carbonation, and thoughtful fruit and herb pairings.',
    ],
    sections: [
      {
        heading: 'Think Like a Flavor Builder',
        paragraphs: [
          'Kombucha already carries vibrant tang and tea structure. Great café builds complement those qualities rather than burying them under syrup:',
        ],
        bulletItems: [
          {
            lead: 'Fruit for roundness',
            text: 'Mango, peach, raspberry, blueberry, or orchard apple soften sharp organic acids.',
          },
          {
            lead: 'Citrus for lift',
            text: 'Fresh lemon, lime, blood orange, or grapefruit sharpen top-note aroma.',
          },
          {
            lead: 'Herbs for aroma',
            text: 'Fresh mint, rosemary, sage, or basil add a crisp botanical finish.',
          },
          {
            lead: 'Spice for warmth',
            text: 'Fresh ginger, green cardamom, or a restrained whisper of chili add lingering depth.',
          },
          {
            lead: 'Sweetness for balance',
            text: 'Measured syrup, honey, or strained fruit purée tie the profile together without turning cloying.',
          },
        ],
      },
      {
        heading: 'Five Professional Service Techniques',
        paragraphs: [
          'Handling fermented tea with respect keeps bubbles crisp and texture clean from first pour to last sip:',
        ],
        numberedItems: [
          {
            lead: 'Chill the base',
            text: 'Serve cold according to supplier storage guidance to lock in crispness and tame excess foaming.',
          },
          {
            lead: 'Add carbonation last',
            text: 'Top with sparkling water at the finish and never shake carbonated kombucha in a sealed tin.',
          },
          {
            lead: 'Stir gently',
            text: 'Fold syrups and juices smoothly with a bar spoon so you preserve fine effervescence.',
          },
          {
            lead: 'Control fruit texture',
            text: 'Fine-strain purées when aiming for a crystal-clean pour, or retain light texture only when the recipe calls for it.',
          },
          {
            lead: 'Measure the acid',
            text: 'Kombucha acidity varies by producer and batch—taste and dial syrup by weight rather than assuming a universal ratio.',
          },
        ],
      },
      {
        heading: 'Fermentation, Safety & Honest Menu Claims',
        paragraphs: [
          'Commercial café and kiosk service relies on verified, finished kombucha from qualified producers rather than unmonitored counter fermentation. Controlled fermentation requires spotless sanitation, pH verification, temperature management, and prompt refrigeration.',
          'At ZoeBrew, we keep communication honest: we never make unsupported detox or disease-treatment claims, and we verify each supplier’s caffeine, sugar, acidity, and residual-alcohol specifications before anything touches the menu.',
        ],
      },
      {
        heading: 'Quick Troubleshooting',
        paragraphs: [
          'Use sensory adjustments to keep every pour on target:',
        ],
        bulletItems: [
          {
            lead: 'Too sharp',
            text: 'Round with a measured splash of fruit purée or syrup rather than flooding with sugar.',
          },
          {
            lead: 'Too sweet',
            text: 'Brighten with pressed lemon or lime juice, or switch to a drier tea base.',
          },
          {
            lead: 'Flat or dull',
            text: 'Inspect cold-holding temperature, keg pressure, or time elapsed since opening.',
          },
          {
            lead: 'Too pulpy',
            text: 'Fine-strain fruit preparations before batching.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Whether you reach for a Ginger-Lemon Spark, Raspberry-Hibiscus Bloom, or Blueberry-Sage Botanical pour, let the lively fermented tea stay unmistakably in the lead.',
    ],
    zoebrewThought:
      'Let kombucha’s tang and sparkle lead. The best additions make the base more interesting, not invisible.',
    ctaLabel: 'Explore Kombucha Menu',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'kombucha'},
    secondaryCtaLabel: 'Kombucha Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'kombucha',
    sources: [
      {
        label: 'National Center for Home Food Preservation (UGA) — Kombucha Tea',
        url: 'https://nchfp.uga.edu/how/ferment/kombucha-tea/',
      },
    ],
  },
  {
    number: 15,
    slug: 'how-to-make-a-perfect-smoothie',
    title: 'The Perfect Smoothie: A Simple Formula for Flavor and Texture',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'citrus',
    readingTime: '6 min read',
    metaDescription:
      'Learn the smoothie-building formula professionals use to create velvety texture, balanced sweetness, and bright fruit flavor without watery or icy results.',
    imageUrl: ZOEBREW_IMAGES.dragonfruitTropicalSmoothie,
    imageAlt:
      'Vibrant layered dragonfruit and pineapple tropical whole-fruit smoothie garnished with fresh fruit',
    imageCaption:
      'Weighed frozen fruit, measured liquid, and purposeful blending order create thick, luminous texture without icy dilution.',
    introParagraphs: [
      'A smoothie may look effortless, yet a café-caliber blend has real structural engineering behind it. It needs just enough liquid to form a vortex, enough frozen fruit to create silky body, bright balanced flavor, and a viscosity tuned to the straw or spoon.',
      'Too much liquid yields thin juice; too much ice turns watery as it melts; too much banana or nut butter swallows delicate berries. A repeatable five-part formula solves all three.',
    ],
    sections: [
      {
        heading: 'The Five-Part Smoothie Formula',
        paragraphs: [
          'Always weigh ingredients—a cup of diced fruit varies dramatically by cut size and packing density. Build every blend around five calibrated roles:',
        ],
        numberedItems: [
          {
            lead: 'Main Fruit',
            text: 'Choose the unmistakable lead—mango, strawberry, blueberry, pineapple, peach, or dark cherry.',
          },
          {
            lead: 'Supporting Fruit or Accent',
            text: 'Add a second fruit, citrus, or fresh ginger to lift the lead without competing for spotlight.',
          },
          {
            lead: 'Liquid',
            text: 'Select dairy milk, oat beverage, coconut water, or juice knowing each shifts both flavor and richness.',
          },
          {
            lead: 'Body',
            text: 'Use yogurt, ripe avocado, banana, oats, or nut/seed butter deliberately—tracking allergens and nutrition for every choice.',
          },
          {
            lead: 'Temperature & Texture',
            text: 'Balance frozen fruit, chilled liquid, and minimal ice so the cup stays cold and velvety instead of icy.',
          },
        ],
      },
      {
        heading: 'Blend in the Right Order',
        paragraphs: [
          'Loading the blender jar in sequence prevents air pockets and protects the motor:',
        ],
        numberedItems: [
          {text: 'Pour chilled liquid into the jar first.'},
          {text: 'Add yogurt, purée, or other soft body ingredients.'},
          {text: 'Add fresh fruit and leafy greens (pre-blending greens with liquid if needed for an ultra-smooth finish).'},
          {text: 'Add weighed frozen fruit.'},
          {text: 'Add ice last, only if the recipe calls for it.'},
        ],
      },
      {
        heading: 'Balance Sweetness, Acidity & Viscosity',
        paragraphs: [
          'Begin at low speed to draw ingredients cleanly into the blades, ramp up until smooth, and stop immediately once the target texture forms—over-blending warms the fruit and dulls its fresh edge.',
          'Because fruit sweetness shifts with variety and season, always taste the blended base before adding syrup. A touch of lemon or lime brightens flat fruit, though excess citrus can sharpen dairy blends. Define the exact target viscosity—straw-ready versus spoonable—and adjust using frozen fruit or liquid in small increments rather than dumping in extra ice.',
        ],
        bulletItems: [
          {
            lead: 'Mango + Pineapple + Passion Fruit',
            text: 'Tropical, luminous, and intensely aromatic.',
          },
          {
            lead: 'Blueberry + Kefir + Lemon',
            text: 'Tangy, berry-forward, and vibrant.',
          },
          {
            lead: 'Pineapple + Kiwi + Spinach',
            text: 'Crisp, verdant, and brightly citrusy.',
          },
          {
            lead: 'Cherry + Cacao + Almond',
            text: 'Rich, velvety, and dessert-inspired.',
          },
        ],
      },
      {
        heading: 'Honest Nutrition & Allergen Controls',
        paragraphs: [
          '“Fruit-based” does not automatically mean low-sugar or low-calorie—whole fruit, juice, yogurt, nut butter, and syrup produce very different profiles. Calculate nutrition from actual supplier weights, clearly disclose milk, peanut, tree-nut, and soy allergens, and follow validated blender wash-and-sanitize protocols rather than assuming a quick water rinse clears allergens.',
        ],
      },
    ],
    closingParagraphs: [
      'Design the ratio on a scale, load the jar in order, and taste before sweetening—your smoothies will pour thick, glossy, and vividly fresh every time.',
    ],
    zoebrewThought:
      'A great smoothie is thick for a reason, bright for a reason, and sweet only as much as it needs to be.',
    ctaLabel: 'Explore Smoothie Menu',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'smoothies'},
    secondaryCtaLabel: 'Smoothies Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'smoothies',
  },
  {
    number: 16,
    slug: 'how-to-make-botanical-drinks',
    title: 'The Botanical Bar: How to Use Flowers, Herbs and Aromatics in Drinks',
    categoryId: 'botanical-heritage',
    categoryLabel: 'Botanical Heritage',
    accentTone: 'lavender',
    readingTime: '6 min read',
    metaDescription:
      'Discover how to use rose, hibiscus, lavender, jasmine, mint, and herbs in balanced café drinks, with practical guidance on aroma, dosing, and food safety.',
    imageUrl: ACADEMY_IMAGES.botanicalLab,
    imageAlt:
      'Sunlit ZoeBrew botanical craft studio with dried hibiscus, lavender, rosebuds, fresh herbs, and glass infusion carafes',
    imageCaption:
      'Delicate floral and herbal aromatics shine when measured with restraint and paired with bright citrus or tea.',
    introParagraphs: [
      'Botanical beverages can be the most distinctive, unforgettable pours on a café menu—and the easiest to overdo. Rose, lavender, jasmine, elderflower, hibiscus, rosemary, and spearmint each carry potent volatile aromatics. Used with precision, they feel luminous and restorative; poured with a heavy hand, they tip straight into perfume or potpourri.',
      'The golden rule of the botanical bar is restraint: start small, measure accurately, and keep a clear citrus, fruit, or tea anchor in the glass.',
    ],
    sections: [
      {
        heading: 'Respecting Distinct Culinary Traditions',
        paragraphs: [
          'Botanical drinks draw on rich, distinct regional heritages. Rosewater holds a centuries-old place in Persian and Middle Eastern refreshments such as sharbat, while tart, ruby-red hibiscus infusions appear across many cultures, including Mexico’s beloved agua de jamaica.',
          'At ZoeBrew, we credit each culinary inspiration accurately—our Persian Rose-Cardamom Mist and Hibiscus Mint Ruby Tea are modern café expressions honoring those traditions rather than claiming a single blended origin.',
        ],
      },
      {
        heading: 'Choosing the Right Botanical Format',
        paragraphs: [
          'Every flower and herb behaves differently depending on how it is captured:',
        ],
        bulletItems: [
          {
            lead: 'Dried botanicals',
            text: 'Ideal for controlled infusions when certified for culinary use.',
          },
          {
            lead: 'Fresh herbs & edible petals',
            text: 'Deliver bright top-note aroma and garnish when sourced and washed as food.',
          },
          {
            lead: 'House syrups',
            text: 'Combine calibrated sweetness with repeatable aromatic dosing.',
          },
          {
            lead: 'Extracts & hydrosols',
            text: 'Highly concentrated—dose by drop or milliliter following supplier guidance.',
          },
          {
            lead: 'Tea infusions',
            text: 'Build a gentler, full-bodied floral foundation across the whole cup.',
          },
        ],
      },
      {
        heading: 'Build a Floral Drink in Four Layers',
        paragraphs: [
          'Structure keeps floral drinks refreshing and crisp from start to finish:',
        ],
        numberedItems: [
          {lead: 'Base', text: 'Tea, chilled water, fresh lemonade, oat milk, or sparkling mineral water.'},
          {lead: 'Lead Botanical', text: 'Rose, hibiscus, jasmine, lavender, elderflower, or orange blossom.'},
          {lead: 'Balancing Anchor', text: 'Pressed citrus, tart berry, measured syrup, or a contrasting garden herb.'},
          {lead: 'Aromatic Finish', text: 'A lightly clapped herb sprig or expressed citrus zest right at the rim.'},
        ],
      },
      {
        heading: 'Infusion, Gentle Muddling & Clapping',
        paragraphs: [
          'Use controlled-temperature infusion for dried petals, spices, and teas, straining thoroughly before chilling. Reserve gentle muddling for soft berries or cucumber—never shred tender leaves into bitter green pulp. For mint or rosemary garnishes, a single light clap between clean hands releases fragrant essential oils while keeping the leaf crisp and intact.',
        ],
      },
      {
        heading: 'Culinary Safety & Troubleshooting',
        paragraphs: [
          'Never place florist blooms, roadside stems, or untreated garden flowers in or on a drink—verify culinary-grade certification, botanical identity, supplier traceability, and allergen records for every ingredient. Standardize exact brand and dose because floral syrups vary dramatically in potency.',
        ],
        bulletItems: [
          {
            lead: 'Too soapy or perfumed',
            text: 'Cut the floral dose in half and strengthen the citrus or fruit backbone.',
          },
          {
            lead: 'Too bitter or woody',
            text: 'Shorten steep time or lower water temperature during infusion.',
          },
          {
            lead: 'Weak aroma',
            text: 'Refresh your botanical stock or refine the infusion method instead of adding sugar.',
          },
        ],
      },
    ],
    closingParagraphs: [
      'Measured gently and anchored with fresh acidity, flowers and herbs transform everyday refreshments into signature moments.',
    ],
    zoebrewThought:
      'A floral drink should make someone think of a garden—not a bottle of perfume.',
    ctaLabel: 'Explore Botanical Drinks',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'botanical'},
    secondaryCtaLabel: 'Botanical Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'botanical-floral',
  },
  {
    number: 17,
    slug: 'how-to-make-better-lemonade',
    title: 'Lemonade and Sparkling Refreshers: Mastering Sweet, Sour and Bubbles',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'secondary',
    readingTime: '6 min read',
    metaDescription:
      'Learn the café techniques behind balanced lemonade and sparkling refreshers, from citrus measurement and syrup to ice, dilution, and carbonation.',
    imageUrl: ZOEBREW_IMAGES.catRefreshers,
    imageAlt:
      'Sparkling strawberry-basil citrus lemonade refresher glowing with ruby fruit layers and fine bubbles over ice',
    imageCaption:
      'Bright pressed citrus, calibrated simple syrup, and last-second carbonation keep every refresher crisp to the final sip.',
    introParagraphs: [
      'Lemonade looks like the simplest drink on any menu—just citrus, sweetener, and water. Yet that simplicity leaves nowhere to hide. A little too much syrup feels sticky; a touch too much acid turns harsh; melting ice can flatten the entire glass in minutes.',
      'Citrus refreshments stretch back centuries across multiple culinary cultures—from early documented citrus drinks in Egypt to seventeenth-century French lemonade and beyond—proving that the quest for ideal sweet-tart balance is timeless.',
    ],
    sections: [
      {
        heading: 'The Three-Part Lemonade Formula',
        paragraphs: [
          'Every bright refresher rests on three measured pillars:',
        ],
        bulletItems: [
          {
            lead: 'Acid',
            text: 'Fresh lemon or lime juice supplies vibrancy. Because citrus acidity shifts with variety and season, measure juice precisely and taste every batch.',
          },
          {
            lead: 'Sweetness',
            text: 'Liquid simple syrup integrates cleanly into cold drinks, eliminating gritty undissolved sugar at the bottom of the glass.',
          },
          {
            lead: 'Dilution',
            text: 'Design your chilled concentrate around final cup volume and ice melt so the balance holds from first sip to last.',
          },
        ],
      },
      {
        heading: 'Make a Reliable House Lemonade Base',
        paragraphs: [
          'Batching a chilled base delivers speed without sacrificing fresh-pressed character:',
        ],
        numberedItems: [
          {text: 'Juice fresh citrus using clean, sanitized equipment.'},
          {text: 'Strain out seeds and excess pulp to match the intended texture.'},
          {text: 'Combine juice with measured simple syrup.'},
          {text: 'Dilute with measured cold water to create a calibrated service base.'},
          {text: 'Chill promptly under approved food-safety cold-holding procedures.'},
          {text: 'Label the batch clearly with prep time, ingredients, and discard window.'},
          {text: 'Taste cold before approving for service—acidity reads differently chilled versus warm.'},
        ],
      },
      {
        heading: 'Carbonation, Fruit Pairings & Ice',
        paragraphs: [
          'Treat sparkling water as a finishing ingredient: build dense fruit or citrus bases first, add fresh potable ice, and pour chilled sparkling water last with one gentle lift—never shake carbonated liquid in a sealed shaker.',
          'Ice shape matters too: larger cubes melt slowly to preserve strength, while crushed ice delivers brisk chilling and a lighter bite. Pair citrus with fruit and herbs that complement rather than crowd it:',
        ],
        bulletItems: [
          {lead: 'Strawberry + Basil + Lemon', text: 'Juicy berry rounds sharp citrus while fresh basil adds a sunlit garden lift.'},
          {lead: 'Mango + Passion Fruit + Lime', text: 'Tropical body anchored by crisp lime acidity.'},
          {lead: 'Cucumber + Mint + Lemon', text: 'Ultra-clean, cooling, and lightly aromatic.'},
          {lead: 'Blood Orange + Rosemary', text: 'Ruby citrus paired with resinous piney aroma.'},
          {lead: 'Peach + Jasmine Tea + Lemon', text: 'Orchard sweetness framed by delicate floral tea.'},
        ],
      },
    ],
    closingParagraphs: [
      'Measure every pour, respect cold holding on fresh citrus batches, and add bubbles at the very end—your refreshers will stay bright, lively, and electric.',
    ],
    zoebrewThought:
      'The best refresher is bright first, balanced second, and sparkling right to the last sip.',
    ctaLabel: 'Explore Refreshers',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'refreshers'},
    secondaryCtaLabel: 'Refreshers Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'lemonades-refreshers',
    sources: [
      {
        label: 'Library of Congress — Cooking Up History: Lemonade',
        url: 'https://blogs.loc.gov/families/2021/07/cooking-up-history-lemonade/',
      },
    ],
  },
  {
    number: 18,
    slug: 'mocktail-mixology-techniques',
    title: 'The Art of the Alcohol-Free Cocktail: A Mixologist’s Toolkit',
    categoryId: 'zoebrew-academy',
    categoryLabel: 'ZoeBrew Academy',
    accentTone: 'rose',
    readingTime: '7 min read',
    metaDescription:
      'Learn professional mocktail techniques, including shaking, stirring, muddling, straining, carbonation, infusions, layering, and thoughtful garnish.',
    imageUrl: ACADEMY_IMAGES.mocktailCraft,
    imageAlt:
      'Beverage craftsperson preparing a ruby zero-proof cocktail with precision jigger, mixing glassware, and botanical garnish',
    imageCaption:
      'Measured ingredients, calibrated ice dilution, and classic mixing discipline bring genuine cocktail craft to 100% alcohol-free pours.',
    introParagraphs: [
      'A sophisticated alcohol-free drink should never feel like fruit juice dressed up with a paper umbrella. It should command the table with genuine structure, layered aroma, deliberate temperature, engaging texture, and a clean, memorable finish.',
      'The craft of mixology—a term documented in print as far back as 1856—rests on disciplined technique: shaking, stirring, muddling, straining, infusing, and balancing. At ZoeBrew, we apply that entire toolkit to a 100% non-alcoholic house.',
    ],
    sections: [
      {
        heading: 'Build Every Mocktail with Structure',
        paragraphs: [
          'Think of a zero-proof cocktail as a six-part composition—not every drink needs all six, only the right elements in calibrated proportion:',
        ],
        bulletItems: [
          {lead: 'Base', text: 'Brewed tea, cold-pressed juice, verjus, fruit, or botanical infusion.'},
          {lead: 'Acid', text: 'Fresh lemon, lime, grapefruit, or approved culinary acid for backbone.'},
          {lead: 'Sweetness', text: 'Measured house syrup, honey, or fruit purée.'},
          {lead: 'Aroma', text: 'Fresh herbs, warming spices, expressed citrus oil, or food-grade florals.'},
          {lead: 'Texture', text: 'Crisp carbonation, velvety foam, crushed ice, or clarified silkiness.'},
          {lead: 'Finish', text: 'Purposeful garnish and a dry, clean aftertaste that invites the next sip.'},
        ],
      },
      {
        heading: 'Ten Essential Mixology Techniques',
        paragraphs: [
          'Match the method to the ingredients in front of you:',
        ],
        subSections: [
          {
            heading: '1. Shaking',
            paragraphs: [
              'Chills, aerates, and dilutes citrus, tea, purées, and syrups into an integrated pour. Measure first, fill the tin with solid ice, shake briskly until cold, and strain over fresh ice—never shake carbonated liquids in a sealed shaker.',
            ],
          },
          {
            heading: '2. Stirring',
            paragraphs: [
              'Chills and integrates crystal-clear, spirit-free botanical builds with silky texture and minimal aeration.',
            ],
          },
          {
            heading: '3. Muddling',
            paragraphs: [
              'Presses soft fruit or herbs gently to release juice and oils without shredding leaves into bitter fragments.',
            ],
          },
          {
            heading: '4. Straining & Fine-Straining',
            paragraphs: [
              'Removes ice chunks with a primary strainer and catches fine seeds, pulp, or herb flecks through a fine-mesh sieve whenever a clean mouthfeel is desired.',
            ],
          },
          {
            heading: '5. Building & Layering',
            paragraphs: [
              'Assembles dense syrups or purées beneath lighter chilled liquids directly in the glass—always prioritizing balanced sipping over purely visual stripes.',
            ],
          },
          {
            heading: '6. Dry Shaking & Foam',
            paragraphs: [
              'Shakes approved plant-based foaming agents without ice before a second chilled shake. Always verify allergen status and food-safety handling rather than casually adding raw egg whites.',
            ],
          },
          {
            heading: '7. Infusions',
            paragraphs: [
              'Steeps herbs, citrus peel, spices, or dried petals in water, tea, or syrup with timed precision so aromatics stay vivid rather than woody.',
            ],
          },
          {
            heading: '8. Carbonation',
            paragraphs: [
              'Adds crisp effervescence using properly chilled liquid and pressure-rated equipment, or chilled sparkling water folded gently at the finish.',
            ],
          },
          {
            heading: '9. Clarification',
            paragraphs: [
              'Uses fine filtration or validated culinary clarification to create jewel-clear pours—always documenting allergen impacts accurately (a milk-washed base is never dairy-free).',
            ],
          },
          {
            heading: '10. Culinary Finishing Touches',
            paragraphs: [
              'Aromatic mists, expressed peels, and food-safe culinary accents add theatre only when they deepen flavor—using strictly food-grade tools and materials.',
            ],
          },
        ],
      },
      {
        heading: 'The Six-Point Balance Test & 0.0% Standard',
        paragraphs: [
          'Before any mocktail earns a place on the menu, taste it at true serving temperature and dilution:',
        ],
        numberedItems: [
          {text: 'Can you recognize the lead flavor on the very first sip?'},
          {text: 'Is sweetness clearly balanced by crisp acidity or botanical bitterness?'},
          {text: 'Does the aroma greet you before the glass touches your lips?'},
          {text: 'Does the texture—sparkling, silky, or brisk—fit the flavor profile?'},
          {text: 'Does the finish land clean rather than syrupy?'},
          {text: 'Does the garnish contribute aroma or elegance without excess waste?'},
        ],
      },
    ],
    closingParagraphs: [
      'Every ZoeBrew signature mocktail carries a measured formula, specified glassware, ice and garnish standards, and verified 100% alcohol-free ingredient sourcing—including every extract, cordial, and botanical distillate.',
    ],
    zoebrewThought:
      'A world-class mocktail does not imitate alcohol. It creates its own reason to be remembered.',
    ctaLabel: 'Explore Mocktails',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'mocktails'},
    secondaryCtaLabel: 'Mocktail Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'mocktails',
    sources: [
      {
        label: 'Oxford Companion to Spirits & Cocktails — Mixology',
        url: 'https://www.spiritsanddistilling.com/dictionary/acref-9780199311132-e-938',
      },
      {
        label: 'Court of Master Sommeliers, Americas — Beverage Service Standards',
        url: 'https://www.mastersommeliers.org/wp-content/uploads/2025/05/2025-ADV-MS-HS-Standards-and-Guidlines-FINAL.pdf',
      },
    ],
  },
  {
    number: 19,
    slug: 'how-to-create-a-signature-drink',
    title: 'How to Create a Signature Seasonal Drink',
    categoryId: 'brand-launch',
    categoryLabel: 'Brand & Launch',
    accentTone: 'gold',
    readingTime: '6 min read',
    metaDescription:
      'Learn how cafés create memorable signature drinks through flavor architecture, seasonal ingredients, recipe testing, presentation, and operational consistency.',
    imageUrl: ZOEBREW_IMAGES.seasonalFloral,
    imageAlt:
      'Sunlit seasonal floral and citrus signature creation garnished with edible blossoms on a café counter',
    imageCaption:
      'Memorable seasonal drinks start with a one-sentence concept, disciplined prototyping, and real-world café testing.',
    introParagraphs: [
      'A signature drink is far more than a trendy list of ingredients—it needs a clear point of view that guests can grasp and remember immediately. Whether it celebrates a fleeting orchard harvest, a floral note, a dramatic color contrast, or a crisp texture, the strongest signatures are distinctive without feeling complicated to explain.',
      'Spring flowers, summer stone fruit, autumn spices, and winter citrus give our seasonal calendar rhythm, yet peak local supply, ingredient integrity, and guest delight always matter more than a calendar label alone.',
    ],
    sections: [
      {
        heading: 'Start with a One-Sentence Concept',
        paragraphs: [
          'Before touching a shaker or pitcher, write a single crisp sentence describing the experience:',
        ],
        bulletItems: [
          {text: '“A sparkling peach drink with jasmine aroma and a crisp citrus finish.”'},
          {text: '“A creamy ceremonial matcha with young coconut and a light vanilla cloud.”'},
          {text: '“A tart berry kombucha with ruby hibiscus color and a fresh garden mint finish.”'},
        ],
      },
      {
        heading: 'Use a Five-Part Flavor Architecture',
        paragraphs: [
          'Design the sensory journey intentionally from first aroma to final impression:',
        ],
        numberedItems: [
          {lead: 'Lead', text: 'The unmistakable primary flavor guests notice immediately.'},
          {lead: 'Support', text: 'A complementary secondary note that adds depth and intrigue.'},
          {lead: 'Balance', text: 'Acidity, measured sweetness, or gentle bitterness that keeps the cup lively.'},
          {lead: 'Texture', text: 'Sparkling, silky, creamy, chewy, crisp, or lightly foamy mouthfeel.'},
          {lead: 'Aroma & Finish', text: 'The welcoming scent and clean lingering note that make guests order it again.'},
        ],
      },
      {
        heading: 'Prototype in Small, Measured Batches',
        paragraphs: [
          'Build three controlled iterations at a time rather than changing everything at once—for example, three peach-jasmine builds varying only citrus brightness or sweetness while keeping every other weight identical. Taste each version cold and after realistic ice dilution, evaluating appearance, aroma, clarity, balance, texture, aftertaste, cost per serving, prep time, and equipment needs.',
          'Invite a small tasting panel and ask specific questions instead of “Do you like it?” Ask what flavor stands out first, whether the sweetness feels right at sip three, and whether they would order it again.',
        ],
      },
      {
        heading: 'Design for the Real Café—and Automated Kiosks',
        paragraphs: [
          'A prototype that shines in a quiet test kitchen can stumble during a morning rush. Before approving a launch, verify reliable ingredient supply, accurate portioning, acceptable build speed, safe cold holding, transport durability, allergen controls, and healthy unit economics.',
          'Across ZoeBrew’s automated walk-up and drive-through kiosks, recipes must also translate cleanly into machine-readable gram and milliliter targets, compatible dispensers, defined mixing sequences, and validated rinse cycles—reserving intricate hand-placed garnishes for flagship cafés when needed.',
        ],
      },
      {
        heading: 'Tell Honest Stories, Name Clearly & Measure Results',
        paragraphs: [
          'Credit culinary inspirations truthfully—whether Persian rosewater, Japanese matcha, Taiwanese boba, or Mexican agua de jamaica—and explain what ZoeBrew reimagined without inventing ancient myths. Choose evocative, pronounceable names that set clear flavor expectations, then track repeat orders, guest feedback, waste, and build time so every seasonal release earns its spot.',
        ],
      },
    ],
    closingParagraphs: [
      'When creative inspiration meets disciplined testing and real-world service craft, a seasonal special becomes a guest favorite people wait all year to sip again.',
    ],
    zoebrewThought:
      'A signature drink should be original in its expression, disciplined in its recipe, and easy to love in its first sip.',
    ctaLabel: 'Explore Signature Creations',
    ctaRoute: '/signature-creations',
    secondaryCtaLabel: 'Explore 100 Recipes',
    secondaryCtaRoute: '/signature-creations/recipes',
    linkedMasterclass: 'seasonal-creations',
  },
  {
    number: 20,
    slug: 'how-to-pair-drinks-with-pastries',
    title: 'The Perfect Pairing: How to Match Drinks with Pastries and Light Bites',
    categoryId: 'pairing-hospitality',
    categoryLabel: 'Pairing & Hospitality',
    accentTone: 'copper',
    readingTime: '6 min read',
    metaDescription:
      'Learn practical flavor and texture principles for pairing coffee, matcha, tea, smoothies, and mocktails with pastries and café light bites.',
    imageUrl: ZOEBREW_IMAGES.matchaSesameCroissant,
    imageAlt:
      'Flaky artisanal matcha black sesame croissant served warm on stoneware ready to pair with craft beverages',
    imageCaption:
      'Echoing toasted notes or contrasting buttery richness with crisp acidity turns a drink and pastry into a memorable duo.',
    introParagraphs: [
      'A great drink-and-food pairing turns two enjoyable items into a conversation. Sometimes similar flavors echo and amplify one another; other times lively contrast refreshes the palate between bites. A tart hibiscus infusion cuts cleanly through laminated butter, a nutty espresso echoes toasted almond, and a fragrant floral tea lifts a rich cake.',
      'There is no rigid rulebook that fits every guest—understanding four simple culinary principles lets you recommend pairings with warmth and confidence.',
    ],
    sections: [
      {
        heading: 'Four Pairing Principles',
        paragraphs: [
          'Use these four lenses whenever matching a cup with a pastry or savory bite:',
        ],
        subSections: [
          {
            heading: '1. Complement (Echo)',
            paragraphs: [
              'Pair shared flavor notes together: warm cinnamon espresso with an orchard apple pastry, bright citrus tea with a lemon scone, or dark-roast mocha with a sea-salt chocolate cookie.',
            ],
          },
          {
            heading: '2. Contrast',
            paragraphs: [
              'Use acidity, gentle bitterness, or bubbles to refresh a rich bite: tart ruby hibiscus alongside a flaky croissant, sparkling lemonade beside a buttery tart, or crisp green tea with a sweet financier.',
            ],
          },
          {
            heading: '3. Match Intensity',
            paragraphs: [
              'Delicate jasmine tea can vanish next to heavily spiced pastries, while a double espresso can overpower a subtle vanilla biscuit. Keep food and drink on the same volume dial so neither erases the other.',
            ],
          },
          {
            heading: '4. Consider Texture',
            paragraphs: [
              'Creamy lattes and buttery pastries feel indulgent together, whereas crisp carbonation creates a lighter counterpoint. A substantial whole-fruit smoothie often pairs best with a small cookie or crisp macaron rather than a heavy pastry.',
            ],
          },
        ],
      },
      {
        heading: 'ZoeBrew Pairing Guide',
        paragraphs: [
          'Use these ten starting combinations to discover your favorite cup-and-pastry duo across our menu:',
        ],
        table: {
          headers: ['Beverage', 'Suggested Pairing', 'Why It Works'],
          rows: [
            [
              'Golden Hour Vanilla Oat Latte',
              'Almond croissant',
              'Toasted almond and warm vanilla echo one another seamlessly.',
            ],
            [
              'Brown Sugar Cardamom Shakerato',
              'Dark-chocolate sea-salt cookie',
              'Coffee, aromatic spice, cocoa, and flaky salt build layered depth.',
            ],
            [
              'Sea-Salt Maple Cold Brew',
              'Pecan scone',
              'Maple sweetness and toasted nuts complement cold brew’s cocoa body.',
            ],
            [
              'Rose-Pistachio Mocha',
              'Almond financier',
              'Nut and subtle floral notes bridge dark cocoa without heavy sweetness.',
            ],
            [
              'Jasmine-Pear Garden Cooler',
              'Almond macaron',
              'Delicate floral tea and orchard pear sit gracefully beside crisp almond.',
            ],
            [
              'Hibiscus Mint Ruby Tea',
              'Coconut macaroon',
              'Tart, vibrant hibiscus refreshes sweet toasted coconut.',
            ],
            [
              'Mango-Pineapple Passion Smoothie',
              'Lime scone',
              'Tropical fruit and bright lime zest reinforce a sunlit profile.',
            ],
            [
              'Ginger-Lemon Spark Kombucha',
              'Spinach & feta hand pie',
              'Crisp fermentation acidity and ginger spice lift savory pastry.',
            ],
            [
              'Lavender-Lemon Honey Cooler',
              'Blueberry lemon cream scone',
              'Bright citrus wakes up berry sweetness while lavender adds gentle lift.',
            ],
            [
              'Botanical Zero-Proof Mocktail',
              'Lemon olive-oil loaf',
              'Herb and citrus aromatics complement fruity, tender olive-oil crumb.',
            ],
          ],
        },
      },
      {
        heading: 'Temperature, Takeaway Care & Allergen Clarity',
        paragraphs: [
          'Great hospitality extends to packaging and clarity. Keep crisp pastries packed separately from hot steamy cups or condensation-heavy iced drinks so lamination stays flaky. For dine-in guests, invite the classic rhythm—a sip, a bite, then another sip—to notice how flavors open up together.',
          'Above all, allergen transparency always comes first: clearly disclose wheat, dairy, egg, peanut, tree-nut, sesame, soy, and caffeine across both café counters and automated kiosk recommendations, and keep pairing bundles completely optional so guests always order freely.',
        ],
      },
    ],
    closingParagraphs: [
      'Next time you order, start with one simple question—are you craving something rich, bright, fruity, or lightly sweet?—and let contrast or echo guide your pairing.',
    ],
    zoebrewThought:
      'A thoughtful pairing does not compete for attention. It makes the whole experience better.',
    ctaLabel: 'Explore Pastries & Bites',
    ctaRoute: '/menu',
    ctaQueryParams: {category: 'food'},
    secondaryCtaLabel: 'Pastries Masterclass',
    secondaryCtaRoute: '/our-story/academy',
    linkedMasterclass: 'pastries-light-bites',
    sources: [
      {
        label: 'U.S. FDA — Spilling the Beans: How Much Caffeine Is Too Much?',
        url: 'https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much',
      },
    ],
  },
];
