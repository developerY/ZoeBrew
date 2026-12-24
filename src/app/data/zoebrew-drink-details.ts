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
  'classic-assam-pearl-milk-tea': {
    inspiration:
      'Honoring the original 1980s Taiwanese teahouse classic, our Classic Assam Pearl Milk Tea brews bold, malty Assam black tea at double strength so real tea aroma shines through silky milk and warm honey-glazed tapioca pearls.',
    tastingNotes: ['Malty Assam Black Tea', 'Warm Wildflower Honey', 'Silky Sweet Cream', 'Chewy Tapioca Pearls'],
    bestWayToEnjoy:
      'Give the glass three brisk swirls so the warm honey-glazed tapioca pearls chill evenly without firming up, then sip through a wide boba straw for tea and pearls in every draw.',
    bestTimeOfDay: 'Afternoon Treat or Everyday Teahouse Ritual',
    vessel: '16 oz Flared Crystal Boba Glass & Wide Brass Straw',
    prepTime: '3 min (with fresh-cooked pearls)',
    servingTemp: 'Iced · 38°F (3°C) or Hot',
    sensory: { sweetness: 3, brightness: 2, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Malty Assam tea and toasted black sesame create a deeply comforting bakery pairing.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate floral buttercream brightens the rich caramelized tea finish.',
      },
    ],
    ingredients: [
      { name: 'Double-strength brewed Taiwanese Assam black tea (chilled)', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Tea Base' },
      { name: 'Organic whole milk or barista oat milk', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Creaminess' },
      { name: 'Warm honey-glazed black tapioca pearls', amount1x: '2.5 oz (70 g)', amount2x: '5 oz (140 g)', role: 'Topping' },
      { name: 'House raw cane amber syrup & clear ice', amount1x: '0.5 oz + 1 cup ice', amount2x: '1 oz + 2 cups ice', role: 'Sweetness & Chill' },
    ],
    steps: [
      {
        title: 'Brew Strong Assam Tea',
        instruction:
          'Steep loose-leaf Assam black tea at 205°F for 4.5 minutes for full malty tannin structure, then rapidly chill so the tea remains crystal clear.',
        duration: '5 min ahead',
      },
      {
        title: 'Shake Tea, Milk & Syrup',
        instruction:
          'Combine chilled Assam tea, milk, raw cane syrup, and crystal ice in a cocktail shaker and shake vigorously for 12 seconds to build micro-aeration.',
        duration: '30 sec',
      },
      {
        title: 'Layer Over Warm Pearls',
        instruction:
          'Scoop warm, freshly simmered honey tapioca pearls into the bottom of the glass and pour the frothy milk tea cleanly over the top.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Cook tapioca pearls in small batches every 3 hours and hold warm in light honey syrup so the center stays pillowy-chewy ("QQ"), never hard.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 295,
      totalFatG: 6,
      saturatedFatG: 3.5,
      carbsG: 54,
      fiberG: 0,
      sugarsG: 26,
      addedSugarsG: 18,
      proteinG: 5,
      sodiumMg: 75,
      caffeineMg: 60,
      allergens: 'Contains milk (dairy). Vegan option available with barista oat milk.',
    },
    sourcing:
      'Single-estate Assam black tea leaves, slow-cooked cassava tapioca pearls, local pasture-raised milk, and raw cane sugar.',
    customizations: [
      'Choose sweetness level: 0%, 25%, 50%, 75%, or 100%',
      'Choose ice level: Regular Ice, Less Ice, or Hot',
      'Swap dairy for oat, almond, or soy milk; add grass jelly or salted cheese foam',
    ],
  },

  'mango-passion-fruit-boba': {
    inspiration:
      'Bursting with tropical sunshine, Mango-Passion Popping Fruit Tea pairs fragrant jasmine green tea with silky Alphonso mango, tart passionfruit pulp, and juice-filled mango popping boba for a vibrant, dairy-free refresher.',
    tastingNotes: ['Ripe Alphonso Mango', 'Tart Passionfruit', 'Fragrant Jasmine Tea', 'Juicy Popping Pearls'],
    bestWayToEnjoy:
      'Draw deeply through the wide straw so juicy golden mango popping boba burst alongside crisp jasmine tea and fresh passionfruit seeds.',
    bestTimeOfDay: 'Bright Midday or Warm Afternoon Lift',
    vessel: '16 oz Clear Boba Highball & Wide Brass Straw',
    prepTime: '3 min',
    servingTemp: 'Chilled · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Zesty tropical passionfruit cuts cleanly through sweet almond macarons.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Refreshing jasmine citrus lifts buttery laminated pastry.',
      },
    ],
    ingredients: [
      { name: 'Chilled jasmine green tea', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Tea Base' },
      { name: 'Alphonso mango puree & diced fresh mango', amount1x: '1.5 oz + 2 tbsp', amount2x: '3 oz + 4 tbsp', role: 'Fruit' },
      { name: 'Fresh passionfruit pulp with seeds', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Tartness' },
      { name: 'Golden mango juice popping boba & fresh mint', amount1x: '2 oz + 1 sprig', amount2x: '4 oz + 2 sprigs', role: 'Topping & Garnish' },
    ],
    steps: [
      {
        title: 'Spoon Popping Boba & Mango',
        instruction:
          'Add chilled golden mango popping boba and fresh diced mango cubes cleanly to the base of a 16 oz crystal glass.',
        duration: '20 sec',
      },
      {
        title: 'Shake Jasmine Fruit Tea',
        instruction:
          'Shake chilled jasmine green tea, Alphonso mango puree, and fresh passionfruit pulp with crystal ice for 10 seconds until chilled and frothy.',
        duration: '30 sec',
      },
      {
        title: 'Pour & Crown with Mint',
        instruction:
          'Pour the sunlit tea gently over the popping boba, add fresh ice as needed, and finish with a fresh garden mint crown.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Brew jasmine green tea at 175°F for 2.5 minutes—never boiling water—so the green tea stays floral and sweet without astringency.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 210,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 51,
      fiberG: 2,
      sugarsG: 42,
      addedSugarsG: 18,
      proteinG: 1,
      sodiumMg: 25,
      caffeineMg: 30,
      allergens: 'None. Vegan, dairy-free, nut-free, gluten-free.',
    },
    sourcing:
      'Scented Fujian jasmine green tea, Alphonso mango puree, fresh California passionfruit, and natural fruit-juice popping pearls.',
    customizations: [
      'Swap popping boba for crystal agar boba, aloe jelly, or classic tapioca pearls',
      'Adjust sweetness (25%, 50%, 75%, or 100%)',
      'Make caffeine-free with chilled hibiscus or white rooibos base',
    ],
  },

  'strawberry-matcha-layered-boba': {
    inspiration:
      'A vibrant three-layer craft showcase uniting Kyoto tea culture with Taiwanese bubble tea: house-macerated ruby strawberries and warm tapioca pearls sit beneath creamy oat milk and freshly whisked emerald Uji ceremonial matcha.',
    tastingNotes: ['Ceremonial Uji Matcha', 'Ripe Garden Strawberry', 'Creamy Oat Milk', 'Warm Caramel Pearls'],
    bestWayToEnjoy:
      'Admire the ruby, ivory, and emerald layers first, then stir briskly with your wide boba straw to swirl sweet berry jam into velvety matcha milk.',
    bestTimeOfDay: 'Late Morning Treat or Vibrant Afternoon Boost',
    vessel: '16 oz Curved Boba Glass & Wide Brass Straw',
    prepTime: '3.5 min',
    servingTemp: 'Layered Iced · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Sweet rose and pistachio echo the strawberry-matcha color and flavor harmony.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Doubles down on first-harvest Uji matcha with flaky buttery crunch.',
      },
    ],
    ingredients: [
      { name: 'House macerated fresh strawberry compote', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Bottom Layer' },
      { name: 'Warm brown-sugar tapioca pearls', amount1x: '2 oz (55 g)', amount2x: '4 oz (110 g)', role: 'Topping' },
      { name: 'Chilled barista-grade oat milk', amount1x: '6.5 oz (195 ml)', amount2x: '13 oz (390 ml)', role: 'Middle Layer' },
      { name: 'First-harvest Uji ceremonial matcha whisked in 165°F water', amount1x: '3 g + 2 oz water', amount2x: '6 g + 4 oz water', role: 'Top Layer' },
    ],
    steps: [
      {
        title: 'Build the Strawberry Pearl Base',
        instruction:
          'Spoon crushed house strawberry compote and warm tapioca pearls into the bottom of a clear boba glass, gently pressing a few berry slices along the rim.',
        duration: '30 sec',
      },
      {
        title: 'Add Ice & Chilled Oat Milk',
        instruction:
          'Pack carefully with clear crystal ice cubes and pour chilled barista oat milk slowly over the ice so the ruby fruit stays distinct below.',
        duration: '25 sec',
      },
      {
        title: 'Whisk & Float Ceremonial Matcha',
        instruction:
          'Sift ceremonial Uji matcha and briskly whisk in a W-motion with 165°F water until frothy jade microfoam forms, then float gently over the ice.',
        duration: '45 sec',
      },
    ],
    baristaTip:
      'Always sift ceremonial matcha through a fine mesh strainer before whisking to guarantee a velvety, clump-free emerald float.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 305,
      totalFatG: 5,
      saturatedFatG: 0.5,
      carbsG: 59,
      fiberG: 3,
      sugarsG: 29,
      addedSugarsG: 16,
      proteinG: 4,
      sodiumMg: 95,
      caffeineMg: 65,
      allergens: 'Gluten-free oats (processed in facility that handles wheat). Vegan & dairy-free.',
    },
    sourcing:
      'First-harvest Uji shade-grown ceremonial matcha, California strawberries cooked with raw cane sugar, and barista oat milk.',
    customizations: [
      'Swap oat milk for organic whole milk or almond milk',
      'Swap tapioca pearls for strawberry popping boba or crystal agar pearls',
      'Adjust sweetness (Less Sweet or Standard)',
    ],
  },

  'taro-coconut-cloud-boba': {
    inspiration:
      'Inspired by beloved Southeast Asian taro-coconut desserts, we steam and mash real lavender-tinted taro root rather than using artificial neon powder—delivering velvety, nutty vanilla warmth crowned with a fluffy coconut cream cloud.',
    tastingNotes: ['Creamy Real Taro Root', 'Toasted Coconut Cream', 'Soft Vanilla Bean', 'Chewy Tapioca Pearls'],
    bestWayToEnjoy:
      'Taste a small spoonful of the lightly salted whipped coconut cloud first, then swirl the lavender taro milk and chewy pearls together.',
    bestTimeOfDay: 'Cozy Afternoon Indulgence or Evening Caffeine-Free Treat',
    vessel: '16 oz Curved Boba Glass & Wide Brass Straw',
    prepTime: '3.5 min',
    servingTemp: 'Iced · 38°F (3°C)',
    sensory: { sweetness: 4, brightness: 1, richness: 5, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Nutty black sesame and earthy matcha contrast smoothly with creamy taro.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp almond shells balance the velvety coconut cloud texture.',
      },
    ],
    ingredients: [
      { name: 'House steamed real taro root puree', amount1x: '2.5 oz (70 g)', amount2x: '5 oz (140 g)', role: 'Flavor Base' },
      { name: 'Silky coconut milk & chilled jasmine tea (or tea-free)', amount1x: '6 oz + 2 oz tea', amount2x: '12 oz + 4 oz tea', role: 'Body' },
      { name: 'Warm honey-simmered tapioca pearls', amount1x: '2 oz (55 g)', amount2x: '4 oz (110 g)', role: 'Topping' },
      { name: 'Whipped vanilla coconut cream cloud', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Crown' },
    ],
    steps: [
      {
        title: 'Blend Silky Taro Coconut Base',
        instruction:
          'Whisk or blend house-steamed taro root puree with silky coconut milk and chilled jasmine tea until lump-free and naturally pastel lavender.',
        duration: '40 sec',
      },
      {
        title: 'Layer Over Warm Pearls & Ice',
        instruction:
          'Spoon warm tapioca pearls into the bottom of a clear boba glass, pack with crystal ice, and pour the creamy taro mixture gently on top.',
        duration: '30 sec',
      },
      {
        title: 'Crown with Coconut Cloud',
        instruction:
          'Spoon a generous dome of lightly whipped vanilla coconut cream on top and serve with a wide brass straw.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Steaming fresh taro root with a whisper of purple yam gives authentic earthy sweetness and soft natural lavender hues with zero artificial dyes.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 345,
      totalFatG: 11,
      saturatedFatG: 9,
      carbsG: 58,
      fiberG: 3,
      sugarsG: 27,
      addedSugarsG: 16,
      proteinG: 3,
      sodiumMg: 65,
      caffeineMg: 25,
      allergens: 'Contains tree nut (coconut). Vegan, dairy-free, gluten-free.',
    },
    sourcing:
      'Freshly steamed taro root, organic cold-pressed coconut milk, fragrant jasmine green tea, and slow-cooked cassava pearls.',
    customizations: [
      'Order 100% Caffeine-Free (omit jasmine tea base)',
      'Swap coconut milk for barista oat or organic whole milk',
      'Add extra taro mash or crystal agar boba',
    ],
  },

  'roasted-oolong-cheese-foam-boba': {
    inspiration:
      'Inspired by modern Taiwanese and Cantonese specialty tea bars, deeply charcoal-roasted Tieguanyin oolong meets cooling herbal grass jelly, chewy pearls, and a thick, delicately salted cream cheese foam cap.',
    tastingNotes: ['Charcoal-Roasted Oolong', 'Silky Herbal Grass Jelly', 'Salted Cream Cheese Foam', 'Toasted Caramel'],
    bestWayToEnjoy:
      'Tilt the glass at a 45° angle on your first sip without the straw so cool salted cheese foam glides directly over roasted amber tea, then use the wide straw to draw up silky grass jelly and pearls.',
    bestTimeOfDay: 'Afternoon Tea Ritual or Savory-Sweet Pick-Me-Up',
    vessel: '16 oz Rounded Tea Glass & Wide Brass Straw',
    prepTime: '3.5 min',
    servingTemp: 'Iced · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 2, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Roasted oolong tannins mirror the nutty toasted black sesame glaze.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Subtle sea-salt foam amplifies floral rose and pistachio richness.',
      },
    ],
    ingredients: [
      { name: 'Chilled charcoal-roasted Tieguanyin oolong tea', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Tea Base' },
      { name: 'House-cubed silky herbal grass jelly & amber pearls', amount1x: '2.5 oz (70 g)', amount2x: '5 oz (140 g)', role: 'Specialty Toppings' },
      { name: 'Whipped sea-salt cream cheese foam cap', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Crown' },
      { name: 'Light raw cane syrup & roasted oolong dust', amount1x: '0.35 oz + pinch', amount2x: '0.7 oz + 2 pinches', role: 'Sweetness & Garnish' },
    ],
    steps: [
      {
        title: 'Layer Grass Jelly & Pearls',
        instruction:
          'Spoon chilled silky herbal grass jelly cubes and chewy amber pearls into the base of a rounded boba glass.',
        duration: '25 sec',
      },
      {
        title: 'Pour Roasted Oolong Over Ice',
        instruction:
          'Fill with crystal ice cubes and pour lightly sweetened, deeply roasted chilled oolong tea cleanly over the toppings.',
        duration: '25 sec',
      },
      {
        title: 'Float Salted Cheese Foam',
        instruction:
          'Gently spoon or pour a thick 1-inch cap of cold whipped cream cheese, heavy cream, and sea salt over the tea, finishing with a light dusting of ground roasted oolong.',
        duration: '35 sec',
      },
    ],
    baristaTip:
      'Whip cream cheese foam only to soft pouring peaks (like melted gelato) so it flows seamlessly with every sip instead of sitting stiffly on top.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 270,
      totalFatG: 12,
      saturatedFatG: 7,
      carbsG: 37,
      fiberG: 1,
      sugarsG: 21,
      addedSugarsG: 15,
      proteinG: 4,
      sodiumMg: 210,
      caffeineMg: 55,
      allergens: 'Contains milk (cream cheese & cream). Gluten-free.',
    },
    sourcing:
      'Charcoal-roasted Taiwanese Tieguanyin oolong leaves, traditional Mesona chinensis herbal grass jelly, cultured cream cheese, and flaky sea salt.',
    customizations: [
      'Adjust sweetness (0%, 25%, 50%, 75%, or 100%)',
      'Swap grass jelly for aloe vera jelly, coconut jelly, or egg pudding',
      'Enjoy with dairy-free salted oat cold foam on request',
    ],
  },

  'honeydew-crystal-boba': {
    inspiration:
      'Reimagining classic boba-shop honeydew milk tea with fresh ripe melon—never neon powder—paired with translucent, crisp-chewy white crystal agar boba pearls for a light, refreshing celadon-green cup.',
    tastingNotes: ['Fresh Ripe Honeydew', 'Jasmine Milk Tea', 'Bouncy Crystal Agar Pearls', 'Crisp Clean Finish'],
    bestWayToEnjoy:
      'Sip cold right after shaking while the fresh melon aroma is at its peak, enjoying the lighter, crisp bite of translucent crystal boba.',
    bestTimeOfDay: 'Warm Afternoon Refreshment',
    vessel: '16 oz Clear Boba Glass & Wide Brass Straw',
    prepTime: '3 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 3, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Cool pastel honeydew and sweet pistachio share a crisp, airy elegance.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Fresh melon lightness refreshes the palate alongside flaky butter pastry.',
      },
    ],
    ingredients: [
      { name: 'Fresh blended ripe honeydew melon puree', amount1x: '3.5 oz (105 ml)', amount2x: '7 oz (210 ml)', role: 'Fresh Fruit' },
      { name: 'Chilled jasmine green tea & creamy milk (or oat milk)', amount1x: '4 oz tea + 3 oz milk', amount2x: '8 oz tea + 6 oz milk', role: 'Milk Tea Base' },
      { name: 'Translucent white crystal agar boba pearls', amount1x: '2 oz (55 g)', amount2x: '4 oz (110 g)', role: 'Specialty Topping' },
      { name: 'Light cane syrup & fresh honeydew melon ball', amount1x: '0.35 oz + 1 garnish', amount2x: '0.7 oz + 2 garnishes', role: 'Sweetness & Finish' },
    ],
    steps: [
      {
        title: 'Blend Fresh Honeydew Puree',
        instruction:
          'Blend chilled, seed-free ripe green honeydew chunks briefly until silky smooth and pale celadon-green.',
        duration: '35 sec',
      },
      {
        title: 'Shake with Jasmine Milk Tea',
        instruction:
          'Combine fresh honeydew puree, chilled jasmine green tea, milk, light syrup, and crystal ice in a shaker and shake briskly for 10 seconds.',
        duration: '25 sec',
      },
      {
        title: 'Pour Over Crystal Boba',
        instruction:
          'Spoon glistening white crystal agar pearls into a clear boba glass, pour the honeydew milk tea cleanly over the top, and serve with a fresh honeydew garnish.',
        duration: '25 sec',
      },
    ],
    baristaTip:
      'Crystal agar boba (konjac/agar pearls) stays light, bouncy, and refreshing even in ultra-cold drinks and has fewer calories than classic starch pearls.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 235,
      totalFatG: 4.5,
      saturatedFatG: 2.5,
      carbsG: 45,
      fiberG: 2,
      sugarsG: 32,
      addedSugarsG: 14,
      proteinG: 4,
      sodiumMg: 65,
      caffeineMg: 25,
      allergens: 'Contains milk (dairy). Vegan option available with barista oat or coconut milk.',
    },
    sourcing:
      'Peak-season California honeydew melons, Fujian jasmine green tea, plant-based konjac crystal boba, and local milk.',
    customizations: [
      'Order 100% Vegan with barista oat or coconut milk',
      'Add salted cream cheese foam or swap to lychee popping boba',
      'Adjust sweetness (0%, 25%, 50%, 75%, or 100%)',
    ],
  },

  'custom-craft-boba-bar': {
    inspiration:
      'Designed around ZoeBrew’s joyful customization bar, Build-Your-Own Boba lets you compose your exact bubble tea from five fresh-brewed teas, four milks, five sweetness tiers, three ice levels, and a curated bar of warm pearls, popping boba, jellies, and foams.',
    tastingNotes: ['Your Brewed Tea Base', 'Exact Sweetness & Ice', 'Warm Pearls or Popping Boba', 'Curated Toppings Bar'],
    bestWayToEnjoy:
      'Pair a bold roasted tea (Assam or Oolong) with chewy tapioca pearls and salted cheese foam, or pair bright jasmine green tea with fruit puree, popping boba, and silky aloe jelly.',
    bestTimeOfDay: 'Anytime Custom Craft',
    vessel: '16 oz Fluted Boba Glass & Wide Brass Straw',
    prepTime: '3 min',
    servingTemp: 'Iced (Regular / Less / No Ice) or Hot',
    sensory: { sweetness: 3, brightness: 3, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Matches beautifully with custom roasted oolong, Assam, or matcha boba builds.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Complements floral jasmine, lychee, or strawberry custom fruit tea builds.',
      },
    ],
    ingredients: [
      { name: 'Tea Base Choice (Assam, Roasted Oolong, Jasmine, Matcha, or Hibiscus)', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Step 1 · Base' },
      { name: 'Milk or Fruit Style (Whole, Oat, Almond, Coconut, or Pure Fruit Tea)', amount1x: '3.5 oz (105 ml)', amount2x: '7 oz (210 ml)', role: 'Step 2 · Style' },
      { name: 'Primary Topping (Warm Tapioca Pearls, Mango/Lychee/Strawberry Popping Boba)', amount1x: '2 oz (55 g)', amount2x: '4 oz (110 g)', role: 'Step 3 · Pearls' },
      { name: 'Specialty Add-On (Grass Jelly, Aloe Jelly, Crystal Boba, or Salted Cheese Foam)', amount1x: '1.5 oz (45 g)', amount2x: '3 oz (90 g)', role: 'Step 4 · Specialty Topping' },
    ],
    steps: [
      {
        title: 'Choose Tea Base & Milk Style',
        instruction:
          'Select from double-strength Assam black, charcoal-roasted oolong, jasmine green, ceremonial matcha, or caffeine-free hibiscus—shaken with dairy, plant milk, or crisp fruit puree.',
        duration: '30 sec',
      },
      {
        title: 'Dial Sweetness & Ice Level',
        instruction:
          'Set exact house cane or brown sugar sweetness (0%, 25%, 50%, 75%, or 100%) and preferred ice level (Regular Ice, Less Ice, No Ice, or Hot).',
        duration: '20 sec',
      },
      {
        title: 'Layer Pearls & Specialty Toppings',
        instruction:
          'Finish with up to two curated toppings—warm honey tapioca pearls, fruit popping boba, crystal agar boba, herbal grass jelly, aloe cubes, or salted cheese foam.',
        duration: '35 sec',
      },
    ],
    baristaTip:
      'When pairing fruit purees or brown sugar pearls, 50% sweetness is the house sweet spot—letting real brewed tea aromatics shine cleanly.',
    nutrition: {
      servingSize: '16 fl oz (473 ml, typical oat jasmine + pearls)',
      calories: 265,
      totalFatG: 4.5,
      saturatedFatG: 0.5,
      carbsG: 52,
      fiberG: 1,
      sugarsG: 24,
      addedSugarsG: 16,
      proteinG: 3,
      sodiumMg: 85,
      caffeineMg: 45,
      allergens: 'Depends on selections; 100% vegan, dairy-free, nut-free, and caffeine-free builds available.',
    },
    sourcing:
      'Small-lot whole-leaf Taiwanese & Japanese teas, house-cooked tapioca pearls, real fruit purees, and botanical jellies.',
    customizations: [
      'Tea Base: Assam Black, Roasted Oolong, Jasmine Green, Uji Matcha, or Caffeine-Free Hibiscus',
      'Sweetness: 0% (Unsweetened), 25%, 50% (Recommended), 75%, or 100%',
      'Toppings: Tapioca Pearls, Lychee/Mango/Strawberry Popping Boba, Crystal Boba, Grass Jelly, Aloe Cubes, or Salted Cheese Foam',
    ],
  },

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

  'traditional-ceremonial-matcha': {
    inspiration:
      'Rooted in centuries-old Kyoto chado tea practice, our traditional usucha celebrates pure first-harvest, shade-grown Uji tencha leaves—stone-milled slowly in granite mills to preserve vibrant chlorophyll emerald color and sweet L-theanine umami.',
    tastingNotes: ['Sweet Meadow Umami', 'Fresh Bamboo', 'Creamy Jade Microfoam', 'Clean Mineral Finish'],
    bestWayToEnjoy:
      'Hold the warm handcrafted stoneware chawan with both hands and sip slowly while the delicate emerald microfoam is freshly suspended—zero milk or sweetener needed to appreciate its natural sweetness.',
    bestTimeOfDay: 'Focused Morning Ritual',
    vessel: 'Handcrafted Stoneware Chawan Tea Bowl',
    prepTime: '3 min',
    servingTemp: 'Warm · 170°F',
    sensory: { sweetness: 2, brightness: 3, richness: 3, aroma: 5 },
    ingredients: [
      {
        name: 'First-Harvest Uji Ceremonial Matcha',
        amount1x: '2.5 g (1.5 chashaku scoops)',
        amount2x: '5 g (3 chashaku scoops)',
        role: 'Fine-sifted immediately before whisking',
      },
      {
        name: 'Soft Filtered Spring Water (175°F)',
        amount1x: '2.5 oz (75 ml)',
        amount2x: '5 oz (150 ml)',
        role: 'Protects sweet amino acids from bitterness',
      },
      {
        name: 'Warming Bowl Rinse Water',
        amount1x: '2 oz (discarded)',
        amount2x: '4 oz (discarded)',
        role: 'Pre-warms the stoneware chawan and bamboo prongs',
      },
      {
        name: 'Chilled Spring Water Side Chaser',
        amount1x: '2 oz side glass',
        amount2x: '4 oz side glass',
        role: 'Palate cleanser before first sip',
      },
    ],
    steps: [
      {
        title: 'Warm Bowl & Soften Whisk',
        instruction:
          'Warm the stoneware chawan and soak the 100-prong bamboo chasen tines in hot water, then wipe the bowl completely dry.',
        duration: '20 sec',
      },
      {
        title: 'Sift Ceremonial Matcha',
        instruction:
          'Sift first-harvest Uji ceremonial matcha through a fine mesh strainer into the bowl to eliminate static clumps.',
        duration: '15 sec',
      },
      {
        title: 'Whisk Into Jade Microfoam',
        instruction:
          'Pour 175°F soft spring water gently over the powder and whisk briskly in a rapid "M" and "W" motion from the wrist.',
        duration: '30 sec',
      },
      {
        title: 'Finish Surface Crema',
        instruction:
          'Trace a slow spiral stroke across the surface to pop larger bubbles, leaving a uniform, velvety emerald microfoam.',
        duration: '10 sec',
      },
    ],
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate floral almond meringue mirrors traditional wagashi sweets served alongside ceremonial usucha.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Toasted black sesame richness pairs naturally with pure unsweetened umami matcha.',
      },
    ],
    baristaTip:
      'Water temperature makes or breaks ceremonial matcha—at 175°F (80°C) sweet L-theanine shines, while boiling water extracts harsh catechins.',
    nutrition: {
      servingSize: '6 fl oz (177 ml)',
      calories: 15,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 2,
      fiberG: 1,
      sugarsG: 0,
      addedSugarsG: 0,
      proteinG: 1,
      sodiumMg: 5,
      caffeineMg: 70,
      allergens: 'Free of top 9 allergens. 100% vegan, gluten-free, and zero added sugar.',
    },
    sourcing:
      'Single-cultivar Samidori and Okumidori first-harvest ceremonial tencha from Uji, Kyoto Prefecture, Japan.',
    customizations: [
      'Request thick koicha preparation (double ceremonial dose, 4.5 g)',
      'Serve iced over a single hand-carved clear ice cube',
      'Optional side of raw wildflower honey on request',
    ],
  },

  'iced-coconut-cloud-matcha': {
    inspiration:
      'An airy, tropical café interpretation of iced ceremonial matcha: we float hand-whisked emerald Uji matcha over silky chilled young coconut milk and a cloud of aerated oat cold foam for a lush yet featherlight cup.',
    tastingNotes: ['Fresh Young Coconut', 'Emerald Uji Matcha', 'Vanilla Cloud Foam', 'Silky Finish'],
    bestWayToEnjoy:
      'Admire the emerald waterfall cascading through the chilled coconut milk first, then stir gently twice so each sip balances creamy coconut sweetness with bright matcha umami.',
    bestTimeOfDay: 'Sunlit Midday Refresh',
    vessel: '16 oz Clear Iced Café Glass',
    prepTime: '4 min',
    servingTemp: 'Iced · 38°F',
    sensory: { sweetness: 3, brightness: 3, richness: 4, aroma: 4 },
    ingredients: [
      {
        name: 'First-Harvest Uji Ceremonial Matcha',
        amount1x: '2.5 g',
        amount2x: '5 g',
        role: 'Whisked smooth with 2 oz 175°F spring water',
      },
      {
        name: 'Chilled Organic Young Coconut Milk',
        amount1x: '6 oz',
        amount2x: '12 oz',
        role: 'Silky tropical base',
      },
      {
        name: 'Aerated Barista Oat Cloud Foam',
        amount1x: '2.5 oz',
        amount2x: '5 oz',
        role: 'Cold-whipped to velvety ribbon peaks',
      },
      {
        name: 'Madagascar Vanilla Bean Syrup',
        amount1x: '0.5 oz',
        amount2x: '1 oz',
        role: 'Aromatic sweetness',
      },
      {
        name: 'Crystal Clear Ice Cubes',
        amount1x: '1 cup',
        amount2x: '2 cups',
        role: 'Slow-melt chill',
      },
    ],
    steps: [
      {
        title: 'Whisk Emerald Matcha Shot',
        instruction:
          'Sift Uji ceremonial matcha into a spouted katakuchi bowl and whisk briskly with 175°F water until smooth and frothy.',
        duration: '40 sec',
      },
      {
        title: 'Build Coconut Base',
        instruction:
          'Fill a clear 16 oz glass with crystal ice, Madagascar vanilla syrup, and chilled young coconut milk.',
        duration: '25 sec',
      },
      {
        title: 'Layer Oat Cloud Foam',
        instruction:
          'Spoon or pour velvety cold-whipped oat cloud foam cleanly across the top of the coconut milk.',
        duration: '20 sec',
      },
      {
        title: 'Cascade Matcha Pour',
        instruction:
          'Slowly pour the emerald whisked matcha over the cloud foam so delicate green ribbons swirl downward.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Flaky buttery pastry and nutty sesame balance the light tropical coconut cloud.',
      },
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'Tropical stone-fruit brightness complements coconut milk beautifully for shared tables.',
      },
    ],
    baristaTip:
      'Pouring the whisked matcha gently against the back of a cold bar spoon creates a clean emerald cascade without collapsing the aerated cloud foam.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 195,
      totalFatG: 9,
      saturatedFatG: 7,
      carbsG: 26,
      fiberG: 1.5,
      sugarsG: 17,
      addedSugarsG: 11,
      proteinG: 2.5,
      sodiumMg: 65,
      caffeineMg: 70,
      allergens: 'Contains coconut (tree nut) and certified gluten-free oat. 100% vegan and dairy-free.',
    },
    sourcing:
      'First-harvest Uji ceremonial matcha; cold-pressed Thai young coconut milk; house-steeped Madagascar Bourbon vanilla.',
    customizations: [
      'Unsweetened or half-sweet vanilla option',
      'Swap coconut milk for barista oat or almond milk',
      'Add a pinch of toasted coconut flake garnish',
    ],
  },

  'yuzu-sparkling-matcha-tonic': {
    inspiration:
      'Inspired by modern Tokyo specialty tea bars that treat ceremonial matcha with the same botanical precision as fine citrus spritzes—aromatic Kochi yuzu and crisp quinine tonic lift matcha’s vibrant green sweetness into an effervescent refresher.',
    tastingNotes: ['Aromatic Kochi Yuzu', 'Crisp Botanical Tonic', 'Emerald Ceremonial Matcha', 'Fresh Mint'],
    bestWayToEnjoy:
      'Take one sip through the straw to taste the sparkling citrus tonic, then swirl gently so the emerald matcha layer mingles into a frothy, electric green spritz.',
    bestTimeOfDay: 'Crisp Afternoon Pick-Me-Up',
    vessel: '12 oz Tall Fluted Highball Glass with Brass Straw',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 37°F',
    sensory: { sweetness: 2, brightness: 5, richness: 1, aroma: 5 },
    ingredients: [
      {
        name: 'First-Harvest Uji Ceremonial Matcha',
        amount1x: '2 g',
        amount2x: '4 g',
        role: 'Whisked with 2 oz 175°F spring water until silky',
      },
      {
        name: 'House Kochi Yuzu Citrus Cordial',
        amount1x: '0.75 oz',
        amount2x: '1.5 oz',
        role: 'Aromatic Japanese citrus lift',
      },
      {
        name: 'Chilled Botanical Quinine Tonic Water',
        amount1x: '6.5 oz',
        amount2x: '13 oz',
        role: 'Effervescent sparkling backbone',
      },
      {
        name: 'Golden Yuzu Wheel & Garden Mint Sprig',
        amount1x: '1 wheel + 1 sprig',
        amount2x: '2 wheels + 2 sprigs',
        role: 'Fresh aromatic garnish',
      },
    ],
    steps: [
      {
        title: 'Whisk & Rest Matcha',
        instruction:
          'Whisk sifted Uji ceremonial matcha with 175°F spring water until completely smooth and luminous green, then let rest briefly.',
        duration: '40 sec',
      },
      {
        title: 'Build Sparkling Yuzu Base',
        instruction:
          'Fill a tall fluted highball glass with large clear ice cubes, measure in house Kochi yuzu cordial, and top slowly with chilled botanical tonic water.',
        duration: '30 sec',
      },
      {
        title: 'Float Matcha Layer',
        instruction:
          'Pour the whisked matcha gently onto an exposed ice cube so it floats cleanly above the sparkling citrus tonic without foaming over.',
        duration: '20 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Tuck a thin golden citrus wheel and gently slapped mint sprig at the rim and serve immediately with a brass straw.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Nutty pistachio buttercream softens the zesty yuzu and crisp tonic bitterness.',
      },
      {
        itemId: 'yuzu-blossom-green-tea',
        name: 'Yuzu Blossom Green Tea',
        reason: 'A natural tasting flight comparing still cold-brew sencha against sparkling ceremonial matcha.',
      },
    ],
    baristaTip:
      'Pour the matcha onto an exposed ice cube rather than directly into the tonic—the ice disperses the pour cleanly and prevents the carbonation from foaming over.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 95,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 23,
      fiberG: 0.5,
      sugarsG: 20,
      addedSugarsG: 16,
      proteinG: 1,
      sodiumMg: 15,
      caffeineMg: 60,
      allergens: 'Free of top 9 allergens. 100% vegan, dairy-free, and gluten-free.',
    },
    sourcing:
      'Uji ceremonial matcha; cold-pressed Kochi Prefecture yuzu juice; small-batch cinchona bark botanical tonic.',
    customizations: [
      'Swap tonic water for zero-calorie sparkling mineral water',
      'Half-sweet yuzu cordial option available',
      'Add a splash of elderflower botanical mist',
    ],
  },

  'strawberry-cream-matcha-latte': {
    inspiration:
      'A celebration of peak-season California strawberries and ceremonial Kyoto matcha: we slow-macerate ripe strawberries with cane sugar and a whisper of lemon, then layer them beneath velvety oat milk and freshly hand-whisked Uji matcha microfoam.',
    tastingNotes: ['Sun-Ripened Strawberry', 'Velvety Oat Cream', 'Ceremonial Uji Matcha', 'Madagascar Vanilla'],
    bestWayToEnjoy:
      'Pause to take in the ruby, ivory, and emerald tri-layer presentation, then swirl thoroughly with your straw so juicy strawberry pieces brighten every velvety sip.',
    bestTimeOfDay: 'Late Morning or Dessert Latte',
    vessel: '16 oz Clear Ribbed Café Glass',
    prepTime: '4 min',
    servingTemp: 'Iced · 39°F',
    sensory: { sweetness: 4, brightness: 4, richness: 4, aroma: 4 },
    ingredients: [
      {
        name: 'House Macerated Ruby Strawberry Compote',
        amount1x: '2 oz',
        amount2x: '4 oz',
        role: 'Crushed fresh strawberries, organic cane sugar, lemon zest',
      },
      {
        name: 'Chilled Barista Oat Milk',
        amount1x: '6.5 oz',
        amount2x: '13 oz',
        role: 'Velvety middle layer',
      },
      {
        name: 'First-Harvest Uji Ceremonial Matcha',
        amount1x: '2.5 g',
        amount2x: '5 g',
        role: 'Hand-whisked with 2 oz 175°F spring water',
      },
      {
        name: 'Madagascar Vanilla Bean Syrup',
        amount1x: '0.25 oz',
        amount2x: '0.5 oz',
        role: 'Warm floral bridge',
      },
      {
        name: 'Fresh Halved Strawberry Garnish',
        amount1x: '1 berry',
        amount2x: '2 berries',
        role: 'Plated on saucer',
      },
    ],
    steps: [
      {
        title: 'Spoon Ruby Strawberry Base',
        instruction:
          'Spoon house-macerated ruby strawberry compote into the base of a chilled ribbed glass, gently pressing a few fruit edges along the glass wall.',
        duration: '20 sec',
      },
      {
        title: 'Layer Ice & Oat Milk',
        instruction:
          'Fill three-quarters full with crystal ice, add vanilla syrup, and pour chilled barista oat milk cleanly over the strawberry base.',
        duration: '25 sec',
      },
      {
        title: 'Whisk Ceremonial Matcha',
        instruction:
          'Whisk sifted ceremonial Uji matcha with 175°F spring water until topped with thick, velvety emerald microfoam.',
        duration: '35 sec',
      },
      {
        title: 'Float Matcha & Plate',
        instruction:
          'Float the whisked matcha slowly over the oat milk to form three vivid layers and serve with a fresh halved strawberry on the saucer.',
        duration: '20 sec',
      },
    ],
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Berry acidity and pistachio almond sweetness echo classic French patisserie pairings.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Double down on Uji matcha craft with a crisp laminated pastry.',
      },
    ],
    baristaTip:
      'A tiny pinch of fresh lemon juice in the strawberry compote keeps the ruby color luminous and prevents the fruit layer from tasting overly jammy against creamy oat milk.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 230,
      totalFatG: 5,
      saturatedFatG: 0.5,
      carbsG: 41,
      fiberG: 2.5,
      sugarsG: 29,
      addedSugarsG: 16,
      proteinG: 3.5,
      sodiumMg: 85,
      caffeineMg: 70,
      allergens: 'Contains certified gluten-free oat. 100% vegan and dairy-free.',
    },
    sourcing:
      'Watsonville organic strawberries macerated in-house daily; first-harvest Uji ceremonial matcha; organic barista oat milk.',
    customizations: [
      'Choose whole milk, almond milk, or coconut milk',
      'Half-sweet strawberry compote option',
      'Upgrade to double ceremonial matcha for a bolder tea finish',
    ],
  },

  'wild-blueberry-matcha-cooler': {
    inspiration:
      'Crafted to unite two antioxidant powerhouses in one striking glass: tart wild Maine blueberries simmered briefly with Meyer lemon zest meet chilled oat milk and sweet emerald Uji matcha.',
    tastingNotes: ['Wild Maine Blueberry', 'Bright Lemon Zest', 'Sweet Ceremonial Matcha', 'Silky Oat Swirl'],
    bestWayToEnjoy:
      'Swirl gently before sipping so the violet blueberry ribbons marble through the chilled milk and vivid green matcha.',
    bestTimeOfDay: 'Bright Midday or Post-Walk Boost',
    vessel: '14 oz Clear Stemmed Café Glass',
    prepTime: '4 min',
    servingTemp: 'Iced · 38°F',
    sensory: { sweetness: 3, brightness: 4, richness: 3, aroma: 4 },
    ingredients: [
      {
        name: 'House Wild Blueberry & Lemon Compote',
        amount1x: '1.75 oz',
        amount2x: '3.5 oz',
        role: 'Whole wild blueberries gently crushed with Meyer lemon',
      },
      {
        name: 'Chilled Barista Oat Milk',
        amount1x: '5.5 oz',
        amount2x: '11 oz',
        role: 'Silky marbled canvas',
      },
      {
        name: 'First-Harvest Uji Ceremonial Matcha',
        amount1x: '2.5 g',
        amount2x: '5 g',
        role: 'Whisked smooth with 2 oz 175°F spring water',
      },
      {
        name: 'Fresh Wild Blueberries & Garden Mint Garnish',
        amount1x: '5 berries + 1 sprig',
        amount2x: '10 berries + 2 sprigs',
        role: 'Aromatic presentation',
      },
    ],
    steps: [
      {
        title: 'Base with Wild Blueberries',
        instruction:
          'Spoon chilled wild blueberry compote into the bottom of a stemmed glass, leaving whole berries visible near the glass wall.',
        duration: '20 sec',
      },
      {
        title: 'Marble with Oat Milk',
        instruction:
          'Add crystal ice cubes and pour chilled oat milk slowly down the side so soft violet swirls rise into the milk.',
        duration: '25 sec',
      },
      {
        title: 'Whisk Emerald Matcha',
        instruction:
          'Whisk sifted Uji ceremonial matcha with 175°F spring water until frothy and lump-free.',
        duration: '35 sec',
      },
      {
        title: 'Float & Garnish',
        instruction:
          'Float the emerald matcha over the top and serve with fresh wild blueberries and mint on the stoneware coaster.',
        duration: '20 sec',
      },
    ],
    pairings: [
      {
        itemId: 'wild-berry-hibiscus-cloud',
        name: 'Wild Berry & Hibiscus Cloud',
        reason: 'Shares dark orchard berry notes for a vibrant antioxidant tasting duo.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm toasted sesame pastry pairs cleanly with tart wild blueberry and cool matcha.',
      },
    ],
    baristaTip:
      'Wild lowbush blueberries pack twice the deep anthocyanin pigment and tangy intensity of cultivated berries, cutting effortlessly through creamy oat milk.',
    nutrition: {
      servingSize: '14 fl oz (414 ml)',
      calories: 190,
      totalFatG: 4.5,
      saturatedFatG: 0.5,
      carbsG: 34,
      fiberG: 2.5,
      sugarsG: 22,
      addedSugarsG: 12,
      proteinG: 3,
      sodiumMg: 70,
      caffeineMg: 70,
      allergens: 'Contains certified gluten-free oat. 100% vegan and dairy-free.',
    },
    sourcing:
      'Wild Maine lowbush blueberries; Uji first-harvest ceremonial matcha; organic California Meyer lemons.',
    customizations: [
      'Make it lighter with chilled spring water instead of oat milk',
      'Adjust sweetness (0%, 50%, or 100%)',
      'Swap oat milk for coconut or whole dairy milk',
    ],
  },

  'jasmine-pear-cold-brew-green-tea': {
    inspiration:
      'Inspired by slow cold-extraction green tea craft across Kyoto and Fujian: scenting spring green tea leaves overnight with fresh night-blooming jasmine blossoms and cold-steeping for 8 hours yields a crystalline, zero-bitterness infusion kissed with crisp Asian pear.',
    tastingNotes: ['Night-Blooming Jasmine', 'Crisp Asian Pear', 'Sweet Sencha Jade', 'Whisper of Blossom Honey'],
    bestWayToEnjoy:
      'Pour directly from the chilled glass carafe over fresh ice and translucent Asian pear slices, inhaling the delicate white floral aroma before your first crisp sip.',
    bestTimeOfDay: 'Serene Afternoon or Paired with Lunch',
    vessel: '14 oz Minimalist Tasting Glass with Glass Tea Carafe',
    prepTime: '3 min (cold-steeped 8 hours in advance)',
    servingTemp: 'Chilled · 40°F',
    sensory: { sweetness: 2, brightness: 4, richness: 1, aroma: 5 },
    ingredients: [
      {
        name: '8-Hour Cold-Steeped Fujian Jasmine & Sencha Tea',
        amount1x: '8 oz',
        amount2x: '16 oz',
        role: 'Whole loose-leaf buds steeped at 39°F for silky clarity',
      },
      {
        name: 'Cold-Pressed Asian Pear Nectar',
        amount1x: '2 oz',
        amount2x: '4 oz',
        role: 'Crisp orchard fruit sweetness',
      },
      {
        name: 'Light Wildflower Honey or Agave Syrup',
        amount1x: '0.25 oz',
        amount2x: '0.5 oz',
        role: 'Delicate floral roundness',
      },
      {
        name: 'Fresh Meyer Lemon Squeeze',
        amount1x: '0.25 oz',
        amount2x: '0.5 oz',
        role: 'Bright clean finish',
      },
      {
        name: 'Translucent Asian Pear Slices & White Jasmine Blossoms',
        amount1x: '2 thin slices + blossoms',
        amount2x: '4 thin slices + blossoms',
        role: 'Botanical garnish',
      },
    ],
    steps: [
      {
        title: '8-Hour Cold Extraction',
        instruction:
          'Cold-steep whole jasmine silver-needle and spring sencha leaves in filtered water at 39°F for 8 hours, then strain cleanly through fine linen.',
        duration: '8 hr (pre-steeped)',
      },
      {
        title: 'Infuse Pear & Citrus',
        instruction:
          'Combine chilled Asian pear nectar, fresh Meyer lemon, and a touch of light blossom syrup in a mixing carafe.',
        duration: '20 sec',
      },
      {
        title: 'Unite Tea & Carafe',
        instruction:
          'Pour in the luminous pale-jade cold-steeped green tea and stir gently to preserve crystalline clarity.',
        duration: '20 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Serve over crystal ice cubes tucked with razor-thin Asian pear slices and delicate white jasmine blossoms.',
        duration: '20 sec',
      },
    ],
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate white floral tea lifts the rosewater and pistachio meringue effortlessly.',
      },
      {
        itemId: 'yuzu-blossom-green-tea',
        name: 'Yuzu Blossom Green Tea',
        reason: 'Explore floral pear serenity alongside bright Japanese yuzu citrus.',
      },
    ],
    baristaTip:
      'Cold-steeping green tea extracts fragrant aromatics and sweet L-theanine while leaving astringent tannins behind—resulting in a luminous cup that never turns bitter.',
    nutrition: {
      servingSize: '14 fl oz (414 ml)',
      calories: 75,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 19,
      fiberG: 0.5,
      sugarsG: 16,
      addedSugarsG: 5,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 30,
      allergens: 'Free of top 9 allergens. 100% vegan (agave default), gluten-free, and low sugar.',
    },
    sourcing:
      'Fujian spring-harvest jasmine-scented green tea buds; Shizuoka sencha; orchard-grown California Asian pears.',
    customizations: [
      'Serve unsweetened for pure loose-leaf floral tea character',
      'Request sparkling pour with crisp mineral soda',
      'Swap honey for organic raw agave (vegan default)',
    ],
  },

  'hojicha-brown-sugar-latte': {
    inspiration:
      'Originating in Kyoto in the 1920s, hojicha is Japanese green tea gently roasted over charcoal until its emerald leaves turn warm chestnut brown—transforming grassy notes into cozy roasted cocoa, toasted hazelnut, and naturally low caffeine.',
    tastingNotes: ['Charcoal-Roasted Tea', 'Okinawa Caramel', 'Toasted Hazelnut', 'Velvety Microfoam'],
    bestWayToEnjoy:
      'Order hot in a warmed stoneware cup on cool mornings, or iced over crystal cubes for an afternoon caramel-toasted pick-me-up that won’t keep you awake at night.',
    bestTimeOfDay: 'Cozy Afternoon or Evening Wind-Down',
    vessel: '12 oz Ceramic Cup (Hot) or 16 oz Clear Glass (Iced)',
    prepTime: '4 min',
    servingTemp: 'Hot · 150°F or Iced · 39°F',
    sensory: { sweetness: 3, brightness: 1, richness: 4, aroma: 5 },
    ingredients: [
      {
        name: 'Stone-Milled Charcoal-Roasted Kyoto Hojicha Powder',
        amount1x: '3 g (1.5 tsp)',
        amount2x: '6 g (3 tsp)',
        role: 'First-roast karigane stems and leaves for rich sweetness',
      },
      {
        name: 'Filtered Hot Water (185°F)',
        amount1x: '2 oz',
        amount2x: '4 oz',
        role: 'Blooms toasted cocoa aromatics',
      },
      {
        name: 'House Okinawa Brown Sugar Syrup',
        amount1x: '0.75 oz',
        amount2x: '1.5 oz',
        role: 'Mineral caramel depth',
      },
      {
        name: 'Organic Whole Milk or Barista Oat Milk',
        amount1x: '8 oz',
        amount2x: '16 oz',
        role: 'Glossy steamed or chilled texture',
      },
      {
        name: 'Fine Roasted Hojicha Dusting',
        amount1x: '1 pinch',
        amount2x: '2 pinches',
        role: 'Aromatic finish',
      },
    ],
    steps: [
      {
        title: 'Whisk Roasted Hojicha Base',
        instruction:
          'Sift stone-milled Kyoto hojicha powder into a warm bowl and whisk briskly with 185°F filtered water until deep amber and lump-free.',
        duration: '35 sec',
      },
      {
        title: 'Sweeten Warm Concentrate',
        instruction:
          'Stir in house-simmered Okinawa brown sugar syrup while the roasted tea base is warm so caramel notes integrate seamlessly.',
        duration: '15 sec',
      },
      {
        title: 'Texture Milk or Pour Iced',
        instruction:
          'Steam milk to glossy 150°F microfoam (or pour chilled milk over crystal clear ice cubes for iced service).',
        duration: '45 sec',
      },
      {
        title: 'Combine & Dust',
        instruction:
          'Unite the roasted tea concentrate and velvety milk, finishing with a delicate dusting of roasted hojicha across the foam.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Roasted black sesame and charcoal-roasted hojicha share deep, nutty caramelized harmonies.',
      },
      {
        itemId: 'traditional-ceremonial-matcha',
        name: 'Traditional Ceremonial Usucha Matcha',
        reason: 'Experience the full spectrum of Kyoto green tea—unroasted emerald tencha beside charcoal-roasted hojicha.',
      },
    ],
    baristaTip:
      'Roasting green tea leaves volatilizes most of the caffeine, making hojicha an ideal café latte for late afternoons or guests sensitive to coffee.',
    nutrition: {
      servingSize: '12 fl oz Hot (355 ml)',
      calories: 215,
      totalFatG: 7,
      saturatedFatG: 4,
      carbsG: 31,
      fiberG: 0.5,
      sugarsG: 26,
      addedSugarsG: 14,
      proteinG: 7,
      sodiumMg: 105,
      caffeineMg: 20,
      allergens: 'Contains dairy (swap for barista oat or almond milk for 100% vegan & dairy-free). Gluten-free.',
    },
    sourcing:
      'Charcoal-roasted Uji karigane hojicha milled fresh in small batches; Okinawa kokuto black sugar; pasture-raised local milk or organic barista oat.',
    customizations: [
      'Available hot or iced',
      'Swap for organic barista oat milk (recommended vegan pairing)',
      'Adjust brown sugar sweetness (half-sweet or unsweetened)',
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

  'dragonfruit-pineapple-sunset': {
    inspiration:
      'A radiant tribute to coastal tropical fruit stands: vibrant ruby-magenta red dragonfruit (pitaya) and golden sun-ripened Maui pineapple are blended separately, then hand-marbled with velvety coconut cream so every draw reveals a dazzling sunset ribbon.',
    tastingNotes: ['Electric Red Pitaya', 'Golden Maui Pineapple', 'Silky Coconut Cream', 'Bright Key Lime'],
    bestWayToEnjoy:
      'Admire the vivid magenta, gold, and ivory sunset marbling first, then sip slowly from bottom to top to taste how sweet golden pineapple lifts tart dragonfruit.',
    bestTimeOfDay: 'Sunlit Morning or Afternoon Refresh',
    vessel: '16 oz Tall Fluted Glass with Brass Straw',
    prepTime: '4 min',
    servingTemp: 'Frosty Blended · 32°F',
    sensory: { sweetness: 4, brightness: 4, richness: 3, aroma: 4 },
    ingredients: [
      {
        name: 'Organic Red Pitaya (Dragonfruit) Purée',
        amount1x: '100 g (3.5 oz)',
        amount2x: '200 g (7 oz)',
        role: 'Electric natural magenta pigment & crisp berry-melon flavor',
      },
      {
        name: 'Frozen Sun-Ripened Maui Pineapple Chunks',
        amount1x: '1 cup',
        amount2x: '2 cups',
        role: 'Bright golden tropical core',
      },
      {
        name: 'Chilled Young Coconut Cream & Water',
        amount1x: '4.5 oz',
        amount2x: '9 oz',
        role: 'Silky white marbling ribbons',
      },
      {
        name: 'Frozen Ripe Banana & Fresh Lime Juice',
        amount1x: '0.5 banana + 0.5 oz lime',
        amount2x: '1 banana + 1 oz lime',
        role: 'Natural creamy body & citrus snap',
      },
      {
        name: 'Fresh Pineapple Wedge, Pitaya Slice & Mint',
        amount1x: '1 garnish set',
        amount2x: '2 garnish sets',
        role: 'Sunlit tropical plating',
      },
    ],
    steps: [
      {
        title: 'Blend Golden Pineapple Base',
        instruction:
          'Pulse frozen Maui pineapple, half a banana, lime juice, and coconut water until thick, bright gold, and silky smooth.',
        duration: '35 sec',
      },
      {
        title: 'Blend Electric Pitaya Layer',
        instruction:
          'Blend frozen red pitaya purée with a splash of chilled coconut water until vibrant magenta and spoonably thick.',
        duration: '25 sec',
      },
      {
        title: 'Marble with Coconut Cream',
        instruction:
          'Ribbon chilled coconut cream along the inside wall of a tall fluted glass, alternating scoops of golden pineapple and magenta pitaya.',
        duration: '30 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Crown with a fresh pineapple triangle, ruby dragonfruit wedge, and crisp mint sprig alongside a brass straw.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate floral almond shells pair effortlessly with bright tropical pitaya and coconut.',
      },
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'Side-by-side tropical tasting flight showcasing saffron mango beside electric magenta pitaya.',
      },
    ],
    baristaTip:
      'Blending the golden pineapple and magenta pitaya separately keeps their natural pigments crisp and vivid instead of turning muted orange.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 235,
      totalFatG: 5,
      saturatedFatG: 4.5,
      carbsG: 47,
      fiberG: 6,
      sugarsG: 31,
      addedSugarsG: 0,
      proteinG: 2.5,
      sodiumMg: 25,
      caffeineMg: 0,
      allergens: 'Contains coconut (tree nut). 100% vegan, dairy-free, gluten-free, and zero added sugar.',
    },
    sourcing:
      'Organic Costa Rican red pitaya; sun-ripened Hawaiian pineapple; cold-pressed Thai young coconut cream.',
    customizations: [
      'Add organic hemp hearts or plant protein boost',
      'Swap coconut cream for Greek yogurt',
      'Add fresh grated ginger for a zesty tropical kick',
    ],
  },

  'acai-blackberry-garden': {
    inspiration:
      'Inspired by authentic Brazilian açaí craft in Rio and Belém: we start with deeply rich, unsweetened organic Amazonian açaí berries, blending them with wild blackberries, blueberries, chia seeds, and airy swirls of probiotic coconut yogurt.',
    tastingNotes: ['Wild Amazonian Açaí', 'Plump Blackberry', 'Dark Cacao Undertone', 'Velvety Coconut Yogurt'],
    bestWayToEnjoy:
      'Sip steadily through the wide brass straw so the tangy coconut yogurt ribbons balance the deep, earthy-berry richness of unsweetened açaí.',
    bestTimeOfDay: 'Antioxidant Morning or Post-Workout Recovery',
    vessel: '16 oz Clear Tumbler Glass on Stoneware Saucer',
    prepTime: '4 min',
    servingTemp: 'Frosty Blended · 33°F',
    sensory: { sweetness: 3, brightness: 4, richness: 4, aroma: 4 },
    ingredients: [
      {
        name: 'Unsweetened Organic Amazonian Açaí Purée',
        amount1x: '100 g',
        amount2x: '200 g',
        role: 'Deep jewel-violet pigment & antioxidant backbone',
      },
      {
        name: 'Frozen Wild Blackberries & Blueberries',
        amount1x: '1 cup total',
        amount2x: '2 cups total',
        role: 'Rich orchard berry intensity',
      },
      {
        name: 'Whipped Probiotic Coconut Yogurt',
        amount1x: '2.5 oz',
        amount2x: '5 oz',
        role: 'Creamy white interior glass swirl',
      },
      {
        name: 'Organic Black Chia Seeds & Ripe Banana',
        amount1x: '1.5 tsp chia + 0.5 banana',
        amount2x: '3 tsp chia + 1 banana',
        role: 'Omega-3 texture & smooth body',
      },
      {
        name: 'Pressed Organic Apple & Pomegranate Splash',
        amount1x: '3.5 oz',
        amount2x: '7 oz',
        role: 'Bright fruit blend liquid',
      },
    ],
    steps: [
      {
        title: 'Swirl Glass with Coconut Yogurt',
        instruction:
          'Drag ribbons of chilled probiotic coconut yogurt along the inside of a clear tumbler using the back of a spoon.',
        duration: '20 sec',
      },
      {
        title: 'Blend Açaí & Dark Berries',
        instruction:
          'Blend unsweetened Amazonian açaí purée, wild blackberries, blueberries, banana, and chilled apple-pomegranate splash until deeply velvety.',
        duration: '45 sec',
      },
      {
        title: 'Fold in Organic Chia',
        instruction:
          'Pour smoothly into the yogurt-swirled glass and finish the crown with organic black chia seeds and a crisp mint leaf.',
        duration: '20 sec',
      },
      {
        title: 'Plate with Fresh Berries',
        instruction:
          'Serve on a speckled stoneware saucer alongside fresh plump blackberries and blueberries.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Toasted nutty pastry adds warm crunch beside cool, jewel-toned açaí.',
      },
      {
        itemId: 'cacao-peanut-banana-velvet',
        name: 'Cacao, Roasted Peanut & Banana Velvet',
        reason: 'A classic Brazilian bowl duo—deep açaí berries alongside rich cacao and roasted peanut.',
      },
    ],
    baristaTip:
      'Always use unsweetened açaí packs—its natural dark-berry and subtle cacao notes shine far brighter without refined cane syrup.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 265,
      totalFatG: 7.5,
      saturatedFatG: 3,
      carbsG: 46,
      fiberG: 9,
      sugarsG: 26,
      addedSugarsG: 0,
      proteinG: 4.5,
      sodiumMg: 30,
      caffeineMg: 0,
      allergens: 'Contains coconut (tree nut). 100% vegan, dairy-free, gluten-free, and zero added sugar.',
    },
    sourcing:
      'Wild-harvested organic Pará Amazonian açaí; Oregon marionberries and blackberries; organic black chia seeds.',
    customizations: [
      'Add a spoonful of roasted almond or peanut butter',
      'Swap coconut yogurt for high-protein Greek yogurt',
      'Skip banana for a lower-carb berry blend',
    ],
  },

  'valencia-orange-carrot-ginger': {
    inspiration:
      'Reimagining the classic fresh-pressed carrot-orange-ginger tonic as a lush, sun-drenched smoothie: sweet Valencia orange segments, cold-pressed heirloom carrot juice, ruby blood orange, and zesty ginger root deliver radiant sunrise color and clean energy.',
    tastingNotes: ['Sun-Sweet Valencia Orange', 'Heirloom Sweet Carrot', 'Warm Golden Ginger', 'Velvety Citrus Cream'],
    bestWayToEnjoy:
      'Sip chilled right away while the freshly grated ginger perfume lifts the bright Valencia and blood orange oils.',
    bestTimeOfDay: 'Bright Immunity Morning',
    vessel: '16 oz Clear Ribbed Glass with Brass Straw',
    prepTime: '4 min',
    servingTemp: 'Chilled Blended · 35°F',
    sensory: { sweetness: 3, brightness: 5, richness: 2, aroma: 5 },
    ingredients: [
      {
        name: 'Cold-Pressed Heirloom Carrot Juice',
        amount1x: '4.5 oz',
        amount2x: '9 oz',
        role: 'Luminous sunrise orange hue & earthy sweetness',
      },
      {
        name: 'Fresh Peeled Valencia & Blood Orange Segments',
        amount1x: '1 whole orange',
        amount2x: '2 whole oranges',
        role: 'Juicy vitamin-C citrus brightness',
      },
      {
        name: 'Freshly Grated Organic Peruvian Ginger Root',
        amount1x: '1 tsp',
        amount2x: '2 tsp',
        role: 'Warm invigorating spice',
      },
      {
        name: 'Greek Yogurt (or Coconut Yogurt) & Frozen Mango',
        amount1x: '3 oz yogurt + 0.5 cup mango',
        amount2x: '6 oz yogurt + 1 cup mango',
        role: 'Silky sunshine smoothie body',
      },
      {
        name: 'Fresh Valencia Wheel & Blood Orange Wedge',
        amount1x: '1 wheel + 1 wedge',
        amount2x: '2 wheels + 2 wedges',
        role: 'Luminous citrus presentation',
      },
    ],
    steps: [
      {
        title: 'Combine Carrot & Whole Citrus',
        instruction:
          'Pour cold-pressed heirloom carrot juice into the blender with freshly peeled Valencia orange segments and a squeeze of ruby blood orange.',
        duration: '20 sec',
      },
      {
        title: 'Add Ginger, Mango & Yogurt',
        instruction:
          'Add frozen golden mango, chilled yogurt, freshly grated ginger root, and a handful of crystal ice cubes.',
        duration: '20 sec',
      },
      {
        title: 'Blend to Luminous Silk',
        instruction:
          'Blend on high until completely velvety and glowing tangerine orange with zero fibrous pulp.',
        duration: '45 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Pour into a ribbed café glass, finish with a pinch of bright ginger-orange zest, and garnish with a Valencia wheel and blood orange wedge.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'blood-orange-rosemary-fizz',
        name: 'Blood Orange & Rosemary Fizz',
        reason: 'Double citrus brightness pairing creamy carrot-orange with sparkling rosemary fizz.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Sweet pistachio almond buttercream balances warm ginger spice.',
      },
    ],
    baristaTip:
      'Using whole peeled Valencia segments instead of orange juice alone retains pectin fiber, creating a naturally velvety emulsion with heirloom carrot juice.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 210,
      totalFatG: 2,
      saturatedFatG: 1,
      carbsG: 41,
      fiberG: 4.5,
      sugarsG: 30,
      addedSugarsG: 0,
      proteinG: 8,
      sodiumMg: 95,
      caffeineMg: 0,
      allergens: 'Contains Dairy (Greek yogurt; swap for coconut yogurt for 100% vegan). Gluten-free.',
    },
    sourcing:
      'California Valencia and Moro blood oranges; organic Salinas Valley heirloom carrots; fresh Peruvian yellow ginger.',
    customizations: [
      'Make 100% vegan with whipped coconut yogurt or oat milk',
      'Extra ginger kick (+1 tsp fresh cold-pressed ginger)',
      'Add a pinch of fresh turmeric & cracked black pepper',
    ],
  },

  'velvet-avocado-lime-coconut': {
    inspiration:
      'Inspired by beloved Southeast Asian avocado shakes (sinh tố bơ) and coastal key-lime crema: ripe Hass avocado lends an impossibly plush, mousse-like creaminess without a drop of dairy, brightened by tart key lime zest and chilled young coconut.',
    tastingNotes: ['Buttery Hass Avocado', 'Zesty Key Lime', 'Young Coconut Cream', 'Sweet Golden Pineapple'],
    bestWayToEnjoy:
      'Draw through the brass straw to experience the cool pistachio-jade velvet beneath the lightly whipped coconut cloud and aromatic lime zest.',
    bestTimeOfDay: 'Satisfying Midday Meal or Afternoon Treat',
    vessel: '16 oz Stemmed Café Glass on Ceramic Saucer',
    prepTime: '4 min',
    servingTemp: 'Frosty Velvet · 34°F',
    sensory: { sweetness: 3, brightness: 4, richness: 5, aroma: 4 },
    ingredients: [
      {
        name: 'Ripe California Hass Avocado',
        amount1x: '0.5 whole avocado',
        amount2x: '1 whole avocado',
        role: 'Silky pastel-jade mousse body & heart-healthy fats',
      },
      {
        name: 'Chilled Young Coconut Water & Coconut Cream',
        amount1x: '5 oz water + 1.5 oz cream',
        amount2x: '10 oz water + 3 oz cream',
        role: 'Hydrating tropical richness & cloud topping',
      },
      {
        name: 'Frozen Golden Pineapple & Sweet Banana',
        amount1x: '0.5 cup pineapple + 0.5 banana',
        amount2x: '1 cup pineapple + 1 banana',
        role: 'Bright natural fruit sweetness',
      },
      {
        name: 'Freshly Squeezed Key Lime Juice & Zest',
        amount1x: '0.75 oz juice + 0.5 tsp zest',
        amount2x: '1.5 oz juice + 1 tsp zest',
        role: 'Electric citrus contrast',
      },
      {
        name: 'Fresh Lime Wedge & Ripe Avocado Garnish',
        amount1x: '1 garnish set',
        amount2x: '2 garnish sets',
        role: 'Plated beside stemmed glass',
      },
    ],
    steps: [
      {
        title: 'Emulsify Avocado & Coconut',
        instruction:
          'Blend ripe Hass avocado with chilled young coconut water and fresh key lime juice first until completely glossy and uniform.',
        duration: '25 sec',
      },
      {
        title: 'Blend Frozen Fruit',
        instruction:
          'Add frozen golden pineapple, half a frozen banana, and ice; blend on high until spoonably plush and pastel pistachio-jade.',
        duration: '40 sec',
      },
      {
        title: 'Crown with Coconut Cloud',
        instruction:
          'Pour smoothly into a stemmed café glass and swirl chilled whipped coconut cream across the top.',
        duration: '20 sec',
      },
      {
        title: 'Microplane Key Lime Zest',
        instruction:
          'Finish with freshly grated bright green lime zest directly over the coconut cloud and serve with a lime wedge on the saucer.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'yuzu-blossom-green-tea',
        name: 'Yuzu Blossom Green Tea',
        reason: 'Crisp citrus sencha refreshes the palate alongside velvety avocado-coconut richness.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Flaky warm pastry contrasts wonderfully against cool lime-kissed avocado cream.',
      },
    ],
    baristaTip:
      'Fresh key lime juice not only brightens the rich avocado—it also prevents oxidation so the smoothie holds its luminous pastel jade color from first sip to last.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 310,
      totalFatG: 16,
      saturatedFatG: 6.5,
      carbsG: 39,
      fiberG: 7.5,
      sugarsG: 23,
      addedSugarsG: 0,
      proteinG: 4,
      sodiumMg: 45,
      caffeineMg: 0,
      allergens: 'Contains coconut (tree nut). 100% vegan, dairy-free, gluten-free, and zero added sugar.',
    },
    sourcing:
      'California Santa Barbara Hass avocados; organic Thai young coconuts; fresh Florida key limes.',
    customizations: [
      'Add a scoop of Uji ceremonial matcha for a vibrant green boost',
      'Skip whipped coconut cloud for a lighter finish',
      'Add organic baby spinach for extra greens',
    ],
  },

  'cacao-peanut-banana-velvet': {
    inspiration:
      'A decadent yet clean-ingredient café favorite: single-origin raw Peruvian cacao, stone-ground roasted peanut butter, sweet caramelized Medjool date, and frozen banana blend into a milkshake-velvety cup with zero refined sugar.',
    tastingNotes: ['Single-Origin Raw Cacao', 'Roasted Peanut', 'Caramel Medjool Date', 'Flaky Sea Salt'],
    bestWayToEnjoy:
      'Sip slowly like a chilled artisanal milkshake—each draw finishes with toasted peanut warmth and a hint of Maldon sea salt.',
    bestTimeOfDay: 'Sustained Energy Breakfast or Dessert',
    vessel: '16 oz Heavy Café Glass with Brass Straw',
    prepTime: '4 min',
    servingTemp: 'Thick Frosty · 32°F',
    sensory: { sweetness: 4, brightness: 1, richness: 5, aroma: 4 },
    ingredients: [
      {
        name: 'Single-Origin Raw Peruvian Cacao Powder',
        amount1x: '2 tbsp (12 g)',
        amount2x: '4 tbsp (24 g)',
        role: 'Deep velvety dark chocolate backbone',
      },
      {
        name: 'Stone-Ground Roasted Peanut Butter',
        amount1x: '2 tbsp',
        amount2x: '4 tbsp',
        role: 'Nutty richness & plant protein',
      },
      {
        name: 'Frozen Ripe Banana & Pitted Medjool Date',
        amount1x: '1 whole banana + 1 date',
        amount2x: '2 bananas + 2 dates',
        role: 'Creamy milkshake texture & natural caramel',
      },
      {
        name: 'Chilled Barista Oat Milk',
        amount1x: '8 oz',
        amount2x: '16 oz',
        role: 'Silky plant-based blend',
      },
      {
        name: 'Cacao Nibs & Flaky Sea Salt Garnish',
        amount1x: '1 tsp nibs + 1 pinch salt',
        amount2x: '2 tsp nibs + 2 pinches salt',
        role: 'Crisp chocolate crunch & flavor lift',
      },
    ],
    steps: [
      {
        title: 'Blend Liquid & Medjool Date',
        instruction:
          'Pulse chilled oat milk with the pitted Medjool date and raw Peruvian cacao powder first so the date breaks down seamlessly.',
        duration: '25 sec',
      },
      {
        title: 'Add Roasted Peanut & Banana',
        instruction:
          'Add stone-ground roasted peanut butter, frozen ripe banana coins, and a small scoop of ice.',
        duration: '15 sec',
      },
      {
        title: 'Whip to Milkshake Velvet',
        instruction:
          'Blend on high until thick, glossy, and deeply chocolate-hued with zero grit.',
        duration: '45 sec',
      },
      {
        title: 'Finish with Nibs & Sea Salt',
        instruction:
          'Pour into a chilled glass and crown with roasted cacao nibs and a delicate pinch of flaky sea salt.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'single-origin-espresso',
        name: 'Single-Origin Double Espresso',
        reason: 'Pair alongside a crisp espresso—or ask us to blend a shot right in for a mocha power shake.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Toasted sesame and rich dark cacao make an unforgettable morning indulgence.',
      },
    ],
    baristaTip:
      'A single pinch of flaky sea salt transforms raw cacao and roasted peanut butter from simple sweetness into patisserie-level depth.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 385,
      totalFatG: 17,
      saturatedFatG: 3,
      carbsG: 49,
      fiberG: 8,
      sugarsG: 24,
      addedSugarsG: 0,
      proteinG: 13,
      sodiumMg: 165,
      caffeineMg: 12,
      allergens: 'Contains Peanuts and certified gluten-free oat (swap peanut butter for almond or sunflower butter). 100% vegan and dairy-free.',
    },
    sourcing:
      'Organic fair-trade Peruvian Criollo cacao; small-batch roasted Valencia peanuts; Coachella Valley Medjool dates.',
    customizations: [
      'Swap peanut butter for roasted almond butter or nut-free sunflower seed butter',
      'Add a shot of single-origin cold brew or espresso',
      'Add 20 g organic plant protein powder',
    ],
  },

  'green-glow-pineapple-kiwi': {
    inspiration:
      'Designed to prove that a deeply nutrient-dense fruit-and-vegetable smoothie can taste bright, crisp, and joyful: tender baby spinach and cool English cucumber disappear into a sunlit burst of sweet golden pineapple, tangy green kiwi, and garden mint.',
    tastingNotes: ['Sweet Golden Pineapple', 'Tangy Green Kiwi', 'Crisp Garden Cucumber', 'Cool Fresh Mint'],
    bestWayToEnjoy:
      'Sip ice-cold for a crisp, revitalizing emerald lift—zero grassy heaviness, pure orchard-and-garden freshness.',
    bestTimeOfDay: 'Revitalizing Morning or Post-Studio Reset',
    vessel: '16 oz Clear Highball Glass with Brass Straw',
    prepTime: '4 min',
    servingTemp: 'Crisp Frosty · 34°F',
    sensory: { sweetness: 3, brightness: 5, richness: 2, aroma: 4 },
    ingredients: [
      {
        name: 'Organic Tender Baby Spinach Leaves',
        amount1x: '1.5 packed cups',
        amount2x: '3 packed cups',
        role: 'Vibrant emerald chlorophyll & gentle leafy nutrition',
      },
      {
        name: 'Crisp English Cucumber & Fresh Mint Leaves',
        amount1x: '0.5 cup cucumber + 6 leaves',
        amount2x: '1 cup cucumber + 12 leaves',
        role: 'Cooling botanical hydration',
      },
      {
        name: 'Frozen Golden Pineapple & Ripe Green Kiwi',
        amount1x: '0.75 cup pineapple + 1 kiwi',
        amount2x: '1.5 cups pineapple + 2 kiwis',
        role: 'Bright tropical sweetness & tangy sparkle',
      },
      {
        name: 'Chilled Coconut Water & Meyer Lemon Juice',
        amount1x: '6 oz coconut water + 0.5 oz lemon',
        amount2x: '12 oz coconut water + 1 oz lemon',
        role: 'Electrolyte crispness & vibrant color lock',
      },
      {
        name: 'Fresh Green Kiwi Wheel & Mint Sprig',
        amount1x: '1 wheel + 1 sprig',
        amount2x: '2 wheels + 2 sprigs',
        role: 'Fresh garden garnish',
      },
    ],
    steps: [
      {
        title: 'Liquefy Greens & Cucumber First',
        instruction:
          'Blend tender baby spinach, English cucumber, mint leaves, and chilled coconut water first until completely emerald and silky.',
        duration: '30 sec',
      },
      {
        title: 'Add Pineapple, Kiwi & Lemon',
        instruction:
          'Add frozen golden pineapple, peeled ripe green kiwi, freshly squeezed Meyer lemon, and crystal ice.',
        duration: '15 sec',
      },
      {
        title: 'Blend to Crisp Smoothness',
        instruction:
          'Blend on high until airy, glowing jade-emerald, and completely smooth.',
        duration: '35 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Pour into a chilled glass and finish with a fresh sliced kiwi wheel and bright mint sprig.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'cucumber-mint-sparkling-kombucha',
        name: 'Cucumber Mint Sparkling Kombucha',
        reason: 'Shares crisp garden cucumber and mint aromatics for a refreshing wellness pairing.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Balances a light, garden-fresh green smoothie with crisp savory-sweet pastry.',
      },
    ],
    baristaTip:
      'Blending baby spinach and cucumber with liquid before adding frozen fruit eliminates tiny leaf flecks and yields a velvety, restaurant-grade green smoothie.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 165,
      totalFatG: 0.5,
      saturatedFatG: 0,
      carbsG: 39,
      fiberG: 5.5,
      sugarsG: 27,
      addedSugarsG: 0,
      proteinG: 3.5,
      sodiumMg: 75,
      caffeineMg: 0,
      allergens: 'Contains coconut water (tree nut; swap for filtered spring water if needed). 100% vegan, dairy-free, gluten-free, and zero added sugar.',
    },
    sourcing:
      'Organic Salinas baby spinach; greenhouse English cucumbers; California Hayward green kiwis; young coconut water.',
    customizations: [
      'Add a quarter ripe avocado for extra creaminess',
      'Add fresh grated ginger root for a warming kick',
      'Swap coconut water for cold-brewed sencha green tea',
    ],
  },

  'orchard-peach-raspberry-swirl': {
    inspiration:
      'Our signature seasonal stone-fruit creation inspired by sun-warmed orchard peaches and ruby raspberry Melba parfaits: ripe yellow peaches are blended golden and marbled with tart crushed raspberry purée and cool Greek yogurt clouds.',
    tastingNotes: ['Sun-Ripened Yellow Peach', 'Tart Ruby Raspberry', 'Whipped Greek Yogurt', 'Meyer Lemon Zest'],
    bestWayToEnjoy:
      'Drink slowly through the marbled layers so fragrant sweet peach alternates with bright ruby raspberry tang and cool yogurt cream.',
    bestTimeOfDay: 'Warm Afternoon Seasonal Treat',
    vessel: '16 oz Tall Clear Glass on Terracotta Saucer',
    prepTime: '4 min',
    servingTemp: 'Frosty Marbled · 33°F',
    sensory: { sweetness: 4, brightness: 4, richness: 3, aroma: 5 },
    ingredients: [
      {
        name: 'Peak-Season Yellow Orchard Peaches',
        amount1x: '1.25 cups frozen ripe slices',
        amount2x: '2.5 cups frozen ripe slices',
        role: 'Fragrant sunlit apricot-gold base',
      },
      {
        name: 'Crushed Ruby Red Raspberry Purée',
        amount1x: '2 oz',
        amount2x: '4 oz',
        role: 'Jewel-red tart marbling ribbons',
      },
      {
        name: 'Whipped Grass-Fed Greek Yogurt',
        amount1x: '3.5 oz',
        amount2x: '7 oz',
        role: 'Cool creamy protein-rich swirl',
      },
      {
        name: 'Organic Wildflower Honey & Meyer Lemon Zest',
        amount1x: '1 tsp honey + pinch zest',
        amount2x: '2 tsp honey + 2 pinches zest',
        role: 'Floral stone-fruit elevation',
      },
      {
        name: 'Fresh Ripe Peach Slice & Plump Raspberries',
        amount1x: '1 slice + 2 berries',
        amount2x: '2 slices + 4 berries',
        role: 'Seasonal orchard garnish',
      },
    ],
    steps: [
      {
        title: 'Blend Golden Orchard Peach Base',
        instruction:
          'Blend frozen yellow peaches, half of the Greek yogurt, a splash of chilled milk, wildflower honey, and Meyer lemon zest until luminous gold and thick.',
        duration: '40 sec',
      },
      {
        title: 'Swirl Ruby Raspberry & Yogurt',
        instruction:
          'Spoon ribbons of tart crushed raspberry purée and the remaining whipped Greek yogurt along the inside wall of a tall chilled glass.',
        duration: '20 sec',
      },
      {
        title: 'Pour Marbled Layers',
        instruction:
          'Pour the golden peach smoothie smoothly into the glass, pausing midway to add a final ribbon of ruby raspberry for dramatic color marbling.',
        duration: '25 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Perch a fresh ripe peach wedge on the rim alongside two plump red raspberries and a brass straw.',
        duration: '15 sec',
      },
    ],
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Stone-fruit peach and ruby raspberry harmonize like a classic French summer tart.',
      },
      {
        itemId: 'jasmine-pear-cold-brew-green-tea',
        name: 'Jasmine Pear Cold-Steeped Green Tea',
        reason: 'Light floral orchard tea pairs effortlessly alongside creamy peach-raspberry fruit.',
      },
    ],
    baristaTip:
      'A whisper of fresh Meyer lemon zest unlocks the volatile lactone aromatics in peaches, making the orchard fruit taste even brighter when served ice-cold.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 245,
      totalFatG: 3.5,
      saturatedFatG: 2,
      carbsG: 43,
      fiberG: 5,
      sugarsG: 33,
      addedSugarsG: 5,
      proteinG: 11,
      sodiumMg: 55,
      caffeineMg: 0,
      allergens: 'Contains Dairy (Greek yogurt; swap for coconut yogurt and agave for 100% vegan). Gluten-free.',
    },
    sourcing:
      'Central Valley freestone yellow peaches; California coastal red raspberries; pasture-raised Greek yogurt; local wildflower honey.',
    customizations: [
      'Make 100% vegan with whipped coconut yogurt and raw agave',
      'Skip honey for zero added sweetener',
      'Add a sprinkle of house toasted granola on top',
    ],
  },

  'hibiscus-rosemary-ruby-infusion': {
    inspiration:
      'Drawing from Latin American agua de jamaica and sunlit Mediterranean herb gardens, this ruby-crimson infusion pairs tart whole hibiscus calyces with a savory-pine whisper of fresh rosemary and bright key lime.',
    tastingNotes: ['Tart Crimson Hibiscus', 'Aromatic Garden Rosemary', 'Crisp Key Lime', 'Clean Berry-Cranberry Finish'],
    bestWayToEnjoy:
      'Sip chilled over crystal ice—give the rosemary sprig a gentle brush as you raise the glass to release its evergreen aroma ahead of each tart, jewel-bright sip.',
    bestTimeOfDay: 'Warm Afternoon Reset or Vibrant Midday Sip',
    vessel: '16 oz Cut Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Tart ruby hibiscus cuts cleanly through sweet floral buttercream.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Piney rosemary and crisp acidity refresh buttery laminated pastry.',
      },
    ],
    ingredients: [
      { name: 'Strong cold-chilled organic hibiscus infusion', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Botanical Heart' },
      { name: 'Filtered chilled spring water', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Clarity' },
      { name: 'Freshly squeezed key lime juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Citrus Lift' },
      { name: 'Organic raw blue agave nectar', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Gentle Balance' },
      { name: 'Fresh garden rosemary sprig & dried hibiscus petals', amount1x: '1 sprig & 1 tsp petals', amount2x: '2 sprigs & 2 tsp petals', role: 'Aromatic Garnish' },
      { name: 'Crystal clear ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Steep Whole Hibiscus Calyces',
        instruction:
          'Steep dried organic Hibiscus sabdariffa petals in 200°F water for 10 minutes until deep ruby-crimson, strain through fine mesh, and chill completely.',
        duration: 'Chilled ahead',
      },
      {
        title: 'Balance Lime & Agave',
        instruction:
          'Stir fresh key lime juice and raw blue agave with the chilled hibiscus infusion and filtered spring water until seamless.',
        duration: '25 sec',
      },
      {
        title: 'Pour Over Crystal Ice',
        instruction:
          'Fill a faceted cut-crystal highball glass with clear ice and pour the luminous ruby infusion gently over the cubes.',
        duration: '20 sec',
      },
      {
        title: 'Awaken & Garnish with Rosemary',
        instruction:
          'Lightly slap a fresh rosemary sprig between your palms to unlock its essential oils and tuck it beside a scatter of dried hibiscus petals.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Cold-steeping or quickly chilling hibiscus prevents bitter tannins and preserves its jewel-bright cranberry-rose vibrancy.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 65,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 16,
      fiberG: 0,
      sugarsG: 14,
      addedSugarsG: 12,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Organic sun-dried Hibiscus sabdariffa calyces; locally grown culinary rosemary; raw organic blue agave.',
    customizations: [
      'Order sparkling with crisp mineral fizz instead of still water',
      'Order unsweetened for a bold, tart botanical tea',
      'Swap rosemary for muddled garden mint leaves',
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

  'lavender-lemon-honey-cooler': {
    inspiration:
      'Inspired by sun-warmed Provençal lavender terraces and classic honey-lemon tonics, this luminous lilac cooler keeps fresh Meyer lemon in the lead while culinary lavender drifts gently across the finish.',
    tastingNotes: ['Fresh Meyer Lemon', 'Soft Provençal Lavender', 'Golden Wildflower Honey', 'Crisp Mineral Bubbles'],
    bestWayToEnjoy:
      'Sip freshly poured while the sparkling spring water lifts the floral lavender-honey bouquet right to the rim.',
    bestTimeOfDay: 'Bright Mid-Morning or Restorative Afternoon Break',
    vessel: '16 oz Cut Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Citrus-led lavender echoes delicate floral confections without turning heavy.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Bright Meyer lemon acidity lifts rich cultured French butter.',
      },
    ],
    ingredients: [
      { name: 'House lavender-wildflower honey syrup', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Floral Sweetener' },
      { name: 'Freshly pressed Meyer lemon juice', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Citrus Core' },
      { name: 'Chilled butterfly pea blossom whisper (natural hue)', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Lilac Shimmer' },
      { name: 'Chilled filtered & sparkling spring water', amount1x: '9 oz (270 ml)', amount2x: '18 oz (540 ml)', role: 'Crisp Lift' },
      { name: 'Fresh purple lavender sprig & Meyer lemon wheel', amount1x: '1 sprig & 1 wheel', amount2x: '2 sprigs & 2 wheels', role: 'Garnish' },
      { name: 'Crystal clear ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Infuse Light Lavender-Honey Syrup',
        instruction:
          'Steep culinary Lavandula angustifolia buds gently in warm wildflower honey water for only 4 minutes, then fine-strain thoroughly so the flavor remains floral and never soapy.',
        duration: 'Prepared ahead',
      },
      {
        title: 'Combine Lemon & Lavender Honey',
        instruction:
          'Stir fresh Meyer lemon juice, lavender-honey syrup, and chilled still water together in the glass until completely dissolved.',
        duration: '20 sec',
      },
      {
        title: 'Layer Ice, Lilac Shimmer & Fizz',
        instruction:
          'Pack the cut-crystal highball with clear ice, add the touch of chilled butterfly pea infusion to bloom soft violet-lilac, and top with sparkling spring water.',
        duration: '30 sec',
      },
      {
        title: 'Garnish & Serve',
        instruction:
          'Tuck a crisp yellow Meyer lemon wheel and a fresh culinary lavender stem into the ice.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Restraint is everything with lavender—a short 4-minute steep yields sweet meadow perfume instead of overpowering camphor notes.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 95,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 24,
      fiberG: 0,
      sugarsG: 22,
      addedSugarsG: 20,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 0,
      allergens: 'Contains wildflower honey (swap for blue agave to make 100% vegan). Gluten-free & caffeine-free.',
    },
    sourcing:
      'Organic culinary Lavandula angustifolia buds; raw local wildflower honey; California Meyer lemons.',
    customizations: [
      'Make 100% vegan by substituting organic blue agave for wildflower honey',
      'Order still without carbonation for a calm evening cooler',
      'Half-sweet option for extra tart lemon brightness',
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

  'jasmine-blossom-pear-spritz': {
    inspiration:
      'Modeled after celebratory champagne flutes without a drop of alcohol, Jasmine Blossom & Pear Spritz marries night-scented jasmine white tea with delicate orchard pear nectar and crystalline sparkling bubbles.',
    tastingNotes: ['Night-Scented White Jasmine', 'Crisp Orchard Pear', 'Delicate Citrus Mist', 'Fine Champagne-Like Fizz'],
    bestWayToEnjoy:
      'Sip slowly from the chilled flute while the tiny rising bubbles carry fragrant jasmine blossom aroma and crisp pear sweetness.',
    bestTimeOfDay: 'Celebratory Brunch or Elegant Afternoon Toast',
    vessel: '14 oz Tall Fluted Crystal Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Delicate white jasmine and crisp pear harmonize effortlessly with almond meringue.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Fine sparkling effervescence keeps flaky pastry tasting feather-light.',
      },
    ],
    ingredients: [
      { name: 'Cold-steeped Fujian jasmine white tea', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Floral Tea Base' },
      { name: 'Orchard pear nectar (pressed Bartlett & Anjou)', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Silky Fruit Heart' },
      { name: 'Freshly squeezed lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Crisp Lift' },
      { name: 'Light organic cane syrup', amount1x: '0.35 oz (10 ml)', amount2x: '0.75 oz (22 ml)', role: 'Balance' },
      { name: 'Chilled sparkling spring water', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Effervescence' },
      { name: 'Translucent fresh pear fan & edible white jasmine blossoms', amount1x: '2 slices & 2 blossoms', amount2x: '4 slices & 4 blossoms', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Cold-Steep Jasmine White Tea',
        instruction:
          'Steep jasmine-scented silver-needle white tea buds in cold spring water for 8 hours so the perfume blooms pure and sweet without astringency.',
        duration: '8 hrs ahead',
      },
      {
        title: 'Blend Tea, Pear & Citrus',
        instruction:
          'Stir chilled jasmine tea, pressed orchard pear nectar, lemon juice, and light cane syrup in a mixing tin until crystal clear.',
        duration: '25 sec',
      },
      {
        title: 'Build in a Chilled Crystal Flute',
        instruction:
          'Add small crystal ice cubes to a tall fluted glass, pour in the jasmine-pear blend, and top gently with sparkling spring water.',
        duration: '25 sec',
      },
      {
        title: 'Crown with Pear Fan & Jasmine',
        instruction:
          'Nestle two paper-thin slices of fresh pear and a cluster of edible white jasmine blossoms gracefully on the rim.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Pour sparkling water down the inside edge of the flute so you preserve the fine pinpoint carbonation that elevates white jasmine aroma.',
    nutrition: {
      servingSize: '14 fl oz (414 ml)',
      calories: 105,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 26,
      fiberG: 1,
      sugarsG: 23,
      addedSugarsG: 9,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 18,
      allergens: 'Free of top 9 allergens. 100% vegan and gluten-free.',
    },
    sourcing:
      'Fujian jasmine-scented white tea; Pacific Northwest pressed pear nectar; edible organic white blossoms.',
    customizations: [
      'Order still over ice for an extra-silky orchard tea',
      'Skip cane syrup for pure fruit-sweetened elegance',
    ],
  },

  'mint-lemon-verbena-infusion': {
    inspiration:
      'Inspired by Moroccan mint tea hospitality and French herb-garden tisanes, this emerald-tinted cooler layers whole lemon verbena leaves and lush spearmint over chilled white tea and ripe orchard peach.',
    tastingNotes: ['Fresh Garden Spearmint', 'Fragrant Lemon Verbena', 'Sun-Ripened Yellow Peach', 'Crisp White Tea'],
    bestWayToEnjoy:
      'Breathe in the abundant fresh mint and lemon verbena bouquet before each sip—the herbs continue scenting the glass cleanly from first pour to last.',
    bestTimeOfDay: 'Sunlit Midday Refresh or Post-Walk Revival',
    vessel: '16 oz Tall Ribbed Crystal Tumbler',
    prepTime: '3 min',
    servingTemp: 'Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 4, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Lemony verbena and cool spearmint cut effortlessly through rich toasted pastry.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Herbaceous mint brings a crisp garden counterpoint to floral macarons.',
      },
    ],
    ingredients: [
      { name: 'Cold-steeped white tea & lemon verbena infusion', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Herb-Tea Base' },
      { name: 'Fresh garden spearmint leaves & lush top sprig', amount1x: '10 leaves & 1 sprig', amount2x: '20 leaves & 2 sprigs', role: 'Mint Heart' },
      { name: 'House lemon verbena botanical syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Aromatic Lift' },
      { name: 'Ripe yellow peach purée & fresh slices', amount1x: '1 oz (30 ml) + 2 slices', amount2x: '2 oz (60 ml) + 4 slices', role: 'Stone-Fruit Softness' },
      { name: 'Freshly squeezed lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Brightness' },
      { name: 'Crystal clear ice cubes & lemon wheel', amount1x: '1.25 cups & 1 wheel', amount2x: '2.5 cups & 2 wheels', role: 'Chill & Garnish' },
    ],
    steps: [
      {
        title: 'Infuse Lemon Verbena & White Tea',
        instruction:
          'Steep whole dried and fresh Aloysia citrodora (lemon verbena) leaves with white tea at 175°F for 4 minutes, then chill immediately to lock in bright citrus-leaf aroma.',
        duration: 'Chilled ahead',
      },
      {
        title: 'Clap Spearmint & Layer Peach',
        instruction:
          'Gently clap fresh spearmint leaves between your palms and layer them inside a ribbed crystal tumbler with thin yellow peach slices and ice.',
        duration: '25 sec',
      },
      {
        title: 'Stir Verbena Syrup & Pour',
        instruction:
          'Combine the chilled tea-verbena base with lemon verbena syrup and fresh lemon juice, then pour over the layered ice and herbs.',
        duration: '25 sec',
      },
      {
        title: 'Crown with Garden Bouquet',
        instruction:
          'Finish with a generous sprig of fresh spearmint, a lemon verbena stem, a lemon wheel, and a crisp peach wedge.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Lemon verbena gives a pure, perfumy lemon-zest aroma without adding sharp acid—making the infusion remarkably smooth and thirst-quenching.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 85,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 22,
      fiberG: 1,
      sugarsG: 19,
      addedSugarsG: 10,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 12,
      allergens: 'Free of top 9 allergens. 100% vegan and gluten-free.',
    },
    sourcing:
      'Farm-harvested organic spearmint and whole lemon verbena leaves; sun-ripened yellow peaches; silver-needle white tea.',
    customizations: [
      'Make 100% caffeine-free using pure lemon verbena herbal tisane',
      'Top with sparkling mineral water for a crisp garden fizz',
      'Order unsweetened to highlight pure mint and citrus leaf clarity',
    ],
  },

  'rosemary-grapefruit-botanical-spritz': {
    inspiration:
      'Inspired by sunlit Mediterranean terraces and Italian aperitivo culture, Rosemary & Pink Grapefruit Spritz balances ruby grapefruit’s refined bittersweet edge with piney house rosemary syrup and brisk mineral effervescence.',
    tastingNotes: ['Cold-Pressed Ruby Grapefruit', 'Piney Garden Rosemary', 'Zesty Key Lime', 'Dry Aperitivo Sparkle'],
    bestWayToEnjoy:
      'Enjoy crisp and freshly poured—this grown-up citrus-herb spritz is at its finest when the grapefruit oils and rosemary needles sparkle over crystal ice.',
    bestTimeOfDay: 'Golden Hour Aperitivo or Crisp Afternoon Lift',
    vessel: '16 oz Faceted Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 36°F (2°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Savory-herbal rosemary and bittersweet grapefruit cleanse the palate beautifully.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Zesty ruby citrus contrasts sweet roasted pistachio buttercream.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed ruby pink grapefruit juice', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Citrus Core' },
      { name: 'House-infused fresh rosemary botanical syrup', amount1x: '0.6 oz (18 ml)', amount2x: '1.25 oz (37 ml)', role: 'Herbal Spine' },
      { name: 'Freshly squeezed lime juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Crisp Acid' },
      { name: 'Chilled sparkling mineral spring water', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Aperitivo Fizz' },
      { name: 'Fresh ruby grapefruit half-moon & upright rosemary sprig', amount1x: '1 slice & 1 sprig', amount2x: '2 slices & 2 sprigs', role: 'Garnish' },
      { name: 'Crystal clear ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Infuse House Rosemary Syrup',
        instruction:
          'Simmer unrefined cane sugar and water briefly, then steep whole bruised rosemary sprigs off-heat for 15 minutes and strain clean.',
        duration: 'Prepared ahead',
      },
      {
        title: 'Combine Grapefruit, Lime & Rosemary',
        instruction:
          'Stir cold-pressed ruby pink grapefruit juice, fresh lime juice, and rosemary syrup together at the base of a faceted crystal highball.',
        duration: '20 sec',
      },
      {
        title: 'Add Ice & Mineral Effervescence',
        instruction:
          'Fill the glass with crystal clear ice, tuck a fresh half-moon of pink grapefruit against the glass wall, and top gently with sparkling mineral water.',
        duration: '25 sec',
      },
      {
        title: 'Aromatic Rosemary Finish',
        instruction:
          'Lightly slap a tall upright rosemary sprig between your palms and place it beside the grapefruit wheel for immediate Mediterranean aroma.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Pressing grapefruit to order preserves its fragrant coral oils and gentle natural bitterness—creating genuine aperitivo depth with 0.0% alcohol.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 90,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 22,
      fiberG: 0,
      sugarsG: 19,
      addedSugarsG: 10,
      proteinG: 1,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Cold-pressed Texas & California ruby red grapefruit; organic culinary rosemary; mineral-rich sparkling spring water.',
    customizations: [
      'Add a pinch of flaky coastal sea salt on the rim',
      'Half-sweet rosemary syrup for an ultra-dry zero-proof aperitivo',
    ],
  },

  'orange-blossom-peach-nectar': {
    inspiration:
      'Inspired by sun-drenched Levantine orange groves and peak-summer white peaches, this apricot-gold nectar floats pure distilled Neroli orange-blossom water over velvety peach purée and chilled silver-needle white tea.',
    tastingNotes: ['Distilled Neroli Orange Blossom', 'Velvety White Peach', 'Honeyed Citrus Zest', 'Silky White Tea'],
    bestWayToEnjoy:
      'Sip from the stemmed crystal coupe with no straw so the intoxicating scent of white orange blossoms greets you on every sip.',
    bestTimeOfDay: 'Sunlit Late Morning or Unhurried Afternoon',
    vessel: '14 oz Stemmed Crystal Coupe Glass',
    prepTime: '3 min',
    servingTemp: 'Chilled Over Ice · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 3, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Orange blossom and pistachio are timeless Levantine culinary companions.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Silky stone-fruit nectar softens toasty black sesame and green tea notes.',
      },
    ],
    ingredients: [
      { name: 'Velvety white peach purée', amount1x: '1.75 oz (52 ml)', amount2x: '3.5 oz (105 ml)', role: 'Stone-Fruit Body' },
      { name: 'Cold-steeped silver-needle white tea', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Delicate Base' },
      { name: 'Food-grade Neroli orange-blossom honey syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Floral Signature' },
      { name: 'Freshly squeezed lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Bright Balance' },
      { name: 'Chilled sparkling spring water', amount1x: '2.5 oz (75 ml)', amount2x: '5 oz (150 ml)', role: 'Light Lift' },
      { name: 'Fanned fresh white peach slices & edible white citrus blossoms', amount1x: '4 thin slices & 2 blossoms', amount2x: '8 thin slices & 4 blossoms', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Blend White Peach & Citrus',
        instruction:
          'Whisk ripe white peach purée, fresh lemon juice, and orange-blossom botanical syrup together until luminous apricot-gold.',
        duration: '25 sec',
      },
      {
        title: 'Fold in Chilled White Tea',
        instruction:
          'Add cold-steeped silver-needle white tea and stir gently so the floral Neroli aroma remains bright and airy.',
        duration: '20 sec',
      },
      {
        title: 'Pour Over Crystal Ice in Coupe',
        instruction:
          'Fill a wide stemmed crystal coupe with small clear ice cubes, pour in the peach-blossom tea, and finish with a gentle splash of sparkling water.',
        duration: '25 sec',
      },
      {
        title: 'Fan Peach & Citrus Blossoms',
        instruction:
          'Arrange four thin white peach slices in a neat fan along the rim beside delicate edible white orange blossoms.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'True steam-distilled Neroli orange-blossom water is wonderfully potent—just a few drops perfume the entire peach nectar with Mediterranean spring.',
    nutrition: {
      servingSize: '14 fl oz (414 ml)',
      calories: 115,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 29,
      fiberG: 1,
      sugarsG: 26,
      addedSugarsG: 11,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 10,
      allergens: 'Free of top 9 allergens (prepared with organic agave-nectar option for 100% vegan guests). Gluten-free.',
    },
    sourcing:
      'Steam-distilled Mediterranean Neroli orange-blossom water; orchard-ripened white peaches; Fujian silver-needle white tea.',
    customizations: [
      'Make 100% caffeine-free by swapping white tea for chilled spring water',
      'Request extra sparkling lift for a lighter spritz style',
    ],
  },

  'saffron-rose-almond-elixir': {
    inspiration:
      'Our crown jewel of ZoeBrew’s Botanical Apothecary—inspired by royal Persian and South Asian saffron-rose cooling sharbats, pairing jewel-gold steeped Kashmiri saffron threads with blush Damascus rose cordial, silky house almond milk, and crushed green pistachios.',
    tastingNotes: ['Precious Golden Saffron', 'Velvety Damascus Rose', 'Silky Toasted Almond', 'Crushed Bronte Pistachio'],
    bestWayToEnjoy:
      'Admire the sunlit gold-to-blush sunset layers, then stir gently so the saffron infusion, rosewater, and chilled almond milk unite into liquid silk.',
    bestTimeOfDay: 'Signature Ritual or Evening Zero-Proof Indulgence',
    vessel: '14 oz Footed Apothecary Crystal Glass',
    prepTime: '4 min',
    servingTemp: 'Chilled Over Ice · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 2, richness: 4, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'The ultimate ZoeBrew botanical signature pairing—saffron, rose, and pistachio in perfect harmony.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm aromatic saffron and silky almond complement earthy matcha frangipane.',
      },
    ],
    ingredients: [
      { name: 'Chilled steeped Kashmiri saffron thread infusion', amount1x: '2.5 oz (75 ml)', amount2x: '5 oz (150 ml)', role: 'Golden Base' },
      { name: 'House-pressed unsweetened almond milk', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Velvety Body' },
      { name: 'Damascus rose & green cardamom cordial', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Blush Floral Layer' },
      { name: 'Fresh lemon juice whisper', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Subtle Lift' },
      { name: 'Crimson saffron threads, dried rosebud & crushed pistachios', amount1x: '3 strands, 1 bud, 1 tsp', amount2x: '6 strands, 2 buds, 2 tsp', role: 'Apothecary Crown' },
      { name: 'Crystal clear ice cubes', amount1x: '1 cup (140 g)', amount2x: '2 cups (280 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Bloom Saffron Threads',
        instruction:
          'Crush a pinch of crimson saffron threads gently in a mortar and bloom in warm water for 15 minutes until intensely golden-amber, then chill completely.',
        duration: 'Chilled ahead',
      },
      {
        title: 'Pour Golden Saffron Base',
        instruction:
          'Add crystal ice to a footed apothecary crystal glass and pour the chilled golden saffron infusion into the lower half of the glass.',
        duration: '20 sec',
      },
      {
        title: 'Whisk Blush Rose Almond Cloud',
        instruction:
          'Whisk chilled unsweetened almond milk with Damascus rose-cardamom cordial and a bright drop of lemon until blush-pink and silky, then float gently over the golden saffron.',
        duration: '30 sec',
      },
      {
        title: 'Crown with Apothecary Garnishes',
        instruction:
          'Top with three intact crimson saffron strands, a single dried pink Damascus rosebud, and a light dusting of crushed emerald green pistachios.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Blooming saffron threads over ice or warm water ahead of service unlocks both their honeyed-hay aroma and natural crocin gold color.',
    nutrition: {
      servingSize: '14 fl oz (414 ml)',
      calories: 125,
      totalFatG: 3.5,
      saturatedFatG: 0.3,
      carbsG: 21,
      fiberG: 1,
      sugarsG: 18,
      addedSugarsG: 15,
      proteinG: 2,
      sodiumMg: 45,
      caffeineMg: 0,
      allergens: 'Contains tree nuts (almonds, optional pistachio garnish). 100% vegan, dairy-free, gluten-free, and caffeine-free.',
    },
    sourcing:
      'Grade-A Kashmiri saffron threads; organic Damascus rosewater; house-pressed California almond milk; Sicilian Bronte pistachios.',
    customizations: [
      'Swap almond milk for barista oat milk and omit pistachio garnish for a 100% nut-free elixir',
      'Serve warm as a soothing caffeine-free evening latte',
      'Half-sweet option for deeper saffron-almond purity',
    ],
  },

  'classic-meyer-lemon-mintade': {
    inspiration:
      'Our pure gold standard of fresh lemonade—pressed to order from sweet-floral California Meyer lemons and lifted with freshly clapped garden spearmint for sunlit, zero-bitterness clarity.',
    tastingNotes: ['Sweet-Tart Meyer Lemon', 'Fresh Garden Spearmint', 'Clean Unrefined Cane', 'Crisp Chilled Finish'],
    bestWayToEnjoy:
      'Drink icy cold straight through the fresh mint bouquet—Meyer lemon has a naturally rounder, subtly tangerine-scented acidity that shines without heavy sugar.',
    bestTimeOfDay: 'Bright Morning Through Sunlit Afternoon',
    vessel: '16 oz Tall Ribbed Highball Tumbler',
    prepTime: '2 min',
    servingTemp: 'Iced · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 1, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Pure fresh-pressed lemon slices cleanly through crisp cultured butter layers.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Sunny Meyer lemon zest balances nutty roasted Bronte pistachio.',
      },
    ],
    ingredients: [
      { name: 'Freshly hand-pressed Meyer lemon juice', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Citrus Core' },
      { name: 'Unrefined organic cane simple syrup', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Gentle Balance' },
      { name: 'Chilled filtered spring water (or sparkling)', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Crisp Base' },
      { name: 'Fresh garden spearmint leaves & top sprig', amount1x: '5 leaves & 1 sprig', amount2x: '10 leaves & 2 sprigs', role: 'Cooling Aroma' },
      { name: 'Fresh Meyer lemon wheels', amount1x: '2 wheels', amount2x: '4 wheels', role: 'Garnish & Oils' },
      { name: 'Crystal clear ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Press Fresh Meyer Lemons',
        instruction:
          'Press ripe California Meyer lemons right before service and strain out seeds while preserving bright citrus oils.',
        duration: '30 sec',
      },
      {
        title: 'Integrate Lemon & Cane Syrup',
        instruction:
          'Stir fresh Meyer lemon juice with unrefined cane syrup and chilled spring water until crystal clear and balanced.',
        duration: '20 sec',
      },
      {
        title: 'Clap Mint & Build Over Ice',
        instruction:
          'Lightly clap fresh spearmint leaves between your palms, drop them over clear crystal ice in a tall ribbed tumbler, and pour the lemonade over top.',
        duration: '20 sec',
      },
      {
        title: 'Finish with Lemon Wheels',
        instruction:
          'Tuck one Meyer lemon wheel flat against the glass wall and perch a second beside a crisp mint crown.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Because Meyer lemons are a natural cross between lemon and mandarin, they require nearly a third less sweetener than standard lemons for perfect balance.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 95,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 25,
      fiberG: 0,
      sugarsG: 23,
      addedSugarsG: 18,
      proteinG: 0,
      sodiumMg: 5,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'California orchard Meyer lemons; locally grown organic spearmint; unrefined fair-trade cane sugar.',
    customizations: [
      'Choose Still or Sparkling mineral water',
      'Half-sweet option for bright tart citrus purity',
      'Add a splash of fresh ginger syrup for a zesty kick',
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

  'pineapple-jalapeno-limeade': {
    inspiration:
      'Inspired by bright tropical street-fruit cups dusted with lime and green chile, this electric golden-chartreuse limeade marries sweet golden pineapple with crisp key lime and a gentle, exhilarating jalapeño tingle.',
    tastingNotes: ['Sun-Sweet Golden Pineapple', 'Zesty Key Lime', 'Crisp Green Jalapeño', 'Clean Blue Agave'],
    bestWayToEnjoy:
      'Sip icy cold—the fresh green jalapeño slice adds lively garden warmth on the finish without ever overpowering the juicy pineapple and lime.',
    bestTimeOfDay: 'Warm Afternoon Pick-Me-Up or Patio Refreshment',
    vessel: '16 oz Faceted Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Iced · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 1, aroma: 4 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Sweet-spicy pineapple limeade cuts brilliantly through flaky butter pastry.',
      },
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'Tropical pineapple and bright lime pair naturally with sunlit mango.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed golden pineapple juice', amount1x: '2.5 oz (75 ml)', amount2x: '5 oz (150 ml)', role: 'Tropical Heart' },
      { name: 'Freshly pressed key lime juice', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Citrus Snap' },
      { name: 'Raw organic blue agave nectar', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Smooth Sweetness' },
      { name: 'Thin fresh green jalapeño slices (seeded)', amount1x: '2 thin rings', amount2x: '4 thin rings', role: 'Gentle Heat' },
      { name: 'Chilled filtered or sparkling spring water', amount1x: '7 oz (210 ml)', amount2x: '14 oz (420 ml)', role: 'Crisp Lengthener' },
      { name: 'Fresh pineapple wedge, lime wheel & garden mint', amount1x: '1 wedge, 1 wheel, 1 sprig', amount2x: '2 wedges, 2 wheels, 2 sprigs', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Lightly Press Jalapeño with Agave',
        instruction:
          'Place one thin seeded jalapeño ring in a shaker with raw blue agave and press very gently twice to release crisp pepper aroma without harsh spice.',
        duration: '20 sec',
      },
      {
        title: 'Shake Pineapple & Key Lime',
        instruction:
          'Add cold-pressed golden pineapple juice, fresh lime juice, and ice; shake briskly for 10 seconds to chill and naturally froth the pineapple.',
        duration: '25 sec',
      },
      {
        title: 'Strain Over Clear Ice',
        instruction:
          'Fine-strain into a faceted highball packed with crystal ice and lengthen with chilled still or sparkling spring water.',
        duration: '20 sec',
      },
      {
        title: 'Skewer Garnish Crown',
        instruction:
          'Garnish with a golden pineapple wedge, crisp green lime wheel, two fresh jalapeño rings on a bamboo pick, and a bright mint sprig.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Removing the inner pith and seeds from the jalapeño gives you vibrant green-pepper freshness and a gentle tingle instead of lingering heat.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 120,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 30,
      fiberG: 0.5,
      sugarsG: 26,
      addedSugarsG: 11,
      proteinG: 0.5,
      sodiumMg: 10,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Cold-pressed Costa Rican golden pineapple; fresh key limes; locally grown green jalapeños; organic raw blue agave.',
    customizations: [
      'Order mild (garnish-only jalapeño) or extra spicy (with seeds)',
      'Upgrade to sparkling mineral water for a tropical craft fizz',
      'Add a pinch of flaky chili-lime salt on the rim',
    ],
  },

  'mango-lime-sparkling-fizz': {
    inspiration:
      'Inspired by sunlit tropical fruit spritzers, Golden Mango & Key Lime Fizz lifts lush Alphonso mango purée with high-carbonation mineral bubbles so every sip feels feather-light, bright, and effervescent.',
    tastingNotes: ['Ripe Alphonso Mango', 'Zesty Key Lime', 'Crisp Mineral Bubbles', 'Clean Agave Finish'],
    bestWayToEnjoy:
      'Give one gentle upward stir so the sunlit mango nectar ribbons through the sparkling water without flattening the lively bubbles.',
    bestTimeOfDay: 'Sunlit Lunch or Warm Afternoon Refresh',
    vessel: '16 oz Cut Crystal Highball Glass',
    prepTime: '2.5 min',
    servingTemp: 'Sparkling Iced · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 2, aroma: 4 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Sparkling tropical mango brightens delicate floral almond macarons.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Zesty lime effervescence refreshes the palate between rich flaky bites.',
      },
    ],
    ingredients: [
      { name: 'Velvety Alphonso mango purée', amount1x: '1.75 oz (52 ml)', amount2x: '3.5 oz (105 ml)', role: 'Fruit Heart' },
      { name: 'Freshly pressed key lime juice', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Citrus Snap' },
      { name: 'Organic raw blue agave nectar', amount1x: '0.4 oz (12 ml)', amount2x: '0.8 oz (24 ml)', role: 'Balance' },
      { name: 'High-sparkle chilled mineral water', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Effervescent Lift' },
      { name: 'Fresh green lime wheel & golden mango ribbon', amount1x: '1 wheel & 1 ribbon', amount2x: '2 wheels & 2 ribbons', role: 'Garnish' },
      { name: 'Crystal clear ice cubes', amount1x: '1.25 cups (170 g)', amount2x: '2.5 cups (340 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Whisk Mango, Lime & Agave',
        instruction:
          'Whisk ripe Alphonso mango purée, fresh key lime juice, and blue agave at the base of a chilled crystal highball until silky smooth.',
        duration: '20 sec',
      },
      {
        title: 'Fill with Crystal Ice',
        instruction:
          'Add generous clear ice cubes so the sparkling water stays crisp and tightly carbonated from first pour to last.',
        duration: '15 sec',
      },
      {
        title: 'Slow-Pour Mineral Fizz',
        instruction:
          'Pour chilled sparkling mineral water slowly down the glass side and perform one gentle vertical lift with a bar spoon to marble the sunset gold hue.',
        duration: '25 sec',
      },
      {
        title: 'Garnish with Lime & Mango Ribbon',
        instruction:
          'Perch a crisp lime wheel and a delicate fresh golden mango peel ribbon on the glass rim.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Whisking mango purée with lime juice before pouring the sparkling water prevents foam overflow and keeps pinpoint bubbles dancing longer.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 125,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 32,
      fiberG: 1,
      sugarsG: 28,
      addedSugarsG: 9,
      proteinG: 0.5,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Sun-ripened Alphonso mango purée; cold-pressed key limes; naturally mineralized sparkling spring water.',
    customizations: [
      'Skip agave for pure fruit-sweetened tropical sparkle',
      'Add a pinch of fresh grated ginger or a thin jalapeño ring',
    ],
  },

  'cucumber-elderflower-sparkler': {
    inspiration:
      'Inspired by alpine garden waters and European botanical tonics, Cucumber & Elderflower Mineral Sparkler pairs cold-pressed English cucumber with airy elderflower blossom cordial and electric mineral fizz.',
    tastingNotes: ['Crisp English Cucumber', 'Honeyed Elderflower Blossom', 'Bright Meyer Lemon', 'Pure Mineral Sparkle'],
    bestWayToEnjoy:
      'Sip icy cold—the long spiral cucumber ribbon cools the palate and subtly scents every effervescent sip with fresh garden crispness.',
    bestTimeOfDay: 'Anytime Hydration · Crisp Midday Refresh',
    vessel: '16 oz Tall Slender Crystal Highball',
    prepTime: '3 min',
    servingTemp: 'Extra Sparkling · 35°F (2°C)',
    sensory: { sweetness: 2, brightness: 4, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp cucumber and light elderflower keep sweet floral pastry airy.',
      },
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Ultra-clean mineral bubbles reset the palate effortlessly.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed English cucumber juice', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Garden Crispness' },
      { name: 'Artisan European elderflower cordial', amount1x: '0.6 oz (18 ml)', amount2x: '1.25 oz (37 ml)', role: 'Floral Lift' },
      { name: 'Freshly pressed lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Citrus Clarity' },
      { name: 'Ultra-crisp sparkling mineral water', amount1x: '8.5 oz (255 ml)', amount2x: '17 oz (510 ml)', role: 'Effervescence' },
      { name: 'Long peeled English cucumber ribbon & lemon wheel', amount1x: '1 ribbon & 1 wheel', amount2x: '2 ribbons & 2 wheels', role: 'Infusion & Garnish' },
      { name: 'Delicate white elderflower blossom cluster', amount1x: '1 cluster', amount2x: '2 clusters', role: 'Floral Crown' },
    ],
    steps: [
      {
        title: 'Coil Fresh Cucumber Ribbon',
        instruction:
          'Use a Y-peeler to slice a translucent lengthwise ribbon of chilled English cucumber and spiral it gracefully along the inside of a tall slender glass.',
        duration: '25 sec',
      },
      {
        title: 'Combine Cucumber, Elderflower & Lemon',
        instruction:
          'Stir cold-pressed cucumber juice, artisan elderflower cordial, and fresh lemon juice directly into the base of the glass.',
        duration: '20 sec',
      },
      {
        title: 'Add Crystal Ice & Mineral Fizz',
        instruction:
          'Pack gently with crystal clear ice cubes and top slowly with cold sparkling mineral water so micro-bubbles shimmer along the cucumber spiral.',
        duration: '25 sec',
      },
      {
        title: 'Crown with Lemon & Blossoms',
        instruction:
          'Finish with a crisp yellow lemon wheel on the rim and a fresh cluster of fragrant white elderflower blossoms.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Using cold-pressed cucumber juice alongside the fresh cucumber ribbon gives immediate garden flavor from the very first sip instead of waiting for infusion.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 70,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 18,
      fiberG: 0,
      sugarsG: 16,
      addedSugarsG: 13,
      proteinG: 0,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Organic greenhouse English cucumbers; hand-foraged European elderflower cordial; mineral-rich sparkling spring water.',
    customizations: [
      'Half-sweet cordial option for a spa-light 40-calorie sparkler',
      'Add fresh muddled mint leaves for extra cooling aroma',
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

  'blackberry-sage-lemon-soda': {
    inspiration:
      'Inspired by late-summer berry brambles and artisanal Italian craft sodas, this jewel-violet fizz weaves crushed ripe blackberries with savory-velvety culinary sage and bright Eureka lemon.',
    tastingNotes: ['Juicy Dark Blackberry', 'Velvety Garden Sage', 'Bright Eureka Lemon', 'Crisp Craft Soda Fizz'],
    bestWayToEnjoy:
      'Sip over crisp pebble ice—the savory sage leaf elevates sweet dark berries into a remarkably grown-up, vibrant craft soda.',
    bestTimeOfDay: 'Afternoon Craft Soda Break or Evening Zero-Proof Pour',
    vessel: '16 oz Cut Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 34°F (1°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Savory sage and tart blackberry complement toasted black sesame beautifully.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Jewel-toned berry acidity balances sweet pistachio buttercream.',
      },
    ],
    ingredients: [
      { name: 'House crushed dark blackberry purée', amount1x: '1.25 oz (37 ml)', amount2x: '2.5 oz (75 ml)', role: 'Berry Jewel Base' },
      { name: 'Freshly pressed Eureka lemon juice', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Tart Snap' },
      { name: 'House culinary sage simple syrup', amount1x: '0.6 oz (18 ml)', amount2x: '1.25 oz (37 ml)', role: 'Herbal Complexity' },
      { name: 'High-effervescence chilled soda water', amount1x: '8 oz (240 ml)', amount2x: '16 oz (480 ml)', role: 'Craft Soda Lift' },
      { name: 'Whole glossy blackberries, sage leaf & lemon twist', amount1x: '2 berries, 1 leaf, 1 twist', amount2x: '4 berries, 2 leaves, 2 twists', role: 'Garnish' },
      { name: 'Crisp pebble ice', amount1x: '1.5 cups (200 g)', amount2x: '3 cups (400 g)', role: 'Chill' },
    ],
    steps: [
      {
        title: 'Steep House Sage Syrup',
        instruction:
          'Steep freshly picked silvery-green culinary sage leaves in warm organic cane syrup off-heat for 12 minutes, then fine-strain and chill.',
        duration: 'Prepared ahead',
      },
      {
        title: 'Blend Blackberry, Lemon & Sage',
        instruction:
          'Stir fine-strained blackberry purée, fresh Eureka lemon juice, and culinary sage syrup in a cut-crystal glass until deep amethyst-violet.',
        duration: '25 sec',
      },
      {
        title: 'Pack Pebble Ice & Top with Soda',
        instruction:
          'Fill with crisp pebble ice and pour chilled sparkling soda water gently over top so sparkling magenta-violet ribbons rise through the glass.',
        duration: '25 sec',
      },
      {
        title: 'Crown with Berries, Sage & Zest',
        instruction:
          'Skewer two plump blackberries beside an aromatic sage leaf and express a bright yellow lemon peel twist over the surface.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Expressing the fresh lemon peel directly over the velvet sage leaf releases zesty limonene oils that bridge sweet blackberry and savory herb notes.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 115,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 29,
      fiberG: 1.5,
      sugarsG: 25,
      addedSugarsG: 14,
      proteinG: 0.5,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Pacific Northwest Marion & dark blackberries; organic garden culinary sage; California Eureka lemons.',
    customizations: [
      'Order half-sweet for a tart, dry botanical berry soda',
      'Swap sage for sweet garden basil upon request',
    ],
  },

  'watermelon-lime-sea-salt-cooler': {
    inspiration:
      'Inspired by Mexican agua fresca stands on peak summer afternoons—cold-pressed ruby watermelon juice brightened with fresh lime, cooling garden mint, and a delicate whisper of coastal sea salt that makes the melon sweetness pop.',
    tastingNotes: ['Cold-Pressed Ruby Watermelon', 'Zesty Key Lime', 'Flaky Coastal Sea Salt', 'Fresh Garden Spearmint'],
    bestWayToEnjoy:
      'Sip right away while frothy and chilled—the tiny trace of mineral sea salt amplifies ripe watermelon’s natural hydration without tasting salty.',
    bestTimeOfDay: 'Hot Summer Afternoon or Post-Sun Hydration',
    vessel: '16 oz Cut Crystal Highball Glass (Half Sea-Salt Rim)',
    prepTime: '2.5 min',
    servingTemp: 'Iced · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 1, aroma: 4 },
    pairings: [
      {
        itemId: 'golden-mango-passionfruit',
        name: 'Golden Mango & Passionfruit',
        reason: 'Pure sunlit fruit refreshment for patio afternoons.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp salted watermelon refreshes sweet delicate meringue.',
      },
    ],
    ingredients: [
      { name: 'Freshly cold-pressed seedless watermelon juice', amount1x: '6 oz (180 ml)', amount2x: '12 oz (360 ml)', role: 'Melon Heart' },
      { name: 'Freshly squeezed key lime juice', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Citrus Pop' },
      { name: 'Light organic cane syrup (optional)', amount1x: '0.35 oz (10 ml)', amount2x: '0.75 oz (22 ml)', role: 'Gentle Balance' },
      { name: 'Chilled filtered or sparkling spring water', amount1x: '3.5 oz (105 ml)', amount2x: '7 oz (210 ml)', role: 'Light Finish' },
      { name: 'Flaky coastal sea salt (pinch + optional rim)', amount1x: '1 pinch', amount2x: '2 pinches', role: 'Flavor Amplifier' },
      { name: 'Fresh watermelon triangle, lime wheel & mint bouquet', amount1x: '1 wedge, 1 wheel, 1 sprig', amount2x: '2 wedges, 2 wheels, 2 sprigs', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Rim Half the Glass (Optional)',
        instruction:
          'Swipe a fresh lime wedge along half the rim of a chilled crystal highball and dip lightly into flaky coastal sea salt with fine lime zest.',
        duration: '15 sec',
      },
      {
        title: 'Shake Watermelon, Lime & Pinch of Salt',
        instruction:
          'Combine cold-pressed ruby watermelon juice, fresh lime juice, a tiny pinch of sea salt, and ice in a shaker; shake briefly for 8 seconds to chill and lightly aerate.',
        duration: '20 sec',
      },
      {
        title: 'Pour Over Clear Ice',
        instruction:
          'Strain over fresh crystal ice cubes and top with chilled spring water (or sparkling mineral water for extra fizz).',
        duration: '20 sec',
      },
      {
        title: 'Garnish with Melon & Mint',
        instruction:
          'Tuck a crisp crimson watermelon wedge, a fresh green lime wheel, and an upright spearmint sprig into the top.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'A tiny pinch of mineral sea salt suppresses perceived bitterness in lime rind while naturally magnifying watermelon’s juicy sweetness.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 100,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 26,
      fiberG: 0.5,
      sugarsG: 23,
      addedSugarsG: 6,
      proteinG: 1,
      sodiumMg: 95,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% vegan, caffeine-free, and gluten-free.',
    },
    sourcing:
      'Peak-season seedless crimson watermelon pressed daily; fresh key limes; Pacific flaky sea salt.',
    customizations: [
      'Order 100% unsweetened (pure pressed watermelon & lime)',
      'Upgrade to sparkling mineral water for a fizzy watermelon spritz',
      'Skip the salted rim or request chili-lime salt rim',
    ],
  },

  'peach-ginger-sparkling-cooler': {
    inspiration:
      'Inspired by sunlit Southern orchard peach iced tea elevated with cold-pressed spicy ginger root and fine champagne-bright sparkling water for a golden, energizing seasonal refresher.',
    tastingNotes: ['Juicy Yellow Orchard Peach', 'Zesty Fresh Ginger Root', 'Crisp Cold-Brewed Ceylon Tea', 'Lively Sparkling Lift'],
    bestWayToEnjoy:
      'Sip slowly in golden afternoon light—ripe stone-fruit nectar meets bright ginger warmth and clean, sparkling black tea tannins.',
    bestTimeOfDay: 'Golden Afternoon Lift or Seasonal Patio Sip',
    vessel: '16 oz Tall Fluted Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warming ginger and juicy peach echo flaky caramelized butter pastry.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp sparkling peach tea balances nutty sweet macarons.',
      },
    ],
    ingredients: [
      { name: 'Cold-brewed single-estate Ceylon black tea', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Crisp Tea Spine' },
      { name: 'Sun-ripened yellow orchard peach purée', amount1x: '1.5 oz (45 ml)', amount2x: '3 oz (90 ml)', role: 'Stone-Fruit Body' },
      { name: 'House cold-pressed fresh ginger syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Vibrant Zest' },
      { name: 'Freshly squeezed lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Bright Acidity' },
      { name: 'Chilled sparkling spring water', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Sparkling Lift' },
      { name: 'Ripe peach wedge, thin fresh ginger coin & mint sprig', amount1x: '1 wedge, 1 coin, 1 sprig', amount2x: '2 wedges, 2 coins, 2 sprigs', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Cold-Brew Ceylon Tea',
        instruction:
          'Steep whole-leaf Ceylon black tea in cold spring water for 10 hours refrigerated for luminous amber clarity and zero bitterness.',
        duration: '10 hrs ahead',
      },
      {
        title: 'Integrate Peach, Ginger & Lemon',
        instruction:
          'Whisk ripe yellow peach purée, cold-pressed house ginger syrup, and fresh lemon juice together at the base of a tall fluted glass.',
        duration: '20 sec',
      },
      {
        title: 'Layer Tea, Ice & Sparkling Fizz',
        instruction:
          'Add clear crystal ice cubes, pour in the cold-brewed Ceylon black tea, and top gently with chilled sparkling spring water.',
        duration: '25 sec',
      },
      {
        title: 'Crown with Peach, Ginger & Mint',
        instruction:
          'Perch a juicy yellow peach wedge, a translucent fresh ginger coin, and a crisp green mint sprig on the rim.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Cold-pressed raw ginger juice (never boiled ginger powder) delivers clean, electric citrus-ginger brightness that dances right alongside ripe peach.',
    nutrition: {
      servingSize: '16 fl oz (473 ml)',
      calories: 110,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 28,
      fiberG: 1,
      sugarsG: 24,
      addedSugarsG: 11,
      proteinG: 0.5,
      sodiumMg: 10,
      caffeineMg: 15,
      allergens: 'Free of top 9 allergens. 100% vegan and gluten-free.',
    },
    sourcing:
      'Orchard-ripened California yellow peaches; organic Peruvian fresh ginger root; single-estate Nuwara Eliya Ceylon tea.',
    customizations: [
      'Make 100% caffeine-free by swapping Ceylon tea for chilled spring water',
      'Extra ginger boost for a bolder spicy-peach sparkler',
      'Order still iced tea instead of sparkling',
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

  'cucumber-mint-garden-spritz': {
    inspiration:
      'Inspired by sunlit conservatory aperitifs, this crisp botanical spritz captures the cooling clarity of cold-pressed English cucumber, clapped garden spearmint, and key lime over crystal-clear sparkling mineral water.',
    tastingNotes: ['Crisp English Cucumber', 'Cool Garden Spearmint', 'Bright Key Lime', 'Dry Mineral Sparkle'],
    bestWayToEnjoy:
      'Hold the stemmed wine glass by its stem to keep the spritz icy cold—inhale the aromatic mint bouquet on every sip before the refreshing cucumber finish lands.',
    bestTimeOfDay: 'Sunlit Aperitif Hour or Afternoon Refresh',
    vessel: '12 oz Tall Stemmed Crystal Wine Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 34°F (1°C)',
    sensory: { sweetness: 2, brightness: 5, richness: 1, aroma: 5 },
    pairings: [
      {
        itemId: 'hibiscus-coastal-spritz-menu',
        name: 'Hibiscus Coastal Spritz',
        reason: 'Creates a refined emerald-and-ruby botanical spritz flight for two.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Crisp cucumber and lime lift delicate floral almond buttercream.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed English cucumber juice', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Garden Base' },
      { name: 'Freshly squeezed key lime juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Citrus Snap' },
      { name: 'Organic cane simple syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Gentle Balance' },
      { name: 'Fresh garden spearmint leaves', amount1x: '6 leaves + crown', amount2x: '12 leaves + 2 crowns', role: 'Botanical Aroma' },
      { name: 'High-sparkle mineral water', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Effervescence' },
      { name: 'Coiled cucumber ribbon & lime wheel', amount1x: '1 ribbon + 1 wheel', amount2x: '2 ribbons + 2 wheels', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Ribbon the Glass',
        instruction:
          'Shave a paper-thin lengthwise ribbon of crisp English cucumber and gently coil it along the inside wall of a chilled stemmed crystal wine glass, then fill with clear ice cubes.',
        duration: '25 sec',
      },
      {
        title: 'Clap Mint & Shake Base',
        instruction:
          'Clap 6 fresh spearmint leaves once between your palms to release volatile oils without bruising, then shake briefly with cold-pressed cucumber juice, key lime, and cane syrup.',
        duration: '20 sec',
      },
      {
        title: 'Fine-Strain Over Ice',
        instruction:
          'Double-strain the emerald-clear cucumber base into the ribbon-lined wine glass so the liquid stays luminous and clean.',
        duration: '15 sec',
      },
      {
        title: 'Top with Sparkle & Crown',
        instruction:
          'Pour chilled sparkling mineral water gently down the glass side, lift once with a bar spoon, and crown with a lush mint sprig and skewered lime wheel.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Never muddle mint aggressively—a single firm clap releases bright menthol aromatics while keeping chlorophyll bitterness completely out of the glass.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 70,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 18,
      fiberG: 0.5,
      sugarsG: 16,
      addedSugarsG: 12,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Hydroponic seedless English cucumbers cold-pressed each morning; fresh greenhouse spearmint; organic key limes; alpine mineral spring water.',
    customizations: [
      'Unsweetened Dry Aperitif (omit cane syrup)',
      'Add a splash of European elderflower cordial',
    ],
  },

  'tropical-passion-mojito-zero': {
    inspiration:
      'Reimagining the beloved Cuban mojito through a sun-drenched tropical lens—tangy golden passionfruit and sweet pressed pineapple replace rum while hand-clapped mint and crisp lime keep every sip vibrant and feather-light.',
    tastingNotes: ['Tangy Golden Passionfruit', 'Sun-Sweet Pineapple', 'Crisp Key Lime', 'Fresh Garden Mint'],
    bestWayToEnjoy:
      'Give the glass one gentle swirl with the bamboo straw so the ruby-speckled passionfruit purée lifts into the sparkling crushed ice alongside the mint aroma.',
    bestTimeOfDay: 'Warm Afternoon Patio or Festive Social',
    vessel: '12 oz Cut-Crystal Highball Glass',
    prepTime: '3 min',
    servingTemp: 'Crushed Ice · 33°F (1°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'smoked-pineapple-mule',
        name: 'Smoked Pineapple Mule',
        reason: 'Pairs lush tropical tang against fiery ginger-jalapeño warmth.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Bright passionfruit acidity cuts through crisp almond-meringue sweetness.',
      },
    ],
    ingredients: [
      { name: 'Golden passionfruit purée (with crisp seeds)', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Tropical Core' },
      { name: 'Cold-pressed golden pineapple juice', amount1x: '3 oz (90 ml)', amount2x: '6 oz (180 ml)', role: 'Lush Fruit' },
      { name: 'Freshly pressed lime juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Citrus Snap' },
      { name: 'Unrefined organic cane syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Sweet Balance' },
      { name: 'Fresh garden mint leaves + sparkling soda water', amount1x: '6 leaves + 3 oz soda', amount2x: '12 leaves + 6 oz soda', role: 'Lift & Fizz' },
      { name: 'Pineapple fronds, lime wheel & mint bouquet', amount1x: '1 lavish crown', amount2x: '2 lavish crowns', role: 'Artisan Garnish' },
    ],
    steps: [
      {
        title: 'Awaken the Mint & Lime',
        instruction:
          'Clap 6 fresh garden mint leaves and place them in a chilled cut-crystal highball with freshly squeezed lime juice and organic cane syrup.',
        duration: '20 sec',
      },
      {
        title: 'Layer Passionfruit & Pineapple',
        instruction:
          'Pour golden passionfruit purée and chilled cold-pressed pineapple juice into the glass, then pack generously with sparkling crushed ice.',
        duration: '25 sec',
      },
      {
        title: 'Swizzle & Lift with Soda',
        instruction:
          'Top with crisp mineral soda water and lift gently from the base with a brass bar spoon to create a glowing sunset gradient.',
        duration: '20 sec',
      },
      {
        title: 'Crown with Tropical Botanicals',
        instruction:
          'Tuck two crisp pineapple fronds, a bright lime wheel, and a generous fresh mint bouquet into the crushed ice dome.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Leave a spoonful of crisp passionfruit seeds suspended in the crushed ice—they add unmistakable visual drama and authentic tropical crunch.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 145,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 36,
      fiberG: 1.5,
      sugarsG: 31,
      addedSugarsG: 11,
      proteinG: 1,
      sodiumMg: 10,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Ecuadorian yellow passionfruit purée; ripe Costa Rican golden pineapples cold-pressed daily; organic spearmint and key limes.',
    customizations: [
      'Lighter Sweetness (half cane syrup)',
      'Add a pinch of Tajín chili-lime along half the rim',
    ],
  },

  'blood-orange-bitter-spritz': {
    inspiration:
      'Crafted in homage to the golden-hour Italian aperitivo ritual—deep ruby Sicilian blood orange meets our house 0.0% gentian-and-rhubarb bitter aperitif syrup and dealcoholized sparkling white grape for grown-up bittersweet complexity.',
    tastingNotes: ['Sicilian Blood Orange', 'Botanical Gentian Bitter', 'Crisp Sparkling Grape', 'Aromatic Fresh Rosemary'],
    bestWayToEnjoy:
      'Serve over large slow-melting crystal ice cubes in a stemmed balloon glass so the rosemary and dehydrated citrus bouquet blooms at the rim.',
    bestTimeOfDay: 'Golden Hour Aperitivo or Dinner Pairing',
    vessel: '12 oz Italian Crystal Balloon Aperitif Glass',
    prepTime: '3 min',
    servingTemp: 'Sparkling Iced · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Bittersweet citrus oils slice cleanly through rich laminated French butter.',
      },
      {
        itemId: 'cucumber-mint-garden-spritz',
        name: 'Cucumber-Mint Garden Spritz',
        reason: 'Balances bold Italian bitter citrus with cool, garden-crisp green herbs.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed Sicilian blood-orange juice', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Ruby Citrus' },
      { name: 'House 0.0% bitter aperitif botanical syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Aperitivo Bitter' },
      { name: 'Fresh Eureka lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Acid Balance' },
      { name: 'Dealcoholized sparkling white grape (0.0% ABV)', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Wine-Like Lift' },
      { name: 'Crisp sparkling mineral water', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Fine Sparkle' },
      { name: 'Dehydrated blood-orange wheel & rosemary sprig', amount1x: '1 wheel + 1 sprig', amount2x: '2 wheels + 2 sprigs', role: 'Garnish' },
    ],
    steps: [
      {
        title: 'Chill the Balloon Glass',
        instruction:
          'Fill a wide-bowled crystal Italian balloon glass with crystal-clear large ice cubes and swirl briefly to chill the rim.',
        duration: '15 sec',
      },
      {
        title: 'Combine Citrus & Bitter Botanicals',
        instruction:
          'Pour cold-pressed blood-orange juice, fresh lemon juice, and house-steeped 0.0% gentian-orange-peel bitter syrup directly over the ice.',
        duration: '20 sec',
      },
      {
        title: 'Layer Sparkling Grape & Soda',
        instruction:
          'Float dealcoholized sparkling white grape beverage and crisp mineral water slowly down the glass, lifting once gently to preserve lively effervescence.',
        duration: '25 sec',
      },
      {
        title: 'Garnish for Aperitivo Aroma',
        instruction:
          'Tuck a translucent dehydrated Sicilian blood-orange wheel against the ice and crown with a fresh piney sprig of garden rosemary.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Give the rosemary sprig a light tap against the rim before tucking it in—its pine-resin aroma transforms the first sip into a true Venetian aperitivo.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 120,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 30,
      fiberG: 0.5,
      sugarsG: 27,
      addedSugarsG: 10,
      proteinG: 1,
      sodiumMg: 12,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Moro Sicilian blood oranges; house botanical bitter reduction steeped with gentian root, cinchona bark, bitter orange peel, and rhubarb; 0.0% European sparkling grape.',
    customizations: [
      'Extra Bittersweet (double botanical bitter reduction)',
      'Swap rosemary for expressed grapefruit peel',
    ],
  },

  'rose-lychee-royale-zero': {
    inspiration:
      'Designed for toasts and celebrations without a drop of alcohol—inspired by French Champagne cocktails and Persian rose-fruit sharbat, uniting succulent white lychee and Damascus rose with delicate sparkling white grape.',
    tastingNotes: ['Juicy White Lychee', 'Velvety Damascus Rose', 'Crisp Meyer Lemon', 'Fine Celebratory Bubbles'],
    bestWayToEnjoy:
      'Sip chilled straight from the slender crystal flute—enjoy the skewered whole lychee midway through as a fragrant, jewel-like palate cleanser.',
    bestTimeOfDay: 'Celebratory Toast, Brunch or Evening Lounge',
    vessel: '10 oz Slender Crystal Champagne Flute',
    prepTime: '3 min',
    servingTemp: 'Chilled · 38°F (3°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Echoes the Damascus rose bouquet for an unforgettable celebratory pairing.',
      },
      {
        itemId: 'blackberry-lavender-sour-zero',
        name: 'Blackberry-Lavender Sour Zero',
        reason: 'Pairs airy sparkling blush elegance with silky velvet floral depth.',
      },
    ],
    ingredients: [
      { name: 'Chilled white lychee purée', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Fragrant Fruit' },
      { name: 'House Damascus rose petal cordial', amount1x: '0.25 oz (7 ml)', amount2x: '0.5 oz (15 ml)', role: 'Floral Heart' },
      { name: 'Freshly pressed lemon juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Crisp Finish' },
      { name: 'Dealcoholized sparkling white grape (0.0% ABV)', amount1x: '5 oz (150 ml)', amount2x: '10 oz (300 ml)', role: 'Fine Bubbles' },
      { name: 'Peeled whole lychee on brass cocktail pick', amount1x: '1 whole lychee', amount2x: '2 whole lychees', role: 'Jewel Garnish' },
      { name: 'Organic food-grade blush rose petal', amount1x: '1 fresh petal', amount2x: '2 fresh petals', role: 'Aromatic Crown' },
    ],
    steps: [
      {
        title: 'Frost the Crystal Flute',
        instruction:
          'Pull a slender crystal champagne flute straight from the chiller so every delicate bubble rises slowly and cleanly.',
        duration: '10 sec',
      },
      {
        title: 'Stir Lychee, Rose & Lemon',
        instruction:
          'Combine chilled white lychee purée, measured Damascus rose cordial, and freshly pressed lemon juice in a mixing glass with ice, stirring until silky and bright.',
        duration: '25 sec',
      },
      {
        title: 'Strain & Top with Sparkling Pour',
        instruction:
          'Fine-strain the chilled blush base into the flute and tilt the glass at 45 degrees while pouring dealcoholized sparkling white grape slowly down the side.',
        duration: '25 sec',
      },
      {
        title: 'Place Lychee & Rose Petal',
        instruction:
          'Balance a glistening peeled whole lychee on a brass pick across the flute rim and float one velvety blush rose petal gently on the effervescent crown.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Keep the rose cordial precisely at ¼ oz—just enough to perfume the rim and lift the lychee without ever turning perfumey.',
    nutrition: {
      servingSize: '10 fl oz (295 ml)',
      calories: 135,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 34,
      fiberG: 0.5,
      sugarsG: 31,
      addedSugarsG: 8,
      proteinG: 0,
      sodiumMg: 8,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Orchard-picked white lychees; organic Bulgarian Damascus rose hydrosol cordial; European 0.0% sparkling white grape; certified edible organic garden petals.',
    customizations: [
      'Dry Brut Style (replace half the lychee purée with extra lemon & sparkling water)',
      'Serve in a wide crystal coupe for dramatic petal aroma',
    ],
  },

  'blackberry-lavender-sour-zero': {
    inspiration:
      'A classic shaken sour reimagined as a jewel-toned floral showpiece—crushed late-summer blackberries, fresh Eureka lemon, and restrained culinary lavender dry-shaken with plant-based aquafaba for an impossibly silky snow-white foam cap.',
    tastingNotes: ['Crushed Dark Blackberry', 'Restrained Culinary Lavender', 'Zesty Eureka Lemon', 'Silky Velvet Foam'],
    bestWayToEnjoy:
      'Sip cleanly through the lush foam cap without a straw so the pillowy aquafaba texture frames the tart blackberry-lavender acidity underneath.',
    bestTimeOfDay: 'Evening Lounge or Elevated Afternoon Ritual',
    vessel: '8 oz Chilled Vintage Ribbed Crystal Coupe',
    prepTime: '4 min',
    servingTemp: 'Chilled Up · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 5, richness: 3, aroma: 5 },
    pairings: [
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Botanical berry-lavender tartness balances delicate almond-meringue cream.',
      },
      {
        itemId: 'velvet-espresso-nightcap-zero',
        name: 'Velvet Espresso Nightcap Zero',
        reason: 'Creates a showstopping coupe-glass tasting flight from bright floral to dark velvet.',
      },
    ],
    ingredients: [
      { name: 'Crushed organic blackberry purée (strained)', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Jewel Berry' },
      { name: 'Freshly pressed Eureka lemon juice', amount1x: '0.75 oz (22 ml)', amount2x: '1.5 oz (45 ml)', role: 'Sour Structure' },
      { name: 'Measured culinary lavender syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Floral Restraint' },
      { name: 'Chilled organic aquafaba (plant-based foam)', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Silky Foam Cap' },
      { name: 'Chilled filtered water', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Clean Balance' },
      { name: 'Purple lavender sprig & 2 blackberries on brass pick', amount1x: '1 sprig + 2 berries', amount2x: '2 sprigs + 4 berries', role: 'Coupe Garnish' },
    ],
    steps: [
      {
        title: 'Dry Shake for Velvet Foam',
        instruction:
          'Combine strained blackberry purée, fresh lemon juice, lavender syrup, chilled water, and aquafaba in a shaker tin without ice; shake vigorously for 12 seconds to whip a dense, glossy meringue-like foam.',
        duration: '25 sec',
      },
      {
        title: 'Wet Shake Until Frosty',
        instruction:
          'Add generous clear ice cubes to the tin and shake hard for another 10 seconds until the exterior frosts over and the sour is thoroughly chilled.',
        duration: '20 sec',
      },
      {
        title: 'Double-Strain Into Ribbed Coupe',
        instruction:
          'Pass through a Hawthorne strainer and fine-mesh conical strainer into a pre-chilled vintage ribbed crystal coupe, letting the thick snow-white foam rise cleanly to the rim.',
        duration: '20 sec',
      },
      {
        title: 'Crown with Lavender & Berries',
        instruction:
          'Lay a petite purple culinary lavender sprig lightly across the foam beside two plump blackberries threaded on a brass cocktail pick.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Always dry-shake first, wet-shake second—the two-stage aeration builds a stable ½-inch velvet foam pillow that holds its crisp violet-and-white layering to the very last sip.',
    nutrition: {
      servingSize: '8 fl oz (240 ml)',
      calories: 125,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 30,
      fiberG: 1,
      sugarsG: 26,
      addedSugarsG: 12,
      proteinG: 1,
      sodiumMg: 15,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens (uses chickpea aquafaba, zero egg). 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'Pacific Northwest Marion blackberries; organic Provence culinary lavender blossoms steeped gently; cold-pressed Eureka lemons; organic unsalted aquafaba.',
    customizations: [
      'Extra Tart (add ¼ oz fresh lemon juice)',
      'Serve over a single large crystal cube in a rocks glass',
    ],
  },

  'pomegranate-spice-celebration-punch': {
    inspiration:
      'Inspired by heirloom orchard punches and celebratory ruby toasts—tart cold-pressed pomegranate and steeped hibiscus blossoms meet warm Ceylon cinnamon-clove syrup, bright lime, and freshly expressed citrus oils.',
    tastingNotes: ['Ruby Cold-Pressed Pomegranate', 'Tart Hibiscus Petal', 'Warm Cinnamon-Clove Spice', 'Expressed Citrus Zest'],
    bestWayToEnjoy:
      'Pause for a moment as the expressed citrus peel oils settle over the ruby surface—the bright zest meets warm spice before the crisp sparkling finish.',
    bestTimeOfDay: 'Celebrations, Holiday Gatherings or Evening Social',
    vessel: '12 oz Stemmed Crystal Coupe',
    prepTime: '3 min',
    servingTemp: 'Sparkling Chilled · 36°F (2°C)',
    sensory: { sweetness: 3, brightness: 4, richness: 2, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Warm baking spices and tart pomegranate complement toasted sesame butter.',
      },
      {
        itemId: 'rose-pistachio-macarons',
        name: 'Rose & Pistachio Macarons',
        reason: 'Brings together jewel-toned Persian fruit, spice, and Bronte pistachio.',
      },
    ],
    ingredients: [
      { name: 'Cold-pressed ruby pomegranate juice', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Ruby Fruit' },
      { name: 'Chilled organic hibiscus petal tea', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Botanical Depth' },
      { name: 'Freshly pressed lime juice', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Citrus Lift' },
      { name: 'House Ceylon cinnamon-clove syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Warm Spice' },
      { name: 'Crisp sparkling mineral water', amount1x: '4 oz (120 ml)', amount2x: '8 oz (240 ml)', role: 'Festive Fizz' },
      { name: 'Fresh citrus peel expression & garden thyme sprig', amount1x: '1 twist + 1 sprig', amount2x: '2 twists + 2 sprigs', role: 'Aromatic Finish' },
    ],
    steps: [
      {
        title: 'Blend Fruit & Warm Spice',
        instruction:
          'Stir cold-pressed ruby pomegranate juice, chilled hibiscus tea, fresh lime juice, and house-simmered Ceylon cinnamon-clove syrup in a mixing glass with ice until brilliantly chilled.',
        duration: '25 sec',
      },
      {
        title: 'Strain Into Chilled Coupe',
        instruction:
          'Fine-strain the deep garnet blend into a stemmed crystal coupe over a small crystal ice cube or served cleanly up.',
        duration: '15 sec',
      },
      {
        title: 'Top with Sparkling Mineral Water',
        instruction:
          'Gently add crisp sparkling mineral water to awaken delicate ruby effervescence.',
        duration: '15 sec',
      },
      {
        title: 'Express Citrus Oils & Garnish',
        instruction:
          'Express a fresh swatch of ruby citrus peel directly over the coupe to mist aromatic oils across the rim, then tuck in a fresh sprig of garden thyme.',
        duration: '15 sec',
      },
    ],
    baristaTip:
      'Always express the citrus peel right before serving—the invisible micro-mist of essential oils transforms the first impression from simple punch to fine-bar mixology.',
    nutrition: {
      servingSize: '12 fl oz (355 ml)',
      calories: 120,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 30,
      fiberG: 0.5,
      sugarsG: 27,
      addedSugarsG: 10,
      proteinG: 0,
      sodiumMg: 10,
      caffeineMg: 0,
      allergens: 'Free of top 9 allergens. 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'California Wonderful pomegranates cold-pressed in-house; sun-dried organic hibiscus sabdariffa; true Ceylon cinnamon quills and whole Zanzibar cloves.',
    customizations: [
      'Serve warm as a spiced winter ruby cider upon request',
      'Extra dry (half spice syrup, extra lime)',
    ],
  },

  'velvet-espresso-nightcap-zero': {
    inspiration:
      'All the theatrical glamour and velvet crema of a late-night espresso martini—crafted 100% alcohol-free with chilled single-origin espresso, warm Medjool date caramel, Madagascar vanilla, and glossy plant-based microfoam.',
    tastingNotes: ['Dark Velvet Espresso', 'Medjool Date Caramel', 'Madagascar Vanilla Bean', 'Silky Crema Microfoam'],
    bestWayToEnjoy:
      'Sip immediately while the chilled espresso is brisk and the glossy caramel microfoam stands tall beneath the three traditional roasted coffee beans.',
    bestTimeOfDay: 'After-Dinner Nightcap or Luxe Afternoon Pick-Me-Up',
    vessel: '6 oz Chilled Crystal Coupe on Brass Coaster',
    prepTime: '4 min',
    servingTemp: 'Chilled Up · 35°F (2°C)',
    sensory: { sweetness: 3, brightness: 2, richness: 5, aroma: 5 },
    pairings: [
      {
        itemId: 'matcha-black-sesame-croissant',
        name: 'Matcha Black Sesame Croissant',
        reason: 'Roasted espresso caramel and toasted black sesame are natural evening companions.',
      },
      {
        itemId: 'blackberry-lavender-sour-zero',
        name: 'Blackberry-Lavender Sour Zero',
        reason: 'Contrasts lush dark-roast richness with bright floral berry tartness.',
      },
    ],
    ingredients: [
      { name: 'Freshly pulled single-origin double espresso (flash-chilled)', amount1x: '2 oz (60 ml)', amount2x: '4 oz (120 ml)', role: 'Dark Espresso Core' },
      { name: 'Chilled slow-steeped decaf coffee concentrate', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Velvet Body' },
      { name: 'Madagascar bourbon vanilla bean syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Silky Aroma' },
      { name: 'House Medjool date caramel syrup', amount1x: '0.5 oz (15 ml)', amount2x: '1 oz (30 ml)', role: 'Deep Sweetness' },
      { name: 'Chilled organic aquafaba (or cocktail foam)', amount1x: '1 oz (30 ml)', amount2x: '2 oz (60 ml)', role: 'Golden Crema Cap' },
      { name: 'Whole dark-roasted espresso beans', amount1x: '3 beans', amount2x: '6 beans', role: 'Classic Garnish' },
    ],
    steps: [
      {
        title: 'Pull & Flash-Chill Espresso',
        instruction:
          'Pull a syrupy double shot of single-origin ZoeBrew espresso and flash-chill immediately in a cold metal tin so volatile chocolate-caramel aromatics lock in.',
        duration: '45 sec',
      },
      {
        title: 'Dry Shake for Silky Crema',
        instruction:
          'Combine chilled espresso, decaf concentrate, vanilla syrup, Medjool date caramel, and aquafaba; dry-shake vigorously for 10 seconds to build an ultra-fine caramel foam.',
        duration: '20 sec',
      },
      {
        title: 'Hard Shake Over Ice',
        instruction:
          'Add solid ice cubes and shake forcefully for 12 seconds until the tin is ice-cold and the microfoam turns glossy and dense.',
        duration: '25 sec',
      },
      {
        title: 'Double-Strain & Crown with Three Beans',
        instruction:
          'Double-strain cleanly into a frosted crystal coupe resting on a brushed brass coaster; wait 10 seconds for the foam to settle, then place three glistening roasted coffee beans delicately at the center.',
        duration: '20 sec',
      },
    ],
    baristaTip:
      'Always flash-chill the hot espresso before adding aquafaba and ice—pouring hot espresso straight over ice causes excess dilution and collapses that signature thick crema.',
    nutrition: {
      servingSize: '6 fl oz (180 ml)',
      calories: 145,
      totalFatG: 0,
      saturatedFatG: 0,
      carbsG: 31,
      fiberG: 0.5,
      sugarsG: 26,
      addedSugarsG: 14,
      proteinG: 1,
      sodiumMg: 12,
      caffeineMg: 125,
      allergens: 'Free of top 9 allergens (plant-based aquafaba foam). 100% Non-Alcoholic (0.0% ABV), vegan, and gluten-free.',
    },
    sourcing:
      'ZoeBrew flagship single-origin espresso (cocoa & toasted hazelnut notes); California Medjool date reduction; whole Madagascar bourbon vanilla pods.',
    customizations: [
      'Full Decaf Swiss-Water Nightcap (0 mg caffeine for late-evening sipping)',
      'Add a whisper of toasted orange zest oil across the crema',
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
