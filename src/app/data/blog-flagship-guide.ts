import {BlogArticle} from './blog-data';
import {ZOEBREW_IMAGES} from './zoebrew-data';

export const FLAGSHIP_MIXOLOGY_GUIDE_SLUG = 'complete-guide-zero-proof-mixology';

export const COMPLETE_ZERO_PROOF_MIXOLOGY_GUIDE: BlogArticle = {
  number: 21,
  slug: FLAGSHIP_MIXOLOGY_GUIDE_SLUG,
  isFlagshipGuide: true,
  title:
    'The Complete Guide to Zero-Proof Mixology: Foundations, Tools, Technique, and the Art of Balance',
  categoryId: 'zoebrew-academy',
  categoryLabel: 'ZoeBrew Academy',
  accentTone: 'rose',
  readingTime: '18 min read',
  metaDescription:
    'Master the complete fundamentals of zero-proof mixology—from the 5-part punch blueprint and essential bar tools to ice dilution physics, shaking vs. stirring, velvety foam techniques, fresh citrus, house syrups, botanical bitters, palate calibration, and original recipe creation.',
  imageUrl: ZOEBREW_IMAGES.blackberryLavenderSour,
  imageAlt:
    'Velvety zero-proof botanical sour in a fluted coupe glass crowned with aquafaba microfoam, fresh blackberries, and lavender beside a copper Japanese jigger and shaking tin',
  imageCaption:
    'Structure, freshness, temperature, and balance—not ethanol—define a memorable craft beverage.',
  introParagraphs: [
    'On the surface, making a great drink looks deceptively simple. Pour a few liquids over ice, give the glass a quick swirl, drop in a citrus wheel, and hand it across the counter. Anyone can combine ingredients and end up with something cold and vaguely pleasant. Yet the moment you take a sip of a thoughtfully engineered beverage—one where bright citrus acidity, plush texture, aromatic lift, and crisp temperature lock together seamlessly—you realize that tossing ingredients into a glass is not mixology. There is a clear, learnable method behind the craft.',
    'Beverage craft matters for the exact same reason homemade cookies matter. Store-bought chocolate chip cookies from a plastic grocery tray will satisfy a quick craving if all you want is something sweet. They get the job done. But there is no comparison between a stale packaged cookie and a warm, fresh-baked batch pulled straight from the oven with real butter, vanilla, and dark chocolate. Mixology operates on the exact same divide. Once you taste a citrus refresher built from freshly pressed lime, balanced house syrup, and aromatic botanicals—rather than bottled sour mix poured over flat soda—you never look at drinks the same way again.',
    'At ZoeBrew, every single beverage we pour across our menu is 100% non-alcoholic, and our craft rests on one foundational truth: ethanol is never what makes a drink complex or memorable. Structure, freshness, temperature, and balance do. Whether you are building a home beverage bar for friends, looking to elevate your afternoon rituals, or simply curious about the craft behind your favorite ZoeBrew pours, this guide walks through every core pillar of modern zero-proof mixology—from historical roots to inventing original recipes of your own.',
  ],
  sections: [
    {
      heading: '1. What Is a Craft Beverage? History, Punch, and the Root-Template Philosophy',
      subheading: 'The Original Five-Part Blueprint: Punch',
      paragraphs: [
        'Open a standard dictionary and you will find a cocktail defined as a base spirit mixed with other ingredients like fruit juice, sweeteners, or cream. While technically accurate, that definition teaches you almost nothing about how to make a great drink. It treats beverage making like a pile of parts rather than an integrated system.',
        'To understand how mixology works today, it helps to look back several hundred years. Early distilled spirits and rudimentary fermented drinks were rarely smooth or refined. Before modern filtration and temperature-controlled fermentation, raw spirits like early rum or sixteenth-century cachaça were often harsh on the palate. Beverage makers had to get creative—blending bright citrus, unrefined sugars, spices, and cooling tea or water to tame rough edges and turn harsh liquids into something genuinely pleasurable to share.',
        'Most beverage historians point to Punch as the original foundational template of mixed-drink craft. The word traces back to the Hindi word for five, reflecting the five structural components that built the original bowl:',
      ],
      numberedItems: [
        {
          lead: 'The Backbone (Strong / Base)',
          text: 'Traditionally a distilled spirit. In zero-proof mixology, this structural anchor is built from concentrated cold-steeped teas (like malty Assam, roasted oolong, or brisk green sencha), tannic botanical infusions (such as dried hibiscus petals), single-origin espresso, or non-alcoholic botanical distillates.',
        },
        {
          lead: 'The Sweetener',
          text: 'Dissolved sugars, honeys, nectars, or fruit reductions that soften sharp edges and build silky body.',
        },
        {
          lead: 'The Acid (Citrus)',
          text: 'Freshly squeezed lime, lemon, grapefruit, or bright fermentation acids that wake up the taste buds and keep sweetness from turning heavy.',
        },
        {
          lead: 'The Spice (Aromatics)',
          text: 'Whole spices, roots, barks, herbs, citrus peel oils, and alcohol-free botanical bitters that season the glass and lift aroma to the nose.',
        },
        {
          lead: 'The Lengthener',
          text: 'Chilled water, brewed tea, coconut water, or crisp micro-carbonated mineral water that dilutes intensity, controls pacing, and stretches the flavor into a cohesive pour.',
        },
      ],
      subSections: [
        {
          heading: 'Centuries of Global Zero-Proof Hospitality',
          paragraphs: [
            'Look closely at those five roles and you will recognize them everywhere—not just in classic cocktails, but across centuries of global non-alcoholic hospitality, from cooling Persian sharbat to modern sparkling zero-proof mocktails.',
          ],
        },
        {
          heading: 'Learning the Rules Before Breaking Them',
          paragraphs: [
            'Modern mixology theory—famously organized in Cocktail Codex—proposes that nearly every mixed drink descends from just six root templates: the Old Fashioned (base + sweetener + aromatics), the Martini (base + aromatic modifier), the Daiquiri (base + citrus + sweetener), the Sidecar (base + citrus + flavored modifier), the Highball (base + lengthener), and the Flip (base + rich emulsifying texture).',
            'Treat templates like musical scales, not rigid prisons. Learning classic ratios teaches you how ingredients behave under cold dilution, which botanicals amplify citrus, and how much sweetness balances tart fruit—giving you the freedom to break the rules intentionally.',
          ],
        },
      ],
    },
    {
      heading: '2. The Essential Mixology Toolkit',
      paragraphs: [
        'Stepping behind a professional bar can feel overwhelming. Rows of gleaming metal tins, coiled strainers, spiral spoons, and glass beakers make beverage craft look like a chemistry lab. The reality is far simpler: just two or three core instruments handle 80% of all drinks you will ever make.',
        'Think of mixology less like improvised cooking and more like baking. Precision matters. A quarter-ounce too much lime or a heavy-handed pour of syrup shifts the entire geometry of a drink. The right tools exist to give you effortless control over measurement, temperature, texture, and cleanliness.',
      ],
      subSections: [
        {
          heading: 'Tier 1: The Non-Negotiables',
          paragraphs: [
            'Start with four essentials that give you immediate, repeatable control over every shaken citrus, tea, or botanical drink:',
          ],
          bulletItems: [
            {
              lead: 'The Jigger (Your Most Important Tool)',
              text: 'Eyeballing pours is the fastest way to make an inconsistent drink. A Japanese-style double jigger holds 2 oz on the tall cone and 1 oz on the short cone, with interior etch lines for 1½ oz, ¾ oz, and ½ oz. Pair with a mini ¼–½ oz jigger for potent botanical cordials.',
            },
            {
              lead: 'Two Weighted Metal Shaking Tins (Boston Shaker)',
              text: 'A 28 oz large tin paired with an 18 oz small tin locks into an airtight seal. Weighted stainless-steel tins chill faster, seal reliably, and never shatter under thermal shock the way glass pint-on-tin setups can.',
            },
            {
              lead: 'Handheld Citrus Press',
              text: 'Often called a Mexican elbow, this hinged metal press turns half a lemon or lime into bright, seed-free juice in two seconds flat—and whole fruit keeps far longer than pre-squeezed juice.',
            },
            {
              lead: 'Hawthorne + Fine-Mesh Tea Strainer',
              text: 'A coiled Hawthorne strainer holds back large cubes while letting you throttle flow speed; holding a fine-mesh tea strainer over the glass ("double straining") catches microscopic ice chips, pulp, and herb flecks.',
            },
          ],
        },
        {
          heading: 'Tier 2 & Tier 3: Stirring, Texturing & Growing Your Bar',
          paragraphs: [
            'Once you master shaken drinks, expand into silky stirred botanicals, house syrups, and whole-fruit blends:',
          ],
          bulletItems: [
            {
              lead: 'Mixing Glass & Weighted Bar Spoon',
              text: 'A heavy-bottomed mixing glass anchors on the counter, while a teardrop-weighted bar spoon acts as a natural counterbalance so the spoon glides smoothly around the wall.',
            },
            {
              lead: 'Julep Strainer & Muddler',
              text: 'A perforated Julep strainer nests inside a mixing glass for clear stirred pours; a flat wooden or composite muddler presses berries and citrus gently without shredding herbs.',
            },
            {
              lead: 'Y-Peeler, Paring Knife & Small Funnel',
              text: 'A Y-peeler shaves pith-free citrus ribbons to express fragrant peel oils across the surface; a small funnel makes bottling homemade syrups and tea concentrates spill-free.',
            },
            {
              lead: 'Wine Key, High-Speed Blender & Torch (Optional)',
              text: 'A bottle opener or double-hinged key pops chilled mineral waters cleanly, a blender handles whole-fruit smoothies, and matches or a culinary torch add aromatic toasted spice or singed rosemary flair.',
            },
          ],
        },
      ],
      table: {
        headers: ['Tool', 'Primary Job', 'Priority', 'Pro Tip'],
        rows: [
          [
            'Japanese Double Jigger',
            'Exact liquid measurement (½ to 2 oz)',
            'Essential',
            'Pour right to the rim or interior etch line for repeatability.',
          ],
          [
            '2-Piece Metal Shaking Tins',
            'Chilling, diluting & aerating textured drinks',
            'Essential',
            'Choose weighted stainless steel over glass pint-on-tin setups.',
          ],
          [
            'Handheld Citrus Press',
            'Squeezing fresh lemons and limes to order',
            'Essential',
            'Place the citrus cut-side down toward the holes for maximum yield.',
          ],
          [
            'Hawthorne + Fine-Mesh Strainers',
            'Double-straining ice shards, pulp & herb flecks',
            'Essential',
            'Always double-strain shaken drinks served "up" without ice.',
          ],
          [
            'Mixing Glass + Weighted Spoon',
            'Chilling & diluting clear, delicate drinks smoothly',
            'High',
            'Choose a teardrop-weighted handle to reduce wrist fatigue.',
          ],
          [
            'Julep Strainer',
            'Straining stirred drinks cleanly out of a mixing glass',
            'High',
            'Seat it cupped-side down at a slight angle for a steady stream.',
          ],
          [
            'Muddler',
            'Pressing fruit & expressing peel oils',
            'Medium',
            'Press gently; never pulverize mint or basil leaves.',
          ],
          [
            'Y-Peeler & Funnel',
            'Carving pith-free citrus peels & bottling syrups',
            'Medium',
            'Rest your thumb on the fruit while pulling the peeler steadily.',
          ],
        ],
      },
    },
    {
      heading: '3. The Physics of Ice: Dilution, Shaking, and Stirring',
      paragraphs: [
        'Before you decide whether to shake or stir a drink, you need to appreciate the single most underappreciated ingredient in every cold beverage: water.',
        'Ice does not chill a drink through magic; it chills through melting. As ice absorbs thermal energy from room-temperature tea, juice, and syrup, a controlled portion melts into cold liquid water. Too little water leaves a drink harsh, overly concentrated, and disjointed. Too much water leaves it thin, dull, and flat. Both shaking and stirring are precision methods for combining ingredients, chilling to target temperature, and adding the exact right amount of water while controlling texture.',
        'The Golden Rule has nothing to do with drama—it comes down entirely to your ingredients: shake whenever your recipe includes citrus juice, fruit purée, plant milks (oat, almond, coconut), cream, honey-heavy blends, or foaming agents so aeration brightens and emulsifies them. Stir whenever every ingredient is clear, light, and purely aromatic—such as cold-steeped teas, clarified cordials, zero-proof botanical distillates, bitter aperitivo infusions, or floral hydrosols—to preserve jewel-clear brilliance and silky mouthfeel.',
      ],
      subSections: [
        {
          heading: 'How to Shake Like a Pro (8 Steps)',
          paragraphs: [
            'Drive solid ice from end to end with crisp mechanics so you chill, dilute, and aerate in one clean motion:',
          ],
          numberedItems: [
            {
              lead: 'Build in the small tin',
              text: 'Measure every ingredient into the smaller tin first so a slip never wastes ice or triggers premature dilution.',
            },
            {
              lead: 'Fill generously with ice',
              text: 'Pack plenty of cold, solid ice cubes so thermal mass chills quickly; scant ice melts fast and yields watery drinks.',
            },
            {
              lead: 'Lock a tight seal',
              text: 'Invert the large tin flush along one straight edge with a slight angle opposite, then tap firmly with the heel of your palm.',
            },
            {
              lead: 'Minimize palm heat transfer',
              text: 'Grip near the ends with fingertips and thumbs rather than wrapping warm palms around the stainless-steel body.',
            },
            {
              lead: 'Shake hard for 10 to 15 seconds',
              text: 'Use a comfortable shoulder-height, diagonal, or horizontal path that protects your wrists while driving ice end-to-end.',
            },
            {
              lead: 'Read the frost cue',
              text: 'A crisp matte coat of frost across the steel exterior signals peak chill.',
            },
            {
              lead: 'Pop the seal cleanly',
              text: 'Strike the angled seam crisply with the meaty heel of your palm to break the vacuum seal.',
            },
            {
              lead: 'Double-strain and inspect',
              text: 'Pour through Hawthorne + fine-mesh strainers into a chilled glass; look for a pale micro-bubble collar and uniform color.',
            },
          ],
        },
        {
          heading: 'How to Stir Like a Pro (5 Steps)',
          paragraphs: [
            'Chill crystal-clear botanical builds smoothly with zero clanking or cloudy air bubbles:',
          ],
          numberedItems: [
            {
              lead: 'Build first, then pack with ice',
              text: 'Measure clear botanical ingredients into the mixing glass, then fill nearly to the brim with dense cubes for maximum surface contact.',
            },
            {
              lead: 'Anchor from the base',
              text: 'Hold the very bottom edge of the mixing glass so palm warmth stays off the liquid.',
            },
            {
              lead: 'Slide, don’t clank',
              text: 'Press the curved back of your weighted bar spoon gently against the inside wall so the ice column glides quietly as one unit.',
            },
            {
              lead: 'Stir 15 to 30 seconds and taste',
              text: 'Five spins barely chill a drink. Taste a drop with a clean straw until the sip feels ice-cold, silky, and rounded.',
            },
            {
              lead: 'Strain promptly over fresh ice',
              text: 'Seat your Julep strainer and pour immediately over a single large cube (or into a chilled coupe) to halt dilution.',
            },
          ],
        },
      ],
      table: {
        headers: ['Dimension', 'Shaking', 'Stirring'],
        rows: [
          [
            'Best Ingredients',
            'Citrus juice, fruit purée, coconut/oat milk, aquafaba, cream',
            'Cold-steeped teas, clarified juices, botanical distillates, floral cordials',
          ],
          [
            'Primary Texture Goal',
            'Bright, airy, emulsified, micro-bubbled',
            'Crystal-clear, dense, velvety, silky',
          ],
          [
            'Vessel & Strainer',
            '2-piece metal tins + Hawthorne & fine-mesh strainers',
            'Heavy mixing glass + weighted bar spoon + Julep strainer',
          ],
          [
            'Target Duration',
            '10–15 seconds vigorous hard shake',
            '15–30 seconds smooth rotational stir',
          ],
          [
            'Done Cue',
            'Matte frost on steel tin; fine bubble collar on surface',
            'Ice-cold glass exterior; silky, cohesive straw taste',
          ],
        ],
      },
    },
    {
      heading: '4. Velvety Foam & Texture: Mastering the Two-Stage Dry Shake',
      paragraphs: [
        'Few techniques elevate a citrus sour more dramatically than a cloud-like, meringue-soft foam cap. Beyond looking striking in a stemmed coupe or lowball glass, a proper foam layer softens tart citrus acidity, creates an unmistakably plush mouthfeel from first sip to last, and acts as an aromatic cushion holding herbal or spiced garnishes right beneath your nose.',
        'In modern zero-proof mixology, plant-based aquafaba is our preferred everyday choice—delivering glossy, bouncy, completely neutral foam with zero raw-egg concerns—alongside the classic separated fresh egg white method for home enthusiasts:',
      ],
      bulletItems: [
        {
          lead: 'Aquafaba (Vegan / Plant-Based — Recommended)',
          text: 'The chilled, protein- and starch-rich liquid drained from a can of unsalted chickpeas. Measuring ¾ oz (about 1½ tablespoons) whips into a glossy, resilient, neutral foam that rivals egg white with zero animal products or eggy aroma.',
        },
        {
          lead: 'Fresh Egg White (Classic Home Method)',
          text: 'One separated fresh egg white per drink. Always crack and separate over an empty tin first so stray shell or broken yolk never ruins your build. Fresh citrus acid stabilizes the proteins as they whip—and always flag egg allergens clearly when serving guests.',
        },
      ],
      numberedItems: [
        {
          lead: 'Stage 1 — The Dry Shake (No Ice, 30 to 60 seconds)',
          text: 'Combine your base, fresh citrus, syrup, and aquafaba (or egg white) in the shaking tin with zero ice. Hold both ends firmly as foam builds air pressure and shake vigorously until the proteins whip into dense, marshmallow-like volume.',
        },
        {
          lead: 'Stage 2 — The Wet Shake (With Ice, 20 to 30 seconds)',
          text: 'Pop the tin open, add a generous scoop of solid ice, reseal firmly, and shake hard a second time until frost coats the steel—chilling the drink, locking foam stability, and adding measured dilution.',
        },
        {
          lead: 'Double-Strain & Pause (15 to 20 seconds)',
          text: 'Pour through both Hawthorne and fine-mesh strainers to catch ice shards or unwhipped strands, then let the glass rest untouched so the buoyant foam separates cleanly into a thick ivory crown.',
        },
        {
          lead: 'Draw Your Aromatic Garnish',
          text: 'Place 3 to 5 neat drops of concentrated alcohol-free aromatic bitters or dark hibiscus reduction onto the dense foam cap, then drag a clean wooden cocktail pick smoothly through the centers to create delicate leaf or heart ribbons.',
        },
      ],
      subSections: [
        {
          heading: 'Practice Recipe 1: Andean Botanical Foam Sour',
          paragraphs: [
            'A floral, citrus-bright zero-proof homage to the classic Pisco Sour—dry shake 45 seconds without ice, wet shake 25 seconds with ice, double-strain into a chilled coupe, rest 15 seconds, and swirl 3–4 drops of alcohol-free spice bitters on top:',
          ],
          bulletItems: [
            {
              lead: '2 oz Botanical Base',
              text: 'Double-strength chilled white peony tea blended 3:1 with crisp white grape juice (or a floral zero-proof grape distillate).',
            },
            {lead: '½ oz Lime + ½ oz Lemon', text: 'Freshly squeezed to order.'},
            {lead: '¾ oz Classic 1:1 Simple Syrup', text: 'Balances dual citrus brightness.'},
            {lead: '¾ oz Chilled Unsalted Aquafaba', text: 'Or 1 fresh separated egg white.'},
          ],
        },
        {
          heading: 'Practice Recipe 2: Spiced Oak & Smoked-Tea Velvet Sour',
          paragraphs: [
            'A rich, cozy zero-proof Whiskey Sour study—dry shake 45 seconds, wet shake 25 seconds, double-strain over one large clear ice cube in a chilled lowball glass, and garnish with a skewered dark Marasca cherry:',
          ],
          bulletItems: [
            {
              lead: '2 oz Smoked-Tea Base',
              text: 'Bold cold-steeped spiced Assam & lapsang souchong tea concentrate (or a zero-proof spiced oak/rye botanical base).',
            },
            {lead: '¾ oz Fresh Lemon Juice', text: 'Brightens roasted tannin depth.'},
            {lead: '¾ oz 1:1 Demerara Syrup', text: 'Adds toasted caramel viscosity.'},
            {
              lead: '¾ oz Aquafaba + 2 Dashes Bitters',
              text: 'Chilled unsalted aquafaba plus 2 dashes alcohol-free aromatic bitters.',
            },
          ],
        },
      ],
    },
    {
      heading: '5. Fresh Juice and Botanical Prep: The Single Fastest Quality Upgrade',
      paragraphs: [
        'If you want to multiply the quality of your home drinks overnight, two levers beat every fancy gadget on the market: better base ingredients and 100% freshly pressed juice.',
        'Nothing flattens a carefully measured drink faster than commercial bottled lemon juice, neon-green sour mix, or canned fruit juice. Shelf-stable bottled juices undergo heat pasteurization and rely on chemical preservatives that cook away bright volatile aromatics, leaving dull, slightly metallic acidity behind.',
        'Fresh juice is a living ingredient that begins oxidizing the moment oxygen touches exposed flesh:',
      ],
      bulletItems: [
        {
          lead: 'Lime Juice',
          text: 'Starts shifting flavor within minutes of slicing and stays at peak vibrancy for roughly 12 hours refrigerated before bitter limonin compounds dull the finish.',
        },
        {
          lead: 'Lemon Juice',
          text: 'Holds slightly longer than lime, though it still tastes noticeably livelier when squeezed the same day.',
        },
        {
          lead: 'Grapefruit Juice',
          text: 'Delicate and fast-fading—by the next morning, freshly pressed grapefruit loses its floral snap and turns sharply pithy.',
        },
        {
          lead: 'Pineapple, Ginger, Cucumber & Apple',
          text: 'Canned pineapple tastes cooked and flat beside fresh-pressed fruit. Even a modest secondhand centrifugal juicer unlocks vivid pineapple, fiery raw ginger, and crisp cucumber juice no carton can touch.',
        },
      ],
      subSections: [
        {
          heading: 'Smart Home Prep Without Commercial Gear',
          paragraphs: [
            'Store whole lemons, limes, and grapefruits intact in your crisper drawer—where they stay fresh for weeks—and press half a fruit to order with a handheld citrus press. Hosting friends? A compact ~$20 countertop electric citrus reamer juices a full pitcher through a fine strainer in five minutes flat.',
          ],
        },
        {
          heading: 'Gentle Botanical Technique: Clap, Don’t Shred',
          paragraphs: [
            'Inside every fresh spearmint leaf sits a biological divide: bright essential oils rest on the outer surface while bitter chlorophyll sits locked inside its fibrous veins. Crushing mint aggressively with a muddler turns a crisp drink grassy and astringent.',
            'At ZoeBrew, our Classic Meyer Lemon Mintade pairs gently pressed California Meyer lemons with fresh garden spearmint given a single gentle clap between the palms to awaken volatile oils without tearing a leaf vein—finished with crisp micro-carbonated mineral water.',
          ],
        },
      ],
    },
    {
      heading: '6. The Science of Sweetness: Balance, Body, and House Syrups',
      paragraphs: [
        'Sweetener is easily the most misunderstood pillar in beverage craft. Because so many commercial drinks drown flavor under heavy syrup, health-conscious drinkers often swing to the opposite extreme—asking for zero sugar in recipes built around sharp citrus acid or bold tea tannins.',
        'Taste a fresh lime sour with zero sweetener and the drink collapses: citrus turns sharp, the botanical backbone feels thin and hollow, and the finish vanishes. Lowering sweetness can taste extraordinary when a recipe is engineered for it—like ZoeBrew’s Raspberry-Hibiscus Bloom kombucha or a bone-dry 0% sweetness Hibiscus Paloma Zero—but understanding what sugar actually does lets you tune sweetness with intention rather than accident.',
        'Sweetener performs three distinct technical jobs inside every glass:',
      ],
      numberedItems: [
        {
          lead: 'Counterbalancing Acid & Tannin',
          text: 'Softens sharp citric bite and tames dry tea astringency so subtle background aromatics can emerge.',
        },
        {
          lead: 'Building Body and Mouthfeel',
          text: 'Dissolved sugar adds gentle physical viscosity, turning watery liquid into a plush, rounded sip that coats the palate evenly.',
        },
        {
          lead: 'Delivering Flavor',
          text: 'Water-based syrups capture spices, blossoms, roots, and fruit flavors that cannot dissolve cleanly into cold liquid on their own.',
        },
      ],
      table: {
        headers: ['Syrup', 'Ratio', 'Flavor & Texture Profile', 'Best Pairings & Notes'],
        rows: [
          [
            'Classic Simple Syrup',
            '1 : 1 white cane sugar : water',
            'Clean, neutral sweetness; light silky body',
            'Universal baseline for citrus sours, teas, and mint refreshers.',
          ],
          [
            'Demerara / Raw Cane Syrup',
            '1 : 1 raw demerara sugar : water',
            'Earthy, toasted caramel notes; richer viscosity',
            'Cold brew coffee, smoked teas, autumn spices, zero-proof dark sours.',
          ],
          [
            'Honey Syrup',
            '2 : 1 pure honey : warm water',
            'Floral warmth; lush, velvety mouthfeel',
            'Pure honey seizes in iced drinks—thinning 2:1 fixes it completely. Mix small batches on demand.',
          ],
          [
            'Agave Syrup',
            '2 : 1 agave nectar : warm water',
            'Earthy, gentle desert sweetness',
            'Fresh lime, ruby grapefruit, hibiscus tannins, smoked sea salt, chili.',
          ],
          [
            'Fresh Fruit Syrups',
            'Double-strained fruit juice/purée + moderate sugar',
            'Concentrated fresh fruit aroma, natural body, balanced tang',
            'Sugar gently preserves pineapple, passionfruit, mango, or açaí for 1–2 weeks refrigerated without turning cloying.',
          ],
          [
            'Spice & Root Syrups',
            'Steeped whole spices or fresh ginger juice + sugar',
            'Clean, vivid spice warmth without gritty floating powder',
            'Steep cracked cinnamon sticks in simmering 1:1 syrup; dissolve sugar into fresh-juiced ginger root for bright heat.',
          ],
          [
            'Orgeat (Almond-Blossom)',
            'Blanched almond milk + sugar + orange blossom drops',
            'Creamy, nutty, delicately floral complexity',
            'Essential for tropical zero-proof classics (note: contains tree nuts).',
          ],
          [
            'Botanical Cordials & Reductions',
            'Tart cherry, pomegranate, or hibiscus reduction',
            'Sweet-tart dual modifier acting as sweetener and flavor',
            'Swaps cleanly into classic formulas traditionally calling for maraschino or crème de cassis.',
          ],
        ],
      },
      subSections: [
        {
          heading: 'Personal Sweetness Calibration at ZoeBrew',
          paragraphs: [
            'Because every palate reads sweetness differently, ZoeBrew puts calibration directly in your hands—offering 0%, 50%, 75%, and 100% sweetness control across customizable drinks while updating estimated calories, caffeine, and allergen tags automatically.',
          ],
        },
      ],
    },
    {
      heading: '7. The Botanical Spice Rack: Bitters, Tannins, and Aromatic Seasoning',
      paragraphs: [
        'Imagine roasting seasonal vegetables or searing a great dish with zero salt or herbs. Even with top-notch ingredients, the first bite feels strangely flat. Add the right pinch of sea salt and cracked pepper, and every natural flavor snaps into focus. You don’t taste saltiness—you taste a better dish. In mixology, bitters and concentrated botanical extracts act as that exact spice rack.',
        'At their core, bitters are concentrated aromatic infusions extracted from roots (gentian, angelica), tree barks (cinchona, cassia), seeds (cardamom, coriander), spices (clove, allspice), dried citrus peels, flowers, and herbs. Used properly—just a few drops or dashes—they never make a drink harsh; instead they bind fruit, tea, and sweetness together, supplying that elusive final 20% of cohesion.',
        'Because many traditional shelf bitters are extracted in high-proof alcohol (35%–45% ABV), 100% zero-proof mixology builds this exact seasoning layer using completely alcohol-free botanical tools:',
      ],
      bulletItems: [
        {
          lead: 'Alcohol-Free Botanical Bitters',
          text: 'Modern zero-proof makers extract gentian, Seville orange peel, cacao nibs, cardamom, clove, hibiscus, chamomile, and habanero-vinegar shrubs into food-grade vegetable glycerin or cold-steeped water bases—delivering full complexity at 0.0% ABV.',
        },
        {
          lead: 'Cold-Steeped Tannins',
          text: 'Cold-steeping dried hibiscus petals or quality tea leaves extracts crisp cranberry-like structure and gentle drying grip without cooked bitterness—the backbone of ZoeBrew’s Hibiscus Paloma Zero.',
        },
        {
          lead: 'Hydrosols & Cracked Whole Spices',
          text: 'Steam-distilled Damask rose hydrosol dosed practically by the drop and lightly cracked green cardamom pods (never dusty ground powder) create crystal-clear aromatic lift—just as we build into our caffeine-free Persian Rose-Cardamom Sharbat.',
        },
        {
          lead: 'Expressed Citrus Oils',
          text: 'Twisting a fresh swath of grapefruit, orange, or Meyer lemon peel skin-side-down over a finished glass mists volatile oils across the surface so bright aroma greets your nose before your lips touch the rim.',
        },
      ],
      numberedItems: [
        {
          lead: 'Back-of-the-Hand Aroma Test — Step 1',
          text: 'Dial in your base ratio (backbone + citrus + sweetener) first, then shake one single drop of your alcohol-free bitter onto the clean back of your hand or wrist.',
        },
        {
          lead: 'Back-of-the-Hand Aroma Test — Step 2',
          text: 'Rub the drop gently with a finger for two seconds to warm and aerate the volatile botanicals.',
        },
        {
          lead: 'Back-of-the-Hand Aroma Test — Step 3',
          text: 'Bring your hand to your nose and inhale slowly—revealing top notes like Seville orange, warm clove, earthy cocoa, floral lavender, or bright chili tang so pairing becomes intuitive.',
        },
      ],
    },
    {
      heading: '8. Calibrating Your Palate: The Three-Glass Balance Workshop',
      paragraphs: [
        'Reading ratios gives you a map, but there is only one reliable way to develop genuine mixology intuition: taste imbalance side by side.',
        'Every trained bartender learns balance through a classic 10-minute calibration workshop—making three tiny versions of the exact same drink where only the acid-to-sweetener ratio changes, built on the foundational 2 : 1 : 1 Zero-Proof Sour Template.',
      ],
      bulletItems: [
        {
          lead: 'Botanical Base (4½ oz total)',
          text: 'Use a clean, expressive chilled base such as double-strength cold-steeped oolong-hibiscus tea or a crisp zero-proof botanical distillate.',
        },
        {lead: 'Fresh Lime Juice (2¾ oz total)', text: 'Freshly squeezed right before starting.'},
        {lead: 'Classic 1:1 Simple Syrup (2¾ oz total)', text: 'Chilled and evenly dissolved.'},
        {
          lead: 'Three Identical Small Glasses (Served "Up")',
          text: 'Serving without ice in the finished glasses locks dilution identically across all three pours so you can compare flavor cleanly.',
        },
      ],
      table: {
        headers: [
          'Glass',
          'Botanical Base',
          'Fresh Lime Juice',
          '1:1 Simple Syrup',
          'Sensory Profile',
        ],
        rows: [
          [
            'Glass 1: Too Sweet',
            '1½ oz',
            '¾ oz',
            '1¼ oz',
            'Heavy and syrupy; sugar coats the tongue and muffles the botanical backbone.',
          ],
          [
            'Glass 2: Too Tart',
            '1½ oz',
            '1¼ oz',
            '¾ oz',
            'Sharp and mouth-puckering; bright lime takes over while the mid-palate feels thin.',
          ],
          [
            'Glass 3: Balanced',
            '1½ oz',
            '¾ oz',
            '¾ oz',
            'Seamless equilibrium—vivid lime, rounded body, and clear botanical character where nothing shouts over anything else.',
          ],
        ],
      },
      numberedItems: [
        {
          lead: 'Sip Glass 1 (Too Sweet) first',
          text: 'In isolation, you might actually think, "Honestly, that’s pretty drinkable." That is exactly how tasting alone fools beginners.',
        },
        {
          lead: 'Skip straight to Glass 2 (Too Tart)',
          text: 'Feel the sudden mouth-puckering swing to the opposite extreme.',
        },
        {
          lead: 'Finish with Glass 3 (Balanced)',
          text: 'Between the two extremes, you will feel an unmistakable click where base, lime, and plush body lock together. Next, repeat the exact three-glass drill on a stirred drink—stirring Glass 1 for 10 seconds, Glass 2 for 45 seconds, and Glass 3 for 25 seconds.',
        },
      ],
    },
    {
      heading: '9. Inventing Original Drinks: Three Creative Frameworks',
      paragraphs: [
        'Staring at a full pantry of teas, fruits, syrups, and botanicals and trying to invent an original beverage from scratch can feel paralyzing. Professional beverage developers rarely guess in the dark—almost every memorable menu signature grows out of three dependable creative frameworks:',
      ],
      subSections: [
        {
          heading: '1. The "Mr. Potato Head" Swap',
          paragraphs: [
            'Coined by acclaimed bartender Phil Ward at Death & Co, this method takes a proven drink template you already love, holds the proportions steady, and swaps out just one single ingredient.',
            'Example: Start with 1½ oz crisp juniper-botanical base, ¾ oz fresh lemon juice, ½ oz passionfruit syrup, ¼ oz spiced clove-ginger syrup, and ¼ oz almond orgeat. Swap only the ½ oz passionfruit syrup for cold-pressed mango or cashew-fruit syrup, then nudge citrus or syrup by ¼ oz if needed to snap back to center.',
          ],
        },
        {
          heading: '2. Dressing Up a Classic',
          paragraphs: [
            'Swap zero core ingredients—instead, infuse one component of a timeless three-ingredient standard with a fresh secondary flavor.',
            'Example: Take a crisp 2:1:1 lime refresher (2 oz chilled green tea or botanical base, 1 oz fresh lime, 1 oz simple syrup). Cold-steep sliced ripe strawberries into the tea overnight, steep crisp apple and cracked cinnamon into the syrup for autumn, or infuse fresh habanero into 2:1 agave syrup for a bright, spicy zero-proof margarita.',
          ],
        },
        {
          heading: '3. "Educated Winging It" with Flavor Science',
          paragraphs: [
            'When a single standout seasonal ingredient inspires you, lean on culinary pairing science—like The Flavor Bible—to discover proven flavor affinities before picking up your jigger.',
            'Meyer lemon pairs naturally with honey, cardamom, rosemary, vanilla, and grapefruit (try Meyer lemon + honey syrup + cracked green cardamom + cold-steeped oolong over 3°C sparkling water). Passionfruit pairs effortlessly with coconut milk, Alphonso mango, lime, and cinnamon—echoing the lushness behind ZoeBrew’s Mango-Pineapple Passion craft smoothie.',
          ],
        },
      ],
    },
    {
      heading: '10. The Essential Mixology Reading List (and Zero-Proof Translation Rule)',
      paragraphs: [
        'Hands-on practice builds muscle memory, while sitting down with the great reference books of beverage craft accelerates your understanding by years. Even though classic cocktail manuals were written with spirits in mind, their lessons on balance, ice physics, hospitality, and flavor architecture transfer directly to 100% zero-proof craft:',
      ],
      numberedItems: [
        {
          lead: 'Imbibe! by David Wondrich',
          text: 'The definitive history of early mixed-drink craft and the golden age of punch—illuminating why classic formulas emerged and the hospitality tradition behind caring for guests.',
        },
        {
          lead: 'Death & Co: Modern Classic Cocktails',
          text: 'If you add only one technique manual to your shelf, make it this one—breaking down tool mechanics, shaking and stirring discipline, tasting evaluation, and systematic flavor building.',
        },
        {
          lead: 'Meehan’s Bartender Manual by Jim Meehan',
          text: 'A sweeping masterwork covering deep ingredient literacy, flavor profiles, classic recipes, bar ergonomics, and hospitality craft from end to end.',
        },
        {
          lead: 'Cocktail Codex (Death & Co)',
          text: 'The ultimate creative playbook for inventing original drinks, demonstrating how six root templates branch into virtually limitless variations.',
        },
        {
          lead: 'Two Specialist Companions — The Flavor Bible & Bitters',
          text: 'Keep Karen Page & Andrew Dornenburg’s The Flavor Bible nearby for pairing seasonal produce and herbs, and Brad Thomas Parsons’s Bitters if you want to craft your own alcohol-free aromatic extracts at home.',
        },
      ],
      subSections: [
        {
          heading: 'One Quick Translation Rule for Zero-Proof Readers',
          paragraphs: [
            'When adapting a spirit-based recipe from any classic manual into a 100% non-alcoholic version using tea concentrates, hydrosols, or botanical distillates, remember that water-based bases carry less fiery heat than 40% ABV ethanol. Shave a few seconds off your stir or shake time so you chill cleanly without over-diluting, and lean slightly harder on tannin, acid, and aromatic seasoning to preserve a crisp, lingering finish.',
          ],
        },
      ],
    },
  ],
  closingParagraphs: [
    'Every fundamental in this guide—the five-part punch blueprint, strict temperature discipline, fresh citrus extraction, calibrated sweetness, botanical seasoning, and gentle herb handling—lives inside every drink we craft at ZoeBrew. You can taste it in the cold-steeped hibiscus tannins and 3°C champagne-fine mineral carbonation of our Hibiscus Paloma Zero, the 78°C whisked umami of our Classic Ceremonial Matcha, the sub-60°C oat milk emulsion of our Golden Hour Vanilla Oat Latte, and the drop-by-drop restraint of our Persian Rose-Cardamom Sharbat—poured to the exact same craft standard whether you stop by a Walk-Up Kiosk, roll through a 24/7 Drive-Through lane, or settle into a Beverage House Café.',
    'Continue right here in ZoeBrew Academy to explore all ten category masterclasses, score your home pours in our interactive 8-dimension Sensory Lab, and experiment with 0% to 100% sweetness and allergen customization across our full menu.',
  ],
  zoebrewThought:
    'Ethanol is never what makes a drink complex or memorable. Structure, freshness, temperature, and balance do.',
  ctaLabel: 'Explore ZoeBrew Academy',
  ctaRoute: '/our-story/academy',
  secondaryCtaLabel: 'Browse Zero-Proof Mocktails',
  secondaryCtaRoute: '/menu',
  secondaryCtaQueryParams: {category: 'mocktails'},
  linkedMasterclass: 'mocktails',
  sources: [
    {
      label:
        'Lui Fernandes — Ultimate Guide to Making Cocktails & Bartending (adapted into ZoeBrew’s 100% non-alcoholic botanical beverage framework)',
      url: 'https://www.youtube.com/watch?v=b0EynGzoouw',
    },
    {
      label: 'Oxford Companion to Spirits & Cocktails — Punch & Mixology Architecture',
      url: 'https://www.spiritsanddistilling.com/dictionary/acref-9780199311132-e-938',
    },
  ],
};
