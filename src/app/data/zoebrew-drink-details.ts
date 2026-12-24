export interface RecipeIngredient {
  name: string;
  amount1x: string;
  amount2x: string;
  role?: string;
}

export interface RecipeStep {
  title: string;
  instruction: string;
  duration?: string;
}

export interface NutritionFacts {
  servingSize: string;
  calories: number;
  totalFatG: number;
  saturatedFatG: number;
  carbsG: number;
  fiberG: number;
  sugarsG: number;
  addedSugarsG: number;
  proteinG: number;
  sodiumMg: number;
  caffeineMg: number;
  allergens: string;
}

export interface SensoryProfile {
  sweetness: number; // 1-5
  brightness: number; // 1-5
  richness: number; // 1-5
  aroma: number; // 1-5
}

export interface DrinkPairing {
  itemId?: string;
  name: string;
  reason: string;
}

export interface DrinkDetail {
  inspiration: string;
  tastingNotes: string[];
  bestWayToEnjoy: string;
  bestTimeOfDay: string;
  vessel: string;
  prepTime: string;
  servingTemp: string;
  sensory: SensoryProfile;
  pairings: DrinkPairing[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  baristaTip: string;
  nutrition: NutritionFacts;
  sourcing: string;
  customizations: string[];
}

export const DRINK_DETAILS_BY_ID: Record<string, DrinkDetail> = {
  'classic-amber-kombucha': {
    inspiration:
      'Crafted as the purest expression of fermented tea, our House Original Amber Kombucha celebrates a slow small-batch culture of organic Assam black and jasmine green tea—crisp, gently tart, lightly effervescent, and free of heavy sweeteners.',
    tastingNotes: ['Crisp Apple Cider', 'Toasted Oolong Tea', 'Bright Ginger Snap', 'Fine Natural Fizz'],
    bestWayToEnjoy:
      'Pour gently over clear crystal ice without vigorous stirring to keep its delicate natural carbonation intact, sipping slowly alongside bright savory or sweet bites.',
    bestTimeOfDay: 'Mid-Morning Refresh or Afternoon Reset',
    vessel: '16 oz Stemless Crystal Tulip Glass',
    prepTime: '2 min (using finished chilled kombucha)',
    servingTemp: 'Chilled · 38°F (3°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 2, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Clean fermented acidity cuts effortlessly through buttery laminated pastry.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp amber tea brightness lifts rich almond meringue and buttercream.',
      },
    ],
    ingredients: [
      { name: 'Chilled finished raw original kombucha (black & green tea)', amount1x: '11 oz (330 ml)', amount2x: '22 oz (660 ml)', role: 'Base' },
      { name: 'Fresh cold-pressed ginger juice', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Warmth' },
      { name: 'Fresh thin ginger coin & lemon peel twist', amount1x: '1 coin + 1 twist', amount2x: '2 coins + 2 twists', role: 'Garnish' },
      { name: 'Clear crystal ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Chill the Tulip Glass',
        instruction:
          'Fill a stemless crystal tulip glass with large clear ice cubes so the glass chills down before pouring.',
        duration: '15 sec',
      },
      {
        title: 'Layer Ginger & Raw Kombucha',
        instruction:
          'Add a touch of cold-pressed ginger juice, then tilt the glass and pour chilled original kombucha slowly down the side to preserve micro-bubbles.',
        duration: '30 sec',
      },
      {
        title: 'Express Citrus & Garnish',
        instruction:
          'Express a thin lemon peel twist over the surface and float a crisp coin of fresh ginger right at the rim.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Keep kombucha chilled between 36–40°F at all times—cold service locks in fine champagne-like effervescence and balanced acidity.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 55,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 13,
      fiberG: 0,
      sugarsG: 11,
      addedSugarsG: 6,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 15,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free. Trace natural fermentation.',
    },
    sourcing:
      'Organic single-estate Assam black tea, organic jasmine green tea, unrefined cane sugar, and fresh organic Peruvian ginger root.',
    customizations: [
      'Serve straight up with no ice for maximum bold tang',
      'Add a splash of fresh Meyer lemon juice',
      'Extra ginger kick on request',
    ],
  },

  'mango-chili-sunburst-kombucha': {
    inspiration:
      'Inspired by sunlit Mexican street fruit dusted with lime and mild chili, Mango-Chili Sunburst Kombucha unites lush golden Alphonso mango with zippy fermented tea and a clean, lingering chili warmth.',
    tastingNotes: ['Alphonso Mango', 'Zesty Key Lime', 'Mild Fresno Chili', 'Sparkling Tart Tea'],
    bestWayToEnjoy:
      'Give one gentle lift with a bar spoon to swirl the silky mango nectar through the sparkling kombucha, enjoying the tropical fruit first followed by a soft, bright chili finish.',
    bestTimeOfDay: 'Sunlit Afternoon Energizer',
    vessel: '16 oz Cut Crystal Tumbler',
    prepTime: '3 min',
    servingTemp: 'Chilled · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 3, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Floral rose and creamy pistachio cool the playful mango-chili warmth.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Toasted sesame and butter ground the tropical citrus sparkle.',
      },
    ],
    ingredients: [
      { name: 'Chilled finished light-tea kombucha', amount1x: '9 oz (270 ml)', amount2x: '18 oz (540 ml)', role: 'Sparkling Base' },
      { name: 'Alphonso mango puree', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Fruit Body' },
      { name: 'Freshly squeezed lime juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Acidity' },
      { name: 'Mild Fresno chili-lime infusion & fresh mint', amount1x: '0.25 oz + 1 sprig', amount2x: '0.5 oz + 2 sprigs', role: 'Spice & Garnish' },
    ],
    steps: [
      {
        title: 'Blend Fruit & Lime Base',
        instruction:
          'Combine Alphonso mango puree, fresh lime juice, and mild Fresno chili infusion in the bottom of a chilled crystal tumbler and stir smooth.',
        duration: '30 sec',
      },
      {
        title: 'Pack Ice & Float Kombucha',
        instruction:
          'Add crystal ice cubes and pour chilled kombucha gently down the inside edge of the glass to keep the bubbles lively.',
        duration: '30 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Crown with a fresh mango ribbon, crisp lime wheel, thin Fresno chili slice, and slapped mint sprig.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Remove chili seeds and membranes before slicing so the garnish adds vibrant aroma and gentle warmth without overpowering the fruit.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 115,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 28,
      fiberG: 1,
      sugarsG: 24,
      addedSugarsG: 8,
      proteinG: 1,
      sodiumMg: 15,
      caffeineMg: 15,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Ripe Alphonso mango puree, fresh organic limes, California Fresno chilies, and small-batch cultured green-and-black tea.',
    customizations: [
      'Adjust spice level (No Chili, Mild Kiss, or Extra Kick)',
      'Add a Tajín-style chili-lime salt half-rim',
      'Swap mango for passionfruit puree when in season',
    ],
  },

  'blueberry-sage-botanical-kombucha': {
    inspiration:
      'Built like a garden apothecary spritz, Blueberry-Sage Botanical Kombucha pairs jewel-toned muddled wild blueberries with the cool, piney elegance of fresh culinary sage and tart fermented tea.',
    tastingNotes: ['Wild Dark Blueberry', 'Garden Culinary Sage', 'Crisp Lemon Zest', 'Tart Fermented Tea'],
    bestWayToEnjoy:
      'Bring the tall fluted glass close to catch the fresh sage and lemon peel aromatics on every sip—refreshing, grounded, and never overly sweet.',
    bestTimeOfDay: 'Midday Focus or Evening Zero-Proof Pour',
    vessel: '16 oz Fluted Crystal Highball',
    prepTime: '3 min',
    servingTemp: 'Chilled · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 3, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Savory garden sage bridges dark blueberry jam and earthy toasted sesame.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Sweet pistachio and rose balance the brisk herbal berry tang.',
      },
    ],
    ingredients: [
      { name: 'Chilled finished oolong-green kombucha', amount1x: '9.5 oz (285 ml)', amount2x: '19 oz (570 ml)', role: 'Sparkling Base' },
      { name: 'Crushed wild blueberry reduction', amount1x: '1.25 oz (38 ml)', amount2x: '2.5 oz (75 ml)', role: 'Berry Color & Body' },
      { name: 'Fresh culinary sage leaves (gently bruised)', amount1x: '3 leaves', amount2x: '6 leaves', role: 'Botanical' },
      { name: 'Fresh lemon juice & crystal ice', amount1x: '0.35 oz + 1 cup ice', amount2x: '0.7 oz + 2 cups ice', role: 'Lift & Chill' },
    ],
    steps: [
      {
        title: 'Release Sage Aromatics',
        instruction:
          'Gently press two fresh sage leaves with crushed wild blueberry reduction and lemon juice in the base of a fluted glass—never shred the leaves so they stay bright, not bitter.',
        duration: '30 sec',
      },
      {
        title: 'Fill with Ice & Kombucha',
        instruction:
          'Pack with clear crystal ice and pour chilled oolong-green kombucha slowly so a deep indigo-ruby gradient rises upward.',
        duration: '30 sec',
      },
      {
        title: 'Crown with Garden Garnish',
        instruction:
          'Top with three whole wild blueberries, a crisp lemon peel twist, and one upright fresh sage leaf.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Gently clapping the sage leaf between your palms releases its essential pine-citrus oils without bruising the leaf into dark spots.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 90,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 22,
      fiberG: 1,
      sugarsG: 18,
      addedSugarsG: 7,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 15,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Wild Pacific Northwest blueberries, organic garden culinary sage, fresh California lemons, and small-batch cultured kombucha.',
    customizations: [
      'Make extra crisp with a splash of sparkling mineral water',
      'Swap sage for fresh rosemary or garden basil',
      'Light ice or low-sweetness pour',
    ],
  },

  'pomegranate-rose-seasonal-kombucha': {
    inspiration:
      'Inspired by Persian rosewater traditions and winter pomegranate harvests, our seasonal jewel-ruby kombucha layers tart cold-pressed pomegranate with a delicate whisper of Damascus rosewater over lively fermented tea.',
    tastingNotes: ['Ruby Pomegranate', 'Damascus Rose Petals', 'Crisp Berry Tannin', 'Sparkling Finish'],
    bestWayToEnjoy:
      'Sip chilled from a cut crystal tumbler so the rose fragrance greets you first, followed by bright pomegranate tartness and lively fizz.',
    bestTimeOfDay: 'Celebratory Afternoon or Festive Evening',
    vessel: '16 oz Cut Crystal Tumbler',
    prepTime: '3 min',
    servingTemp: 'Chilled · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 3, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Damascus rosewater and ruby pomegranate mirror our signature pistachio macarons.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Bright pomegranate tannins cut cleanly through rich laminated French butter.',
      },
    ],
    ingredients: [
      { name: 'Chilled finished light-tea kombucha', amount1x: '9 oz (270 ml)', amount2x: '18 oz (540 ml)', role: 'Sparkling Base' },
      { name: '100% cold-pressed ruby pomegranate juice', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Seasonal Fruit' },
      { name: 'Food-grade Damascus rosewater', amount1x: '1/4 tsp (1.25 ml)', amount2x: '1/2 tsp (2.5 ml)', role: 'Floral Accent' },
      { name: 'Fresh pomegranate arils & edible dried rose petals', amount1x: '1 tbsp + pinch', amount2x: '2 tbsp + 2 pinches', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Measure Pomegranate & Rose',
        instruction:
          'Combine cold-pressed pomegranate juice with a restrained drop of food-grade Damascus rosewater in a chilled cut crystal tumbler.',
        duration: '20 sec',
      },
      {
        title: 'Layer Over Clear Ice',
        instruction:
          'Fill the glass with crystal ice cubes and pour chilled kombucha gently down the inside wall to create a sparkling ruby jewel tone.',
        duration: '30 sec',
      },
      {
        title: 'Float Arils & Petals',
        instruction:
          'Scatter glossy fresh pomegranate arils and a whisper of culinary blush rose petals across the fizz.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Measure Damascus rosewater with a precision dropper—just a quarter teaspoon brings luminous floral lift without ever tasting soapy.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 100,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 24,
      fiberG: 0,
      sugarsG: 21,
      addedSugarsG: 6,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 15,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Cold-pressed California Wonderful pomegranates, steam-distilled culinary Damascus rosewater, and small-batch organic kombucha.',
    customizations: [
      'Explore seasonal kombucha specials: Spring Peach-Jasmine, Summer Watermelon-Basil, Autumn Apple-Cinnamon',
      'Skip rosewater for a pure Tart Pomegranate kombucha',
      'Top with extra sparkling mineral water for a lighter spritz',
    ],
  },

  'cucumber-mint-sparkling-kombucha': {
    inspiration:
      'Created as our crispest, lightest sparkling kombucha creation, Cucumber-Mint pairs cold-pressed English cucumber and bruised garden spearmint with green-tea kombucha and lively mineral fizz for spa-level refreshment.',
    tastingNotes: ['Crisp English Cucumber', 'Fresh Garden Mint', 'Bright Lime Zest', 'Effervescent Green Tea'],
    bestWayToEnjoy:
      'Enjoy ultra-chilled on warm afternoons—the ribboned cucumber cools every sip while crisp mineral bubbles keep the finish bone-clean.',
    bestTimeOfDay: 'Midday Hydration or Post-Workout Refresh',
    vessel: '16 oz Crystal Rocks Highball',
    prepTime: '3 min',
    servingTemp: 'Extra Chilled · 36°F (2°C)',
    sensory: { sweetness: 1, brightness: 5, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Cool cucumber and green-tea effervescence pair effortlessly with earthy Uji matcha.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp mint-lime dryness highlights delicate floral sweetness.',
      },
    ],
    ingredients: [
      { name: 'Chilled finished green-tea kombucha', amount1x: '8.5 oz (255 ml)', amount2x: '17 oz (510 ml)', role: 'Fermented Base' },
      { name: 'Cold-pressed English cucumber juice & thin ribbon', amount1x: '1.5 oz + 1 ribbon', amount2x: '3 oz + 2 ribbons', role: 'Cooling Base' },
      { name: 'Chilled sparkling mineral water', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Extra Sparkle' },
      { name: 'Fresh lime wedge & garden spearmint sprig', amount1x: '1 wedge + 1 sprig', amount2x: '2 wedges + 2 sprigs', role: 'Aromatic Finish' },
    ],
    steps: [
      {
        title: 'Coil the Cucumber Ribbon',
        instruction:
          'Press a long translucent English cucumber ribbon along the inner wall of a chilled glass and pack cleanly with clear crystal ice.',
        duration: '25 sec',
      },
      {
        title: 'Layer Cucumber, Kombucha & Sparkle',
        instruction:
          'Pour in cold-pressed cucumber juice and chilled green-tea kombucha, then float crisp sparkling mineral water on top for double effervescence.',
        duration: '30 sec',
      },
      {
        title: 'Crown with Mint & Lime',
        instruction:
          'Give a fresh spearmint sprig one gentle slap to awaken the oils and tuck beside a crisp lime wedge.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Using green-tea kombucha instead of black-tea kombucha keeps the hue luminous celadon-green and lets delicate cucumber aromatics lead.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 65,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 15,
      fiberG: 0,
      sugarsG: 12,
      addedSugarsG: 5,
      proteinG: 0,
      sodiumMg: 15,
      caffeineMg: 15,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free, low sugar.',
    },
    sourcing:
      'Organic hothouse English cucumbers, locally grown garden spearmint, organic green-tea kombucha, and sparkling spring water.',
    customizations: [
      'Add a pinch of Himalayan pink salt and lime for an electrolyte spritz',
      'Swap mint for fresh basil or elderflower mist',
      'Serve unsweetened with extra mineral sparkle',
    ],
  },

  'single-origin-espresso': {
    inspiration:
      'The cornerstone of our specialty coffee bar, Single-Origin Double Espresso celebrates bright washed Ethiopian and sweet Colombian beans pulled at 9 bars for syrupy body, tiger-striped crema, and clean bergamot-cocoa balance.',
    tastingNotes: ['Dark Chocolate', 'Bergamot Blossom', 'Toasted Hazelnut', 'Syrupy Crema'],
    bestWayToEnjoy:
      'Give the demitasse one gentle stir with a warm spoon to integrate the rich crema with the sweeter heart of the shot, and sip alongside a small glass of sparkling mineral water.',
    bestTimeOfDay: 'Early Morning or Post-Lunch Reset',
    vessel: '3 oz Pre-Warmed Ceramic Demitasse',
    prepTime: '2 min',
    servingTemp: 'Hot · 155°F (68°C)',
    sensory: { sweetness: 2, brightness: 4, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Flaky cultured butter balances the concentrated dark cocoa intensity of espresso.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Almond meringue and bright floral rose elevate the shot’s bergamot finish.',
      },
    ],
    ingredients: [
      { name: 'Freshly ground house single-origin espresso beans', amount1x: '18.5 g', amount2x: '37 g', role: 'Coffee Dose' },
      { name: 'Filtered remineralized brewing water (200°F)', amount1x: '1.3 oz (38 g yield)', amount2x: '2.6 oz (76 g yield)', role: 'Extraction' },
      { name: 'Chilled sparkling mineral water (side serve)', amount1x: '3 oz (90 ml)', amount2x: '6 oz (180 ml)', role: 'Palate Cleanser' },
      { name: 'Optional raw demerara sugar cube', amount1x: '1 cube (4 g)', amount2x: '2 cubes (8 g)', role: 'Optional Sweetener' },
    ],
    steps: [
      {
        title: 'Dose & Distribute',
        instruction:
          'Grind 18.5 g of medium-light single-origin espresso beans finely, distribute evenly in a heated precision basket, and tamp level at 30 lb of pressure.',
        duration: '25 sec',
      },
      {
        title: 'Pre-Infuse & Extract',
        instruction:
          'Lock into the 200°F grouphead and pull a 28–31 second extraction to 38 g liquid yield, watching for honey-thick tiger striping.',
        duration: '30 sec',
      },
      {
        title: 'Serve Immediately',
        instruction:
          'Present in a pre-warmed ceramic demitasse with a brass espresso spoon and chilled sparkling water so the volatile top-note aromatics arrive intact.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Always pre-warm the ceramic demitasse cup—a cold cup drops espresso temperature by 15°F instantly and dulls perceived sweetness.',
    nutrition: {
      servingSize: '2 fl oz (60 ml)',
      calories: 5,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 1,
      fiberG: 0,
      sugarsG: 0,
      addedSugarsG: 0,
      proteinG: 0,
      sodiumMg: 5,
      caffeineMg: 125,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Direct-trade seasonal blend of washed Ethiopian Yirgacheffe and Colombian Huila roasted weekly for balanced acidity and sweet cacao structure.',
    customizations: [
      'Pull as a concentrated Ristretto or longer Lungo',
      'Add a splash of steamed oat or whole milk (Macchiato style)',
      'Available in Swiss Water Process Decaf',
    ],
  },

  'long-black-americano': {
    inspiration:
      'Modeled after the Antipodean Long Black and classic Italian Americano, pulling fresh double espresso directly on top of hot filtered spring water protects the silky golden crema and preserves bright floral aromatics without bitterness.',
    tastingNotes: ['Roasted Almond', 'Caramelized Sugar', 'Clean Dark Cocoa', 'Bright Citrus'],
    bestWayToEnjoy:
      'Enjoy black on your first few sips to appreciate the velvety golden crema blanket before adding milk or raw sugar if desired.',
    bestTimeOfDay: 'All-Day Focus & Clean Energy',
    vessel: '12 oz Speckled Stoneware Mug',
    prepTime: '2.5 min',
    servingTemp: 'Hot · 160°F (71°C) or Iced',
    sensory: { sweetness: 1, brightness: 4, richness: 3, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Clean black coffee cuts cleanly through laminated butter pastry.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate rosewater sweetness complements the crisp roasted finish.',
      },
    ],
    ingredients: [
      { name: 'Filtered spring water heated to 192°F', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Base' },
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Espresso' },
      { name: 'Freshly ground coffee dose (18.5 g)', amount1x: '18.5 g', amount2x: '37 g', role: 'Extraction' },
      { name: 'Optional splash of chilled oat or dairy cream', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Optional Finish' },
    ],
    steps: [
      {
        title: 'Fill Mug with Tempered Water',
        instruction:
          'Pour 8 oz of 192°F filtered water into a pre-warmed speckled stoneware mug—slightly cooler than boiling so the espresso stays sweet, never scorched.',
        duration: '20 sec',
      },
      {
        title: 'Pull Espresso Over the Water',
        instruction:
          'Position the mug beneath the spouts and pull a 29-second double shot directly onto the water surface so the hazelnut crema floats intact.',
        duration: '30 sec',
      },
      {
        title: 'Rest & Serve',
        instruction:
          'Allow 15 seconds for the crema to settle into a clean ring and serve with a brass spoon on a matching saucer.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Pouring espresso onto hot water (Long Black method) instead of water onto espresso keeps the fragrant lipid crema intact for a silkier first sip.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 10,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 1,
      fiberG: 0,
      sugarsG: 0,
      addedSugarsG: 0,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 125,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'House single-origin espresso blend paired with carbon-filtered, balanced-mineral spring water.',
    customizations: [
      'Serve iced over clear crystal cubes',
      'Add a third shot for an extra-bold 16 oz pour',
      'Available in Swiss Water Process Decaf',
    ],
  },

  'classic-velvet-cappuccino': {
    inspiration:
      'Honoring traditional Italian morning café architecture with modern specialty microfoam precision, our Classic Velvet Cappuccino balances syrupy double espresso against naturally sweet, thickly textured milk in a compact 6 oz ceramic cup.',
    tastingNotes: ['Sweet Steamed Cream', 'Toasted Hazelnut', 'Milk Chocolate', 'Velvety Foam'],
    bestWayToEnjoy:
      'Drink right away while the domed microfoam is glossy and integrated with the espresso crema, enjoying the rich texture in every sip.',
    bestTimeOfDay: 'Classic Morning Ritual',
    vessel: '6 oz Warm Ceramic Cappuccino Cup & Saucer',
    prepTime: '3 min',
    servingTemp: 'Hot · 138°F (59°C)',
    sensory: { sweetness: 3, brightness: 2, richness: 5, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'The timeless pairing of flaky morning pastry and thick velvety espresso foam.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Toasted pistachio mirrors the nutty caramelized milk notes.',
      },
    ],
    ingredients: [
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Base' },
      { name: 'Cold organic whole milk (or barista oat)', amount1x: '4.5 oz (135 ml)', amount2x: '9 oz (270 ml)', role: 'Microfoam' },
      { name: 'Filtered remineralized brewing water', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Extraction' },
      { name: 'Optional pinch of raw Valrhona cocoa powder', amount1x: '1/8 tsp', amount2x: '1/4 tsp', role: 'Optional Dusting' },
    ],
    steps: [
      {
        title: 'Pull Syrupy Double Espresso',
        instruction:
          'Extract 38 g of balanced double espresso directly into a pre-warmed 6 oz rounded ceramic cup.',
        duration: '30 sec',
      },
      {
        title: 'Stretch Thick Glossy Microfoam',
        instruction:
          'Aerate cold milk for 4–5 seconds to expand volume by 35%, then submerge the steam tip to whirlpool until silky and 138°F—sweet and glossy like wet paint.',
        duration: '40 sec',
      },
      {
        title: 'Pour a Domed Rosetta',
        instruction:
          'Swirl the pitcher, sink the initial pour under the crema to paint an amber canvas, and finish close to the surface with a symmetrical domed rosetta.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Stop steaming at 138–140°F so lactose sweetness peaks without scalding milk proteins—making added sugar unnecessary.',
    nutrition: {
      servingSize: '6 fl oz (177 ml)',
      calories: 100,
      totalFatG: 5,
      saturatedFatG: 3,
      carbsG: 8,
      fiberG: 0,
      sugarsG: 7,
      addedSugarsG: 0,
      proteinG: 5,
      sodiumMg: 65,
      caffeineMg: 125,
      allergens: 'Contains milk (dairy). Oat or almond milk available on request.',
    },
    sourcing:
      'Local pasture-raised organic whole milk (or creamy barista oat milk) paired with weekly-roasted house espresso.',
    customizations: [
      'Choose traditional Dry (extra foam) or Wet cappuccino',
      'Swap dairy for barista oat or almond milk',
      'Add light dusting of raw cacao or Ceylon cinnamon',
    ],
  },

  'golden-hour-vanilla-latte': {
    inspiration:
      'Built around late-afternoon California light and whole-pod Madagascar Bourbon vanilla, our Golden Hour Vanilla Bean Latte pairs creamy barista oat milk with syrupy double espresso for a comforting, softly aromatic everyday favorite.',
    tastingNotes: ['Madagascar Vanilla Bean', 'Toasted Oat Grain', 'Caramel Crema', 'Silky Finish'],
    bestWayToEnjoy:
      'Sip warm from our tall stoneware mug to catch the fragrant vanilla steam, or request iced over crystal cubes for a silky afternoon refresher.',
    bestTimeOfDay: 'Morning Comfort or Afternoon Pause',
    vessel: '12 oz Hand-Thrown Stoneware Latte Mug',
    prepTime: '3 min',
    servingTemp: 'Hot · 140°F (60°C)',
    sensory: { sweetness: 3, brightness: 2, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm vanilla and oat milk soften earthy matcha and toasted sesame.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Floral buttercream harmonizes effortlessly with Madagascar vanilla bean.',
      },
    ],
    ingredients: [
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Base' },
      { name: 'Barista-grade oat milk', amount1x: '9 oz (270 ml)', amount2x: '18 oz (540 ml)', role: 'Milk' },
      { name: 'House Madagascar vanilla bean syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Sweetener' },
      { name: 'Whole scraped vanilla bean specks', amount1x: 'Pinch', amount2x: '2 pinches', role: 'Aromatic Finish' },
    ],
    steps: [
      {
        title: 'Infuse the Cup Base',
        instruction:
          'Measure house-steeped Madagascar vanilla bean syrup directly into a warm 12 oz mug so the hot espresso blooms the vanilla aromatics immediately.',
        duration: '15 sec',
      },
      {
        title: 'Extract & Swirl',
        instruction:
          'Pull a rich double espresso over the vanilla syrup and gently swirl to dissolve completely.',
        duration: '30 sec',
      },
      {
        title: 'Steam & Pour Oat Microfoam',
        instruction:
          'Texture chilled barista oat milk to a fine 140°F sheen and pour steadily into a layered tulip heart.',
        duration: '45 sec',
      },
    ],
    baristaTip:
      'Real split vanilla beans steeped in cane syrup deliver warm floral complexity with visible black caviar specks—never artificial vanillin.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 190,
      totalFatG: 6,
      saturatedFatG: 0.5,
      carbsG: 30,
      fiberG: 2,
      sugarsG: 16,
      addedSugarsG: 10,
      proteinG: 3,
      sodiumMg: 120,
      caffeineMg: 125,
      allergens: 'Gluten-free oats (processed in facility that handles wheat). Vegan & nut-free.',
    },
    sourcing:
      'Grade-A Madagascar Bourbon vanilla beans simmered in organic cane sugar, barista oat milk, and house single-origin espresso.',
    customizations: [
      'Order Unsweetened as a classic House Caffè Latte',
      'Swap oat milk for organic whole, skim, or almond milk',
      'Adjust sweetness (Half-Sweet or Extra Vanilla)',
    ],
  },

  'dark-cacao-velvet-mocha': {
    inspiration:
      'Inspired by European drinking chocolate and third-wave espresso bars, we melt real 70% single-origin dark chocolate ganache into hot espresso instead of relying on sugary syrups—delivering deep roasted cacao richness balanced by bright coffee.',
    tastingNotes: ['70% Dark Chocolate', 'Roasted Espresso', 'Velvety Cream', 'Raw Cacao Dust'],
    bestWayToEnjoy:
      'Enjoy hot in a wide stoneware cup while the melted ganache stays glossy, stirring lightly halfway through for maximum chocolate intensity.',
    bestTimeOfDay: 'Cozy Morning or Dessert-Style Afternoon Treat',
    vessel: '12 oz Wide Speckled Ceramic Cup & Saucer',
    prepTime: '3.5 min',
    servingTemp: 'Hot · 142°F (61°C) or Iced',
    sensory: { sweetness: 3, brightness: 2, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Nutty Bronte pistachio and Damascus rose turn dark chocolate into a classic confection.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Earthy matcha frangipane contrasts beautifully against bittersweet 70% cacao.',
      },
    ],
    ingredients: [
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Base' },
      { name: 'House 70% dark chocolate ganache sauce', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (44 ml)', role: 'Chocolate' },
      { name: 'Organic whole milk (or barista oat milk)', amount1x: '8.5 oz (255 ml)', amount2x: '17 oz (510 ml)', role: 'Milk' },
      { name: 'Pinch of flaky sea salt & raw cacao powder', amount1x: '1/8 tsp', amount2x: '1/4 tsp', role: 'Finish' },
    ],
    steps: [
      {
        title: 'Melt the Dark Cacao Base',
        instruction:
          'Spoon warm 70% single-origin dark chocolate ganache with a tiny pinch of sea salt into the bottom of a pre-warmed ceramic cup.',
        duration: '20 sec',
      },
      {
        title: 'Emulsify with Hot Espresso',
        instruction:
          'Pull fresh double espresso directly onto the chocolate ganache and stir thoroughly until completely smooth and glossy.',
        duration: '35 sec',
      },
      {
        title: 'Fold & Dust',
        instruction:
          'Pour velvety microfoamed milk in a clean tulip pattern and finish one crescent edge with a delicate dusting of raw Dutch-process cacao.',
        duration: '40 sec',
      },
    ],
    baristaTip:
      'A micro-pinch of flaky sea salt amplifies both cocoa richness and espresso sweetness while cutting any lingering bitterness.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 255,
      totalFatG: 10,
      saturatedFatG: 6,
      carbsG: 31,
      fiberG: 3,
      sugarsG: 23,
      addedSugarsG: 13,
      proteinG: 9,
      sodiumMg: 145,
      caffeineMg: 135,
      allergens: 'Contains milk (dairy). Vegan dark chocolate ganache + oat milk option available.',
    },
    sourcing:
      'Single-origin 70% Ecuadorian dark chocolate melted with organic cane sugar, house espresso, and local pasture-raised milk.',
    customizations: [
      'Make vegan with barista oat milk and plant-based cacao ganache',
      'Add a whisper of Ceylon cinnamon or peppermint oil',
      'Serve iced over clear cubes with cold cacao foam',
    ],
  },

  'flash-chilled-iced-coffee': {
    inspiration:
      'Rooted in the Japanese flash-brew tradition, we brew light-roasted single-origin pour-over hot directly onto crystal ice so delicate jasmine, peach, and bergamot aromatics lock in immediately—crisper and brighter than overnight cold brew.',
    tastingNotes: ['White Peach', 'Jasmine Blossom', 'Crisp Meyer Lemon', 'Clean Honey Finish'],
    bestWayToEnjoy:
      'Drink chilled and black over clear crystal ice to experience its sparkling tea-like clarity and bright orchard fruit aromatics.',
    bestTimeOfDay: 'Warm Afternoon Clarity',
    vessel: '16 oz Crystal Straight Highball',
    prepTime: '4 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Bright stone-fruit coffee acidity pairs like a crisp white tea with macarons.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Clean, refreshing iced pour-over refreshes the palate between buttery bites.',
      },
    ],
    ingredients: [
      { name: 'Light-roasted washed Ethiopian single-origin beans', amount1x: '22 g', amount2x: '44 g', role: 'Coffee Dose' },
      { name: 'Filtered brewing water heated to 204°F', amount1x: '7 oz (210 g)', amount2x: '14 oz (420 g)', role: 'Hot Extraction' },
      { name: 'Clear crystal ice cubes (inside carafe)', amount1x: '4.5 oz (130 g)', amount2x: '9 oz (260 g)', role: 'Flash Chill' },
      { name: 'Fresh serving ice cubes', amount1x: '1 cup (130 g)', amount2x: '2 cups (260 g)', role: 'Service' },
    ],
    steps: [
      {
        title: 'Weigh Ice in Server',
        instruction:
          'Place 130 g of clear crystal ice cubes directly into the glass pour-over carafe beneath a rinsed paper filter cone.',
        duration: '20 sec',
      },
      {
        title: 'Bloom & Pulse-Pour Hot',
        instruction:
          'Bloom 22 g of medium-fine coffee with 45 g of 204°F water for 40 seconds, then pour slowly in concentric circles to 210 g total hot water.',
        duration: '2 min 45 sec',
      },
      {
        title: 'Swirl & Strain Over Fresh Ice',
        instruction:
          'Swirl the carafe until the flash-chill ice completely melts, then pour into a tall highball packed with fresh crystal cubes.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Using 60% hot water and 40% carafe ice preserves delicate floral acids that cold-steeping can never extract.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 5,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 0,
      fiberG: 0,
      sugarsG: 0,
      addedSugarsG: 0,
      proteinG: 0,
      sodiumMg: 5,
      caffeineMg: 165,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Rotating washed East African single-origin micro-lots roasted light for floral aroma and vibrant stone-fruit clarity.',
    customizations: [
      'Add a splash of oat milk or sweet cream',
      'Sweeten lightly with raw cane or vanilla bean syrup',
      'Express a fresh lemon peel over the rim for extra lift',
    ],
  },

  'iced-oat-vanilla-latte': {
    inspiration:
      'Designed as the cleanest expression of a modern iced latte, freshly pulled espresso cascades in amber ribbons through chilled barista oat milk over crystal ice—effortlessly smooth, lightly sweet, and balanced from first sip to last.',
    tastingNotes: ['Caramelized Espresso', 'Creamy Chilled Oat', 'Soft Cereal Sweetness', 'Clean Finish'],
    bestWayToEnjoy:
      'Admire the cascading espresso marble for a moment, then give two brisk swirls with your straw so the chilled milk and hot crema chill evenly.',
    bestTimeOfDay: 'All-Day Café Staple',
    vessel: '16 oz Fluted Ribbed Glass',
    prepTime: '2.5 min',
    servingTemp: 'Iced · 38°F (3°C)',
    sensory: { sweetness: 2, brightness: 2, richness: 4, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Chilled oat latte balances the warm, flaky toasted-sesame pastry.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Subtle roasted espresso notes let delicate floral rose buttercream shine.',
      },
    ],
    ingredients: [
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Espresso' },
      { name: 'Chilled barista-grade oat milk', amount1x: '8.5 oz (255 ml)', amount2x: '17 oz (510 ml)', role: 'Milk' },
      { name: 'Optional light cane or vanilla syrup', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Optional Sweetener' },
      { name: 'Large clear crystal ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Pack Glass with Clear Ice',
        instruction:
          'Fill a 16 oz ribbed glass three-quarters full with dense crystal ice cubes to minimize rapid dilution.',
        duration: '15 sec',
      },
      {
        title: 'Pour Chilled Oat Milk',
        instruction:
          'Add optional light cane syrup and pour chilled barista oat milk over the ice, leaving 1.5 inches of headspace.',
        duration: '20 sec',
      },
      {
        title: 'Float Fresh Double Espresso',
        instruction:
          'Pull double espresso fresh and pour gently over the top ice cubes so deep amber ribbons cascade through the milk.',
        duration: '35 sec',
      },
    ],
    baristaTip:
      'Pouring espresso over chilled milk and ice—rather than ice onto hot espresso—prevents thermal shock and keeps the flavor round and sweet.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 145,
      totalFatG: 5,
      saturatedFatG: 0.5,
      carbsG: 22,
      fiberG: 2,
      sugarsG: 9,
      addedSugarsG: 4,
      proteinG: 3,
      sodiumMg: 115,
      caffeineMg: 125,
      allergens: 'Gluten-free oats (processed in facility that handles wheat). Vegan & dairy-free.',
    },
    sourcing:
      'Barista-grade North American oat milk, weekly-roasted house espresso, and triple-filtered crystal ice.',
    customizations: [
      'Order Unsweetened or add house Vanilla, Caramel, or Hazelnut syrup',
      'Choose whole milk, almond milk, or coconut milk',
      'Upgrade to a triple shot or add cold foam crown',
    ],
  },

  'cardamom-brown-sugar-latte': {
    inspiration:
      'Our flagship flavored latte pairs slow-simmered dark muscovado brown sugar with freshly cracked green cardamom pods—delivering warm molasses depth and bright citrus-spice perfume without cloying artificial syrups.',
    tastingNotes: ['Dark Muscovado Caramel', 'Crushed Green Cardamom', 'Velvety Espresso', 'Warm Spice'],
    bestWayToEnjoy:
      'Enjoy warm in a clear glass mug to savor the caramelized brown sugar aroma rising through the microfoam, or iced shaken for a frothy chilled version.',
    bestTimeOfDay: 'Cozy Morning or Afternoon Lift',
    vessel: '12 oz Footed Glass Café Mug',
    prepTime: '3.5 min',
    servingTemp: 'Hot · 140°F (60°C) or Iced',
    sensory: { sweetness: 4, brightness: 2, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm cardamom and molasses harmonize with nutty roasted black sesame.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Cardamom, rose, and pistachio form a beloved aromatic trio.',
      },
    ],
    ingredients: [
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Base' },
      { name: 'House dark muscovado cardamom syrup', amount1x: '0.65 oz (20 ml)', amount2x: '1.3 oz (40 ml)', role: 'Flavor Base' },
      { name: 'Organic whole milk (or barista oat milk)', amount1x: '8.5 oz (255 ml)', amount2x: '17 oz (510 ml)', role: 'Milk' },
      { name: 'Raw muscovado sugar & cracked cardamom dust', amount1x: '1/4 tsp', amount2x: '1/2 tsp', role: 'Crown' },
    ],
    steps: [
      {
        title: 'Infuse Muscovado Cardamom Base',
        instruction:
          'Measure house-simmered dark muscovado cardamom syrup into a warm footed glass mug.',
        duration: '15 sec',
      },
      {
        title: 'Pull Espresso & Stir',
        instruction:
          'Pull fresh double espresso directly over the spiced brown sugar and stir briefly to release cardamom oils.',
        duration: '35 sec',
      },
      {
        title: 'Pour Silky Milk & Crown',
        instruction:
          'Steam milk to glossy 140°F microfoam, pour gently into the glass, and finish the center with a light pinch of muscovado sugar crystals.',
        duration: '45 sec',
      },
    ],
    baristaTip:
      'Toast whole green cardamom pods in a dry pan for 60 seconds before steeping in brown sugar syrup for maximum aromatic warmth.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 225,
      totalFatG: 7,
      saturatedFatG: 4.5,
      carbsG: 31,
      fiberG: 0,
      sugarsG: 28,
      addedSugarsG: 17,
      proteinG: 8,
      sodiumMg: 115,
      caffeineMg: 125,
      allergens: 'Contains milk (dairy). Vegan option available with barista oat milk.',
    },
    sourcing:
      'Unrefined dark muscovado cane sugar, whole Guatemalan green cardamom pods, and house single-origin espresso.',
    customizations: [
      'Explore rotating flavored lattes: Toasted Hazelnut, Sea-Salt Caramel, or Rose Vanilla',
      'Order Half-Sweet or Iced Shaken',
      'Swap dairy for barista oat or almond milk',
    ],
  },

  'autumn-spiced-pumpkin-espresso': {
    inspiration:
      'Our signature seasonal coffee celebrates real culinary ingredients—slow-roasted heirloom pumpkin puree gently simmered with whole Ceylon cinnamon, star anise, ginger, and clove, balanced by crisp double espresso.',
    tastingNotes: ['Roasted Pumpkin', 'Ceylon Cinnamon', 'Star Anise & Clove', 'Velvety Espresso'],
    bestWayToEnjoy:
      'Sip warm from a wide speckled ceramic cup while the fragrant spice dusting lifts with every taste, or try iced with spiced cream foam.',
    bestTimeOfDay: 'Crisp Morning or Golden Afternoon',
    vessel: '12 oz Speckled Ceramic Cup & Saucer',
    prepTime: '3.5 min',
    servingTemp: 'Hot · 142°F (61°C) or Iced',
    sensory: { sweetness: 4, brightness: 2, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm autumn spice and buttery laminated croissant are an effortless match.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Nutty pistachio highlights the roasted squash and Ceylon cinnamon notes.',
      },
    ],
    ingredients: [
      { name: 'Double shot house single-origin espresso', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Base' },
      { name: 'House roasted pumpkin & whole-spice reduction', amount1x: '0.85 oz (25 ml)', amount2x: '1.7 oz (50 ml)', role: 'Seasonal Base' },
      { name: 'Organic whole milk (or barista oat milk)', amount1x: '8.5 oz (255 ml)', amount2x: '17 oz (510 ml)', role: 'Milk' },
      { name: 'Freshly grated nutmeg & Ceylon cinnamon dust', amount1x: '1/8 tsp', amount2x: '1/4 tsp', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Warm the Real Pumpkin Reduction',
        instruction:
          'Spoon real roasted pumpkin-spice reduction into a pre-warmed ceramic cup so its texture softens immediately.',
        duration: '20 sec',
      },
      {
        title: 'Whisk with Hot Espresso',
        instruction:
          'Pull fresh double espresso directly onto the pumpkin base and whisk briefly until silky and evenly suspended.',
        duration: '35 sec',
      },
      {
        title: 'Texture Milk & Dust with Spice',
        instruction:
          'Pour velvety microfoamed milk in a tulip pattern and finish with a fresh microplane dusting of Ceylon cinnamon and nutmeg.',
        duration: '45 sec',
      },
    ],
    baristaTip:
      'Simmering real roasted pumpkin with whole spices—rather than using orange-dyed syrup—gives a velvety mouthfeel and clean spiced finish.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 240,
      totalFatG: 7,
      saturatedFatG: 4.5,
      carbsG: 35,
      fiberG: 2,
      sugarsG: 27,
      addedSugarsG: 15,
      proteinG: 8,
      sodiumMg: 125,
      caffeineMg: 125,
      allergens: 'Contains milk (dairy). Vegan option available with barista oat milk.',
    },
    sourcing:
      'Organic sugar-pie pumpkin puree, true Sri Lankan Ceylon cinnamon, whole star anise, and house single-origin espresso.',
    customizations: [
      'Ask about our seasonal rotation: Spring Orange-Blossom, Summer Coconut Cold Brew, Winter Peppermint Mocha',
      'Swap dairy for barista oat milk',
      'Order Half-Sweet or Iced',
    ],
  },

  'citrus-tonic-espresso': {
    inspiration:
      'Inspired by Scandinavian coffee bars and botanical aperitivo culture, Citrus Tonic Espresso floats bright double espresso cleanly over chilled sparkling tonic water with expressed Valencia orange oil and fresh rosemary—effervescent, crisp, and 100% non-alcoholic.',
    tastingNotes: ['Bright Espresso', 'Sparkling Quinine Tonic', 'Valencia Orange Oil', 'Garden Rosemary'],
    bestWayToEnjoy:
      'Take your first sip gently through the layered crema and citrus aroma, then stir lightly to unite the bright espresso with sparkling botanical tonic.',
    bestTimeOfDay: 'Sunlit Midday or Zero-Proof Aperitivo Hour',
    vessel: '12 oz Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Sparkling citrus bitterness lifts sweet floral macarons cleanly.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Effervescent botanical tonic acts as a refreshing counterpoint to rich butter pastry.',
      },
    ],
    ingredients: [
      { name: 'Chilled botanical tonic water', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Sparkling Base' },
      { name: 'Double shot bright single-origin espresso (lightly chilled)', amount1x: '1.3 oz (38 g)', amount2x: '2.6 oz (76 g)', role: 'Float' },
      { name: 'Fresh Valencia orange peel twist', amount1x: '1 wide twist', amount2x: '2 wide twists', role: 'Aromatic Oil' },
      { name: 'Fresh garden rosemary sprig & clear ice', amount1x: '1 sprig + 1 cup ice', amount2x: '2 sprigs + 2 cups ice', role: 'Garnish & Chill' },
    ],
    steps: [
      {
        title: 'Build Chilled Tonic Base',
        instruction:
          'Fill a chilled crystal highball with large clear ice cubes and pour cold botanical tonic gently down the side to preserve effervescence.',
        duration: '25 sec',
      },
      {
        title: 'Pull & Temper Espresso',
        instruction:
          'Pull a bright double shot into a chilled metal spouted pitcher and swirl for 5 seconds so it floats cleanly without foaming over the tonic.',
        duration: '35 sec',
      },
      {
        title: 'Float & Express Citrus',
        instruction:
          'Slowly pour the espresso over the back of a bar spoon onto the top ice cube to create a razor-sharp two-tone layer. Express orange peel oils over the rim and tuck in fresh rosemary.',
        duration: '30 sec',
      },
    ],
    baristaTip:
      'Pouring espresso slowly over an ice cube—never straight into tonic—prevents carbonation eruption and locks in the striking two-tone presentation.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 70,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 17,
      fiberG: 0,
      sugarsG: 16,
      addedSugarsG: 16,
      proteinG: 0,
      sodiumMg: 20,
      caffeineMg: 125,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Small-batch cinchona botanical tonic sweetened with pure cane sugar, washed Ethiopian espresso, and organic California citrus & rosemary.',
    customizations: [
      'Swap orange peel for pink grapefruit or Meyer lemon twist',
      'Request low-sugar light botanical tonic',
      'Available in Swiss Water Process Decaf',
    ],
  },

  'copper-crema-cold-brew': {
    inspiration:
      'Inspired by the spice markets of the Eastern Mediterranean and slow third-wave cold extraction, Copper Crema Cold Brew pairs deep chocolatey Ethiopian single-origin beans with freshly cracked green cardamom—creating a velvety, aromatic cup with copper-toned warmth and zero bitterness.',
    tastingNotes: ['Dark Cocoa', 'Crushed Green Cardamom', 'Toasted Caramel', 'Silky Oat Finish'],
    bestWayToEnjoy:
      'Skip the straw on your first two sips so the cool, spiced oat microfoam glides over the chilled cold brew directly. Halfway through, gently swirl the glass to marble the remaining crema into the coffee.',
    bestTimeOfDay: 'Morning Ritual or Mid-Afternoon Lift',
    vessel: '16 oz Ribbed Crystal Highball',
    prepTime: '4 min (after 18-hr steep)',
    servingTemp: 'Chilled · 38°F (3°C)',
    sensory: { sweetness: 2, brightness: 2, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Toasted black sesame and cultured butter echo the roasted cocoa and cardamom spice.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Floral rosewater lifts the warm spice finish of the cold brew.',
      },
    ],
    ingredients: [
      { name: 'Single-origin Ethiopian cold brew concentrate', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Base' },
      { name: 'Filtered cold spring water', amount1x: '3 oz (90 ml)', amount2x: '6 oz (180 ml)', role: 'Dilution' },
      { name: 'Barista-grade oat milk (chilled)', amount1x: '2.5 oz (75 ml)', amount2x: '5 oz (150 ml)', role: 'Microfoam' },
      { name: 'Raw turbinado cardamom syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Sweetener' },
      { name: 'Freshly ground green cardamom pods', amount1x: '1/8 tsp', amount2x: '1/4 tsp', role: 'Garnish' },
      { name: 'Clear crystal ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Steep the Cold Brew Base',
        instruction:
          'Coarsely grind washed Ethiopian single-origin beans (1:7 coffee-to-water ratio) and steep in cold filtered water at 40°F for 18 hours, then double-filter through paper for a clean, syrupy concentrate.',
        duration: '18 hrs ahead',
      },
      {
        title: 'Build Over Crystal Ice',
        instruction:
          'Fill a chilled ribbed highball glass with clear ice cubes. Pour in the filtered water followed by the cold brew concentrate and give one gentle vertical stir.',
        duration: '30 sec',
      },
      {
        title: 'Whip the Cardamom Oat Crema',
        instruction:
          'Combine chilled barista oat milk and raw turbinado cardamom syrup in a cold frothing pitcher. Aerate for 25–30 seconds until glossy, pourable microfoam forms with fine bubbles.',
        duration: '45 sec',
      },
      {
        title: 'Float & Dust',
        instruction:
          'Slowly pour the cardamom oat crema over the back of a bar spoon so it forms a distinct 1-inch crown. Finish with a light dusting of freshly ground green cardamom and turbinado crystals.',
        duration: '30 sec',
      },
    ],
    baristaTip:
      'Crack whole green cardamom pods right before service—pre-ground cardamom loses its bright eucalyptus top notes within hours.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 115,
      totalFatG: 3.5,
      saturatedFatG: 0.5,
      carbsG: 18,
      fiberG: 1,
      sugarsG: 11,
      addedSugarsG: 9,
      proteinG: 2,
      sodiumMg: 65,
      caffeineMg: 195,
      allergens: 'Gluten-free oats (processed in facility that handles wheat). Vegan & nut-free.',
    },
    sourcing:
      'Small-lot washed Ethiopian Yirgacheffe roasted light-medium in weekly batches; organic Guatemalan green cardamom pods; unrefined cane turbinado.',
    customizations: [
      'Adjust sweetness (Unsweetened, Half-Sweet, House Standard)',
      'Swap oat foam for almond or coconut crema',
      'Light ice or double-strength concentrate pour',
    ],
  },

  'honey-lavender-flat-white': {
    inspiration:
      'Crafted as an antidote to rushed morning coffee, our Honey Lavender Flat White marries Pacific Northwest culinary lavender fields with raw coastal wildflower honey and a syrupy double ristretto—soothing, floral, and unmistakably coffee-forward.',
    tastingNotes: ['Velvety Espresso', 'Wildflower Honey', 'Soft Floral Lavender', 'Sweet Cream'],
    bestWayToEnjoy:
      'Sip slowly while warm (around 135°F) so the floral lavender steam rises with each taste. Give the ceramic cup a gentle swirl before your final sips to gather the lingering wildflower honey at the base.',
    bestTimeOfDay: 'Unrushed Morning or Cozy Afternoon',
    vessel: '12 oz Hand-Thrown Ceramic Cup & Saucer',
    prepTime: '3 min',
    servingTemp: 'Hot · 138°F (59°C) or Iced',
    sensory: { sweetness: 3, brightness: 2, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Botanical rose and nutty pistachio harmonize with wildflower honey and lavender.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm flaky pastry balances the silky steamed milk and espresso crema.',
      },
    ],
    ingredients: [
      { name: 'Double ristretto espresso (house blend)', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Base' },
      { name: 'Whole organic pasture-raised milk', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Body' },
      { name: 'Raw local wildflower honey', amount1x: '1 tbsp (15 ml)', amount2x: '2 tbsp (30 ml)', role: 'Sweetener' },
      { name: 'House culinary lavender infusion', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Botanical' },
      { name: 'Organic dried culinary lavender buds', amount1x: '1 small pinch', amount2x: '2 small pinches', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Infuse the Cup',
        instruction:
          'Warm a 12 oz stoneware cup with hot water, empty it, and add the raw wildflower honey and house culinary lavender infusion to the bottom.',
        duration: '20 sec',
      },
      {
        title: 'Pull a Syrupy Double Ristretto',
        instruction:
          'Extract 18 g of finely ground espresso at 200°F for 28 seconds to yield 45 ml of rich ristretto directly over the honey and lavender. Swirl gently to dissolve the honey completely.',
        duration: '35 sec',
      },
      {
        title: 'Texture Velvety Microfoam',
        instruction:
          'Steam chilled whole milk to 135–140°F with minimal aeration (about 20% volume expansion) to achieve wet-paint microfoam ideal for a traditional flat white.',
        duration: '45 sec',
      },
      {
        title: 'Pour Rosetta & Garnish',
        instruction:
          'Pour the textured milk from a low height to integrate into the crema, finishing with a delicate rosetta and a whisper of culinary lavender buds along one edge.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Never overheat the milk past 145°F—keeping it at 138°F preserves natural milk sweetness and prevents the lavender aromatics from turning soapy.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 210,
      totalFatG: 8,
      saturatedFatG: 5,
      carbsG: 26,
      fiberG: 0,
      sugarsG: 24,
      addedSugarsG: 14,
      proteinG: 8,
      sodiumMg: 105,
      caffeineMg: 130,
      allergens: 'Contains Dairy. Naturally gluten-free.',
    },
    sourcing:
      'Fair-trade Colombian & Guatemalan espresso roast; Sequim Valley organic Lavandula angustifolia; raw unfiltered California wildflower honey.',
    customizations: [
      'Available hot or poured over ice',
      'Swap dairy milk for oat, almond, or macadamia milk',
      'Half-caf or Swiss Water decaf ristretto available',
    ],
  },

  'velvet-oat-matcha': {
    inspiration:
      'Rooted in Kyoto tea ceremony yet designed for modern daily rhythm, Velvet Oat Matcha highlights shade-grown first-harvest Uji tencha stone-milled to a vivid jade powder—whisked by hand so its sweet umami shines cleanly over creamy oat milk.',
    tastingNotes: ['Fresh Shade-Grown Umami', 'Sweet Cream Oat', 'Madagascar Vanilla', 'Crisp Grassy Finish'],
    bestWayToEnjoy:
      'Admire the emerald cascade for a moment, then give 3–4 slow swirls with the glass straw so the whisked matcha ribbon blends evenly into the chilled vanilla oat milk.',
    bestTimeOfDay: 'Calm Focus · Morning or Early Afternoon',
    vessel: '16 oz Clear Glass Tumbler with Amber Glass Straw',
    prepTime: '4 min',
    servingTemp: 'Iced · 40°F (4°C) or Hot · 145°F',
    sensory: { sweetness: 2, brightness: 3, richness: 4, aroma: 4 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Roasted pistachio complements matcha’s natural nutty sweetness.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Double-down on ceremonial Uji green tea and toasted sesame depth.',
      },
    ],
    ingredients: [
      { name: 'First-harvest Uji ceremonial matcha powder', amount1x: '1.5 tsp (3 g)', amount2x: '3 tsp (6 g)', role: 'Tea' },
      { name: 'Filtered hot water at 172°F (78°C)', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Whisking' },
      { name: 'Chilled barista oat milk', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Base' },
      { name: 'House Madagascar vanilla bean syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Sweetener' },
      { name: 'Crystal ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Sift the Matcha',
        instruction:
          'Pass 3 g of vibrant Uji ceremonial matcha through a fine mesh strainer into a warmed ceramic chawan (bowl) to eliminate every clump.',
        duration: '20 sec',
      },
      {
        title: 'Hand-Whisk with Bamboo Chasen',
        instruction:
          'Pour 60 ml of 172°F water over the sifted matcha. Using a soaked bamboo chasen, whisk briskly in a "W" motion for 30–40 seconds until a dense, jade microfoam crown forms.',
        duration: '45 sec',
      },
      {
        title: 'Prepare the Vanilla Oat Base',
        instruction:
          'In a 16 oz glass, stir the Madagascar vanilla bean syrup into chilled barista oat milk and fill three-quarters full with clear crystal ice.',
        duration: '25 sec',
      },
      {
        title: 'Layer the Emerald Crown',
        instruction:
          'Pour the freshly whisked matcha slowly over the top ice cubes so it forms dramatic jade ribbons cascading through the creamy oat milk.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Never use boiling water on ceremonial matcha—water above 176°F scorches delicate L-theanine amino acids and draws out bitterness.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 165,
      totalFatG: 5,
      saturatedFatG: 0.5,
      carbsG: 26,
      fiberG: 2,
      sugarsG: 14,
      addedSugarsG: 9,
      proteinG: 3.5,
      sodiumMg: 95,
      caffeineMg: 95,
      allergens: 'Oats (gluten-free certified). 100% vegan, dairy-free, and soy-free.',
    },
    sourcing:
      'Single-cultivar Samidori & Okumidori first-harvest matcha from Uji, Kyoto Prefecture; whole Madagascar Bourbon vanilla pods steeped in raw cane syrup.',
    customizations: [
      'Serve unsweetened for pure ceremonial umami',
      'Add an extra 1.5 g matcha shot for deeper intensity',
      'Available hot or iced with oat, almond, or whole milk',
    ],
  },

  'yuzu-blossom-green-tea': {
    inspiration:
      'Inspired by early-summer citrus groves in Kochi, Japan, Yuzu Blossom Green Tea lifts crisp cold-brewed sencha with aromatic yuzu juice and juicy white peach—delivering sparkling clarity without heaviness.',
    tastingNotes: ['Fragrant Yuzu Zest', 'Juicy White Peach', 'Clean Sencha', 'Cooling Garden Mint'],
    bestWayToEnjoy:
      'Stir briskly from the bottom up before your first sip to unite the dense yuzu-peach nectar with the crisp emerald sencha float, pressing the mint leaf gently to release its oils.',
    bestTimeOfDay: 'Warm Afternoon Reset',
    vessel: '16 oz Tall Fluted Glass',
    prepTime: '3 min (after 12-hr cold brew)',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 1, aroma: 4 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Bright yuzu acidity cuts cleanly through rich almond-meringue buttercream.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Sencha and citrus refresh the palate alongside buttery flaky layers.',
      },
    ],
    ingredients: [
      { name: 'Cold-brewed Japanese sencha green tea', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Tea Base' },
      { name: 'Pure Japanese yuzu citrus juice', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Citrus' },
      { name: 'White peach nectar', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Fruit' },
      { name: 'Light organic cane syrup', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Balance' },
      { name: 'Fresh yuzu or lemon wheel + mint sprig', amount1x: '1 wheel & 1 sprig', amount2x: '2 wheels & 2 sprigs', role: 'Garnish' },
      { name: 'Clear ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Cold-Steep the Sencha',
        instruction:
          'Steep 12 g of whole-leaf Japanese sencha per liter of cold spring water for 12 hours refrigerated; strain cleanly for a sweet, zero-astringency emerald tea.',
        duration: '12 hrs ahead',
      },
      {
        title: 'Build the Citrus-Peach Layer',
        instruction:
          'Pour white peach nectar, pure Japanese yuzu juice, and a touch of organic cane syrup into the bottom of a tall fluted glass and stir gently.',
        duration: '20 sec',
      },
      {
        title: 'Pack with Crystal Ice',
        instruction:
          'Fill the glass nearly to the rim with clear ice cubes to create a thermal barrier that supports clean visual layering.',
        duration: '15 sec',
      },
      {
        title: 'Float the Sencha & Garnish',
        instruction:
          'Slowly pour the cold-brewed sencha over the top ice cubes so it hovers as a glowing green layer. Clap a fresh mint sprig between your palms and tuck beside a citrus wheel.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Always slap the mint sprig gently before garnishing—bruising it releases aromatic menthol oils without tearing the leaves.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 70,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 17,
      fiberG: 0.5,
      sugarsG: 14,
      addedSugarsG: 5,
      proteinG: 0.5,
      sodiumMg: 10,
      caffeineMg: 45,
      allergens: 'Free of top 9 allergens. 100% vegan, gluten-free, and low sugar.',
    },
    sourcing:
      'Shizuoka spring-harvested sencha; cold-pressed Kochi Prefecture yuzu juice; orchard-ripened California white peach puree.',
    customizations: [
      'Make it sparkling with a splash of mineral soda',
      'Zero added sugar option available',
      'Add lychee popping pearls for playful texture',
    ],
  },

  'brown-sugar-tiger-boba': {
    inspiration:
      'A refined homage to Taipei night-market boba craft: we simmer cassava tapioca pearls in mineral-rich Okinawa kokuto black sugar until deeply caramelized, then swirl them with slow-roasted oolong milk tea and a lightly torched cream cap.',
    tastingNotes: ['Okinawa Molasses', 'Roasted Oolong Tea', 'Chewy Warm Pearls', 'Crème Brûlée Cap'],
    bestWayToEnjoy:
      'Enjoy right away while the warm brown sugar pearls contrast against the chilled milk tea—give the glass 3 gentle turns with the wide boba straw before sipping so every draw mixes pearl, tea, and torched cream.',
    bestTimeOfDay: 'Indulgent Afternoon Treat',
    vessel: '16 oz Clear Boba Glass with Wide Copper Straw',
    prepTime: '5 min (pearls simmered fresh hourly)',
    servingTemp: 'Iced with Warm Pearls · 45°F',
    sensory: { sweetness: 4, brightness: 1, richness: 5, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Earthy matcha and nutty sesame balance the rich caramelized brown sugar.',
      },
      {
        itemId: 'copper-crema-cold-brew',
        name: 'Copper Crema Cold Brew',
        reason: 'For sharing—contrast bitter-spiced cold brew against sweet roasted oolong.',
      },
    ],
    ingredients: [
      { name: 'Warm Okinawa brown sugar tapioca pearls', amount1x: '1/3 cup (75 g)', amount2x: '2/3 cup (150 g)', role: 'Pearls' },
      { name: 'Okinawa kokuto brown sugar reduction', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Tiger Swirl' },
      { name: 'Strong roasted Dong Ding oolong tea (chilled)', amount1x: '4.5 oz (135 ml)', amount2x: '9 oz (270 ml)', role: 'Tea Base' },
      { name: 'Whole organic milk (or barista oat milk)', amount1x: '4.5 oz (135 ml)', amount2x: '9 oz (270 ml)', role: 'Creaminess' },
      { name: 'Salted vanilla mascarpone cream cap', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Crown' },
      { name: 'Raw brown sugar dusting (torched)', amount1x: '1/2 tsp', amount2x: '1 tsp', role: 'Finish' },
    ],
    steps: [
      {
        title: 'Simmer & Glaze the Pearls',
        instruction:
          'Boil fresh black tapioca pearls for 25 minutes, rest covered for 20 minutes, then transfer to a warm Okinawa kokuto brown sugar reduction until glossy and tender-chewy.',
        duration: 'Fresh hourly',
      },
      {
        title: 'Create the Tiger Stripes',
        instruction:
          'Spoon the warm glazed pearls into the base of a chilled glass. Tilt and rotate the glass so thick amber brown sugar ribbons coat the interior walls.',
        duration: '25 sec',
      },
      {
        title: 'Pour Roasted Oolong & Milk',
        instruction:
          'Add ice cubes over the warm pearls, pour in chilled roasted Dong Ding oolong tea, and top with cold whole milk.',
        duration: '25 sec',
      },
      {
        title: 'Crown & Torch',
        instruction:
          'Spoon a velvety layer of lightly salted vanilla cream foam across the top, dust with raw brown sugar, and briefly kiss with a culinary torch for a crisp brûlée aroma.',
        duration: '30 sec',
      },
    ],
    baristaTip:
      'Tapioca pearls are at peak bounce within 2 hours of simmering—never refrigerate cooked pearls or their centers will firm up.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 365,
      totalFatG: 11,
      saturatedFatG: 6.5,
      carbsG: 61,
      fiberG: 0.5,
      sugarsG: 34,
      addedSugarsG: 26,
      proteinG: 6,
      sodiumMg: 145,
      caffeineMg: 75,
      allergens: 'Contains Dairy. Naturally gluten-free.',
    },
    sourcing:
      'Charcoal-roasted Taiwanese Dong Ding oolong; authentic mineral-rich Okinawa kokuto cane sugar; additive-free cassava tapioca pearls.',
    customizations: [
      'Choose sweetness level: 50%, 75%, or 100% House Standard',
      'Swap dairy & cream cap for 100% vegan oat milk & coconut crema',
      'Extra scoop of warm pearls available',
    ],
  },

  'lychee-rose-popping-boba': {
    inspiration:
      'Designed as a jewel-toned floral refresher, Lychee Rose Popping Boba pairs fragrant jasmine-scented green tea with succulent white lychee puree and delicate popping pearls that burst with crisp fruit nectar on the palate.',
    tastingNotes: ['Sweet White Lychee', 'Fragrant Jasmine Blossom', 'Damascus Rose Mist', 'Juicy Popping Finish'],
    bestWayToEnjoy:
      'Draw slowly from the bottom through the wide straw so every sip pairs floral jasmine tea with a burst of cool lychee popping pearls.',
    bestTimeOfDay: 'Bright Afternoon Pick-Me-Up',
    vessel: '16 oz Stemless Boba Glass with Wide Brass Straw',
    prepTime: '3 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Mirrors the Damascus rosewater mist for a fragrant afternoon pairing.',
      },
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'A tropical table pairing full of vibrant stone-fruit brightness.',
      },
    ],
    ingredients: [
      { name: 'Chilled jasmine dragon pearl green tea', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Tea Base' },
      { name: 'White lychee fruit puree', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Fruit Layer' },
      { name: 'Lychee juice popping boba pearls', amount1x: '3 tbsp (45 g)', amount2x: '6 tbsp (90 g)', role: 'Texture' },
      { name: 'Organic Damascus rosewater', amount1x: '1/2 tsp (2.5 ml)', amount2x: '1 tsp (5 ml)', role: 'Aromatic' },
      { name: 'Fresh lemon juice', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Lift' },
      { name: 'Edible pink rose petals', amount1x: '4–5 petals', amount2x: '8–10 petals', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Layer Lychee Puree & Pearls',
        instruction:
          'Spoon the white lychee puree into the base of a chilled glass and gently layer the drained lychee popping boba pearls on top.',
        duration: '20 sec',
      },
      {
        title: 'Shake the Jasmine Rose Tea',
        instruction:
          'Combine chilled jasmine green tea, organic Damascus rosewater, and a bright squeeze of lemon juice in a cocktail shaker with ice; shake briskly for 10 seconds until lightly frothy.',
        duration: '30 sec',
      },
      {
        title: 'Strain & Float',
        instruction:
          'Add crystal ice cubes over the pearls and strain the chilled blush-tinted jasmine tea gently down the side of the glass to preserve distinct layers.',
        duration: '20 sec',
      },
      {
        title: 'Mist & Petal Finish',
        instruction:
          'Float 4–5 fresh organic pink rose petals across the surface and finish with a fine mist of Damascus rosewater.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Use just a whisper of true steam-distilled rosewater—too much overpowers the delicate floral sweetness of fresh lychee.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 145,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 36,
      fiberG: 1,
      sugarsG: 29,
      addedSugarsG: 14,
      proteinG: 0.5,
      sodiumMg: 25,
      caffeineMg: 38,
      allergens: 'Free of top 9 allergens. 100% vegan, dairy-free, and gluten-free.',
    },
    sourcing:
      'Fujian hand-rolled jasmine green tea; whole peeled Taiwanese lychee puree; steam-distilled organic Bulgarian Rosa damascena water.',
    customizations: [
      'Adjust sweetness (50% Light Sweet or Standard)',
      'Substitute caffeine-free hibiscus tea base on request',
      'Swap popping pearls for crystal agar boba',
    ],
  },

  'orchard-berry-kombucha': {
    inspiration:
      'Brewed in small glass vessels right for peak effervescence, Orchard Berry Kombucha celebrates late-summer bramble fruit—combining bright fermented Assam tea with crushed blackberries, tart raspberries, and snappy cold-pressed ginger.',
    tastingNotes: ['Crushed Blackberry', 'Tart Raspberry', 'Zesty Ginger Root', 'Crisp Natural Sparkle'],
    bestWayToEnjoy:
      'Serve icy cold with no straw needed—let the natural fermentation bubbles lift the crushed berry and fresh mint aroma on every sip.',
    bestTimeOfDay: 'Midday Refreshment or Post-Lunch Digestif',
    vessel: '16 oz Cut Crystal Tumbler',
    prepTime: '2 min (14-day live fermentation)',
    servingTemp: 'Chilled · 37°F (3°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 2, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Lively fermented acidity cuts beautifully through rich laminated pastry.',
      },
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'Crisp berry fizz pairs well beside creamy tropical smoothies for the table.',
      },
    ],
    ingredients: [
      { name: 'Small-batch raw black-tea kombucha', amount1x: '11 oz (330 ml)', amount2x: '22 oz (660 ml)', role: 'Fermented Base' },
      { name: 'Crushed organic blackberry & raspberry puree', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Orchard Fruit' },
      { name: 'Cold-pressed fresh ginger juice', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Spice Zing' },
      { name: 'Fresh blackberries & raspberries', amount1x: '4 berries', amount2x: '8 berries', role: 'Garnish' },
      { name: 'Fresh garden mint sprig', amount1x: '1 sprig', amount2x: '2 sprigs', role: 'Aromatic' },
      { name: 'Crystal ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Primary & Secondary Fermentation',
        instruction:
          'Ferment organic Assam black tea with live SCOBY culture for 10 days, then bottle-condition 4 days with crushed blackberries, tart raspberries, and fresh ginger root until naturally sparkling.',
        duration: '14 days ahead',
      },
      {
        title: 'Chill & Prep the Crystal Glass',
        instruction:
          'Fill a heavy cut-crystal glass with clear ice cubes and nestle a vibrant mint leaf and fresh blackberries between the ice.',
        duration: '20 sec',
      },
      {
        title: 'Gentle Pour to Preserve Bubbles',
        instruction:
          'Tilt the glass at 45 degrees and pour the chilled raw kombucha slowly down the inside wall so the natural carbonation stays lively and crisp.',
        duration: '25 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Crown with a fresh raspberry, blackberry, and lightly slapped mint sprig; serve with a long tasting spoon for the berries.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Never shake raw kombucha—gently invert once if natural sediment settles, then pour slowly along the glass wall to lock in fine champagne-like sparkle.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 65,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 15,
      fiberG: 1,
      sugarsG: 11,
      addedSugarsG: 4,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 15,
      allergens: 'Free of top 9 allergens. Raw unpasteurized live probiotic cultures (<0.5% trace natural fermentation).',
    },
    sourcing:
      'Organic single-estate Assam tea; Pacific Northwest Marion blackberries & Willamette raspberries; Peruvian organic ginger root.',
    customizations: [
      'Light ice or neat (chilled without ice)',
      'Add an extra splash of cold-pressed ginger for fiery kick',
    ],
  },

  'meyer-lemon-thyme-booch': {
    inspiration:
      'Inspired by sunlit Mediterranean herb gardens, Meyer Lemon & Thyme Booch pairs floral, low-acidity green-tea kombucha with sweeter Meyer lemon juice and fragrant lemon-thyme—dry, bright, and endlessly refreshing.',
    tastingNotes: ['Sweet Meyer Lemon', 'Savory Garden Thyme', 'Crisp Green Tea', 'Dry Sparkling Finish'],
    bestWayToEnjoy:
      'Pause to breathe in the garden thyme bouquet before your first sip; enjoy chilled over clear ice as a crisp, dry alternative to sparkling wine.',
    bestTimeOfDay: 'Midday Clarity or Early Evening Aperitif',
    vessel: '16 oz Cut Crystal Tumbler on Ceramic Coaster',
    prepTime: '2 min (12-day live fermentation)',
    servingTemp: 'Chilled · 37°F (3°C)',
    sensory: { sweetness: 1, brightness: 5, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Dry herbal citrus contrasts delightfully with floral almond meringue.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Savory garden thyme elevates buttery laminated pastry.',
      },
    ],
    ingredients: [
      { name: 'Small-batch green-tea kombucha', amount1x: '11 oz (330 ml)', amount2x: '22 oz (660 ml)', role: 'Fermented Base' },
      { name: 'Cold-pressed Meyer lemon juice', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Citrus' },
      { name: 'Raw blue agave nectar', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Balance' },
      { name: 'Fresh Meyer lemon wheel', amount1x: '2 thin slices', amount2x: '4 thin slices', role: 'Garnish' },
      { name: 'Fresh garden thyme sprigs', amount1x: '2 sprigs', amount2x: '4 sprigs', role: 'Herb Aromatic' },
      { name: 'Crystal ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Infuse Green-Tea Kombucha',
        instruction:
          'Brew organic sencha green-tea kombucha for 9 days, then cold-infuse for 3 days with fresh Meyer lemon zest and garden thyme stems for crisp floral effervescence.',
        duration: '12 days ahead',
      },
      {
        title: 'Press Citrus & Ice',
        instruction:
          'Tuck two thin Meyer lemon slices against the interior wall of a chilled crystal glass and pack gently with clear ice.',
        duration: '20 sec',
      },
      {
        title: 'Pour Slowly & Balance',
        instruction:
          'Drizzle raw blue agave and cold-pressed Meyer lemon juice over the ice, then slowly pour the sparkling green-tea kombucha down the glass side.',
        duration: '25 sec',
      },
      {
        title: 'Crown with Fresh Thyme',
        instruction:
          'Lightly roll two fresh thyme sprigs between your fingers to awaken their essential oils and tuck beside the lemon wheel.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Meyer lemons are a natural cross between lemon and mandarin orange—their softer acidity lets delicate green-tea notes and savory thyme shine.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 55,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 13,
      fiberG: 0,
      sugarsG: 9,
      addedSugarsG: 4,
      proteinG: 0,
      sodiumMg: 5,
      caffeineMg: 12,
      allergens: 'Free of top 9 allergens. Vegan, gluten-free, live probiotic cultures.',
    },
    sourcing:
      'California orchard Meyer lemons; organic sencha green tea; locally grown garden thyme; organic Jalisco blue agave.',
    customizations: [
      'Serve without agave for an ultra-dry zero-added-sugar pour',
      'Served chilled over ice or neat',
    ],
  },

  'golden-mango-passionfruit': {
    inspiration:
      'Inspired by sun-drenched coastal mornings, Golden Mango & Passionfruit blends honey-sweet Alphonso mango with tart passionfruit seeds, silky coconut cream, and a bright whisper of fresh turmeric root and lime.',
    tastingNotes: ['Alphonso Mango', 'Tart Passionfruit', 'Velvety Coconut', 'Fresh Turmeric & Lime'],
    bestWayToEnjoy:
      'Sip immediately while thick, cold, and velvety—squeeze a quick drop of fresh lime across the top if you love extra tropical zing.',
    bestTimeOfDay: 'Energizing Breakfast or Post-Walk Refresh',
    vessel: '16 oz Fluted Smoothie Glass with Stainless Straw',
    prepTime: '3 min',
    servingTemp: 'Blended Frosty · 32°F (0°C)',
    sensory: { sweetness: 4, brightness: 4, richness: 4, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm toasted pastry turns this vibrant fruit blend into a complete breakfast.',
      },
      {
        itemId: 'yuzu-blossom-green-tea',
        name: 'Yuzu Blossom Green Tea',
        reason: 'Light tea keeps the palate crisp if sharing tropical treats.',
      },
    ],
    ingredients: [
      { name: 'Ripe frozen Alphonso mango chunks', amount1x: '1.25 cups (190 g)', amount2x: '2.5 cups (380 g)', role: 'Body' },
      { name: 'Fresh passionfruit pulp (with seeds)', amount1x: '2 tbsp (30 ml)', amount2x: '4 tbsp (60 ml)', role: 'Tartness' },
      { name: 'Organic coconut milk & cream', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Velvet Base' },
      { name: 'Freshly grated turmeric root', amount1x: '1/4 tsp', amount2x: '1/2 tsp', role: 'Golden Glow' },
      { name: 'Freshly squeezed lime juice + zest', amount1x: '1/2 lime (15 ml)', amount2x: '1 lime (30 ml)', role: 'Bright Finish' },
      { name: 'Fresh mango fan & mint sprig', amount1x: '2 slices & 1 sprig', amount2x: '4 slices & 2 sprigs', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Layer Liquid First',
        instruction:
          'Pour chilled organic coconut milk, fresh lime juice, and half the passionfruit pulp into a high-powered blender pitcher first so the blades catch smoothly.',
        duration: '20 sec',
      },
      {
        title: 'Add Mango & Fresh Turmeric',
        instruction:
          'Add frozen Alphonso mango chunks and freshly grated turmeric root (plus a microscopic pinch of lime zest to brighten the aromatics).',
        duration: '20 sec',
      },
      {
        title: 'High-Speed Velvet Blend',
        instruction:
          'Blend on low for 10 seconds to break down fruit, then ramp to high speed for 40 seconds until completely glossy, thick, and ribbon-smooth.',
        duration: '50 sec',
      },
      {
        title: 'Pour & Crown',
        instruction:
          'Pour into a chilled fluted glass, spoon the remaining passionfruit pulp on top, and garnish with fresh sliced mango and a bright mint crown.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Use frozen ripe Alphonso mango instead of ice—you get intense tropical sweetness and gelato-like velvet body with zero watery dilution.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 275,
      totalFatG: 9,
      saturatedFatG: 7.5,
      carbsG: 46,
      fiberG: 5,
      sugarsG: 36,
      addedSugarsG: 0,
      proteinG: 3,
      sodiumMg: 25,
      caffeineMg: 0,
      allergens: 'Contains Tree Nut (Coconut). 100% vegan, dairy-free, gluten-free, and zero added sugar.',
    },
    sourcing:
      'Sun-ripened Alphonso mangoes harvested at peak Brix; organic Sri Lankan coconut cream; fresh Hawaiian turmeric root.',
    customizations: [
      'Add plant-based vanilla protein (+15 g protein)',
      'Swap coconut milk for coconut water for a lighter texture',
      'Optional chia seed or hemp heart boost',
    ],
  },

  'wild-berry-hibiscus-cloud': {
    inspiration:
      'Built like an edible botanical sunset, Wild Berry & Hibiscus Cloud blends antioxidant-rich wild blueberries and ripe strawberries with cold-steeped hibiscus tea, swirled into tangy whipped Greek yogurt for a lush ruby finish.',
    tastingNotes: ['Wild Blueberry', 'Sun-Ripened Strawberry', 'Tart Hibiscus Petal', 'Tangy Yogurt Cloud'],
    bestWayToEnjoy:
      'Enjoy with a wide straw or tasting spoon—alternate between the bright ruby berry blend and the cool whipped yogurt ribbon along the glass.',
    bestTimeOfDay: 'Morning Fuel or Afternoon Nourishment',
    vessel: '16 oz Fluted Smoothie Glass with Stainless Straw',
    prepTime: '3 min',
    servingTemp: 'Blended Frosty · 32°F (0°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 4, aroma: 3 },
    pairings: [
      {
        itemId: 'honey-lavender-flat-white',
        name: 'Honey Lavender Flat White',
        reason: 'Pair cool berry brightness with a warm floral espresso cup.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Hibiscus and rose share delicate floral undertones.',
      },
    ],
    ingredients: [
      { name: 'Organic frozen wild blueberries', amount1x: '3/4 cup (110 g)', amount2x: '1.5 cups (220 g)', role: 'Berries' },
      { name: 'Organic frozen strawberries', amount1x: '1/2 cup (75 g)', amount2x: '1 cup (150 g)', role: 'Berries' },
      { name: 'Ripe banana (frozen slices)', amount1x: '1/2 medium (60 g)', amount2x: '1 medium (120 g)', role: 'Creaminess' },
      { name: 'Chilled steeped hibiscus flower tea', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Botanical Base' },
      { name: 'Thick whole-milk Greek yogurt (whipped)', amount1x: '3 tbsp (45 g)', amount2x: '6 tbsp (90 g)', role: 'Cloud Swirl' },
      { name: 'Fresh blackberries, raspberries & blueberries', amount1x: '5–6 berries', amount2x: '10–12 berries', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Brew Chilled Hibiscus Tea',
        instruction:
          'Steep dried organic hibiscus calyces in hot water for 10 minutes, strain, and chill completely to 38°F for a vibrant crimson floral liquid base.',
        duration: 'Chilled ahead',
      },
      {
        title: 'Swirl the Yogurt Cloud',
        instruction:
          'Whip cold Greek yogurt lightly until airy, then paint decorative clouds along the interior wall of a chilled fluted glass with the back of a spoon.',
        duration: '20 sec',
      },
      {
        title: 'Blend the Wild Berries',
        instruction:
          'Combine chilled hibiscus tea, wild blueberries, strawberries, and frozen banana in a high-speed blender. Blend 45 seconds until deep magenta and silky smooth.',
        duration: '45 sec',
      },
      {
        title: 'Pour & Top with Fresh Fruit',
        instruction:
          'Pour the berry-hibiscus smoothie gently into the yogurt-swirled glass and crown with fresh blackberries, raspberries, and blueberries.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Wild Maine blueberries have twice the anthocyanin intensity of cultivated berries, giving this drink its jewel-like magenta hue naturally.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 245,
      totalFatG: 3.5,
      saturatedFatG: 2,
      carbsG: 46,
      fiberG: 6.5,
      sugarsG: 31,
      addedSugarsG: 0,
      proteinG: 9,
      sodiumMg: 45,
      caffeineMg: 0,
      allergens: 'Contains Dairy (Greek yogurt). Naturally gluten-free and zero added sugar.',
    },
    sourcing:
      'Wild lowbush Maine blueberries; organic California coastal strawberries; whole dried Egyptian hibiscus sabdariffa petals; grass-fed Greek yogurt.',
    customizations: [
      'Make 100% vegan by swapping Greek yogurt for whipped coconut yogurt',
      'Skip banana and double strawberries for lower natural sugar',
      'Add organic flax or chia boost',
    ],
  },

  'garden-rose-cardamom-mist': {
    inspiration:
      'Inspired by Persian courtyard gardens at dusk, Garden Rose & Cardamom Mist weaves fragrant Damascus rosewater and cracked green cardamom into color-shifting butterfly pea flower tea and crisp spring effervescence.',
    tastingNotes: ['Damascus Rose Petal', 'Warm Green Cardamom', 'Botanical Hibiscus', 'Crisp Mineral Sparkle'],
    bestWayToEnjoy:
      'Give the glass a light stir to mingle the botanical cordial with the sparkling spring water, then sip slowly while breathing in the rose and herb bouquet.',
    bestTimeOfDay: 'Calm Afternoon or Zero-Proof Evening',
    vessel: '16 oz Cut Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 3, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Our signature floral pairing—Damascus rose meets crushed Bronte pistachio.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Aromatic cardamom bridges earthy matcha and crisp floral bubbles.',
      },
    ],
    ingredients: [
      { name: 'Chilled butterfly pea & hibiscus petal infusion', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Botanical Base' },
      { name: 'Sparkling mineral spring water', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Effervescence' },
      { name: 'House cardamom-rose botanical cordial', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Flavor Heart' },
      { name: 'Fresh lemon juice', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Color Shift & Lift' },
      { name: 'Dried organic rose petals & rosemary sprig', amount1x: '1 tsp petals & 1 sprig', amount2x: '2 tsp petals & 2 sprigs', role: 'Garnish' },
      { name: 'Crystal ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Infuse the Botanical Tea',
        instruction:
          'Steep dried butterfly pea flowers and crimson hibiscus petals in 195°F water for 6 minutes, strain through fine linen, and chill thoroughly.',
        duration: 'Chilled ahead',
      },
      {
        title: 'Measure Cordial & Ice',
        instruction:
          'Pour house cardamom-rose cordial into a cut-crystal highball glass and fill generously with clear crystal ice.',
        duration: '20 sec',
      },
      {
        title: 'Add Sparkling Water & Tea Float',
        instruction:
          'Pour chilled sparkling spring water over the ice, then float the chilled botanical tea and a bright drop of lemon juice to watch the violet-ruby shimmer bloom.',
        duration: '30 sec',
      },
      {
        title: 'Botanical Garnish',
        instruction:
          'Crown with a fresh rosemary sprig and a scatter of organic dried rose petals.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Watch the magic when citrus hits butterfly pea tea—the pH drop shifts natural anthocyanins from deep indigo toward glowing ruby-violet.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 55,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 14,
      fiberG: 0,
      sugarsG: 12,
      addedSugarsG: 11,
      proteinG: 0,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Steam-distilled organic Damascus rosewater; Thai butterfly pea blossoms; freshly crushed green cardamom pods.',
    customizations: [
      'Request still spring water instead of sparkling',
      'Half-sweet cordial option for an ultra-delicate botanical sip',
    ],
  },

  'elderflower-mint-infusion': {
    inspiration:
      'Modeled after English conservatory teas in late spring, Elderflower & Mint Infusion balances honeyed elderflower blossoms with delicate silver-needle white tea, crisp cucumber ribbon, and freshly muddled garden mint.',
    tastingNotes: ['Sweet Elderflower Blossom', 'Cool Garden Cucumber', 'Fresh Spearmint', 'Delicate White Tea'],
    bestWayToEnjoy:
      'Sip cool and unhurried—the curled cucumber ribbon continues infusing the silver-needle white tea as you drink, making every sip crisper than the last.',
    bestTimeOfDay: 'Sunlit Lunch or Spa-Like Afternoon Pause',
    vessel: '16 oz Cut Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 4, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate floral notes pair gracefully without overwhelming white tea.',
      },
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'Crisp cucumber-mint refreshes the palate alongside lush tropical fruit.',
      },
    ],
    ingredients: [
      { name: 'Cold-steeped silver-needle white tea', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Tea Base' },
      { name: 'Artisan elderflower blossom cordial', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Floral Heart' },
      { name: 'English cucumber (peeled long ribbon)', amount1x: '2 ribbons', amount2x: '4 ribbons', role: 'Crisp Infusion' },
      { name: 'Fresh garden mint leaves', amount1x: '8 leaves + 1 sprig', amount2x: '16 leaves + 2 sprigs', role: 'Herb Lift' },
      { name: 'Freshly squeezed lemon juice', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Brightness' },
      { name: 'Fresh elderflower cluster (seasonal)', amount1x: '1 small cluster', amount2x: '2 small clusters', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Cold-Steep Silver-Needle White Tea',
        instruction:
          'Steep whole silver-needle buds in cold spring water for 10 hours refrigerated for a gossamer, honey-sweet infusion with almost zero tannins.',
        duration: '10 hrs ahead',
      },
      {
        title: 'Line Glass with Cucumber Ribbon',
        instruction:
          'Slice paper-thin lengthwise ribbons of chilled English cucumber and coil them gracefully around the inside wall of a crystal highball glass.',
        duration: '30 sec',
      },
      {
        title: 'Gently Press Mint & Cordial',
        instruction:
          'Lightly press fresh mint leaves at the base with elderflower cordial and a splash of lemon juice—just enough to release essential oils without shredding the leaves.',
        duration: '20 sec',
      },
      {
        title: 'Add Ice & Silver-Needle Tea',
        instruction:
          'Pack the glass with crystal ice, pour in the chilled white tea, stir gently twice, and crown with a fresh mint sprig and tiny white elderflower blossoms.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Press mint gently rather than crushing it hard—shredded mint releases bitter chlorophyll, whereas a soft press unlocks sweet spearmint oils.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 60,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 15,
      fiberG: 0,
      sugarsG: 13,
      addedSugarsG: 11,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 20,
      allergens: 'Free of top 9 allergens. 100% vegan, gluten-free, and low caffeine.',
    },
    sourcing:
      'Fuding Bai Hao Yin Zhen silver-needle white tea; hand-foraged European elderflower cordial; organic greenhouse English cucumbers.',
    customizations: [
      'Top with sparkling mineral water for a botanical spritz',
      'Half-sweet cordial option available',
    ],
  },

  'strawberry-basil-lemonade': {
    inspiration:
      'Our coastal summer classic—fresh-pressed California Eureka lemons shaken hard with sweet macerated strawberries and aromatic garden basil for a jewel-pink refresher that tastes like sunshine in a glass.',
    tastingNotes: ['Macerated Strawberry', 'Bright Eureka Lemon', 'Sweet Garden Basil', 'Clean Cane Sweetness'],
    bestWayToEnjoy:
      'Give a quick stir with the tasting spoon so the ruby strawberry compote at the bottom rises into the bright lemonade; enjoy icy cold in the sun.',
    bestTimeOfDay: 'Anytime Refreshment · All Ages',
    vessel: '16 oz Fluted Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Iced · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 1, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Sunny strawberry-lemon brightness wakes up rich butter pastry.',
      },
      {
        itemId: 'wild-berry-hibiscus-cloud',
        name: 'Wild Berry & Hibiscus Cloud',
        reason: 'A vibrant berry duo for warm afternoons on the patio.',
      },
    ],
    ingredients: [
      { name: 'Freshly squeezed Eureka lemon juice', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Citrus Heart' },
      { name: 'House macerated strawberry puree', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Fruit' },
      { name: 'Unrefined organic cane syrup', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Balance' },
      { name: 'Sweet Italian garden basil leaves', amount1x: '5 leaves', amount2x: '10 leaves', role: 'Herb Note' },
      { name: 'Chilled still or sparkling spring water', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Lengthener' },
      { name: 'Fresh lemon wheel, strawberry slices & herb crown', amount1x: '1 wheel + 2 slices', amount2x: '2 wheels + 4 slices', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Macerate Fresh Strawberries',
        instruction:
          'Dice peak-season organic strawberries and rest them for 30 minutes with a whisper of cane sugar and lemon zest to draw out bright ruby juices.',
        duration: 'Prepped daily',
      },
      {
        title: 'Shake with Garden Basil',
        instruction:
          'Add fresh-pressed Eureka lemon juice, half the macerated strawberries, organic cane syrup, and 5 sweet basil leaves to an ice-filled shaker. Shake briskly for 12 seconds.',
        duration: '30 sec',
      },
      {
        title: 'Build Over Ice',
        instruction:
          'Spoon remaining diced strawberries into a tall fluted glass, add crystal ice, and strain the chilled strawberry-basil lemonade over top.',
        duration: '25 sec',
      },
      {
        title: 'Top & Garnish',
        instruction:
          'Lengthen with chilled still or sparkling spring water, tuck a fresh lemon slice inside, and finish with a bright lemon wheel and herb sprig on the rim.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Pressing lemons right before service makes all the difference—lemon juice begins oxidizing and losing its crisp aromatic oils after just a few hours.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 110,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 28,
      fiberG: 1.5,
      sugarsG: 24,
      addedSugarsG: 15,
      proteinG: 0.5,
      sodiumMg: 5,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Oxnard organic Albion strawberries; Ventura County Eureka lemons; locally harvested sweet Genovese basil.',
    customizations: [
      'Choose Still or Sparkling mineral water',
      'Half-sweet option for extra tart citrus snap',
      'Swap basil for fresh garden mint',
    ],
  },

  'blood-orange-rosemary-fizz': {
    inspiration:
      'Inspired by Sicilian aperitivo hour—completely zero-proof. Deep crimson blood oranges bring berry-like citrus richness that meets piney, lightly charred rosemary and fine mineral bubbles over pebble ice.',
    tastingNotes: ['Sicilian Blood Orange', 'Charred Rosemary Pine', 'Bright Citrus Bitters', 'Crisp Mineral Fizz'],
    bestWayToEnjoy:
      'Take a slow breath over the lightly torched rosemary sprig as you sip—the smoky herbal aroma turns simple blood orange juice into an unforgettable zero-proof aperitivo.',
    bestTimeOfDay: 'Golden Hour or Late Afternoon Spark',
    vessel: '16 oz Tall Fluted Glass over Pebble Ice',
    prepTime: '3 min',
    servingTemp: 'Iced · 34°F (1°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Citrus and rosemary bring a classic Sicilian pairing alongside Bronte pistachio.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Lively effervescence refreshes the palate between flaky bites.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed Sicilian blood orange juice', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Citrus Base' },
      { name: 'Rosemary-infused simple syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Herbal Balance' },
      { name: 'Freshly squeezed lemon juice', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Acid Snap' },
      { name: 'High-effervescence mineral soda water', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Fizz' },
      { name: 'Pebble ice', amount1x: '1.5 cups (200 g)', amount2x: '3 cups (400 g)', role: 'Chill & Texture' },
      { name: 'Fresh blood orange wheel & charred rosemary sprig', amount1x: '1 wheel & 1 sprig', amount2x: '2 wheels & 2 sprigs', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Build the Citrus Base',
        instruction:
          'Pour cold-pressed blood orange juice, rosemary simple syrup, and a bright dash of lemon juice into a chilled fluted glass.',
        duration: '20 sec',
      },
      {
        title: 'Pack with Pebble Ice',
        instruction:
          'Fill the glass generously with crisp pebble ice so the drink chills instantaneously and develops fine frost along the fluting.',
        duration: '15 sec',
      },
      {
        title: 'Lengthen with Mineral Fizz',
        instruction:
          'Top with cold, tightly carbonated mineral soda water and give one gentle upward lift with a bar spoon to integrate without flattening bubbles.',
        duration: '20 sec',
      },
      {
        title: 'Char the Rosemary & Garnish',
        instruction:
          'Lightly toast the tip of a fresh rosemary sprig with a culinary flame for 3 seconds until fragrant, then tuck beside a glowing ruby blood orange wheel.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Just a 3-second kiss of flame on the rosemary needles unlocks woody camphor and pine notes without making the drink smoky.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 95,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 23,
      fiberG: 0.5,
      sugarsG: 19,
      addedSugarsG: 8,
      proteinG: 1,
      sodiumMg: 20,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Moro blood oranges cold-pressed daily; organic garden rosemary; naturally mineralized sparkling water.',
    customizations: [
      'Unsweetened option (omit rosemary syrup, keep charred sprig)',
      'Add a splash of zero-proof botanical bitters for extra aperitivo depth',
    ],
  },

  'hibiscus-coastal-spritz-menu': {
    inspiration:
      'Our flagship zero-proof celebration drink. Inspired by sunset spritzes along the Amalfi coast, Hibiscus Coastal Spritz layers steam-distilled non-alcoholic botanicals with ruby hibiscus petals, fresh pink grapefruit, and a delicate flaky sea-salt finish.',
    tastingNotes: ['Ruby Hibiscus Petal', 'Bitter Pink Grapefruit', 'Zero-Proof Botanicals', 'Coastal Sea-Salt Finish'],
    bestWayToEnjoy:
      'Hold the crystal coupe by its slender stem to keep the spritz ice-cold, sipping through the expressed pink grapefruit oil and subtle floral garnish.',
    bestTimeOfDay: 'Celebratory Evening or Sunset Social',
    vessel: '12 oz Chilled Crystal Coupe Glass',
    prepTime: '4 min',
    servingTemp: 'Up & Frosty · 34°F (1°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Elevates zero-proof cocktail hour with crisp floral elegance.',
      },
      {
        itemId: 'smoked-pineapple-mule',
        name: 'Smoked Pineapple Mule',
        reason: 'Order both for a complete zero-proof tasting flight.',
      },
    ],
    ingredients: [
      { name: 'Zero-proof citrus & juniper botanical distillate', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Zero-Proof Spirit' },
      { name: 'Concentrated sun-steeped hibiscus infusion', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Ruby Body' },
      { name: 'Freshly squeezed pink grapefruit juice', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Bittersweet Citrus' },
      { name: 'Light agave & rose cordial', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Balance' },
      { name: 'Dry botanical tonic or sparkling water', amount1x: '3 oz (90 ml)', amount2x: '6 oz (180 ml)', role: 'Sparkle' },
      { name: 'Pink grapefruit twist, dried rose petals & sea-salt pinch', amount1x: '1 twist + pinch', amount2x: '2 twists + pinch', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Chill the Crystal Coupe',
        instruction:
          'Freeze or ice-chill a crystal coupe glass for 3 minutes, then lightly dust one quarter of the rim with flaky coastal sea salt.',
        duration: '30 sec',
      },
      {
        title: 'Shake the Botanical Core',
        instruction:
          'Combine zero-proof botanical distillate, concentrated hibiscus infusion, fresh pink grapefruit juice, and cordial in a shaker with large ice cubes. Shake vigorously for 12 seconds.',
        duration: '30 sec',
      },
      {
        title: 'Double-Strain & Top with Bubbles',
        instruction:
          'Double-strain through a fine mesh strainer into the chilled coupe for crystal clarity, then gently top with dry botanical sparkle.',
        duration: '25 sec',
      },
      {
        title: 'Express Citrus Oils & Garnish',
        instruction:
          'Twist a fresh ribbon of pink grapefruit peel over the surface to mist the glass with citrus oils, perch it on the rim, and float a few dried rose petals.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'A tiny pinch of flaky sea salt suppresses harsh grapefruit bitterness while amplifying floral hibiscus aromatics—the secret behind bartender-grade zero-proof balance.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 75,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 18,
      fiberG: 0.5,
      sugarsG: 14,
      addedSugarsG: 8,
      proteinG: 0,
      sodiumMg: 85,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Small-batch steam-distilled non-alcoholic botanical spirit (juniper, coriander, bitter orange peel); whole organic hibiscus; Rio Red pink grapefruit.',
    customizations: [
      'Omit sea-salt rim upon request',
      'Serve over a single large crystal ice sphere in a rocks glass',
    ],
  },

  'smoked-pineapple-mule': {
    inspiration:
      'Built for lovers of bold complexity without a drop of alcohol: caramelized fire-charred pineapple meets our fiery house-brewed ginger beer, bright key lime, and a whisper of fresh jalapeño heat.',
    tastingNotes: ['Caramelized Pineapple', 'Fiery Fresh Ginger', 'Crisp Lime Zest', 'Gentle Jalapeño Warmth'],
    bestWayToEnjoy:
      'Sip slowly over crushed ice so the sweet charred fruit lands first, followed by warm ginger spice and a clean, lingering jalapeño tingle.',
    bestTimeOfDay: 'Evening Social or Bold Afternoon Treat',
    vessel: '12 oz Artisan Glass or Crystal Coupe',
    prepTime: '4 min',
    servingTemp: 'Iced · 34°F (1°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'hibiscus-coastal-spritz-menu',
        name: 'Hibiscus Coastal Spritz',
        reason: 'Contrasts smoky tropical heat against crisp floral citrus.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Sweet ginger and charred pineapple balance nutty sesame.',
      },
    ],
    ingredients: [
      { name: 'Charred golden pineapple juice', amount1x: '3 oz (90 ml)', amount2x: '6 oz (180 ml)', role: 'Smoky Fruit' },
      { name: 'House-brewed spicy ginger beer (0.0% ABV)', amount1x: '4.5 oz (135 ml)', amount2x: '9 oz (270 ml)', role: 'Fiery Fizz' },
      { name: 'Freshly squeezed lime juice', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Citrus Snap' },
      { name: 'Fresh green jalapeño coins (seeded)', amount1x: '2 thin slices', amount2x: '4 thin slices', role: 'Gentle Heat' },
      { name: 'Zero-proof botanical elixir dashes', amount1x: '3 dashes', amount2x: '6 dashes', role: 'Depth' },
      { name: 'Dehydrated blood orange/citrus wheel & blossom', amount1x: '1 wheel + blossom', amount2x: '2 wheels + blossoms', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Char the Pineapple',
        instruction:
          'Sear thick rings of ripe golden pineapple on a cast-iron griddle until deeply caramelized at the edges, then cold-press and chill for smoky-sweet depth.',
        duration: 'Prepped daily',
      },
      {
        title: 'Lightly Muddle Jalapeño',
        instruction:
          'Gently press 2 thin, seeded jalapeño slices with fresh lime juice in a shaker tin—just 2 presses so bright chili aroma infuses without harsh heat.',
        duration: '20 sec',
      },
      {
        title: 'Shake & Fine-Strain',
        instruction:
          'Add charred pineapple juice and botanical elixir dashes with ice; shake hard for 10 seconds to build natural pineapple foam, then double-strain into a chilled glass.',
        duration: '30 sec',
      },
      {
        title: 'Top with Ginger Beer & Garnish',
        instruction:
          'Top slowly with fiery house-brewed ginger beer and garnish with a dehydrated citrus wheel and delicate white jasmine blossoms.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Remove jalapeño seeds and white pith before muddling—you keep the vibrant green pepper aroma and a clean, warm tingle instead of overwhelming burn.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 120,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 30,
      fiberG: 0.5,
      sugarsG: 25,
      addedSugarsG: 10,
      proteinG: 0.5,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Costa Rican gold pineapples charred in-house; organic cold-pressed Peruvian ginger beer brewed with raw cane; organic garden jalapeños.',
    customizations: [
      'Adjust spice level: Mild (no jalapeño), House Standard, or Extra Fiery',
      'Served up in a coupe or over crushed ice',
    ],
  },

  'matcha-black-sesame-croissant': {
    inspiration:
      'Baked fresh before sunrise each morning, this twice-baked French viennoiserie bridges Parisian lamination craft with Kyoto café flavors—shatteringly crisp butter layers folded around velvety Uji matcha almond cream and roasted black sesame.',
    tastingNotes: ['Cultured French Butter', 'Earthy Uji Matcha', 'Toasted Black Sesame', 'Crisp Caramelized Crust'],
    bestWayToEnjoy:
      'Enjoy slightly warm within an hour of baking—pull apart along the spiral flakes so the aromatic matcha frangipane melts on the tongue alongside coffee or tea.',
    bestTimeOfDay: 'Morning Viennoiserie or Afternoon Tea',
    vessel: 'Warm Travertine Pastry Plate',
    prepTime: 'Baked fresh daily (72-hr fermentation)',
    servingTemp: 'Warm · 110°F (43°C)',
    sensory: { sweetness: 3, brightness: 1, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'copper-crema-cold-brew',
        name: 'Copper Crema Cold Brew',
        reason: 'Cardamom and dark cocoa mirror the toasted black sesame glaze.',
      },
      {
        itemId: 'velvet-oat-matcha',
        name: 'Velvet Oat Matcha',
        reason: 'Echoes the ceremonial Uji matcha frangipane inside.',
      },
    ],
    ingredients: [
      { name: 'Cultured French butter laminated croissant', amount1x: '1 whole pastry (95 g)', amount2x: '2 whole pastries (190 g)', role: 'Pastry Base' },
      { name: 'Uji matcha almond frangipane cream', amount1x: '2.5 tbsp (40 g)', amount2x: '5 tbsp (80 g)', role: 'Filling' },
      { name: 'Toasted Japanese black sesame paste', amount1x: '1 tbsp (15 g)', amount2x: '2 tbsp (30 g)', role: 'Nutty Layer' },
      { name: 'Light vanilla soaking syrup', amount1x: '1 tbsp (15 ml)', amount2x: '2 tbsp (30 ml)', role: 'Moisture' },
      { name: 'Powdered sugar & toasted sesame finish', amount1x: '1 tsp', amount2x: '2 tsp', role: 'Garnish' },
    ],
    steps: [
      {
        title: '72-Hour Butter Lamination',
        instruction:
          'Fold high-fat (84%) French cultured butter through cold-fermented brioche dough into 27 honeycomb layers, proof until airy, and bake to golden perfection.',
        duration: 'Baked at dawn',
      },
      {
        title: 'Whip Matcha & Black Sesame Frangipane',
        instruction:
          'Cream softened butter, blanched almond flour, powdered sugar, egg, sifted Uji matcha, and stone-ground roasted black sesame paste until silky.',
        duration: '10 min',
      },
      {
        title: 'Split, Brush & Fill',
        instruction:
          'Slice the cooled croissant horizontally, brush lightly with vanilla syrup, pipe a generous ribbon of matcha frangipane inside, and crown the top with black sesame cream.',
        duration: '3 min',
      },
      {
        title: 'Twice-Bake to Crisp',
        instruction:
          'Bake at 350°F for 12–14 minutes until the edges caramelize crisp and the interior cream sets warm and custardy. Dust lightly with confectioners’ sugar.',
        duration: '14 min',
      },
    ],
    baristaTip:
      'Ask our counter team to warm it for 90 seconds in the hearth oven—heat re-crisps the laminated butter layers and blooms the roasted sesame aroma.',
    nutrition: {
      servingSize: '1 pastry (145 g)',
      calories: 430,
      totalFatG: 24,
      saturatedFatG: 13,
      carbsG: 44,
      fiberG: 3,
      sugarsG: 17,
      addedSugarsG: 14,
      proteinG: 9,
      sodiumMg: 290,
      caffeineMg: 18,
      allergens: 'Contains Wheat, Dairy, Eggs, Tree Nuts (Almond), and Sesame.',
    },
    sourcing:
      'AOP Charentes-Poitou cultured butter; organic stone-milled California pastry flour; Uji culinary-ceremonial matcha; roasted Japanese kurogoma sesame.',
    customizations: [
      'Served warmed or at room temperature',
      'Box of 4 available for sharing',
    ],
  },

  'rose-pistachio-macarons': {
    inspiration:
      'Delicate, jewel-like bites designed specifically to pair with our botanical drinks. Crisp almond-meringue shells give way to chewy interiors filled with fragrant Damascus rose buttercream and emerald Sicilian Bronte pistachios.',
    tastingNotes: ['Roasted Bronte Pistachio', 'Damascus Rose Cream', 'Crisp Almond Shell', 'Delicate Melt'],
    bestWayToEnjoy:
      'Let macarons sit at room temperature for 5 minutes before tasting so the rose-pistachio buttercream softens to a lush, melt-in-your-mouth texture.',
    bestTimeOfDay: 'Afternoon Tea or Sweet Finishing Bite',
    vessel: 'Chilled Stone Tasting Plate (Trio)',
    prepTime: 'Matured 24 hrs for ideal chew',
    servingTemp: 'Cool Room Temp · 65°F (18°C)',
    sensory: { sweetness: 4, brightness: 1, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'garden-rose-cardamom-mist',
        name: 'Garden Rose & Cardamom Mist',
        reason: 'Botanical rosewater ties both together seamlessly.',
      },
      {
        itemId: 'hibiscus-coastal-spritz-menu',
        name: 'Hibiscus Coastal Spritz',
        reason: 'Tart grapefruit and hibiscus balance sweet almond meringue.',
      },
    ],
    ingredients: [
      { name: 'Superfine blanched California almond flour', amount1x: '35 g (per trio)', amount2x: '70 g (6 pieces)', role: 'Shell Base' },
      { name: 'Aged organic egg whites & cane sugar meringue', amount1x: '30 g', amount2x: '60 g', role: 'Crisp Structure' },
      { name: 'Roasted Sicilian Bronte pistachio praline buttercream', amount1x: '25 g', amount2x: '50 g', role: 'Filling' },
      { name: 'Organic Damascus rosewater essence', amount1x: '3 drops', amount2x: '6 drops', role: 'Floral Heart' },
      { name: 'Crushed roasted emerald pistachios', amount1x: '1 tsp', amount2x: '2 tsp', role: 'Crown' },
    ],
    steps: [
      {
        title: 'Macaronage the Almond Batter',
        instruction:
          'Sift superfine almond flour and confectioners’ sugar twice, then fold gently into glossy French meringue until the batter flows in a slow, smooth lava ribbon.',
        duration: '15 min',
      },
      {
        title: 'Pipe, Rest & Bake',
        instruction:
          'Pipe uniform 4 cm shells onto parchment, rest 35 minutes until dry to the touch, and bake at 300°F for 13 minutes to form delicate ruffled feet.',
        duration: '50 min',
      },
      {
        title: 'Pipe Rose-Pistachio Buttercream',
        instruction:
          'Whip European butter with roasted Bronte pistachio paste and Damascus rosewater, pipe a generous dome onto half the shells, and sandwich gently.',
        duration: '10 min',
      },
      {
        title: '24-Hour Maturation',
        instruction:
          'Rest filled macarons chilled for 24 hours so the shells absorb subtle moisture and perfume from the buttercream, then top with crushed pistachios before plating.',
        duration: '24 hrs ahead',
      },
    ],
    baristaTip:
      'A true French macaron is always best the day AFTER baking—24 hours of chilled maturation creates the signature contrast between crisp outer shell and tender chew.',
    nutrition: {
      servingSize: '3 macarons (78 g)',
      calories: 295,
      totalFatG: 15,
      saturatedFatG: 5.5,
      carbsG: 36,
      fiberG: 2.5,
      sugarsG: 31,
      addedSugarsG: 28,
      proteinG: 6,
      sodiumMg: 45,
      caffeineMg: 0,
      allergens: 'Contains Tree Nuts (Almond, Pistachio), Dairy, and Eggs. Naturally gluten-free.',
    },
    sourcing:
      'DOP Bronte green pistachios from Sicily; California superfine blanched almonds; organic Bulgarian Damascus rosewater; pasture-raised eggs.',
    customizations: [
      'Available as a Trio (3 pcs) or Gift Box of 6',
      'Naturally gluten-free recipe',
    ],
  },
};
