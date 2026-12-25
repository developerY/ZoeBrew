import {AccentTone, ZOEBREW_IMAGES} from './zoebrew-data';

export type RecipeCategoryId =
  | 'all'
  | 'creative-coffee'
  | 'kombucha'
  | 'boba-tea'
  | 'matcha-green-tea'
  | 'smoothies'
  | 'botanical-floral'
  | 'lemonades-refreshers'
  | 'mocktails'
  | 'seasonal-creations'
  | 'pastries-light-bites';

export interface RecipeCategory {
  id: Exclude<RecipeCategoryId, 'all'>;
  number: number;
  numberLabel: string;
  title: string;
  shortLabel: string;
  tagline: string;
  traditionAndInspiration: string;
  serviceNotes: string;
  accentTone: AccentTone;
  icon: string;
}

export interface RecipeNutrition {
  calories: number;
  protein: string;
  carbs: string;
  sugars: string;
  fat: string;
  caffeine: string | null;
  caffeineMg: number;
  summary: string;
}

export interface SignatureRecipe {
  id: string;
  code: string;
  categoryId: Exclude<RecipeCategoryId, 'all'>;
  categoryNumber: number;
  categoryLabel: string;
  accentTone: AccentTone;
  name: string;
  yield: string;
  ingredients: readonly string[];
  ingredientsRaw: string;
  methodSteps: readonly string[];
  methodRaw: string;
  inspiration: string;
  pairWith: string;
  nutrition: RecipeNutrition;
  imageUrl: string;
  imageAlt: string;
}

export interface HistoricalReference {
  title: string;
  source: string;
  description: string;
  url: string;
}

export const COLLECTION_NOTES = {
  "subtitle": "A beverage and café menu development collection",
  "summaryLine": "10 categories · 100 original menu concepts · Measured single-serving prototypes",
  "howToUseOverview": "This is a product-development starting point for ZoeBrew, not a set of commercially validated production specifications. Each beverage recipe is written for one serving unless noted; pastry entries describe one finished serving built from a standardized bakery component. Recipes are original ZoeBrew concepts inspired by established culinary traditions. A recipe’s inspiration is not a claim that the drink itself is historic.",
  "nutritionNote": "All nutrition figures are estimates per stated serving, rounded for menu-development purposes. They are not laboratory analyses or final Nutrition Facts declarations. Values vary by supplier, cup size, milk, syrup brand, fruit ripeness, toppings, ice dilution and portion control. Before publishing nutrition or allergen statements, calculate each final recipe using exact supplier specifications and validate through a qualified nutrition-labeling process. Verify cross-contact controls for dairy, tree nuts, peanuts, sesame, soy, gluten, egg and other allergens.",
  "foodSafetyNote": "Before selling, test recipe yield, taste, hold time, packaging, temperature, machine compatibility, cleaning cycles, ingredient sourcing and local food-code requirements. Use only food-grade botanical ingredients. Refrigerate and handle dairy, cut fruit, brewed tea, kombucha and other time/temperature-controlled items according to approved procedures. Do not make disease-treatment, detoxification or other unsupported health claims.",
  "conventions": [
    "Beverage sizes are approximate finished cup sizes; ice occupies part of the volume.",
    "“Syrup” means a standardized, labeled café syrup. Record the exact production batch formula separately.",
    "Tea and coffee strengths should be calibrated and recorded by the beverage team.",
    "Kombucha recipes use finished commercial kombucha as an ingredient; they do not instruct on-site fermentation.",
    "Mocktails in this collection are intended to be alcohol-free. Verify every component, including bitters, extracts and sparkling substitutes, before labeling 0.0%.",
    "Recipe quantities should be converted to gram weights for production and kiosk automation."
  ],
  "historicalIntro": "The history notes in this collection are intentionally cautious. Many popular food-origin stories are disputed or based on legend. The sources below support category-level context; they do not establish that an individual ZoeBrew recipe is an old or traditional preparation."
} as const;

export const RECIPE_CATEGORIES: readonly RecipeCategory[] = [
  {
    "id": "creative-coffee",
    "number": 1,
    "numberLabel": "01",
    "title": "Creative Coffee",
    "shortLabel": "Creative Coffee",
    "tagline": "Craft, comfort and unexpected flavor.",
    "traditionAndInspiration": "Coffee’s botanical origins are associated with Ethiopia; the beverage culture that shaped its global spread developed strongly in Yemen and across the wider Arabian Peninsula before coffeehouses spread through the Middle East and Europe. The familiar Kaldi-goatherd story is a legend, not a verified discovery account. ZoeBrew’s coffee recipes below are contemporary house creations built on espresso, cold brew and café technique—not historical drinks.",
    "serviceNotes": "Default recipe size: 12–16 fl oz depending on drink. Use a calibrated espresso recipe and dial in coffee by taste, yield and extraction time. Milk options should be separately tested for steaming performance and allergen handling.",
    "accentTone": "copper",
    "icon": "coffee"
  },
  {
    "id": "kombucha",
    "number": 2,
    "numberLabel": "02",
    "title": "Kombucha",
    "shortLabel": "Kombucha",
    "tagline": "Bright, tart, gently sparkling fermented tea.",
    "traditionAndInspiration": "Kombucha’s origin story is genuinely uncertain. Stories connect it with East Asia, but researchers have found competing accounts and limited firm evidence for one precise birthplace or inventor. For a café menu, the responsible approach is to present kombucha as a fermented tea tradition with a debated history. These recipes use commercially prepared, food-safe kombucha as the base; they do not instruct the kiosk to ferment beverages on site.",
    "serviceNotes": "Default serving: 12–14 fl oz over ice. Use refrigerated, finished kombucha from a validated supplier. Avoid claiming detoxification, immunity or disease benefits. Confirm actual residual alcohol, sugar, acidity and storage requirements with the supplier and local regulator.",
    "accentTone": "rose",
    "icon": "bubble_chart"
  },
  {
    "id": "boba-tea",
    "number": 3,
    "numberLabel": "03",
    "title": "Boba Tea",
    "shortLabel": "Boba Tea",
    "tagline": "Tea culture, chewy texture and playful customization.",
    "traditionAndInspiration": "Bubble tea is a modern Taiwanese beverage associated with the 1980s. Two businesses have made competing claims about its invention. Chun Shui Tang documents a 1986 trial and 1987 launch in Taichung, while other accounts credit a different tea house and a later 1980s variation. ZoeBrew should describe boba as a Taiwanese tea innovation with disputed single-inventor claims, then celebrate the way the format invites customization.",
    "serviceNotes": "Default serving: 16 oz cold. Cook tapioca pearls in controlled batches and hold only for the supplier-approved time and temperature. Pearls are a choking hazard for some customers; use visible product descriptions and age-appropriate service practices. Provide a straw-free or alternative topping option.",
    "accentTone": "copper",
    "icon": "local_cafe"
  },
  {
    "id": "matcha-green-tea",
    "number": 4,
    "numberLabel": "04",
    "title": "Matcha & Specialty Green Tea",
    "shortLabel": "Matcha & Green Tea",
    "tagline": "Powdered tea, precision and contemporary tea craft.",
    "traditionAndInspiration": "Tea has deep roots across East and South Asia. Japan’s Ministry of Land, Infrastructure, Transport and Tourism describes tea being introduced to Japan from China during the Heian period and powdered matcha preparation being recommended by the monk Eisai toward the end of the twelfth century. Matcha later became closely associated with Japanese tea culture and chanoyu. These recipes combine matcha and other green teas with modern café flavors while respecting the importance of good water temperature and careful preparation.",
    "serviceNotes": "Use culinary or beverage-grade matcha from a traceable supplier. Sift powder before whisking. Matcha quality and caffeine vary. Do not pour boiling water directly onto delicate green tea; follow supplier guidance and calibrate water temperature for bitterness and aroma.",
    "accentTone": "sage",
    "icon": "eco"
  },
  {
    "id": "smoothies",
    "number": 5,
    "numberLabel": "05",
    "title": "Smoothies",
    "shortLabel": "Smoothies",
    "tagline": "Fruit-forward blends with texture, color and balance.",
    "traditionAndInspiration": "Blended fruit drinks have many regional precedents; there is no single verified inventor of the modern smoothie. Electric blenders and refrigeration made fruit-based blended drinks easier to produce and distribute in the twentieth century, while health-food shops and West Coast juice bars helped popularize the modern format. The recipes here are original café formulas. Nutrition depends heavily on portion size, sweeteners, juice and optional protein additions.",
    "serviceNotes": "Default serving: 16 oz. Use frozen fruit for consistent texture and lower ice dilution. Weigh ingredients rather than using free-pour estimates. Offer dairy-free options, but disclose milk, nut, soy and other allergens and sanitize blenders between recipes.",
    "accentTone": "citrus",
    "icon": "blender"
  },
  {
    "id": "botanical-floral",
    "number": 6,
    "numberLabel": "06",
    "title": "Botanical & Floral Drinks",
    "shortLabel": "Botanical & Floral",
    "tagline": "Fragrant, garden-inspired and thoughtfully restrained.",
    "traditionAndInspiration": "Floral and botanical drinks have rich regional histories. Persian rosewater, known as golāb, has long been used in sherbets and sweets. Hibiscus agua de jamaica is documented in Mexican food history by the late nineteenth century and remains a familiar tart, ruby-colored refreshment. ZoeBrew’s modern recipes borrow these flavor traditions respectfully while using food-grade botanicals only. Floral ingredients should be measured carefully: too much can taste perfumed.",
    "serviceNotes": "Use only supplier-approved food-grade flowers, hydrosols, syrups and extracts. Never use florist flowers or decorative petals unless they are certified edible. Keep floral doses small and label relevant ingredients. For hot infusions, strain all botanicals before serving.",
    "accentTone": "lavender",
    "icon": "local_florist"
  },
  {
    "id": "lemonades-refreshers",
    "number": 7,
    "numberLabel": "07",
    "title": "Lemonades & Sparkling Refreshers",
    "shortLabel": "Lemonades & Refreshers",
    "tagline": "Citrus, fruit and effervescence.",
    "traditionAndInspiration": "Citrus drinks have a long history. The Library of Congress describes early lemon-based drinks in Egypt and records lemonade in France by the seventeenth century; Parisian vendors made it a popular street refreshment. ZoeBrew’s recipes build on that simple balance of citrus, sweetness and water, then add herbs, fruit and carbonation for contemporary café service.",
    "serviceNotes": "Default serving: 14–16 oz. Prepare citrus bases in small, refrigerated batches. Add sparkling water at service to preserve carbonation. Keep juice and syrup recipes weighed and standardized for consistent acidity and sweetness.",
    "accentTone": "secondary",
    "icon": "water_drop"
  },
  {
    "id": "mocktails",
    "number": 8,
    "numberLabel": "08",
    "title": "Mocktails",
    "shortLabel": "Mocktails",
    "tagline": "Grown-up complexity, entirely alcohol-free.",
    "traditionAndInspiration": "Mixed non-alcoholic drinks are much older than the modern word “mocktail.” The Oxford Companion to Spirits & Cocktails notes that the term appeared intermittently from the 1910s and became more widely used in the 1970s; non-alcoholic mixed drinks and temperance refreshments predate that. Persian sharbat and sekanjabin are examples of older sweet-sour drinks made with fruit, rosewater, herbs or vinegar syrups. ZoeBrew mocktails should be composed with the same care as cocktails, but with no alcohol.",
    "serviceNotes": "All recipes in this category are non-alcoholic. Use verified 0.0% products for any spirit-style substitutes, aperitif alternatives or bitters. Do not assume conventional bitters or extracts are alcohol-free. Clearly label ingredients and allergens.",
    "accentTone": "rose",
    "icon": "local_bar"
  },
  {
    "id": "seasonal-creations",
    "number": 9,
    "numberLabel": "09",
    "title": "Seasonal Signature Creations",
    "shortLabel": "Seasonal Creations",
    "tagline": "Limited releases that make the menu feel alive.",
    "traditionAndInspiration": "Seasonal drinks are a contemporary café merchandising and menu-development practice rather than one historic beverage tradition. ZoeBrew should use the seasons as a creative framework: blossoms and berries in spring, stone fruit and tropical flavors in summer, orchard spices in autumn, and citrus, cocoa and warming spices in winter. The recipes in this section are original seasonal concepts intended to rotate; exact availability should follow ingredient quality and local climate.",
    "serviceNotes": "Treat these as limited-time recipes. Before launch, test ingredient availability, batch stability, color retention, garnish handling and production time. Seasonal names should be updated by market and hemisphere rather than assuming every location has the same season.",
    "accentTone": "gold",
    "icon": "auto_awesome"
  },
  {
    "id": "pastries-light-bites",
    "number": 10,
    "numberLabel": "10",
    "title": "Premium Pastries & Light Bites",
    "shortLabel": "Pastries & Light Bites",
    "tagline": "Small, polished food pairings for a beverage-led café.",
    "traditionAndInspiration": "Pastry traditions are diverse and cannot be reduced to one origin story. The modern croissant is closely linked to the Austrian kipferl and to Viennese baking in nineteenth-century Paris; the familiar laminated, buttery form developed over time. The Paris-style macaron evolved from earlier almond-based sweets in Italy and France. ZoeBrew’s pastry menu should honor recognizable techniques while using restrained flavors that pair well with beverages.",
    "serviceNotes": "These ten entries are café finishing and assembly recipes using a standardized, pre-baked pastry or prepared savory base; they are designed for kiosk finishing rather than scratch bakery production. If ZoeBrew later makes pastries in a commissary, develop separate batch formulas for each dough and filling. Bakery-scale testing is required for yield, oven loading, holding time, packaging, allergens and local food-code compliance. Nutrition is per one finished piece and varies with portion size.",
    "accentTone": "gold",
    "icon": "bakery_dining"
  }
];

export const SIGNATURE_RECIPES: readonly SignatureRecipe[] = [
{
  "id": "01-01-golden-hour-vanilla-oat-latte",
  "code": "01.01",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Golden Hour Vanilla Oat Latte",
  "yield": "12 oz hot or 16 oz iced",
  "ingredients": [
    "Double espresso (36–40 g brewed)",
    "8 oz barista oat milk",
    "¾ oz vanilla syrup",
    "pinch of cinnamon",
    "ice for iced version"
  ],
  "ingredientsRaw": "Double espresso (36–40 g brewed); 8 oz barista oat milk; ¾ oz vanilla syrup; pinch of cinnamon; ice for iced version.",
  "methodSteps": [
    "Pull espresso.",
    "Stir in vanilla.",
    "Steam oat milk to a glossy microfoam for hot service, or pour chilled oat milk over ice.",
    "Add espresso and finish with a light cinnamon dusting."
  ],
  "methodRaw": "Pull espresso. Stir in vanilla. Steam oat milk to a glossy microfoam for hot service, or pour chilled oat milk over ice. Add espresso and finish with a light cinnamon dusting.",
  "inspiration": "A modern café latte inspired by warm vanilla, toasted grain and late-afternoon California light. The oat milk gives a rounded cereal note without making the drink heavy.",
  "pairWith": "Almond croissant, lemon-olive-oil loaf or a lightly salted shortbread.",
  "nutrition": {
    "calories": 190,
    "protein": "3 g",
    "carbs": "31 g",
    "sugars": "19 g",
    "fat": "6 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 190 kcal | Protein 3 g | Carbs 31 g | Sugars 19 g | Fat 6 g | Caffeine 125 mg"
  },
  "imageAlt": "Golden Hour Vanilla Oat Latte — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.artisanLatteMocha
},
{
  "id": "01-02-brown-sugar-cardamom-shakerato",
  "code": "01.02",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Brown Sugar Cardamom Shakerato",
  "yield": "12 oz",
  "ingredients": [
    "Double espresso",
    "¾ oz brown-sugar-cardamom syrup",
    "3 oz cold water",
    "1 oz oat milk",
    "ice",
    "2 lightly crushed cardamom pods for syrup batch"
  ],
  "ingredientsRaw": "Double espresso; ¾ oz brown-sugar-cardamom syrup; 3 oz cold water; 1 oz oat milk; ice; 2 lightly crushed cardamom pods for syrup batch.",
  "methodSteps": [
    "Shake espresso, syrup, water and a full scoop of ice hard for 12–15 seconds.",
    "Strain into a chilled glass over fresh ice.",
    "Float oat milk lightly and finish with a tiny pinch of ground cardamom."
  ],
  "methodRaw": "Shake espresso, syrup, water and a full scoop of ice hard for 12–15 seconds. Strain into a chilled glass over fresh ice. Float oat milk lightly and finish with a tiny pinch of ground cardamom.",
  "inspiration": "Inspired by the Italian shakerato’s lively, shaken espresso texture, with cardamom and brown sugar adding a warm aromatic accent.",
  "pairWith": "Pistachio-rose morning bun or dark-chocolate sea-salt cookie.",
  "nutrition": {
    "calories": 145,
    "protein": "1 g",
    "carbs": "28 g",
    "sugars": "25 g",
    "fat": "2 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 145 kcal | Protein 1 g | Carbs 28 g | Sugars 25 g | Fat 2 g | Caffeine 125 mg"
  },
  "imageAlt": "Brown Sugar Cardamom Shakerato — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catCoffee
},
{
  "id": "01-03-sea-salt-maple-cold-brew",
  "code": "01.03",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Sea-Salt Maple Cold Brew",
  "yield": "16 oz",
  "ingredients": [
    "6 oz cold-brew concentrate diluted to serving strength",
    "½ oz pure maple syrup",
    "2 oz half-and-half or oat creamer",
    "tiny pinch flaky sea salt",
    "ice"
  ],
  "ingredientsRaw": "6 oz cold-brew concentrate diluted to serving strength; ½ oz pure maple syrup; 2 oz half-and-half or oat creamer; tiny pinch flaky sea salt; ice.",
  "methodSteps": [
    "Stir maple and salt into the cold brew until dissolved.",
    "Fill a tall cup with ice, add coffee and gently layer the creamer.",
    "Keep salt restrained: it should sharpen the maple, not make the drink taste salty."
  ],
  "methodRaw": "Stir maple and salt into the cold brew until dissolved. Fill a tall cup with ice, add coffee and gently layer the creamer. Keep salt restrained: it should sharpen the maple, not make the drink taste salty.",
  "inspiration": "A sweet-salty flavor pairing inspired by salted caramel and maple breakfasts, translated into a clean cold-brew format.",
  "pairWith": "Pecan scone, maple-oat bite or cheddar-spinach hand pie.",
  "nutrition": {
    "calories": 150,
    "protein": "2 g",
    "carbs": "19 g",
    "sugars": "17 g",
    "fat": "7 g",
    "caffeine": "170 mg",
    "caffeineMg": 170,
    "summary": "Est. 150 kcal | Protein 2 g | Carbs 19 g | Sugars 17 g | Fat 7 g | Caffeine 170 mg"
  },
  "imageAlt": "Sea-Salt Maple Cold Brew — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.copperCremaColdBrew
},
{
  "id": "01-04-rose-pistachio-mocha",
  "code": "01.04",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Rose-Pistachio Mocha",
  "yield": "12 oz hot",
  "ingredients": [
    "Double espresso",
    "7 oz whole milk",
    "¾ oz dark chocolate sauce",
    "¼ oz food-grade rose syrup",
    "1 tsp finely ground pistachio",
    "1 tsp chopped pistachio"
  ],
  "ingredientsRaw": "Double espresso; 7 oz whole milk; ¾ oz dark chocolate sauce; ¼ oz food-grade rose syrup; 1 tsp finely ground pistachio; 1 tsp chopped pistachio.",
  "methodSteps": [
    "Whisk chocolate and rose syrup into the espresso.",
    "Steam milk and pour over the base.",
    "Finish with a fine pistachio sprinkle.",
    "Use culinary rose syrup only, and keep the floral note delicate."
  ],
  "methodRaw": "Whisk chocolate and rose syrup into the espresso. Steam milk and pour over the base. Finish with a fine pistachio sprinkle. Use culinary rose syrup only, and keep the floral note delicate.",
  "inspiration": "A contemporary meeting of chocolate, pistachio and rose—flavors familiar in Middle Eastern and Mediterranean sweets.",
  "pairWith": "Almond financier, plain butter croissant or a small piece of dark chocolate.",
  "nutrition": {
    "calories": 285,
    "protein": "10 g",
    "carbs": "34 g",
    "sugars": "29 g",
    "fat": "12 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 285 kcal | Protein 10 g | Carbs 34 g | Sugars 29 g | Fat 12 g | Caffeine 125 mg"
  },
  "imageAlt": "Rose-Pistachio Mocha — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.rosePistachioMocha
},
{
  "id": "01-05-orange-blossom-cortado",
  "code": "01.05",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Orange-Blossom Cortado",
  "yield": "6 oz",
  "ingredients": [
    "Double ristretto (about 30 g)",
    "3 oz whole milk",
    "¼ oz orange-blossom honey syrup",
    "narrow orange-zest strip"
  ],
  "ingredientsRaw": "Double ristretto (about 30 g); 3 oz whole milk; ¼ oz orange-blossom honey syrup; narrow orange-zest strip.",
  "methodSteps": [
    "Add syrup to a warmed glass.",
    "Pull a ristretto over it.",
    "Texture the milk with minimal foam and pour to create a short, balanced drink.",
    "Express orange zest over the top and discard the peel."
  ],
  "methodRaw": "Add syrup to a warmed glass. Pull a ristretto over it. Texture the milk with minimal foam and pour to create a short, balanced drink. Express orange zest over the top and discard the peel.",
  "inspiration": "Inspired by the small-format Spanish cortado and the aromatic use of orange blossom in sweets and syrups.",
  "pairWith": "Butter biscuit, orange-cardamom loaf or almond cookie.",
  "nutrition": {
    "calories": 125,
    "protein": "5 g",
    "carbs": "15 g",
    "sugars": "14 g",
    "fat": "5 g",
    "caffeine": "110 mg",
    "caffeineMg": 110,
    "summary": "Est. 125 kcal | Protein 5 g | Carbs 15 g | Sugars 14 g | Fat 5 g | Caffeine 110 mg"
  },
  "imageAlt": "Orange-Blossom Cortado — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.espressoPull
},
{
  "id": "01-06-coconut-cloud-cold-brew",
  "code": "01.06",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Coconut Cloud Cold Brew",
  "yield": "16 oz",
  "ingredients": [
    "6 oz ready-to-drink cold brew",
    "2 oz light coconut milk",
    "½ oz vanilla syrup",
    "1 oz chilled oat foam",
    "ice",
    "toasted coconut flakes (optional)"
  ],
  "ingredientsRaw": "6 oz ready-to-drink cold brew; 2 oz light coconut milk; ½ oz vanilla syrup; 1 oz chilled oat foam; ice; toasted coconut flakes (optional).",
  "methodSteps": [
    "Combine cold brew, coconut milk and vanilla over ice.",
    "Aerate oat milk into a soft cold foam and spoon over the top.",
    "Add a very small pinch of toasted coconut."
  ],
  "methodRaw": "Combine cold brew, coconut milk and vanilla over ice. Aerate oat milk into a soft cold foam and spoon over the top. Add a very small pinch of toasted coconut.",
  "inspiration": "Inspired by tropical coconut desserts, but designed to stay coffee-forward and refreshing.",
  "pairWith": "Pineapple-coconut smoothie bite, macadamia cookie or banana bread.",
  "nutrition": {
    "calories": 170,
    "protein": "2 g",
    "carbs": "22 g",
    "sugars": "17 g",
    "fat": "8 g",
    "caffeine": "170 mg",
    "caffeineMg": 170,
    "summary": "Est. 170 kcal | Protein 2 g | Carbs 22 g | Sugars 17 g | Fat 8 g | Caffeine 170 mg"
  },
  "imageAlt": "Coconut Cloud Cold Brew — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.coconutCloudColdBrew
},
{
  "id": "01-07-midnight-cinnamon-mocha",
  "code": "01.07",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Midnight Cinnamon Mocha",
  "yield": "12 oz hot",
  "ingredients": [
    "Double espresso",
    "7 oz 2% milk",
    "1 oz dark cocoa-chocolate sauce",
    "⅛ tsp cinnamon",
    "very small pinch cayenne (optional)",
    "½ tsp cocoa dust"
  ],
  "ingredientsRaw": "Double espresso; 7 oz 2% milk; 1 oz dark cocoa-chocolate sauce; ⅛ tsp cinnamon; very small pinch cayenne (optional); ½ tsp cocoa dust.",
  "methodSteps": [
    "Dissolve the chocolate sauce and cinnamon into espresso.",
    "Steam milk and combine.",
    "Add cayenne only as a subtle warming finish; omit for a family-friendly mild profile.",
    "Dust lightly with cocoa."
  ],
  "methodRaw": "Dissolve the chocolate sauce and cinnamon into espresso. Steam milk and combine. Add cayenne only as a subtle warming finish; omit for a family-friendly mild profile. Dust lightly with cocoa.",
  "inspiration": "A café interpretation of spiced drinking chocolate, with espresso adding depth and a restrained cinnamon warmth.",
  "pairWith": "Chocolate cookie, orange loaf or plain croissant.",
  "nutrition": {
    "calories": 260,
    "protein": "10 g",
    "carbs": "35 g",
    "sugars": "29 g",
    "fat": "9 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 260 kcal | Protein 10 g | Carbs 35 g | Sugars 29 g | Fat 9 g | Caffeine 125 mg"
  },
  "imageAlt": "Midnight Cinnamon Mocha — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.midnightCinnamonMocha
},
{
  "id": "01-08-lavender-honey-latte",
  "code": "01.08",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Lavender-Honey Latte",
  "yield": "12 oz hot or 16 oz iced",
  "ingredients": [
    "Double espresso",
    "8 oz milk or oat milk",
    "½ oz honey-lavender syrup",
    "pinch culinary lavender for syrup infusion"
  ],
  "ingredientsRaw": "Double espresso; 8 oz milk or oat milk; ½ oz honey-lavender syrup; pinch culinary lavender for syrup infusion.",
  "methodSteps": [
    "Stir syrup into espresso.",
    "Steam milk or pour cold milk over ice.",
    "Finish with a single culinary lavender bud only if desired; avoid using decorative or non-food-grade flowers."
  ],
  "methodRaw": "Stir syrup into espresso. Steam milk or pour cold milk over ice. Finish with a single culinary lavender bud only if desired; avoid using decorative or non-food-grade flowers.",
  "inspiration": "Inspired by Provençal lavender fields and honey-sweetened café drinks. The lavender should read as fragrance, not perfume.",
  "pairWith": "Blueberry-lemon scone, almond cookie or a plain butter croissant.",
  "nutrition": {
    "calories": 205,
    "protein": "7 g",
    "carbs": "29 g",
    "sugars": "25 g",
    "fat": "6 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 205 kcal | Protein 7 g | Carbs 29 g | Sugars 25 g | Fat 6 g | Caffeine 125 mg"
  },
  "imageAlt": "Lavender-Honey Latte — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.honeyLavenderFlatWhite
},
{
  "id": "01-09-maple-tahini-iced-latte",
  "code": "01.09",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Maple-Tahini Iced Latte",
  "yield": "16 oz",
  "ingredients": [
    "Double espresso",
    "7 oz 2% milk or oat milk",
    "¾ oz maple syrup",
    "1 tsp smooth tahini",
    "ice",
    "pinch cinnamon"
  ],
  "ingredientsRaw": "Double espresso; 7 oz 2% milk or oat milk; ¾ oz maple syrup; 1 tsp smooth tahini; ice; pinch cinnamon.",
  "methodSteps": [
    "Whisk tahini with maple and 1 oz warm water until smooth.",
    "Add espresso and stir.",
    "Pour over ice, add milk and finish with cinnamon.",
    "Shake briefly for a fully integrated version."
  ],
  "methodRaw": "Whisk tahini with maple and 1 oz warm water until smooth. Add espresso and stir. Pour over ice, add milk and finish with cinnamon. Shake briefly for a fully integrated version.",
  "inspiration": "Inspired by sesame halva and maple breakfast flavors. Tahini brings roasted, nutty depth and a silky texture.",
  "pairWith": "Date-walnut bite, sesame cookie or dark-chocolate pastry.",
  "nutrition": {
    "calories": 245,
    "protein": "8 g",
    "carbs": "34 g",
    "sugars": "27 g",
    "fat": "9 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 245 kcal | Protein 8 g | Carbs 34 g | Sugars 27 g | Fat 9 g | Caffeine 125 mg"
  },
  "imageAlt": "Maple-Tahini Iced Latte — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.cardamomBrownSugarLatte
},
{
  "id": "01-10-citrus-tonic-espresso",
  "code": "01.10",
  "categoryId": "creative-coffee",
  "categoryNumber": 1,
  "categoryLabel": "Creative Coffee",
  "accentTone": "copper",
  "name": "Citrus Tonic Espresso",
  "yield": "12 oz",
  "ingredients": [
    "Double espresso, cooled for 30 seconds",
    "6 oz chilled tonic water",
    "½ oz orange cordial",
    "ice",
    "orange peel",
    "rosemary tip (optional)"
  ],
  "ingredientsRaw": "Double espresso, cooled for 30 seconds; 6 oz chilled tonic water; ½ oz orange cordial; ice; orange peel; rosemary tip (optional).",
  "methodSteps": [
    "Fill a tall glass with ice.",
    "Add tonic and orange cordial.",
    "Slowly pour espresso over the back of a spoon for a layered look.",
    "Express orange peel and add a small rosemary tip."
  ],
  "methodRaw": "Fill a tall glass with ice. Add tonic and orange cordial. Slowly pour espresso over the back of a spoon for a layered look. Express orange peel and add a small rosemary tip.",
  "inspiration": "Inspired by the espresso-tonic café trend and classic bitter-citrus aperitif flavor structures, without alcohol.",
  "pairWith": "Olive-oil cake, orange scone or a savory tomato-pesto pastry.",
  "nutrition": {
    "calories": 105,
    "protein": "1 g",
    "carbs": "25 g",
    "sugars": "22 g",
    "fat": "0 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 105 kcal | Protein 1 g | Carbs 25 g | Sugars 22 g | Fat 0 g | Caffeine 125 mg"
  },
  "imageAlt": "Citrus Tonic Espresso — Creative Coffee signature recipe",
  "imageUrl": ZOEBREW_IMAGES.citrusTonicEspresso
},
{
  "id": "02-01-ginger-lemon-spark",
  "code": "02.01",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Ginger-Lemon Spark",
  "yield": "14 oz",
  "ingredients": [
    "8 oz plain or ginger kombucha",
    "1 oz fresh lemon juice",
    "½ oz ginger syrup",
    "1 oz chilled water",
    "ice",
    "thin lemon wheel"
  ],
  "ingredientsRaw": "8 oz plain or ginger kombucha; 1 oz fresh lemon juice; ½ oz ginger syrup; 1 oz chilled water; ice; thin lemon wheel.",
  "methodSteps": [
    "Stir lemon and ginger syrup.",
    "Add ice and kombucha, then top with chilled water if the kombucha is strongly flavored.",
    "Stir gently to preserve carbonation."
  ],
  "methodRaw": "Stir lemon and ginger syrup. Add ice and kombucha, then top with chilled water if the kombucha is strongly flavored. Stir gently to preserve carbonation.",
  "inspiration": "A crisp entry-level kombucha built around the familiar pairing of ginger and lemon. It highlights fermentation’s tartness without hiding it.",
  "pairWith": "Cheddar-spinach hand pie, sesame cookie or a savory breakfast pastry.",
  "nutrition": {
    "calories": 85,
    "protein": "0 g",
    "carbs": "21 g",
    "sugars": "18 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 85 kcal | Protein 0 g | Carbs 21 g | Sugars 18 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Ginger-Lemon Spark — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.meyerLemonThymeBooch
},
{
  "id": "02-02-raspberry-hibiscus-bloom",
  "code": "02.02",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Raspberry-Hibiscus Bloom",
  "yield": "14 oz",
  "ingredients": [
    "7 oz plain kombucha",
    "1 oz raspberry purée",
    "1 oz chilled hibiscus tea concentrate",
    "½ oz lime juice",
    "ice",
    "2 raspberries"
  ],
  "ingredientsRaw": "7 oz plain kombucha; 1 oz raspberry purée; 1 oz chilled hibiscus tea concentrate; ½ oz lime juice; ice; 2 raspberries.",
  "methodSteps": [
    "Blend raspberry purée with hibiscus tea and lime.",
    "Add ice and kombucha, then stir gently.",
    "Fine-strain purée if a smoother kiosk texture is required."
  ],
  "methodRaw": "Blend raspberry purée with hibiscus tea and lime. Add ice and kombucha, then stir gently. Fine-strain purée if a smoother kiosk texture is required.",
  "inspiration": "Inspired by tart berry coolers and the deep ruby color of hibiscus infusions. This is a ZoeBrew botanical signature, not a historic kombucha formula.",
  "pairWith": "Almond financier, lemon scone or plain croissant.",
  "nutrition": {
    "calories": 95,
    "protein": "0 g",
    "carbs": "23 g",
    "sugars": "20 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 95 kcal | Protein 0 g | Carbs 23 g | Sugars 20 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Raspberry-Hibiscus Bloom — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catKombucha
},
{
  "id": "02-03-mango-chili-sunburst",
  "code": "02.03",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Mango-Chili Sunburst",
  "yield": "14 oz",
  "ingredients": [
    "7 oz plain kombucha",
    "1½ oz mango purée",
    "½ oz lime juice",
    "¼ oz agave",
    "tiny pinch mild chili",
    "ice",
    "dried lime wheel"
  ],
  "ingredientsRaw": "7 oz plain kombucha; 1½ oz mango purée; ½ oz lime juice; ¼ oz agave; tiny pinch mild chili; ice; dried lime wheel.",
  "methodSteps": [
    "Whisk mango, lime, agave and chili until smooth.",
    "Add ice and kombucha.",
    "Stir once or twice; keep chili subtle so it adds a warm finish rather than heat."
  ],
  "methodRaw": "Whisk mango, lime, agave and chili until smooth. Add ice and kombucha. Stir once or twice; keep chili subtle so it adds a warm finish rather than heat.",
  "inspiration": "Inspired by mango with chile and lime, a flavor combination found in Mexican street snacks and fruit preparations.",
  "pairWith": "Coconut smoothie, lime cookie or a mild savory hand pie.",
  "nutrition": {
    "calories": 120,
    "protein": "0 g",
    "carbs": "29 g",
    "sugars": "25 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 120 kcal | Protein 0 g | Carbs 29 g | Sugars 25 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Mango-Chili Sunburst — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.mangoChiliKombucha
},
{
  "id": "02-04-blueberry-sage-fizz",
  "code": "02.04",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Blueberry-Sage Fizz",
  "yield": "14 oz",
  "ingredients": [
    "8 oz blueberry kombucha",
    "½ oz lemon juice",
    "½ oz blueberry purée",
    "1 small fresh sage leaf",
    "ice",
    "blueberries"
  ],
  "ingredientsRaw": "8 oz blueberry kombucha; ½ oz lemon juice; ½ oz blueberry purée; 1 small fresh sage leaf; ice; blueberries.",
  "methodSteps": [
    "Lightly press sage with lemon in a shaker.",
    "Add blueberry purée and ice; shake briefly.",
    "Strain into a cup, add kombucha and stir gently."
  ],
  "methodRaw": "Lightly press sage with lemon in a shaker. Add blueberry purée and ice; shake briefly. Strain into a cup, add kombucha and stir gently.",
  "inspiration": "A garden-inspired combination: dark berry fruit with the savory, pine-like aroma of sage.",
  "pairWith": "Pistachio-rose bun, blueberry scone or dark-chocolate cookie.",
  "nutrition": {
    "calories": 90,
    "protein": "0 g",
    "carbs": "22 g",
    "sugars": "19 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 90 kcal | Protein 0 g | Carbs 22 g | Sugars 19 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Blueberry-Sage Fizz — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blueberrySageKombucha
},
{
  "id": "02-05-cucumber-mint-cooler",
  "code": "02.05",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Cucumber-Mint Cooler",
  "yield": "14 oz",
  "ingredients": [
    "8 oz plain kombucha",
    "1 oz cucumber juice",
    "½ oz lime juice",
    "½ oz simple syrup",
    "4 mint leaves",
    "ice",
    "cucumber ribbon"
  ],
  "ingredientsRaw": "8 oz plain kombucha; 1 oz cucumber juice; ½ oz lime juice; ½ oz simple syrup; 4 mint leaves; ice; cucumber ribbon.",
  "methodSteps": [
    "Clap mint between the palms to release aroma.",
    "Stir with cucumber juice, lime and syrup.",
    "Pour over ice, add kombucha and gently lift from the bottom."
  ],
  "methodRaw": "Clap mint between the palms to release aroma. Stir with cucumber juice, lime and syrup. Pour over ice, add kombucha and gently lift from the bottom.",
  "inspiration": "Inspired by cooling cucumber-and-mint drinks served across many warm-climate food cultures.",
  "pairWith": "Feta-spinach hand pie, lemon loaf or fruit smoothie.",
  "nutrition": {
    "calories": 70,
    "protein": "0 g",
    "carbs": "17 g",
    "sugars": "15 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 70 kcal | Protein 0 g | Carbs 17 g | Sugars 15 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Cucumber-Mint Cooler — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.cucumberMintKombucha
},
{
  "id": "02-06-peach-jasmine-kombucha",
  "code": "02.06",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Peach-Jasmine Kombucha",
  "yield": "14 oz",
  "ingredients": [
    "7 oz plain kombucha",
    "1½ oz peach purée",
    "1 oz chilled jasmine green tea",
    "½ oz lemon juice",
    "ice",
    "thin peach slice"
  ],
  "ingredientsRaw": "7 oz plain kombucha; 1½ oz peach purée; 1 oz chilled jasmine green tea; ½ oz lemon juice; ice; thin peach slice.",
  "methodSteps": [
    "Combine peach, tea and lemon.",
    "Fill with ice, add kombucha and stir gently.",
    "Garnish with a peach slice."
  ],
  "methodRaw": "Combine peach, tea and lemon. Fill with ice, add kombucha and stir gently. Garnish with a peach slice.",
  "inspiration": "Pairs ripe summer peach with jasmine’s floral aroma. The tea note connects the drink to kombucha’s brewed-tea base.",
  "pairWith": "Vanilla oat latte pastry pairing, almond cookie or lemon-olive-oil loaf.",
  "nutrition": {
    "calories": 105,
    "protein": "0 g",
    "carbs": "26 g",
    "sugars": "23 g",
    "fat": "0 g",
    "caffeine": "25 mg",
    "caffeineMg": 25,
    "summary": "Est. 105 kcal | Protein 0 g | Carbs 26 g | Sugars 23 g | Fat 0 g | Caffeine 25 mg"
  },
  "imageAlt": "Peach-Jasmine Kombucha — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.peachJasmineKombucha
},
{
  "id": "02-07-pineapple-turmeric-glow",
  "code": "02.07",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Pineapple-Turmeric Glow",
  "yield": "14 oz",
  "ingredients": [
    "7 oz plain kombucha",
    "1½ oz pineapple juice",
    "½ oz lime juice",
    "¼ oz honey syrup",
    "⅛ tsp ground turmeric",
    "pinch black pepper",
    "ice"
  ],
  "ingredientsRaw": "7 oz plain kombucha; 1½ oz pineapple juice; ½ oz lime juice; ¼ oz honey syrup; ⅛ tsp ground turmeric; pinch black pepper; ice.",
  "methodSteps": [
    "Whisk turmeric into honey syrup and lime until no dry clumps remain.",
    "Add pineapple, ice and kombucha.",
    "Stir gently.",
    "Strain if turmeric sediment is undesirable."
  ],
  "methodRaw": "Whisk turmeric into honey syrup and lime until no dry clumps remain. Add pineapple, ice and kombucha. Stir gently. Strain if turmeric sediment is undesirable.",
  "inspiration": "Inspired by tropical pineapple drinks and the warm spice profile of turmeric. Market for flavor, not as a medical or anti-inflammatory remedy.",
  "pairWith": "Coconut smoothie, ginger cookie or pineapple pastry.",
  "nutrition": {
    "calories": 115,
    "protein": "0 g",
    "carbs": "28 g",
    "sugars": "24 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 115 kcal | Protein 0 g | Carbs 28 g | Sugars 24 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Pineapple-Turmeric Glow — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.pineappleTurmericGlow
},
{
  "id": "02-08-blood-orange-rosemary-spark",
  "code": "02.08",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Blood Orange-Rosemary Spark",
  "yield": "14 oz",
  "ingredients": [
    "8 oz blood-orange kombucha",
    "½ oz fresh orange juice",
    "¼ oz rosemary syrup",
    "½ oz lemon juice",
    "ice",
    "orange half-wheel"
  ],
  "ingredientsRaw": "8 oz blood-orange kombucha; ½ oz fresh orange juice; ¼ oz rosemary syrup; ½ oz lemon juice; ice; orange half-wheel.",
  "methodSteps": [
    "Combine orange juice, rosemary syrup and lemon.",
    "Add ice and kombucha.",
    "Stir once and garnish with an orange half-wheel."
  ],
  "methodRaw": "Combine orange juice, rosemary syrup and lemon. Add ice and kombucha. Stir once and garnish with an orange half-wheel.",
  "inspiration": "Inspired by Mediterranean citrus groves and the aromatic pairing of orange and rosemary.",
  "pairWith": "Olive-oil cake, orange-cardamom loaf or almond financier.",
  "nutrition": {
    "calories": 90,
    "protein": "0 g",
    "carbs": "22 g",
    "sugars": "19 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 90 kcal | Protein 0 g | Carbs 22 g | Sugars 19 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Blood Orange-Rosemary Spark — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.bloodOrangeRosemarySpark
},
{
  "id": "02-09-pomegranate-rose-cooler",
  "code": "02.09",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Pomegranate-Rose Cooler",
  "yield": "14 oz",
  "ingredients": [
    "7 oz plain kombucha",
    "1 oz pomegranate juice",
    "½ oz rose syrup",
    "½ oz lime juice",
    "1 oz chilled water",
    "ice",
    "pomegranate arils"
  ],
  "ingredientsRaw": "7 oz plain kombucha; 1 oz pomegranate juice; ½ oz rose syrup; ½ oz lime juice; 1 oz chilled water; ice; pomegranate arils.",
  "methodSteps": [
    "Stir pomegranate, rose and lime.",
    "Add ice, kombucha and water.",
    "Stir gently.",
    "Use rose syrup sparingly; the aroma should sit behind the fruit."
  ],
  "methodRaw": "Stir pomegranate, rose and lime. Add ice, kombucha and water. Stir gently. Use rose syrup sparingly; the aroma should sit behind the fruit.",
  "inspiration": "Inspired by Persian rosewater drinks and pomegranate’s long-standing use in sweet-tart refreshments.",
  "pairWith": "Pistachio pastry, almond cookie or dark chocolate.",
  "nutrition": {
    "calories": 100,
    "protein": "0 g",
    "carbs": "25 g",
    "sugars": "23 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 100 kcal | Protein 0 g | Carbs 25 g | Sugars 23 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Pomegranate-Rose Cooler — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.pomegranateRoseKombucha
},
{
  "id": "02-10-apple-cinnamon-orchard-brew",
  "code": "02.10",
  "categoryId": "kombucha",
  "categoryNumber": 2,
  "categoryLabel": "Kombucha",
  "accentTone": "rose",
  "name": "Apple-Cinnamon Orchard Brew",
  "yield": "14 oz",
  "ingredients": [
    "8 oz apple kombucha",
    "1 oz cloudy apple juice",
    "¼ oz cinnamon syrup",
    "½ oz lemon juice",
    "ice",
    "very thin apple fan"
  ],
  "ingredientsRaw": "8 oz apple kombucha; 1 oz cloudy apple juice; ¼ oz cinnamon syrup; ½ oz lemon juice; ice; very thin apple fan.",
  "methodSteps": [
    "Combine apple juice, cinnamon syrup and lemon.",
    "Add ice and kombucha, stirring gently.",
    "Garnish with a thin apple fan."
  ],
  "methodRaw": "Combine apple juice, cinnamon syrup and lemon. Add ice and kombucha, stirring gently. Garnish with a thin apple fan.",
  "inspiration": "A fall-inspired blend borrowing the familiar apple-and-cinnamon profile of baked orchard desserts.",
  "pairWith": "Maple pecan pastry, cinnamon cookie or cheddar hand pie.",
  "nutrition": {
    "calories": 105,
    "protein": "0 g",
    "carbs": "26 g",
    "sugars": "23 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 105 kcal | Protein 0 g | Carbs 26 g | Sugars 23 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Apple-Cinnamon Orchard Brew — Kombucha signature recipe",
  "imageUrl": ZOEBREW_IMAGES.classicAmberKombucha
},
{
  "id": "03-01-brown-sugar-pearl-milk-tea",
  "code": "03.01",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Brown Sugar Pearl Milk Tea",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled black tea concentrate",
    "5 oz whole milk or oat milk",
    "1 oz brown-sugar syrup",
    "2 oz cooked tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled black tea concentrate; 5 oz whole milk or oat milk; 1 oz brown-sugar syrup; 2 oz cooked tapioca pearls; ice.",
  "methodSteps": [
    "Coat the inside of the cup with a small amount of brown-sugar syrup.",
    "Add warm, freshly prepared pearls, ice, tea and milk.",
    "Stir or shake in a sealed shaker before serving."
  ],
  "methodRaw": "Coat the inside of the cup with a small amount of brown-sugar syrup. Add warm, freshly prepared pearls, ice, tea and milk. Stir or shake in a sealed shaker before serving.",
  "inspiration": "A modern boba-house classic inspired by Taiwanese milk tea and caramel-like brown sugar syrup.",
  "pairWith": "Butter croissant, sesame cookie or a less-sweet matcha pastry.",
  "nutrition": {
    "calories": 330,
    "protein": "6 g",
    "carbs": "65 g",
    "sugars": "38 g",
    "fat": "5 g",
    "caffeine": "55 mg",
    "caffeineMg": 55,
    "summary": "Est. 330 kcal | Protein 6 g | Carbs 65 g | Sugars 38 g | Fat 5 g | Caffeine 55 mg"
  },
  "imageAlt": "Brown Sugar Pearl Milk Tea — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catBoba
},
{
  "id": "03-02-taro-coconut-cloud",
  "code": "03.02",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Taro Coconut Cloud",
  "yield": "16 oz",
  "ingredients": [
    "5 oz black or jasmine tea",
    "4 oz coconut milk beverage",
    "1 oz taro purée or prepared taro base",
    "½ oz vanilla syrup",
    "2 oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "5 oz black or jasmine tea; 4 oz coconut milk beverage; 1 oz taro purée or prepared taro base; ½ oz vanilla syrup; 2 oz tapioca pearls; ice.",
  "methodSteps": [
    "Whisk taro purée with coconut milk and vanilla until smooth.",
    "Add pearls and ice.",
    "Pour tea over the mixture and shake until evenly colored."
  ],
  "methodRaw": "Whisk taro purée with coconut milk and vanilla until smooth. Add pearls and ice. Pour tea over the mixture and shake until evenly colored.",
  "inspiration": "Inspired by taro desserts and the creamy texture of Southeast Asian coconut sweets. Use real taro where feasible and label any commercial taro mix clearly.",
  "pairWith": "Coconut smoothie bite, almond financier or plain butter cookie.",
  "nutrition": {
    "calories": 360,
    "protein": "4 g",
    "carbs": "68 g",
    "sugars": "39 g",
    "fat": "8 g",
    "caffeine": "35 mg",
    "caffeineMg": 35,
    "summary": "Est. 360 kcal | Protein 4 g | Carbs 68 g | Sugars 39 g | Fat 8 g | Caffeine 35 mg"
  },
  "imageAlt": "Taro Coconut Cloud — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.taroUbeBoba
},
{
  "id": "03-03-mango-passion-green-tea-boba",
  "code": "03.03",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Mango-Passion Green Tea Boba",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled jasmine green tea",
    "1½ oz mango purée",
    "1 oz passion-fruit juice",
    "½ oz lime juice",
    "1½ oz popping boba",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled jasmine green tea; 1½ oz mango purée; 1 oz passion-fruit juice; ½ oz lime juice; 1½ oz popping boba; ice.",
  "methodSteps": [
    "Stir mango, passion fruit and lime.",
    "Add ice and tea; shake.",
    "Dispense popping boba into the cup, then pour the tea mixture over it."
  ],
  "methodRaw": "Stir mango, passion fruit and lime. Add ice and tea; shake. Dispense popping boba into the cup, then pour the tea mixture over it.",
  "inspiration": "Inspired by tropical fruit drinks across Southeast Asia, using the modern Taiwanese boba format as the canvas.",
  "pairWith": "Coconut macaroon, lime scone or a savory pastry.",
  "nutrition": {
    "calories": 220,
    "protein": "1 g",
    "carbs": "53 g",
    "sugars": "47 g",
    "fat": "0 g",
    "caffeine": "35 mg",
    "caffeineMg": 35,
    "summary": "Est. 220 kcal | Protein 1 g | Carbs 53 g | Sugars 47 g | Fat 0 g | Caffeine 35 mg"
  },
  "imageAlt": "Mango-Passion Green Tea Boba — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.mangoPassionBoba
},
{
  "id": "03-04-strawberry-matcha-boba",
  "code": "03.04",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Strawberry Matcha Boba",
  "yield": "16 oz",
  "ingredients": [
    "2 tsp matcha",
    "2 oz 175°F water",
    "4 oz milk",
    "1½ oz strawberry purée",
    "½ oz vanilla syrup",
    "1½ oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "2 tsp matcha; 2 oz 175°F water; 4 oz milk; 1½ oz strawberry purée; ½ oz vanilla syrup; 1½ oz tapioca pearls; ice.",
  "methodSteps": [
    "Whisk matcha with hot water until smooth.",
    "Add strawberry purée and pearls to the cup, then ice and milk.",
    "Pour matcha over the top for a layered look.",
    "Shake before drinking."
  ],
  "methodRaw": "Whisk matcha with hot water until smooth. Add strawberry purée and pearls to the cup, then ice and milk. Pour matcha over the top for a layered look. Shake before drinking.",
  "inspiration": "A contemporary café mash-up that pairs Japanese matcha flavor with strawberry milk and Taiwanese boba texture.",
  "pairWith": "Almond financier, white-chocolate matcha cookie or plain croissant.",
  "nutrition": {
    "calories": 310,
    "protein": "7 g",
    "carbs": "57 g",
    "sugars": "42 g",
    "fat": "6 g",
    "caffeine": "65 mg",
    "caffeineMg": 65,
    "summary": "Est. 310 kcal | Protein 7 g | Carbs 57 g | Sugars 42 g | Fat 6 g | Caffeine 65 mg"
  },
  "imageAlt": "Strawberry Matcha Boba — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.strawberryMatchaBoba
},
{
  "id": "03-05-thai-tea-pearl-velvet",
  "code": "03.05",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Thai Tea Pearl Velvet",
  "yield": "16 oz",
  "ingredients": [
    "6 oz strong Thai tea concentrate",
    "4 oz evaporated milk",
    "1 oz whole milk",
    "½ oz cane syrup",
    "1½ oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "6 oz strong Thai tea concentrate; 4 oz evaporated milk; 1 oz whole milk; ½ oz cane syrup; 1½ oz tapioca pearls; ice.",
  "methodSteps": [
    "Combine tea, evaporated milk, whole milk and syrup.",
    "Add pearls and ice to the cup, pour in the tea mixture and shake.",
    "Adjust sweetness after tasting the tea concentrate."
  ],
  "methodRaw": "Combine tea, evaporated milk, whole milk and syrup. Add pearls and ice to the cup, pour in the tea mixture and shake. Adjust sweetness after tasting the tea concentrate.",
  "inspiration": "Inspired by Thai iced tea’s bold brewed tea, creamy finish and warm spice notes.",
  "pairWith": "Coconut pastry, orange-cardamom loaf or a neutral butter cookie.",
  "nutrition": {
    "calories": 345,
    "protein": "7 g",
    "carbs": "53 g",
    "sugars": "46 g",
    "fat": "11 g",
    "caffeine": "50 mg",
    "caffeineMg": 50,
    "summary": "Est. 345 kcal | Protein 7 g | Carbs 53 g | Sugars 46 g | Fat 11 g | Caffeine 50 mg"
  },
  "imageAlt": "Thai Tea Pearl Velvet — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.amberPearlMilkTea
},
{
  "id": "03-06-lychee-rose-jasmine-boba",
  "code": "03.06",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Lychee-Rose Jasmine Boba",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled jasmine tea",
    "1 oz lychee purée",
    "½ oz rose syrup",
    "½ oz lime juice",
    "1½ oz lychee popping boba",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled jasmine tea; 1 oz lychee purée; ½ oz rose syrup; ½ oz lime juice; 1½ oz lychee popping boba; ice.",
  "methodSteps": [
    "Stir lychee, rose and lime.",
    "Add ice and jasmine tea.",
    "Shake briefly, pour over popping boba and garnish with a lychee piece if available."
  ],
  "methodRaw": "Stir lychee, rose and lime. Add ice and jasmine tea. Shake briefly, pour over popping boba and garnish with a lychee piece if available.",
  "inspiration": "Inspired by fragrant jasmine tea and the rose-and-fruit sharbat tradition. Floral notes should remain delicate.",
  "pairWith": "Pistachio-rose bun, almond cookie or lemon loaf.",
  "nutrition": {
    "calories": 190,
    "protein": "0 g",
    "carbs": "47 g",
    "sugars": "43 g",
    "fat": "0 g",
    "caffeine": "30 mg",
    "caffeineMg": 30,
    "summary": "Est. 190 kcal | Protein 0 g | Carbs 47 g | Sugars 43 g | Fat 0 g | Caffeine 30 mg"
  },
  "imageAlt": "Lychee-Rose Jasmine Boba — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.lycheeRosePoppingBoba
},
{
  "id": "03-07-black-sesame-oat-milk-tea",
  "code": "03.07",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Black Sesame Oat Milk Tea",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled black tea",
    "5 oz oat milk",
    "1 tbsp black sesame paste",
    "½ oz maple syrup",
    "1½ oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled black tea; 5 oz oat milk; 1 tbsp black sesame paste; ½ oz maple syrup; 1½ oz tapioca pearls; ice.",
  "methodSteps": [
    "Whisk sesame paste with maple and 1 oz oat milk until smooth.",
    "Add pearls and ice.",
    "Pour tea and remaining oat milk over the sesame base; shake vigorously."
  ],
  "methodRaw": "Whisk sesame paste with maple and 1 oz oat milk until smooth. Add pearls and ice. Pour tea and remaining oat milk over the sesame base; shake vigorously.",
  "inspiration": "Inspired by black sesame sweets found in East Asian cuisines. Sesame gives the drink a roasted, nutty profile and a naturally dark color.",
  "pairWith": "Matcha cookie, sesame shortbread or dark chocolate.",
  "nutrition": {
    "calories": 360,
    "protein": "6 g",
    "carbs": "58 g",
    "sugars": "30 g",
    "fat": "12 g",
    "caffeine": "45 mg",
    "caffeineMg": 45,
    "summary": "Est. 360 kcal | Protein 6 g | Carbs 58 g | Sugars 30 g | Fat 12 g | Caffeine 45 mg"
  },
  "imageAlt": "Black Sesame Oat Milk Tea — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blackSesameOatMilkTea
},
{
  "id": "03-08-honeydew-garden-milk-tea",
  "code": "03.08",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Honeydew Garden Milk Tea",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled green tea",
    "4 oz milk",
    "1½ oz honeydew purée",
    "½ oz honey syrup",
    "1½ oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled green tea; 4 oz milk; 1½ oz honeydew purée; ½ oz honey syrup; 1½ oz tapioca pearls; ice.",
  "methodSteps": [
    "Blend honeydew purée with milk and honey syrup.",
    "Add pearls and ice to the cup, pour in tea and honeydew milk, then shake to combine."
  ],
  "methodRaw": "Blend honeydew purée with milk and honey syrup. Add pearls and ice to the cup, pour in tea and honeydew milk, then shake to combine.",
  "inspiration": "Inspired by the gentle melon flavor common in modern milk-tea shops. The tea keeps the sweet fruit from becoming cloying.",
  "pairWith": "Blueberry scone, almond pastry or plain croissant.",
  "nutrition": {
    "calories": 275,
    "protein": "6 g",
    "carbs": "54 g",
    "sugars": "41 g",
    "fat": "5 g",
    "caffeine": "30 mg",
    "caffeineMg": 30,
    "summary": "Est. 275 kcal | Protein 6 g | Carbs 54 g | Sugars 41 g | Fat 5 g | Caffeine 30 mg"
  },
  "imageAlt": "Honeydew Garden Milk Tea — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.honeydewCrystalBoba
},
{
  "id": "03-09-yuzu-passion-fruit-tea-boba",
  "code": "03.09",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Yuzu-Passion Fruit Tea Boba",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled green tea",
    "1 oz yuzu juice or yuzu cordial",
    "1 oz passion-fruit purée",
    "½ oz simple syrup",
    "1½ oz citrus popping boba",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled green tea; 1 oz yuzu juice or yuzu cordial; 1 oz passion-fruit purée; ½ oz simple syrup; 1½ oz citrus popping boba; ice.",
  "methodSteps": [
    "Stir yuzu, passion fruit and syrup.",
    "Add ice and tea, then shake.",
    "Add popping boba to the serving cup and pour over the tea.",
    "Taste for acidity before adjusting syrup."
  ],
  "methodRaw": "Stir yuzu, passion fruit and syrup. Add ice and tea, then shake. Add popping boba to the serving cup and pour over the tea. Taste for acidity before adjusting syrup.",
  "inspiration": "A bright citrus-led variation inspired by Japanese yuzu and tropical passion fruit.",
  "pairWith": "Lemon-olive-oil cake, coconut macaroon or a savory hand pie.",
  "nutrition": {
    "calories": 185,
    "protein": "0 g",
    "carbs": "46 g",
    "sugars": "41 g",
    "fat": "0 g",
    "caffeine": "30 mg",
    "caffeineMg": 30,
    "summary": "Est. 185 kcal | Protein 0 g | Carbs 46 g | Sugars 41 g | Fat 0 g | Caffeine 30 mg"
  },
  "imageAlt": "Yuzu-Passion Fruit Tea Boba — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.yuzuPassionFruitBoba
},
{
  "id": "03-10-ube-vanilla-milk-tea",
  "code": "03.10",
  "categoryId": "boba-tea",
  "categoryNumber": 3,
  "categoryLabel": "Boba Tea",
  "accentTone": "copper",
  "name": "Ube Vanilla Milk Tea",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled black tea",
    "4 oz milk",
    "1 oz ube purée",
    "½ oz vanilla syrup",
    "1½ oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled black tea; 4 oz milk; 1 oz ube purée; ½ oz vanilla syrup; 1½ oz tapioca pearls; ice.",
  "methodSteps": [
    "Whisk ube purée with milk and vanilla until smooth.",
    "Add pearls and ice.",
    "Pour in tea and shake until the drink is evenly lavender-purple."
  ],
  "methodRaw": "Whisk ube purée with milk and vanilla until smooth. Add pearls and ice. Pour in tea and shake until the drink is evenly lavender-purple.",
  "inspiration": "Inspired by Filipino ube desserts, translated into a tea-shop format. Use real cooked ube purée or clearly identify the flavoring used.",
  "pairWith": "Coconut pastry, macaron or a lightly salted cookie.",
  "nutrition": {
    "calories": 315,
    "protein": "6 g",
    "carbs": "60 g",
    "sugars": "39 g",
    "fat": "6 g",
    "caffeine": "45 mg",
    "caffeineMg": 45,
    "summary": "Est. 315 kcal | Protein 6 g | Carbs 60 g | Sugars 39 g | Fat 6 g | Caffeine 45 mg"
  },
  "imageAlt": "Ube Vanilla Milk Tea — Boba Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.ubeVanillaMilkTea
},
{
  "id": "04-01-classic-ceremonial-matcha",
  "code": "04.01",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Classic Ceremonial Matcha",
  "yield": "6 oz",
  "ingredients": [
    "2 g high-quality matcha",
    "2 oz water at 175°F",
    "4 oz additional warm water",
    "optional ¼ oz simple syrup"
  ],
  "ingredientsRaw": "2 g high-quality matcha; 2 oz water at 175°F; 4 oz additional warm water; optional ¼ oz simple syrup.",
  "methodSteps": [
    "Sift matcha into a warm bowl.",
    "Add 2 oz water and whisk briskly in an M-shaped motion until fine foam forms.",
    "Add remaining water and serve; offer syrup separately."
  ],
  "methodRaw": "Sift matcha into a warm bowl. Add 2 oz water and whisk briskly in an M-shaped motion until fine foam forms. Add remaining water and serve; offer syrup separately.",
  "inspiration": "A respectful café-size expression of powdered Japanese green tea. The recipe keeps the ingredient central rather than masking it with milk or sugar.",
  "pairWith": "Almond financier, plain croissant or a small seasonal fruit tart.",
  "nutrition": {
    "calories": 15,
    "protein": "1 g",
    "carbs": "2 g",
    "sugars": "0 g",
    "fat": "0 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 15 kcal | Protein 1 g | Carbs 2 g | Sugars 0 g | Fat 0 g | Caffeine 60 mg"
  },
  "imageAlt": "Classic Ceremonial Matcha — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.ceremonialMatchaBowl
},
{
  "id": "04-02-strawberry-matcha-latte",
  "code": "04.02",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Strawberry Matcha Latte",
  "yield": "16 oz",
  "ingredients": [
    "2 g matcha",
    "2 oz water at 175°F",
    "6 oz milk or oat milk",
    "1½ oz strawberry purée",
    "½ oz vanilla syrup",
    "ice"
  ],
  "ingredientsRaw": "2 g matcha; 2 oz water at 175°F; 6 oz milk or oat milk; 1½ oz strawberry purée; ½ oz vanilla syrup; ice.",
  "methodSteps": [
    "Whisk matcha with warm water.",
    "Add strawberry purée to the base of the cup, then ice and milk.",
    "Slowly pour matcha over the milk for distinct layers."
  ],
  "methodRaw": "Whisk matcha with warm water. Add strawberry purée to the base of the cup, then ice and milk. Slowly pour matcha over the milk for distinct layers.",
  "inspiration": "A contemporary café creation pairing matcha’s grassy umami with bright strawberry and creamy milk.",
  "pairWith": "White-chocolate matcha cookie, almond financier or butter croissant.",
  "nutrition": {
    "calories": 250,
    "protein": "7 g",
    "carbs": "41 g",
    "sugars": "31 g",
    "fat": "6 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 250 kcal | Protein 7 g | Carbs 41 g | Sugars 31 g | Fat 6 g | Caffeine 60 mg"
  },
  "imageAlt": "Strawberry Matcha Latte — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.strawberryMatchaLatte
},
{
  "id": "04-03-yuzu-matcha-tonic",
  "code": "04.03",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Yuzu Matcha Tonic",
  "yield": "12 oz",
  "ingredients": [
    "2 g matcha",
    "2 oz water at 175°F",
    "½ oz yuzu cordial",
    "6 oz chilled tonic water",
    "ice",
    "yuzu or lemon peel"
  ],
  "ingredientsRaw": "2 g matcha; 2 oz water at 175°F; ½ oz yuzu cordial; 6 oz chilled tonic water; ice; yuzu or lemon peel.",
  "methodSteps": [
    "Whisk matcha until smooth.",
    "Add cordial and ice to a glass, top with tonic and gently float matcha.",
    "Stir lightly before drinking."
  ],
  "methodRaw": "Whisk matcha until smooth. Add cordial and ice to a glass, top with tonic and gently float matcha. Stir lightly before drinking.",
  "inspiration": "A modern sparkling format that uses yuzu’s aromatic acidity to lift matcha’s vegetal character.",
  "pairWith": "Lemon scone, coconut macaroon or savory feta hand pie.",
  "nutrition": {
    "calories": 95,
    "protein": "1 g",
    "carbs": "23 g",
    "sugars": "21 g",
    "fat": "0 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 95 kcal | Protein 1 g | Carbs 23 g | Sugars 21 g | Fat 0 g | Caffeine 60 mg"
  },
  "imageAlt": "Yuzu Matcha Tonic — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.yuzuMatchaTonic
},
{
  "id": "04-04-hojicha-brown-sugar-latte",
  "code": "04.04",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Hojicha Brown Sugar Latte",
  "yield": "12 oz hot or 16 oz iced",
  "ingredients": [
    "2 tsp hojicha powder or 3 oz strong hojicha concentrate",
    "7 oz milk",
    "¾ oz brown-sugar syrup",
    "ice for cold service"
  ],
  "ingredientsRaw": "2 tsp hojicha powder or 3 oz strong hojicha concentrate; 7 oz milk; ¾ oz brown-sugar syrup; ice for cold service.",
  "methodSteps": [
    "Whisk powder with a little hot water or measure the tea concentrate.",
    "Add syrup.",
    "Steam milk for hot service or pour chilled milk over ice.",
    "Combine and finish with a fine tea dusting."
  ],
  "methodRaw": "Whisk powder with a little hot water or measure the tea concentrate. Add syrup. Steam milk for hot service or pour chilled milk over ice. Combine and finish with a fine tea dusting.",
  "inspiration": "Hojicha is roasted Japanese green tea, giving a toasted, mellow profile. Brown sugar echoes its caramel-like aroma.",
  "pairWith": "Maple pecan pastry, chocolate cookie or banana loaf.",
  "nutrition": {
    "calories": 230,
    "protein": "8 g",
    "carbs": "34 g",
    "sugars": "29 g",
    "fat": "7 g",
    "caffeine": "25 mg",
    "caffeineMg": 25,
    "summary": "Est. 230 kcal | Protein 8 g | Carbs 34 g | Sugars 29 g | Fat 7 g | Caffeine 25 mg"
  },
  "imageAlt": "Hojicha Brown Sugar Latte — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.hojichaBrownSugarLatte
},
{
  "id": "04-05-jasmine-pear-green-tea",
  "code": "04.05",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Jasmine-Pear Green Tea",
  "yield": "14 oz",
  "ingredients": [
    "6 oz chilled jasmine green tea",
    "2 oz pear nectar",
    "½ oz lemon juice",
    "½ oz light honey syrup",
    "3 oz chilled water",
    "ice",
    "thin pear slice"
  ],
  "ingredientsRaw": "6 oz chilled jasmine green tea; 2 oz pear nectar; ½ oz lemon juice; ½ oz light honey syrup; 3 oz chilled water; ice; thin pear slice.",
  "methodSteps": [
    "Combine pear, lemon and honey.",
    "Add tea, water and ice; stir.",
    "Garnish with a pear slice.",
    "Keep jasmine tea chilled and not over-steeped to avoid harsh tannins."
  ],
  "methodRaw": "Combine pear, lemon and honey. Add tea, water and ice; stir. Garnish with a pear slice. Keep jasmine tea chilled and not over-steeped to avoid harsh tannins.",
  "inspiration": "Inspired by Chinese jasmine-scented tea traditions and the delicate pairing of pear with floral aromas.",
  "pairWith": "Almond macaron, lemon loaf or plain croissant.",
  "nutrition": {
    "calories": 105,
    "protein": "0 g",
    "carbs": "27 g",
    "sugars": "24 g",
    "fat": "0 g",
    "caffeine": "30 mg",
    "caffeineMg": 30,
    "summary": "Est. 105 kcal | Protein 0 g | Carbs 27 g | Sugars 24 g | Fat 0 g | Caffeine 30 mg"
  },
  "imageAlt": "Jasmine-Pear Green Tea — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.jasminePearGreenTea
},
{
  "id": "04-06-genmaicha-honey-oat-latte",
  "code": "04.06",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Genmaicha Honey Oat Latte",
  "yield": "12 oz hot",
  "ingredients": [
    "6 oz strong genmaicha",
    "4 oz barista oat milk",
    "½ oz honey syrup",
    "pinch toasted rice powder"
  ],
  "ingredientsRaw": "6 oz strong genmaicha; 4 oz barista oat milk; ½ oz honey syrup; pinch toasted rice powder.",
  "methodSteps": [
    "Brew genmaicha slightly stronger than a standard cup and strain.",
    "Stir in honey syrup.",
    "Steam oat milk and combine, finishing with a pinch of toasted rice powder."
  ],
  "methodRaw": "Brew genmaicha slightly stronger than a standard cup and strain. Stir in honey syrup. Steam oat milk and combine, finishing with a pinch of toasted rice powder.",
  "inspiration": "Genmaicha pairs green tea with toasted rice. The latte format emphasizes its warm, nutty character.",
  "pairWith": "Sesame shortbread, maple pecan pastry or savory spinach hand pie.",
  "nutrition": {
    "calories": 155,
    "protein": "3 g",
    "carbs": "27 g",
    "sugars": "17 g",
    "fat": "4 g",
    "caffeine": "25 mg",
    "caffeineMg": 25,
    "summary": "Est. 155 kcal | Protein 3 g | Carbs 27 g | Sugars 17 g | Fat 4 g | Caffeine 25 mg"
  },
  "imageAlt": "Genmaicha Honey Oat Latte — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.goldenVanillaLatte
},
{
  "id": "04-07-coconut-matcha-cloud",
  "code": "04.07",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Coconut Matcha Cloud",
  "yield": "16 oz",
  "ingredients": [
    "2 g matcha",
    "2 oz water at 175°F",
    "5 oz coconut milk beverage",
    "2 oz oat cold foam",
    "½ oz vanilla syrup",
    "ice"
  ],
  "ingredientsRaw": "2 g matcha; 2 oz water at 175°F; 5 oz coconut milk beverage; 2 oz oat cold foam; ½ oz vanilla syrup; ice.",
  "methodSteps": [
    "Whisk matcha smooth.",
    "Add vanilla and coconut milk over ice.",
    "Top with aerated oat foam, then slowly pour matcha across the top."
  ],
  "methodRaw": "Whisk matcha smooth. Add vanilla and coconut milk over ice. Top with aerated oat foam, then slowly pour matcha across the top.",
  "inspiration": "A tropical café interpretation of matcha, with coconut softening its bitterness and oat foam adding a cloud-like texture.",
  "pairWith": "Pineapple pastry, coconut macaroon or mango smoothie.",
  "nutrition": {
    "calories": 235,
    "protein": "3 g",
    "carbs": "31 g",
    "sugars": "22 g",
    "fat": "11 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 235 kcal | Protein 3 g | Carbs 31 g | Sugars 22 g | Fat 11 g | Caffeine 60 mg"
  },
  "imageAlt": "Coconut Matcha Cloud — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.velvetOatMatchaPour
},
{
  "id": "04-08-blueberry-matcha-cooler",
  "code": "04.08",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Blueberry Matcha Cooler",
  "yield": "14 oz",
  "ingredients": [
    "2 g matcha",
    "2 oz warm water",
    "1 oz blueberry purée",
    "½ oz lemon juice",
    "½ oz simple syrup",
    "5 oz chilled water",
    "ice"
  ],
  "ingredientsRaw": "2 g matcha; 2 oz warm water; 1 oz blueberry purée; ½ oz lemon juice; ½ oz simple syrup; 5 oz chilled water; ice.",
  "methodSteps": [
    "Whisk matcha.",
    "Stir blueberry, lemon and syrup in the cup.",
    "Add ice and chilled water, then pour matcha over the top.",
    "Shake gently before serving."
  ],
  "methodRaw": "Whisk matcha. Stir blueberry, lemon and syrup in the cup. Add ice and chilled water, then pour matcha over the top. Shake gently before serving.",
  "inspiration": "A berry-and-green-tea contrast designed for customers who want fruit brightness without a milk base.",
  "pairWith": "Blueberry scone, almond financier or lemon cookie.",
  "nutrition": {
    "calories": 105,
    "protein": "1 g",
    "carbs": "25 g",
    "sugars": "20 g",
    "fat": "0 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 105 kcal | Protein 1 g | Carbs 25 g | Sugars 20 g | Fat 0 g | Caffeine 60 mg"
  },
  "imageAlt": "Blueberry Matcha Cooler — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blueberryMatchaCooler
},
{
  "id": "04-09-mint-sencha-citrus-cooler",
  "code": "04.09",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Mint-Sencha Citrus Cooler",
  "yield": "14 oz",
  "ingredients": [
    "6 oz chilled sencha",
    "½ oz lemon juice",
    "½ oz orange juice",
    "½ oz simple syrup",
    "4 mint leaves",
    "3 oz chilled water",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled sencha; ½ oz lemon juice; ½ oz orange juice; ½ oz simple syrup; 4 mint leaves; 3 oz chilled water; ice.",
  "methodSteps": [
    "Clap mint gently.",
    "Stir with citrus and syrup, add sencha and water, then pour over ice.",
    "Do not muddle mint aggressively; bruising can make it taste bitter."
  ],
  "methodRaw": "Clap mint gently. Stir with citrus and syrup, add sencha and water, then pour over ice. Do not muddle mint aggressively; bruising can make it taste bitter.",
  "inspiration": "A clean, refreshing interpretation of Japanese steamed green tea with familiar citrus and mint.",
  "pairWith": "Lemon-olive-oil loaf, croissant or a mild savory hand pie.",
  "nutrition": {
    "calories": 75,
    "protein": "0 g",
    "carbs": "19 g",
    "sugars": "16 g",
    "fat": "0 g",
    "caffeine": "25 mg",
    "caffeineMg": 25,
    "summary": "Est. 75 kcal | Protein 0 g | Carbs 19 g | Sugars 16 g | Fat 0 g | Caffeine 25 mg"
  },
  "imageAlt": "Mint-Sencha Citrus Cooler — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.mintSenchaCitrusCooler
},
{
  "id": "04-10-vanilla-bean-matcha-frapp",
  "code": "04.10",
  "categoryId": "matcha-green-tea",
  "categoryNumber": 4,
  "categoryLabel": "Matcha & Green Tea",
  "accentTone": "sage",
  "name": "Vanilla Bean Matcha Frappé",
  "yield": "16 oz",
  "ingredients": [
    "2 g matcha",
    "2 oz water",
    "5 oz milk",
    "1 oz vanilla bean syrup",
    "1 cup ice",
    "½ oz light whipped cream (optional)"
  ],
  "ingredientsRaw": "2 g matcha; 2 oz water; 5 oz milk; 1 oz vanilla bean syrup; 1 cup ice; ½ oz light whipped cream (optional).",
  "methodSteps": [
    "Dissolve matcha in water.",
    "Blend with milk, syrup and ice until smooth.",
    "Pour immediately; add a small whipped-cream cap only if requested."
  ],
  "methodRaw": "Dissolve matcha in water. Blend with milk, syrup and ice until smooth. Pour immediately; add a small whipped-cream cap only if requested.",
  "inspiration": "A blended café format designed for customers who enjoy matcha’s flavor in a dessert-like texture.",
  "pairWith": "Matcha cookie, macaron or plain butter biscuit.",
  "nutrition": {
    "calories": 285,
    "protein": "7 g",
    "carbs": "48 g",
    "sugars": "39 g",
    "fat": "7 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 285 kcal | Protein 7 g | Carbs 48 g | Sugars 39 g | Fat 7 g | Caffeine 60 mg"
  },
  "imageAlt": "Vanilla Bean Matcha Frappé — Matcha & Green Tea signature recipe",
  "imageUrl": ZOEBREW_IMAGES.vanillaBeanMatchaFrappe
},
{
  "id": "05-01-mango-pineapple-passion",
  "code": "05.01",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Mango-Pineapple Passion",
  "yield": "16 oz",
  "ingredients": [
    "¾ cup frozen mango",
    "½ cup frozen pineapple",
    "3 oz passion-fruit purée",
    "4 oz coconut water",
    "½ oz lime juice",
    "½ cup ice"
  ],
  "ingredientsRaw": "¾ cup frozen mango; ½ cup frozen pineapple; 3 oz passion-fruit purée; 4 oz coconut water; ½ oz lime juice; ½ cup ice.",
  "methodSteps": [
    "Blend liquids first, then fruit and ice.",
    "Blend until smooth, stopping once to scrape the vessel if needed.",
    "Adjust thickness with 1 oz coconut water at a time."
  ],
  "methodRaw": "Blend liquids first, then fruit and ice. Blend until smooth, stopping once to scrape the vessel if needed. Adjust thickness with 1 oz coconut water at a time.",
  "inspiration": "Inspired by tropical fruit drinks, balancing mango’s lush texture with pineapple acidity and passion fruit aroma.",
  "pairWith": "Coconut macaroon, lime scone or a light savory pastry.",
  "nutrition": {
    "calories": 230,
    "protein": "2 g",
    "carbs": "57 g",
    "sugars": "47 g",
    "fat": "1 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 230 kcal | Protein 2 g | Carbs 57 g | Sugars 47 g | Fat 1 g"
  },
  "imageAlt": "Mango-Pineapple Passion — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.goldenMangoSmoothie
},
{
  "id": "05-02-strawberry-banana-oat",
  "code": "05.02",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Strawberry-Banana Oat",
  "yield": "16 oz",
  "ingredients": [
    "1 cup frozen strawberries",
    "½ medium banana",
    "4 oz oat milk",
    "2 oz plain Greek yogurt",
    "1 tbsp rolled oats",
    "½ tsp vanilla"
  ],
  "ingredientsRaw": "1 cup frozen strawberries; ½ medium banana; 4 oz oat milk; 2 oz plain Greek yogurt; 1 tbsp rolled oats; ½ tsp vanilla.",
  "methodSteps": [
    "Blend oat milk and yogurt first.",
    "Add fruit, oats and vanilla; blend until creamy.",
    "Let stand 30 seconds so oats hydrate, then serve."
  ],
  "methodRaw": "Blend oat milk and yogurt first. Add fruit, oats and vanilla; blend until creamy. Let stand 30 seconds so oats hydrate, then serve.",
  "inspiration": "A familiar strawberry-banana combination made more substantial with oats and yogurt.",
  "pairWith": "Blueberry scone, almond financier or a plain croissant.",
  "nutrition": {
    "calories": 270,
    "protein": "10 g",
    "carbs": "49 g",
    "sugars": "29 g",
    "fat": "5 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 270 kcal | Protein 10 g | Carbs 49 g | Sugars 29 g | Fat 5 g"
  },
  "imageAlt": "Strawberry-Banana Oat — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.wildBerrySmoothie
},
{
  "id": "05-03-blueberry-kefir-lemon",
  "code": "05.03",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Blueberry-Kefir Lemon",
  "yield": "16 oz",
  "ingredients": [
    "1 cup frozen blueberries",
    "5 oz plain kefir",
    "2 oz water",
    "½ banana",
    "½ oz lemon juice",
    "1 tsp honey"
  ],
  "ingredientsRaw": "1 cup frozen blueberries; 5 oz plain kefir; 2 oz water; ½ banana; ½ oz lemon juice; 1 tsp honey.",
  "methodSteps": [
    "Blend kefir and water.",
    "Add blueberries, banana, lemon and honey; blend until smooth.",
    "Use plain, unsweetened kefir to keep sweetness controlled."
  ],
  "methodRaw": "Blend kefir and water. Add blueberries, banana, lemon and honey; blend until smooth. Use plain, unsweetened kefir to keep sweetness controlled.",
  "inspiration": "Inspired by cultured dairy drinks and berry breakfast bowls; kefir adds tang and protein.",
  "pairWith": "Lemon loaf, almond cookie or a savory spinach pastry.",
  "nutrition": {
    "calories": 245,
    "protein": "10 g",
    "carbs": "42 g",
    "sugars": "31 g",
    "fat": "4 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 245 kcal | Protein 10 g | Carbs 42 g | Sugars 31 g | Fat 4 g"
  },
  "imageAlt": "Blueberry-Kefir Lemon — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blueberryKefirLemon
},
{
  "id": "05-04-green-glow-pineapple-kiwi",
  "code": "05.04",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Green Glow Pineapple-Kiwi",
  "yield": "16 oz",
  "ingredients": [
    "½ cup frozen pineapple",
    "1 kiwi, peeled",
    "½ banana",
    "½ cup baby spinach",
    "4 oz coconut water",
    "½ oz lime juice",
    "ice"
  ],
  "ingredientsRaw": "½ cup frozen pineapple; 1 kiwi, peeled; ½ banana; ½ cup baby spinach; 4 oz coconut water; ½ oz lime juice; ice.",
  "methodSteps": [
    "Blend coconut water and spinach until the greens are fully broken down.",
    "Add remaining ingredients and ice; blend until smooth."
  ],
  "methodRaw": "Blend coconut water and spinach until the greens are fully broken down. Add remaining ingredients and ice; blend until smooth.",
  "inspiration": "A bright green fruit-and-leaf blend inspired by tropical breakfast smoothies. The fruit balances the fresh vegetal note.",
  "pairWith": "Lemon scone, coconut pastry or a plain croissant.",
  "nutrition": {
    "calories": 205,
    "protein": "3 g",
    "carbs": "49 g",
    "sugars": "34 g",
    "fat": "1 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 205 kcal | Protein 3 g | Carbs 49 g | Sugars 34 g | Fat 1 g"
  },
  "imageAlt": "Green Glow Pineapple-Kiwi — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.greenGlowSmoothie
},
{
  "id": "05-05-peach-raspberry-yogurt",
  "code": "05.05",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Peach-Raspberry Yogurt",
  "yield": "16 oz",
  "ingredients": [
    "1 cup frozen peaches",
    "½ cup frozen raspberries",
    "4 oz plain Greek yogurt",
    "2 oz milk",
    "1 tsp honey",
    "pinch lemon zest"
  ],
  "ingredientsRaw": "1 cup frozen peaches; ½ cup frozen raspberries; 4 oz plain Greek yogurt; 2 oz milk; 1 tsp honey; pinch lemon zest.",
  "methodSteps": [
    "Blend yogurt and milk.",
    "Add fruit, honey and zest.",
    "Blend to a thick, spoonable consistency; loosen with 1 oz milk if needed."
  ],
  "methodRaw": "Blend yogurt and milk. Add fruit, honey and zest. Blend to a thick, spoonable consistency; loosen with 1 oz milk if needed.",
  "inspiration": "A fruit-and-yogurt combination inspired by summer stone-fruit desserts and breakfast parfaits.",
  "pairWith": "Almond financier, butter croissant or vanilla cookie.",
  "nutrition": {
    "calories": 240,
    "protein": "12 g",
    "carbs": "40 g",
    "sugars": "31 g",
    "fat": "4 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 240 kcal | Protein 12 g | Carbs 40 g | Sugars 31 g | Fat 4 g"
  },
  "imageAlt": "Peach-Raspberry Yogurt — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.peachRaspberrySmoothie
},
{
  "id": "05-06-acai-berry-garden",
  "code": "05.06",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Acai-Berry Garden",
  "yield": "16 oz",
  "ingredients": [
    "100 g unsweetened acai purée",
    "½ cup frozen blueberries",
    "½ cup frozen strawberries",
    "½ banana",
    "3 oz apple juice",
    "1 tsp chia seeds"
  ],
  "ingredientsRaw": "100 g unsweetened acai purée; ½ cup frozen blueberries; ½ cup frozen strawberries; ½ banana; 3 oz apple juice; 1 tsp chia seeds.",
  "methodSteps": [
    "Blend acai, berries, banana and juice until thick.",
    "Fold in chia and rest one minute.",
    "Serve in a cup; offer granola as a separately priced topping."
  ],
  "methodRaw": "Blend acai, berries, banana and juice until thick. Fold in chia and rest one minute. Serve in a cup; offer granola as a separately priced topping.",
  "inspiration": "Inspired by Brazilian açaí preparations and the modern smoothie-bowl movement. Use unsweetened acai purée to avoid excessive added sugar.",
  "pairWith": "Granola bite, coconut macaroon or almond pastry.",
  "nutrition": {
    "calories": 260,
    "protein": "3 g",
    "carbs": "54 g",
    "sugars": "35 g",
    "fat": "5 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 260 kcal | Protein 3 g | Carbs 54 g | Sugars 35 g | Fat 5 g"
  },
  "imageAlt": "Acai-Berry Garden — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.acaiBerrySmoothie
},
{
  "id": "05-07-tropical-avocado-lime",
  "code": "05.07",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Tropical Avocado-Lime",
  "yield": "16 oz",
  "ingredients": [
    "¼ ripe avocado",
    "½ cup frozen pineapple",
    "½ banana",
    "4 oz coconut water",
    "2 oz plain yogurt",
    "½ oz lime juice"
  ],
  "ingredientsRaw": "¼ ripe avocado; ½ cup frozen pineapple; ½ banana; 4 oz coconut water; 2 oz plain yogurt; ½ oz lime juice.",
  "methodSteps": [
    "Blend coconut water, yogurt and avocado until creamy.",
    "Add pineapple, banana and lime; blend smooth.",
    "Taste before adding sweetener; ripe fruit may be sufficient."
  ],
  "methodRaw": "Blend coconut water, yogurt and avocado until creamy. Add pineapple, banana and lime; blend smooth. Taste before adding sweetener; ripe fruit may be sufficient.",
  "inspiration": "Inspired by tropical fruit drinks where avocado contributes a creamy texture rather than a strong flavor.",
  "pairWith": "Coconut pastry, lime cookie or a mild savory hand pie.",
  "nutrition": {
    "calories": 285,
    "protein": "6 g",
    "carbs": "43 g",
    "sugars": "29 g",
    "fat": "12 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 285 kcal | Protein 6 g | Carbs 43 g | Sugars 29 g | Fat 12 g"
  },
  "imageAlt": "Tropical Avocado-Lime — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.avocadoLimeSmoothie
},
{
  "id": "05-08-orange-carrot-ginger",
  "code": "05.08",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Orange-Carrot-Ginger",
  "yield": "16 oz",
  "ingredients": [
    "½ cup carrot juice",
    "½ cup orange segments",
    "½ frozen banana",
    "½ tsp fresh ginger",
    "3 oz Greek yogurt",
    "½ cup ice"
  ],
  "ingredientsRaw": "½ cup carrot juice; ½ cup orange segments; ½ frozen banana; ½ tsp fresh ginger; 3 oz Greek yogurt; ½ cup ice.",
  "methodSteps": [
    "Blend carrot juice, orange and yogurt.",
    "Add banana, ginger and ice; blend until smooth.",
    "Keep ginger measured so it adds warmth without dominating."
  ],
  "methodRaw": "Blend carrot juice, orange and yogurt. Add banana, ginger and ice; blend until smooth. Keep ginger measured so it adds warmth without dominating.",
  "inspiration": "Inspired by classic carrot-orange juice bars, updated with a creamy smoothie texture and fresh ginger.",
  "pairWith": "Orange-cardamom loaf, almond cookie or croissant.",
  "nutrition": {
    "calories": 215,
    "protein": "9 g",
    "carbs": "40 g",
    "sugars": "30 g",
    "fat": "2 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 215 kcal | Protein 9 g | Carbs 40 g | Sugars 30 g | Fat 2 g"
  },
  "imageAlt": "Orange-Carrot-Ginger — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.citrusCarrotSmoothie
},
{
  "id": "05-09-chocolate-peanut-butter-banana",
  "code": "05.09",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Chocolate-Peanut Butter Banana",
  "yield": "16 oz",
  "ingredients": [
    "1 medium banana",
    "1 tbsp natural peanut butter",
    "1 tbsp unsweetened cocoa",
    "5 oz milk",
    "2 oz Greek yogurt",
    "½ cup ice",
    "optional 1 tsp maple syrup"
  ],
  "ingredientsRaw": "1 medium banana; 1 tbsp natural peanut butter; 1 tbsp unsweetened cocoa; 5 oz milk; 2 oz Greek yogurt; ½ cup ice; optional 1 tsp maple syrup.",
  "methodSteps": [
    "Blend milk, yogurt, cocoa and peanut butter first.",
    "Add banana and ice; blend until thick.",
    "Add maple only if the banana is not ripe enough."
  ],
  "methodRaw": "Blend milk, yogurt, cocoa and peanut butter first. Add banana and ice; blend until thick. Add maple only if the banana is not ripe enough.",
  "inspiration": "Inspired by the familiar chocolate-peanut-butter dessert pairing, positioned as an indulgent smoothie rather than a low-calorie drink.",
  "pairWith": "Chocolate sea-salt cookie, banana loaf or plain croissant.",
  "nutrition": {
    "calories": 345,
    "protein": "15 g",
    "carbs": "45 g",
    "sugars": "29 g",
    "fat": "13 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 345 kcal | Protein 15 g | Carbs 45 g | Sugars 29 g | Fat 13 g"
  },
  "imageAlt": "Chocolate-Peanut Butter Banana — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.chocolatePbSmoothie
},
{
  "id": "05-10-cherry-cacao-almond",
  "code": "05.10",
  "categoryId": "smoothies",
  "categoryNumber": 5,
  "categoryLabel": "Smoothies",
  "accentTone": "citrus",
  "name": "Cherry-Cacao Almond",
  "yield": "16 oz",
  "ingredients": [
    "¾ cup frozen dark cherries",
    "½ banana",
    "1 tbsp almond butter",
    "1 tbsp cocoa",
    "5 oz unsweetened almond milk",
    "1 tsp maple syrup",
    "ice"
  ],
  "ingredientsRaw": "¾ cup frozen dark cherries; ½ banana; 1 tbsp almond butter; 1 tbsp cocoa; 5 oz unsweetened almond milk; 1 tsp maple syrup; ice.",
  "methodSteps": [
    "Blend almond milk, almond butter and cocoa.",
    "Add cherries, banana, maple and ice; blend smooth.",
    "Garnish with a light cocoa dusting."
  ],
  "methodRaw": "Blend almond milk, almond butter and cocoa. Add cherries, banana, maple and ice; blend smooth. Garnish with a light cocoa dusting.",
  "inspiration": "A modern black-forest-inspired fruit and cocoa blend with almond adding body.",
  "pairWith": "Almond financier, dark-chocolate cookie or cherry pastry.",
  "nutrition": {
    "calories": 310,
    "protein": "6 g",
    "carbs": "47 g",
    "sugars": "33 g",
    "fat": "12 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 310 kcal | Protein 6 g | Carbs 47 g | Sugars 33 g | Fat 12 g"
  },
  "imageAlt": "Cherry-Cacao Almond — Smoothies signature recipe",
  "imageUrl": ZOEBREW_IMAGES.cherryCacaoAlmond
},
{
  "id": "06-01-persian-rose-cardamom-sharbat",
  "code": "06.01",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Persian Rose-Cardamom Sharbat",
  "yield": "14 oz",
  "ingredients": [
    "¾ oz rose syrup",
    "½ oz fresh lime juice",
    "¼ oz orange-blossom water (food-grade, optional)",
    "¼ oz cardamom syrup",
    "8 oz chilled still water",
    "ice",
    "crushed pistachio (optional garnish)"
  ],
  "ingredientsRaw": "¾ oz rose syrup; ½ oz fresh lime juice; ¼ oz orange-blossom water (food-grade, optional); ¼ oz cardamom syrup; 8 oz chilled still water; ice; crushed pistachio (optional garnish).",
  "methodSteps": [
    "Stir syrups with lime.",
    "Add chilled water and ice.",
    "Taste for balance; rose should be aromatic, not overpowering.",
    "Garnish with a few pistachio crumbs only if the customer has no nut allergy."
  ],
  "methodRaw": "Stir syrups with lime. Add chilled water and ice. Taste for balance; rose should be aromatic, not overpowering. Garnish with a few pistachio crumbs only if the customer has no nut allergy.",
  "inspiration": "Inspired by Persian sharbat traditions in which rosewater, fruit syrups and herbs are mixed with water. This is a modern café expression, not a claim to reproduce one historical formula.",
  "pairWith": "Pistachio-rose pastry, almond financier or a plain butter biscuit.",
  "nutrition": {
    "calories": 115,
    "protein": "0 g",
    "carbs": "29 g",
    "sugars": "27 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 115 kcal | Protein 0 g | Carbs 29 g | Sugars 27 g | Fat 0 g"
  },
  "imageAlt": "Persian Rose-Cardamom Sharbat — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.gardenRoseCardamomMist
},
{
  "id": "06-02-hibiscus-mint-ruby-tea",
  "code": "06.02",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Hibiscus Mint Ruby Tea",
  "yield": "14 oz",
  "ingredients": [
    "5 oz strong chilled hibiscus infusion",
    "½ oz lime juice",
    "½ oz simple syrup",
    "5 oz chilled water",
    "5 mint leaves",
    "ice"
  ],
  "ingredientsRaw": "5 oz strong chilled hibiscus infusion; ½ oz lime juice; ½ oz simple syrup; 5 oz chilled water; 5 mint leaves; ice.",
  "methodSteps": [
    "Steep dried hibiscus in hot water, strain and chill completely.",
    "Clap mint, stir with lime and syrup, add hibiscus and water, then pour over ice."
  ],
  "methodRaw": "Steep dried hibiscus in hot water, strain and chill completely. Clap mint, stir with lime and syrup, add hibiscus and water, then pour over ice.",
  "inspiration": "Inspired by agua de jamaica, the Mexican hibiscus cooler documented in historical sources. Mint is a fresh ZoeBrew addition.",
  "pairWith": "Lime scone, coconut macaroon or savory pastry.",
  "nutrition": {
    "calories": 75,
    "protein": "0 g",
    "carbs": "19 g",
    "sugars": "17 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 75 kcal | Protein 0 g | Carbs 19 g | Sugars 17 g | Fat 0 g"
  },
  "imageAlt": "Hibiscus Mint Ruby Tea — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catBotanical
},
{
  "id": "06-03-lavender-lemon-honey-cooler",
  "code": "06.03",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Lavender-Lemon Honey Cooler",
  "yield": "14 oz",
  "ingredients": [
    "½ oz lavender-honey syrup",
    "1 oz lemon juice",
    "7 oz chilled water",
    "2 oz sparkling water",
    "ice",
    "lemon wheel"
  ],
  "ingredientsRaw": "½ oz lavender-honey syrup; 1 oz lemon juice; 7 oz chilled water; 2 oz sparkling water; ice; lemon wheel.",
  "methodSteps": [
    "Combine syrup, lemon and water.",
    "Pour over ice and finish with sparkling water.",
    "Stir once.",
    "Keep lavender syrup light and strain it thoroughly."
  ],
  "methodRaw": "Combine syrup, lemon and water. Pour over ice and finish with sparkling water. Stir once. Keep lavender syrup light and strain it thoroughly.",
  "inspiration": "Inspired by southern French lavender landscapes and the classic honey-lemon pairing. The drink should be citrus-led, with lavender as a gentle aroma.",
  "pairWith": "Blueberry scone, lemon loaf or almond cookie.",
  "nutrition": {
    "calories": 105,
    "protein": "0 g",
    "carbs": "27 g",
    "sugars": "25 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 105 kcal | Protein 0 g | Carbs 27 g | Sugars 25 g | Fat 0 g"
  },
  "imageAlt": "Lavender-Lemon Honey Cooler — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.lavenderLemonCooler
},
{
  "id": "06-04-jasmine-pear-garden-cooler",
  "code": "06.04",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Jasmine-Pear Garden Cooler",
  "yield": "14 oz",
  "ingredients": [
    "5 oz chilled jasmine tea",
    "2 oz pear nectar",
    "½ oz lemon juice",
    "½ oz light syrup",
    "3 oz sparkling water",
    "ice",
    "edible jasmine flower only if approved"
  ],
  "ingredientsRaw": "5 oz chilled jasmine tea; 2 oz pear nectar; ½ oz lemon juice; ½ oz light syrup; 3 oz sparkling water; ice; edible jasmine flower only if approved.",
  "methodSteps": [
    "Combine tea, pear, lemon and syrup.",
    "Add ice and sparkling water.",
    "Garnish with a thin pear slice; omit flowers unless a verified edible garnish is available."
  ],
  "methodRaw": "Combine tea, pear, lemon and syrup. Add ice and sparkling water. Garnish with a thin pear slice; omit flowers unless a verified edible garnish is available.",
  "inspiration": "Inspired by jasmine-scented tea and the delicate perfume of ripe pear. This recipe keeps the floral aroma subtle and clean.",
  "pairWith": "Almond macaron, lemon scone or vanilla pastry.",
  "nutrition": {
    "calories": 115,
    "protein": "0 g",
    "carbs": "29 g",
    "sugars": "25 g",
    "fat": "0 g",
    "caffeine": "20 mg",
    "caffeineMg": 20,
    "summary": "Est. 115 kcal | Protein 0 g | Carbs 29 g | Sugars 25 g | Fat 0 g | Caffeine 20 mg"
  },
  "imageAlt": "Jasmine-Pear Garden Cooler — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.jasmineBlossomSpritz
},
{
  "id": "06-05-elderflower-cucumber-lime",
  "code": "06.05",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Elderflower-Cucumber Lime",
  "yield": "14 oz",
  "ingredients": [
    "½ oz elderflower cordial",
    "1 oz cucumber juice",
    "½ oz lime juice",
    "5 oz chilled water",
    "3 oz sparkling water",
    "ice",
    "cucumber ribbon"
  ],
  "ingredientsRaw": "½ oz elderflower cordial; 1 oz cucumber juice; ½ oz lime juice; 5 oz chilled water; 3 oz sparkling water; ice; cucumber ribbon.",
  "methodSteps": [
    "Stir elderflower, cucumber and lime.",
    "Add ice and still water, then top with sparkling water.",
    "Garnish with a cucumber ribbon."
  ],
  "methodRaw": "Stir elderflower, cucumber and lime. Add ice and still water, then top with sparkling water. Garnish with a cucumber ribbon.",
  "inspiration": "Inspired by European elderflower cordials and spa-style cucumber refreshers.",
  "pairWith": "Feta-spinach hand pie, cucumber sandwich-style savory bite or lemon cookie.",
  "nutrition": {
    "calories": 85,
    "protein": "0 g",
    "carbs": "22 g",
    "sugars": "19 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 85 kcal | Protein 0 g | Carbs 22 g | Sugars 19 g | Fat 0 g"
  },
  "imageAlt": "Elderflower-Cucumber Lime — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.elderflowerMintInfusion
},
{
  "id": "06-06-orange-blossom-peach-nectar",
  "code": "06.06",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Orange Blossom Peach Nectar",
  "yield": "14 oz",
  "ingredients": [
    "1½ oz peach purée",
    "½ oz orange-blossom honey syrup",
    "½ oz lemon juice",
    "5 oz chilled white tea",
    "2 oz sparkling water",
    "ice"
  ],
  "ingredientsRaw": "1½ oz peach purée; ½ oz orange-blossom honey syrup; ½ oz lemon juice; 5 oz chilled white tea; 2 oz sparkling water; ice.",
  "methodSteps": [
    "Stir peach, syrup and lemon.",
    "Add white tea and ice, then top with sparkling water.",
    "Stir gently and serve with a thin peach slice."
  ],
  "methodRaw": "Stir peach, syrup and lemon. Add white tea and ice, then top with sparkling water. Stir gently and serve with a thin peach slice.",
  "inspiration": "Inspired by orange-blossom water in Middle Eastern sweets and ripe peach nectar in summer drinks.",
  "pairWith": "Almond financier, butter croissant or pistachio pastry.",
  "nutrition": {
    "calories": 125,
    "protein": "0 g",
    "carbs": "31 g",
    "sugars": "28 g",
    "fat": "0 g",
    "caffeine": "10 mg",
    "caffeineMg": 10,
    "summary": "Est. 125 kcal | Protein 0 g | Carbs 31 g | Sugars 28 g | Fat 0 g | Caffeine 10 mg"
  },
  "imageAlt": "Orange Blossom Peach Nectar — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.orangeBlossomPeach
},
{
  "id": "06-07-violet-blueberry-lemonade",
  "code": "06.07",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Violet-Blueberry Lemonade",
  "yield": "14 oz",
  "ingredients": [
    "1 oz blueberry purée",
    "¾ oz lemon juice",
    "½ oz violet syrup",
    "6 oz chilled water",
    "2 oz sparkling water",
    "ice"
  ],
  "ingredientsRaw": "1 oz blueberry purée; ¾ oz lemon juice; ½ oz violet syrup; 6 oz chilled water; 2 oz sparkling water; ice.",
  "methodSteps": [
    "Stir purée, lemon and violet syrup until smooth.",
    "Add water and ice, then finish with sparkling water.",
    "Fine-strain if seeds are undesirable."
  ],
  "methodRaw": "Stir purée, lemon and violet syrup until smooth. Add water and ice, then finish with sparkling water. Fine-strain if seeds are undesirable.",
  "inspiration": "A color-led floral fruit cooler inspired by violet confectionery and berry lemonade. Use food-grade violet syrup and keep the floral note restrained.",
  "pairWith": "Blueberry scone, almond macaron or lemon loaf.",
  "nutrition": {
    "calories": 130,
    "protein": "0 g",
    "carbs": "33 g",
    "sugars": "30 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 130 kcal | Protein 0 g | Carbs 33 g | Sugars 30 g | Fat 0 g"
  },
  "imageAlt": "Violet-Blueberry Lemonade — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.violetBlueberryLemonade
},
{
  "id": "06-08-rosemary-grapefruit-spritz",
  "code": "06.08",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Rosemary-Grapefruit Spritz",
  "yield": "14 oz",
  "ingredients": [
    "3 oz pink grapefruit juice",
    "½ oz rosemary syrup",
    "½ oz lime juice",
    "4 oz chilled water",
    "3 oz sparkling water",
    "ice",
    "rosemary sprig"
  ],
  "ingredientsRaw": "3 oz pink grapefruit juice; ½ oz rosemary syrup; ½ oz lime juice; 4 oz chilled water; 3 oz sparkling water; ice; rosemary sprig.",
  "methodSteps": [
    "Stir grapefruit, rosemary syrup and lime.",
    "Add ice and still water, top with sparkling water and garnish with a lightly slapped rosemary sprig."
  ],
  "methodRaw": "Stir grapefruit, rosemary syrup and lime. Add ice and still water, top with sparkling water and garnish with a lightly slapped rosemary sprig.",
  "inspiration": "Inspired by Mediterranean citrus and herb pairings. Grapefruit bitterness makes the drink feel grown-up and refreshing.",
  "pairWith": "Olive-oil cake, savory tomato-pesto pastry or dark chocolate.",
  "nutrition": {
    "calories": 95,
    "protein": "1 g",
    "carbs": "24 g",
    "sugars": "20 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 95 kcal | Protein 1 g | Carbs 24 g | Sugars 20 g | Fat 0 g"
  },
  "imageAlt": "Rosemary-Grapefruit Spritz — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.rosemaryGrapefruitSpritz
},
{
  "id": "06-09-saffron-rose-almond-cooler",
  "code": "06.09",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Saffron-Rose Almond Cooler",
  "yield": "14 oz",
  "ingredients": [
    "¼ cup chilled saffron infusion (a few strands steeped in hot water)",
    "½ oz rose syrup",
    "4 oz unsweetened almond milk",
    "4 oz chilled water",
    "½ oz lemon juice",
    "ice"
  ],
  "ingredientsRaw": "¼ cup chilled saffron infusion (a few strands steeped in hot water); ½ oz rose syrup; 4 oz unsweetened almond milk; 4 oz chilled water; ½ oz lemon juice; ice.",
  "methodSteps": [
    "Whisk rose syrup and lemon into saffron infusion.",
    "Add almond milk and water, shake with ice and strain.",
    "Garnish with one saffron strand."
  ],
  "methodRaw": "Whisk rose syrup and lemon into saffron infusion. Add almond milk and water, shake with ice and strain. Garnish with one saffron strand.",
  "inspiration": "Inspired by the use of saffron, rose and almond in Persian and South Asian sweets and cooling drinks.",
  "pairWith": "Pistachio pastry, almond cookie or a date-walnut bite.",
  "nutrition": {
    "calories": 125,
    "protein": "2 g",
    "carbs": "24 g",
    "sugars": "21 g",
    "fat": "3 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 125 kcal | Protein 2 g | Carbs 24 g | Sugars 21 g | Fat 3 g"
  },
  "imageAlt": "Saffron-Rose Almond Cooler — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.saffronRoseElixir
},
{
  "id": "06-10-lemon-verbena-peach-iced-tea",
  "code": "06.10",
  "categoryId": "botanical-floral",
  "categoryNumber": 6,
  "categoryLabel": "Botanical & Floral",
  "accentTone": "lavender",
  "name": "Lemon Verbena Peach Iced Tea",
  "yield": "14 oz",
  "ingredients": [
    "6 oz chilled black or white tea",
    "1½ oz peach purée",
    "½ oz lemon-verbena syrup",
    "½ oz lemon juice",
    "2 oz water",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled black or white tea; 1½ oz peach purée; ½ oz lemon-verbena syrup; ½ oz lemon juice; 2 oz water; ice.",
  "methodSteps": [
    "Stir peach, verbena syrup and lemon.",
    "Add chilled tea and water, then pour over ice.",
    "Garnish with a lemon slice."
  ],
  "methodRaw": "Stir peach, verbena syrup and lemon. Add chilled tea and water, then pour over ice. Garnish with a lemon slice.",
  "inspiration": "Inspired by garden herb infusions and peach iced tea. Lemon verbena offers a bright lemon aroma without adding more citrus juice.",
  "pairWith": "Peach pastry, plain croissant or almond financier.",
  "nutrition": {
    "calories": 120,
    "protein": "0 g",
    "carbs": "30 g",
    "sugars": "27 g",
    "fat": "0 g",
    "caffeine": "20 mg",
    "caffeineMg": 20,
    "summary": "Est. 120 kcal | Protein 0 g | Carbs 30 g | Sugars 27 g | Fat 0 g | Caffeine 20 mg"
  },
  "imageAlt": "Lemon Verbena Peach Iced Tea — Botanical & Floral signature recipe",
  "imageUrl": ZOEBREW_IMAGES.mintVerbenaCooler
},
{
  "id": "07-01-classic-meyer-lemon-mintade",
  "code": "07.01",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Classic Meyer Lemon Mintade",
  "yield": "16 oz",
  "ingredients": [
    "1½ oz Meyer lemon juice",
    "¾ oz simple syrup",
    "8 oz chilled water",
    "4 mint leaves",
    "ice",
    "lemon wheel"
  ],
  "ingredientsRaw": "1½ oz Meyer lemon juice; ¾ oz simple syrup; 8 oz chilled water; 4 mint leaves; ice; lemon wheel.",
  "methodSteps": [
    "Stir lemon and syrup until integrated.",
    "Add chilled water and ice.",
    "Clap mint and add to the cup; stir gently.",
    "Adjust sweetness only after tasting the lemon batch."
  ],
  "methodRaw": "Stir lemon and syrup until integrated. Add chilled water and ice. Clap mint and add to the cup; stir gently. Adjust sweetness only after tasting the lemon batch.",
  "inspiration": "A bright café version of classic lemonade, using Meyer lemon for a softer floral citrus character.",
  "pairWith": "Blueberry scone, croissant or a savory spinach pastry.",
  "nutrition": {
    "calories": 95,
    "protein": "0 g",
    "carbs": "25 g",
    "sugars": "23 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 95 kcal | Protein 0 g | Carbs 25 g | Sugars 23 g | Fat 0 g"
  },
  "imageAlt": "Classic Meyer Lemon Mintade — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.meyerLemonMintade
},
{
  "id": "07-02-strawberry-basil-lemonade",
  "code": "07.02",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Strawberry-Basil Lemonade",
  "yield": "16 oz",
  "ingredients": [
    "1 oz strawberry purée",
    "1½ oz lemon juice",
    "¾ oz simple syrup",
    "7 oz chilled water",
    "2 basil leaves",
    "ice"
  ],
  "ingredientsRaw": "1 oz strawberry purée; 1½ oz lemon juice; ¾ oz simple syrup; 7 oz chilled water; 2 basil leaves; ice.",
  "methodSteps": [
    "Stir strawberry, lemon and syrup.",
    "Clap basil and add.",
    "Add water and ice, then stir.",
    "Fine-strain purée for a smoother finish if required."
  ],
  "methodRaw": "Stir strawberry, lemon and syrup. Clap basil and add. Add water and ice, then stir. Fine-strain purée for a smoother finish if required.",
  "inspiration": "Inspired by summer garden pairings of strawberries, basil and fresh citrus.",
  "pairWith": "Lemon scone, almond financier or butter croissant.",
  "nutrition": {
    "calories": 125,
    "protein": "0 g",
    "carbs": "32 g",
    "sugars": "29 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 125 kcal | Protein 0 g | Carbs 32 g | Sugars 29 g | Fat 0 g"
  },
  "imageAlt": "Strawberry-Basil Lemonade — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catRefreshers
},
{
  "id": "07-03-mango-lime-fizz",
  "code": "07.03",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Mango-Lime Fizz",
  "yield": "16 oz",
  "ingredients": [
    "1½ oz mango purée",
    "¾ oz lime juice",
    "½ oz agave",
    "8 oz chilled sparkling water",
    "ice",
    "lime wheel"
  ],
  "ingredientsRaw": "1½ oz mango purée; ¾ oz lime juice; ½ oz agave; 8 oz chilled sparkling water; ice; lime wheel.",
  "methodSteps": [
    "Whisk mango, lime and agave.",
    "Add ice, then slowly top with sparkling water.",
    "Stir with one gentle lift to retain bubbles."
  ],
  "methodRaw": "Whisk mango, lime and agave. Add ice, then slowly top with sparkling water. Stir with one gentle lift to retain bubbles.",
  "inspiration": "Inspired by tropical mango-lime refreshers. The sparkling finish keeps the purée from feeling heavy.",
  "pairWith": "Coconut macaroon, pineapple pastry or a mild savory bite.",
  "nutrition": {
    "calories": 135,
    "protein": "0 g",
    "carbs": "35 g",
    "sugars": "31 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 135 kcal | Protein 0 g | Carbs 35 g | Sugars 31 g | Fat 0 g"
  },
  "imageAlt": "Mango-Lime Fizz — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.mangoLimeFizz
},
{
  "id": "07-04-cucumber-elderflower-sparkler",
  "code": "07.04",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Cucumber-Elderflower Sparkler",
  "yield": "16 oz",
  "ingredients": [
    "1 oz cucumber juice",
    "½ oz elderflower cordial",
    "½ oz lemon juice",
    "9 oz sparkling water",
    "ice",
    "cucumber ribbon"
  ],
  "ingredientsRaw": "1 oz cucumber juice; ½ oz elderflower cordial; ½ oz lemon juice; 9 oz sparkling water; ice; cucumber ribbon.",
  "methodSteps": [
    "Combine cucumber, elderflower and lemon.",
    "Pour over ice and top with sparkling water.",
    "Garnish with a cucumber ribbon."
  ],
  "methodRaw": "Combine cucumber, elderflower and lemon. Pour over ice and top with sparkling water. Garnish with a cucumber ribbon.",
  "inspiration": "Inspired by European elderflower cordial and cucumber-infused water; a light, fragrant alternative to fruit-heavy refreshers.",
  "pairWith": "Feta-spinach hand pie, lemon cookie or a plain croissant.",
  "nutrition": {
    "calories": 75,
    "protein": "0 g",
    "carbs": "19 g",
    "sugars": "17 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 75 kcal | Protein 0 g | Carbs 19 g | Sugars 17 g | Fat 0 g"
  },
  "imageAlt": "Cucumber-Elderflower Sparkler — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.cucumberElderflowerSparkler
},
{
  "id": "07-05-blood-orange-rosemary-soda",
  "code": "07.05",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Blood Orange-Rosemary Soda",
  "yield": "16 oz",
  "ingredients": [
    "2 oz blood-orange juice",
    "½ oz rosemary syrup",
    "½ oz lemon juice",
    "8 oz sparkling water",
    "ice",
    "orange wheel"
  ],
  "ingredientsRaw": "2 oz blood-orange juice; ½ oz rosemary syrup; ½ oz lemon juice; 8 oz sparkling water; ice; orange wheel.",
  "methodSteps": [
    "Stir juices and rosemary syrup.",
    "Add ice and sparkling water.",
    "Garnish with orange and a small rosemary sprig."
  ],
  "methodRaw": "Stir juices and rosemary syrup. Add ice and sparkling water. Garnish with orange and a small rosemary sprig.",
  "inspiration": "Inspired by Mediterranean citrus groves and aromatic herbs. Blood orange gives a dramatic ruby color and gentle berry-like notes.",
  "pairWith": "Olive-oil cake, orange-cardamom loaf or almond financier.",
  "nutrition": {
    "calories": 115,
    "protein": "1 g",
    "carbs": "29 g",
    "sugars": "25 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 115 kcal | Protein 1 g | Carbs 29 g | Sugars 25 g | Fat 0 g"
  },
  "imageAlt": "Blood Orange-Rosemary Soda — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.bloodOrangeRosemaryFizz
},
{
  "id": "07-06-pineapple-jalape-o-limeade",
  "code": "07.06",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Pineapple-Jalapeño Limeade",
  "yield": "16 oz",
  "ingredients": [
    "1½ oz pineapple juice",
    "1 oz lime juice",
    "½ oz agave",
    "1 very thin jalapeño slice",
    "8 oz chilled water",
    "ice"
  ],
  "ingredientsRaw": "1½ oz pineapple juice; 1 oz lime juice; ½ oz agave; 1 very thin jalapeño slice; 8 oz chilled water; ice.",
  "methodSteps": [
    "Muddle the jalapeño lightly with agave.",
    "Add pineapple and lime, then water and ice.",
    "Taste before serving; remove jalapeño after the desired mild heat develops."
  ],
  "methodRaw": "Muddle the jalapeño lightly with agave. Add pineapple and lime, then water and ice. Taste before serving; remove jalapeño after the desired mild heat develops.",
  "inspiration": "Inspired by sweet-spicy fruit snacks and the familiar combination of pineapple, chile and lime.",
  "pairWith": "Mango smoothie, coconut pastry or a savory hand pie.",
  "nutrition": {
    "calories": 125,
    "protein": "0 g",
    "carbs": "32 g",
    "sugars": "28 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 125 kcal | Protein 0 g | Carbs 32 g | Sugars 28 g | Fat 0 g"
  },
  "imageAlt": "Pineapple-Jalapeño Limeade — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.pineappleJalapenoLimeade
},
{
  "id": "07-07-blackberry-sage-lemon-fizz",
  "code": "07.07",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Blackberry-Sage Lemon Fizz",
  "yield": "16 oz",
  "ingredients": [
    "1 oz blackberry purée",
    "1 oz lemon juice",
    "½ oz sage syrup",
    "8 oz sparkling water",
    "ice",
    "2 blackberries"
  ],
  "ingredientsRaw": "1 oz blackberry purée; 1 oz lemon juice; ½ oz sage syrup; 8 oz sparkling water; ice; 2 blackberries.",
  "methodSteps": [
    "Stir blackberry, lemon and sage syrup.",
    "Add ice and sparkling water.",
    "Fine-strain the purée if a seed-free texture is preferred."
  ],
  "methodRaw": "Stir blackberry, lemon and sage syrup. Add ice and sparkling water. Fine-strain the purée if a seed-free texture is preferred.",
  "inspiration": "Inspired by late-summer blackberry picking and savory herb pairings.",
  "pairWith": "Blueberry scone, dark chocolate cookie or lemon loaf.",
  "nutrition": {
    "calories": 120,
    "protein": "0 g",
    "carbs": "30 g",
    "sugars": "27 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 120 kcal | Protein 0 g | Carbs 30 g | Sugars 27 g | Fat 0 g"
  },
  "imageAlt": "Blackberry-Sage Lemon Fizz — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blackberrySageSoda
},
{
  "id": "07-08-yuzu-honey-citrus-soda",
  "code": "07.08",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Yuzu-Honey Citrus Soda",
  "yield": "16 oz",
  "ingredients": [
    "¾ oz yuzu juice or cordial",
    "½ oz lemon juice",
    "½ oz honey syrup",
    "9 oz sparkling water",
    "ice",
    "lemon peel"
  ],
  "ingredientsRaw": "¾ oz yuzu juice or cordial; ½ oz lemon juice; ½ oz honey syrup; 9 oz sparkling water; ice; lemon peel.",
  "methodSteps": [
    "Stir yuzu, lemon and honey.",
    "Add ice and top with sparkling water.",
    "Express lemon peel over the drink.",
    "If using cordial, reduce honey to account for its sweetness."
  ],
  "methodRaw": "Stir yuzu, lemon and honey. Add ice and top with sparkling water. Express lemon peel over the drink. If using cordial, reduce honey to account for its sweetness.",
  "inspiration": "Inspired by Japanese yuzu’s fragrant, complex citrus character, paired with honey and bubbles.",
  "pairWith": "Almond macaron, lemon loaf or matcha cookie.",
  "nutrition": {
    "calories": 95,
    "protein": "0 g",
    "carbs": "24 g",
    "sugars": "22 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 95 kcal | Protein 0 g | Carbs 24 g | Sugars 22 g | Fat 0 g"
  },
  "imageAlt": "Yuzu-Honey Citrus Soda — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.yuzuBlossomGreenTea
},
{
  "id": "07-09-watermelon-lime-salt-cooler",
  "code": "07.09",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Watermelon-Lime Salt Cooler",
  "yield": "16 oz",
  "ingredients": [
    "5 oz fresh watermelon juice",
    "1 oz lime juice",
    "½ oz simple syrup",
    "5 oz chilled water",
    "tiny pinch fine salt",
    "ice"
  ],
  "ingredientsRaw": "5 oz fresh watermelon juice; 1 oz lime juice; ½ oz simple syrup; 5 oz chilled water; tiny pinch fine salt; ice.",
  "methodSteps": [
    "Stir watermelon, lime, syrup and salt.",
    "Add water and ice.",
    "Shake briefly to chill and lightly aerate.",
    "Strain if pulp is undesirable."
  ],
  "methodRaw": "Stir watermelon, lime, syrup and salt. Add water and ice. Shake briefly to chill and lightly aerate. Strain if pulp is undesirable.",
  "inspiration": "Inspired by agua fresca traditions and the classic pairing of watermelon, lime and a trace of salt.",
  "pairWith": "Tropical smoothie, coconut macaroon or lime scone.",
  "nutrition": {
    "calories": 105,
    "protein": "1 g",
    "carbs": "27 g",
    "sugars": "24 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 105 kcal | Protein 1 g | Carbs 27 g | Sugars 24 g | Fat 0 g"
  },
  "imageAlt": "Watermelon-Lime Salt Cooler — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.watermelonLimeCooler
},
{
  "id": "07-10-peach-ginger-sparkling-tea",
  "code": "07.10",
  "categoryId": "lemonades-refreshers",
  "categoryNumber": 7,
  "categoryLabel": "Lemonades & Refreshers",
  "accentTone": "secondary",
  "name": "Peach-Ginger Sparkling Tea",
  "yield": "16 oz",
  "ingredients": [
    "4 oz chilled black tea",
    "1½ oz peach purée",
    "½ oz ginger syrup",
    "½ oz lemon juice",
    "5 oz sparkling water",
    "ice"
  ],
  "ingredientsRaw": "4 oz chilled black tea; 1½ oz peach purée; ½ oz ginger syrup; ½ oz lemon juice; 5 oz sparkling water; ice.",
  "methodSteps": [
    "Stir peach, ginger and lemon.",
    "Add tea and ice, then top with sparkling water.",
    "Stir gently."
  ],
  "methodRaw": "Stir peach, ginger and lemon. Add tea and ice, then top with sparkling water. Stir gently.",
  "inspiration": "Inspired by Southern-style peach tea with a bright ginger finish and sparkling texture.",
  "pairWith": "Peach scone, ginger cookie or butter croissant.",
  "nutrition": {
    "calories": 115,
    "protein": "0 g",
    "carbs": "29 g",
    "sugars": "25 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 115 kcal | Protein 0 g | Carbs 29 g | Sugars 25 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Peach-Ginger Sparkling Tea — Lemonades & Refreshers signature recipe",
  "imageUrl": ZOEBREW_IMAGES.peachGingerSparkler
},
{
  "id": "08-01-hibiscus-paloma-zero",
  "code": "08.01",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Hibiscus Paloma Zero",
  "yield": "12 oz",
  "ingredients": [
    "2 oz chilled hibiscus tea",
    "1½ oz grapefruit juice",
    "½ oz lime juice",
    "½ oz agave",
    "4 oz grapefruit sparkling water",
    "ice",
    "half-salt rim optional"
  ],
  "ingredientsRaw": "2 oz chilled hibiscus tea; 1½ oz grapefruit juice; ½ oz lime juice; ½ oz agave; 4 oz grapefruit sparkling water; ice; half-salt rim optional.",
  "methodSteps": [
    "If using a rim, wet half the glass with lime and dip in fine salt.",
    "Shake tea, juices and agave with ice.",
    "Strain over fresh ice and top with grapefruit sparkling water."
  ],
  "methodRaw": "If using a rim, wet half the glass with lime and dip in fine salt. Shake tea, juices and agave with ice. Strain over fresh ice and top with grapefruit sparkling water.",
  "inspiration": "Inspired by the grapefruit-and-citrus structure of a Paloma, reimagined with ruby hibiscus and no tequila.",
  "pairWith": "Chili-mango smoothie, savory hand pie or dark chocolate.",
  "nutrition": {
    "calories": 105,
    "protein": "0 g",
    "carbs": "27 g",
    "sugars": "24 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 105 kcal | Protein 0 g | Carbs 27 g | Sugars 24 g | Fat 0 g"
  },
  "imageAlt": "Hibiscus Paloma Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.hibiscusCoastalSpritz
},
{
  "id": "08-02-cucumber-mint-garden-spritz",
  "code": "08.02",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Cucumber-Mint Garden Spritz",
  "yield": "12 oz",
  "ingredients": [
    "2 oz cucumber juice",
    "½ oz lime juice",
    "½ oz simple syrup",
    "6 mint leaves",
    "5 oz sparkling water",
    "ice"
  ],
  "ingredientsRaw": "2 oz cucumber juice; ½ oz lime juice; ½ oz simple syrup; 6 mint leaves; 5 oz sparkling water; ice.",
  "methodSteps": [
    "Clap mint and stir with cucumber, lime and syrup.",
    "Shake briefly with ice, strain over fresh ice and top with sparkling water."
  ],
  "methodRaw": "Clap mint and stir with cucumber, lime and syrup. Shake briefly with ice, strain over fresh ice and top with sparkling water.",
  "inspiration": "A garden-fresh spritz inspired by cucumber-mint coolers and the ritual of a sparkling aperitif.",
  "pairWith": "Feta-spinach hand pie, lemon scone or cucumber-forward savory bites.",
  "nutrition": {
    "calories": 70,
    "protein": "0 g",
    "carbs": "18 g",
    "sugars": "16 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 70 kcal | Protein 0 g | Carbs 18 g | Sugars 16 g | Fat 0 g"
  },
  "imageAlt": "Cucumber-Mint Garden Spritz — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.cucumberMintGardenSpritz
},
{
  "id": "08-03-tropical-passion-mojito-zero",
  "code": "08.03",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Tropical Passion Mojito Zero",
  "yield": "12 oz",
  "ingredients": [
    "1 oz passion-fruit purée",
    "½ oz lime juice",
    "½ oz cane syrup",
    "6 mint leaves",
    "3 oz pineapple juice",
    "3 oz soda water",
    "ice"
  ],
  "ingredientsRaw": "1 oz passion-fruit purée; ½ oz lime juice; ½ oz cane syrup; 6 mint leaves; 3 oz pineapple juice; 3 oz soda water; ice.",
  "methodSteps": [
    "Clap mint and combine with lime and syrup.",
    "Add passion fruit, pineapple and ice.",
    "Top with soda water and lift gently with a bar spoon."
  ],
  "methodRaw": "Clap mint and combine with lime and syrup. Add passion fruit, pineapple and ice. Top with soda water and lift gently with a bar spoon.",
  "inspiration": "Inspired by the mint, lime and sparkle of a mojito, with tropical passion fruit replacing rum.",
  "pairWith": "Coconut macaroon, mango smoothie or lime cookie.",
  "nutrition": {
    "calories": 145,
    "protein": "1 g",
    "carbs": "36 g",
    "sugars": "31 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 145 kcal | Protein 1 g | Carbs 36 g | Sugars 31 g | Fat 0 g"
  },
  "imageAlt": "Tropical Passion Mojito Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.tropicalPassionMojito
},
{
  "id": "08-04-velvet-espresso-nightcap-zero",
  "code": "08.04",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Velvet Espresso Nightcap Zero",
  "yield": "6 oz",
  "ingredients": [
    "1 double espresso, chilled",
    "1 oz chilled decaf coffee",
    "½ oz vanilla syrup",
    "½ oz date syrup",
    "1 oz aquafaba or pasteurized cocktail foam",
    "ice",
    "3 coffee beans for garnish"
  ],
  "ingredientsRaw": "1 double espresso, chilled; 1 oz chilled decaf coffee; ½ oz vanilla syrup; ½ oz date syrup; 1 oz aquafaba or pasteurized cocktail foam; ice; 3 coffee beans for garnish.",
  "methodSteps": [
    "Dry-shake coffee, syrups and aquafaba to create foam.",
    "Add ice and shake again until chilled.",
    "Double-strain into a chilled coupe.",
    "Garnish with three coffee beans."
  ],
  "methodRaw": "Dry-shake coffee, syrups and aquafaba to create foam. Add ice and shake again until chilled. Double-strain into a chilled coupe. Garnish with three coffee beans.",
  "inspiration": "Inspired by the visual ritual of an espresso martini, but deliberately alcohol-free. Aquafaba supplies the foam; use pasteurized, food-safe product.",
  "pairWith": "Dark-chocolate cookie, almond financier or tiramisu-inspired pastry.",
  "nutrition": {
    "calories": 145,
    "protein": "1 g",
    "carbs": "31 g",
    "sugars": "26 g",
    "fat": "0 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 145 kcal | Protein 1 g | Carbs 31 g | Sugars 26 g | Fat 0 g | Caffeine 125 mg"
  },
  "imageAlt": "Velvet Espresso Nightcap Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.velvetEspressoNightcap
},
{
  "id": "08-05-ginger-pear-mule-zero",
  "code": "08.05",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Ginger-Pear Mule Zero",
  "yield": "12 oz",
  "ingredients": [
    "2 oz pear nectar",
    "½ oz lime juice",
    "½ oz ginger syrup",
    "5 oz non-alcoholic ginger beer",
    "ice",
    "pear fan"
  ],
  "ingredientsRaw": "2 oz pear nectar; ½ oz lime juice; ½ oz ginger syrup; 5 oz non-alcoholic ginger beer; ice; pear fan.",
  "methodSteps": [
    "Shake pear, lime and ginger syrup with ice.",
    "Strain into a tall ice-filled glass and top with ginger beer.",
    "Garnish with pear."
  ],
  "methodRaw": "Shake pear, lime and ginger syrup with ice. Strain into a tall ice-filled glass and top with ginger beer. Garnish with pear.",
  "inspiration": "Inspired by the mule’s ginger-lime structure, using pear for a softer autumnal finish.",
  "pairWith": "Maple pecan pastry, ginger cookie or cheddar hand pie.",
  "nutrition": {
    "calories": 155,
    "protein": "0 g",
    "carbs": "39 g",
    "sugars": "34 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 155 kcal | Protein 0 g | Carbs 39 g | Sugars 34 g | Fat 0 g"
  },
  "imageAlt": "Ginger-Pear Mule Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.smokedPineappleMule
},
{
  "id": "08-06-rose-lychee-royale-zero",
  "code": "08.06",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Rose-Lychee Royale Zero",
  "yield": "12 oz",
  "ingredients": [
    "1 oz lychee purée",
    "¼ oz rose syrup",
    "½ oz lemon juice",
    "5 oz alcohol-free sparkling white grape beverage",
    "ice",
    "edible rose petal garnish if verified"
  ],
  "ingredientsRaw": "1 oz lychee purée; ¼ oz rose syrup; ½ oz lemon juice; 5 oz alcohol-free sparkling white grape beverage; ice; edible rose petal garnish if verified.",
  "methodSteps": [
    "Stir lychee, rose and lemon.",
    "Pour into a chilled flute or stemmed glass and top with alcohol-free sparkling grape beverage.",
    "Garnish with one food-grade edible petal."
  ],
  "methodRaw": "Stir lychee, rose and lemon. Pour into a chilled flute or stemmed glass and top with alcohol-free sparkling grape beverage. Garnish with one food-grade edible petal.",
  "inspiration": "Inspired by celebratory sparkling drinks and Persian rose-and-fruit sharbat.",
  "pairWith": "Pistachio-rose pastry, almond macaron or lemon loaf.",
  "nutrition": {
    "calories": 135,
    "protein": "0 g",
    "carbs": "34 g",
    "sugars": "31 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 135 kcal | Protein 0 g | Carbs 34 g | Sugars 31 g | Fat 0 g"
  },
  "imageAlt": "Rose-Lychee Royale Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.roseLycheeRoyale
},
{
  "id": "08-07-blood-orange-bitter-style-spritz",
  "code": "08.07",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Blood Orange Bitter-Style Spritz",
  "yield": "12 oz",
  "ingredients": [
    "2 oz blood-orange juice",
    "½ oz lemon juice",
    "½ oz non-alcoholic bitter aperitif syrup",
    "4 oz sparkling water",
    "2 oz alcohol-free sparkling grape beverage",
    "ice",
    "orange slice"
  ],
  "ingredientsRaw": "2 oz blood-orange juice; ½ oz lemon juice; ½ oz non-alcoholic bitter aperitif syrup; 4 oz sparkling water; 2 oz alcohol-free sparkling grape beverage; ice; orange slice.",
  "methodSteps": [
    "Stir juices and bitter syrup.",
    "Add ice, sparkling water and alcohol-free sparkling grape beverage.",
    "Garnish with orange.",
    "Verify that the bitter syrup is 0.0% alcohol."
  ],
  "methodRaw": "Stir juices and bitter syrup. Add ice, sparkling water and alcohol-free sparkling grape beverage. Garnish with orange. Verify that the bitter syrup is 0.0% alcohol.",
  "inspiration": "Inspired by the bitter-orange profile and aperitivo ritual of Italian spritzes, without alcoholic ingredients.",
  "pairWith": "Olive-oil cake, tomato-pesto pastry or dark chocolate.",
  "nutrition": {
    "calories": 120,
    "protein": "1 g",
    "carbs": "30 g",
    "sugars": "27 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 120 kcal | Protein 1 g | Carbs 30 g | Sugars 27 g | Fat 0 g"
  },
  "imageAlt": "Blood Orange Bitter-Style Spritz — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.bloodOrangeBitterSpritz
},
{
  "id": "08-08-pineapple-sage-colada-zero",
  "code": "08.08",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Pineapple-Sage Colada Zero",
  "yield": "12 oz",
  "ingredients": [
    "3 oz pineapple juice",
    "2 oz coconut milk",
    "½ oz lime juice",
    "½ oz coconut syrup",
    "1 small sage leaf",
    "1 cup ice"
  ],
  "ingredientsRaw": "3 oz pineapple juice; 2 oz coconut milk; ½ oz lime juice; ½ oz coconut syrup; 1 small sage leaf; 1 cup ice.",
  "methodSteps": [
    "Blend all ingredients until smooth.",
    "Taste for acidity and add a little lime if the coconut dominates.",
    "Serve immediately with a pineapple leaf-style garnish."
  ],
  "methodRaw": "Blend all ingredients until smooth. Taste for acidity and add a little lime if the coconut dominates. Serve immediately with a pineapple leaf-style garnish.",
  "inspiration": "Inspired by the tropical pineapple-coconut flavor of a piña colada, with sage adding an aromatic twist and no rum.",
  "pairWith": "Coconut macaroon, pineapple pastry or lime cookie.",
  "nutrition": {
    "calories": 230,
    "protein": "2 g",
    "carbs": "30 g",
    "sugars": "25 g",
    "fat": "12 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 230 kcal | Protein 2 g | Carbs 30 g | Sugars 25 g | Fat 12 g"
  },
  "imageAlt": "Pineapple-Sage Colada Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.pineappleSageColadaZero
},
{
  "id": "08-09-blackberry-lavender-sour-zero",
  "code": "08.09",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Blackberry-Lavender Sour Zero",
  "yield": "6 oz",
  "ingredients": [
    "1 oz blackberry purée",
    "¾ oz lemon juice",
    "½ oz lavender syrup",
    "1 oz aquafaba",
    "1 oz chilled water",
    "ice"
  ],
  "ingredientsRaw": "1 oz blackberry purée; ¾ oz lemon juice; ½ oz lavender syrup; 1 oz aquafaba; 1 oz chilled water; ice.",
  "methodSteps": [
    "Dry-shake all ingredients without ice to build foam.",
    "Add ice and shake again.",
    "Double-strain into a chilled coupe.",
    "Use a measured lavender syrup to avoid a perfumed flavor."
  ],
  "methodRaw": "Dry-shake all ingredients without ice to build foam. Add ice and shake again. Double-strain into a chilled coupe. Use a measured lavender syrup to avoid a perfumed flavor.",
  "inspiration": "Inspired by the sweet-sour structure of a classic sour, with blackberry fruit and a restrained floral finish.",
  "pairWith": "Almond financier, dark chocolate or blueberry scone.",
  "nutrition": {
    "calories": 125,
    "protein": "1 g",
    "carbs": "30 g",
    "sugars": "26 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 125 kcal | Protein 1 g | Carbs 30 g | Sugars 26 g | Fat 0 g"
  },
  "imageAlt": "Blackberry-Lavender Sour Zero — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blackberryLavenderSour
},
{
  "id": "08-10-pomegranate-spice-celebration-punch",
  "code": "08.10",
  "categoryId": "mocktails",
  "categoryNumber": 8,
  "categoryLabel": "Mocktails",
  "accentTone": "rose",
  "name": "Pomegranate-Spice Celebration Punch",
  "yield": "12 oz",
  "ingredients": [
    "2 oz pomegranate juice",
    "2 oz chilled hibiscus tea",
    "½ oz lime juice",
    "½ oz cinnamon-clove syrup",
    "4 oz sparkling water",
    "ice",
    "pomegranate arils"
  ],
  "ingredientsRaw": "2 oz pomegranate juice; 2 oz chilled hibiscus tea; ½ oz lime juice; ½ oz cinnamon-clove syrup; 4 oz sparkling water; ice; pomegranate arils.",
  "methodSteps": [
    "Stir juices and syrup.",
    "Add ice and sparkling water.",
    "Garnish with pomegranate arils and a very small cinnamon stick for aroma; do not leave it in for prolonged steeping."
  ],
  "methodRaw": "Stir juices and syrup. Add ice and sparkling water. Garnish with pomegranate arils and a very small cinnamon stick for aroma; do not leave it in for prolonged steeping.",
  "inspiration": "Inspired by celebratory fruit punches and winter spice traditions. The ruby color makes it suitable for special occasions.",
  "pairWith": "Pistachio pastry, chocolate cookie or orange-cardamom loaf.",
  "nutrition": {
    "calories": 120,
    "protein": "0 g",
    "carbs": "30 g",
    "sugars": "27 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 120 kcal | Protein 0 g | Carbs 30 g | Sugars 27 g | Fat 0 g"
  },
  "imageAlt": "Pomegranate-Spice Celebration Punch — Mocktails signature recipe",
  "imageUrl": ZOEBREW_IMAGES.zeroProofRubyCoupe
},
{
  "id": "09-01-spring-blossom-strawberry-matcha",
  "code": "09.01",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Spring Blossom Strawberry Matcha",
  "yield": "16 oz",
  "ingredients": [
    "2 g matcha",
    "2 oz water at 175°F",
    "5 oz milk",
    "1 oz strawberry purée",
    "¼ oz rose syrup",
    "ice"
  ],
  "ingredientsRaw": "2 g matcha; 2 oz water at 175°F; 5 oz milk; 1 oz strawberry purée; ¼ oz rose syrup; ice.",
  "methodSteps": [
    "Whisk matcha.",
    "Stir strawberry with rose syrup and place at the base of the cup.",
    "Add ice and milk, then pour matcha over the top."
  ],
  "methodRaw": "Whisk matcha. Stir strawberry with rose syrup and place at the base of the cup. Add ice and milk, then pour matcha over the top.",
  "inspiration": "A spring release inspired by garden blossoms and the first bright berries of the season. Floral rose is intentionally subtle.",
  "pairWith": "Almond financier, white-chocolate matcha cookie or plain croissant.",
  "nutrition": {
    "calories": 245,
    "protein": "7 g",
    "carbs": "40 g",
    "sugars": "30 g",
    "fat": "6 g",
    "caffeine": "60 mg",
    "caffeineMg": 60,
    "summary": "Est. 245 kcal | Protein 7 g | Carbs 40 g | Sugars 30 g | Fat 6 g | Caffeine 60 mg"
  },
  "imageAlt": "Spring Blossom Strawberry Matcha — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.seasonalFloral
},
{
  "id": "09-02-spring-lemon-verbena-cold-brew",
  "code": "09.02",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Spring Lemon-Verbena Cold Brew",
  "yield": "16 oz",
  "ingredients": [
    "6 oz cold brew",
    "½ oz lemon-verbena syrup",
    "2 oz oat creamer",
    "2 oz chilled water",
    "ice",
    "lemon peel"
  ],
  "ingredientsRaw": "6 oz cold brew; ½ oz lemon-verbena syrup; 2 oz oat creamer; 2 oz chilled water; ice; lemon peel.",
  "methodSteps": [
    "Stir cold brew, syrup and water.",
    "Add ice and oat creamer.",
    "Express lemon peel over the top and discard."
  ],
  "methodRaw": "Stir cold brew, syrup and water. Add ice and oat creamer. Express lemon peel over the top and discard.",
  "inspiration": "A spring coffee special inspired by fresh herb gardens and citrus blossom. It is light enough to sit beside the coffee menu without tasting like lemonade.",
  "pairWith": "Lemon scone, olive-oil loaf or almond cookie.",
  "nutrition": {
    "calories": 150,
    "protein": "2 g",
    "carbs": "23 g",
    "sugars": "18 g",
    "fat": "5 g",
    "caffeine": "170 mg",
    "caffeineMg": 170,
    "summary": "Est. 150 kcal | Protein 2 g | Carbs 23 g | Sugars 18 g | Fat 5 g | Caffeine 170 mg"
  },
  "imageAlt": "Spring Lemon-Verbena Cold Brew — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.flashIcedCoffee
},
{
  "id": "09-03-summer-peach-hibiscus-sparkler",
  "code": "09.03",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Summer Peach-Hibiscus Sparkler",
  "yield": "16 oz",
  "ingredients": [
    "1 oz peach purée",
    "3 oz chilled hibiscus tea",
    "½ oz lemon juice",
    "½ oz honey syrup",
    "7 oz sparkling water",
    "ice"
  ],
  "ingredientsRaw": "1 oz peach purée; 3 oz chilled hibiscus tea; ½ oz lemon juice; ½ oz honey syrup; 7 oz sparkling water; ice.",
  "methodSteps": [
    "Stir peach, hibiscus, lemon and honey.",
    "Add ice and top with sparkling water.",
    "Garnish with a thin peach slice."
  ],
  "methodRaw": "Stir peach, hibiscus, lemon and honey. Add ice and top with sparkling water. Garnish with a thin peach slice.",
  "inspiration": "Inspired by summer peach harvests and ruby hibiscus agua fresca flavors.",
  "pairWith": "Peach scone, coconut macaroon or vanilla cookie.",
  "nutrition": {
    "calories": 125,
    "protein": "0 g",
    "carbs": "32 g",
    "sugars": "29 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 125 kcal | Protein 0 g | Carbs 32 g | Sugars 29 g | Fat 0 g"
  },
  "imageAlt": "Summer Peach-Hibiscus Sparkler — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.summerPeachHibiscusSparkler
},
{
  "id": "09-04-summer-mango-chili-boba",
  "code": "09.04",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Summer Mango-Chili Boba",
  "yield": "16 oz",
  "ingredients": [
    "6 oz chilled jasmine tea",
    "1½ oz mango purée",
    "½ oz lime juice",
    "¼ oz agave",
    "tiny pinch chili",
    "1½ oz tapioca pearls",
    "ice"
  ],
  "ingredientsRaw": "6 oz chilled jasmine tea; 1½ oz mango purée; ½ oz lime juice; ¼ oz agave; tiny pinch chili; 1½ oz tapioca pearls; ice.",
  "methodSteps": [
    "Whisk mango, lime, agave and chili.",
    "Add pearls and ice to cup.",
    "Pour in tea and mango mixture, then shake.",
    "Keep heat mild and consistent."
  ],
  "methodRaw": "Whisk mango, lime, agave and chili. Add pearls and ice to cup. Pour in tea and mango mixture, then shake. Keep heat mild and consistent.",
  "inspiration": "A summer-inspired boba variation using sweet mango, lime and a trace of chile, inspired by fruit-and-chile snack combinations.",
  "pairWith": "Coconut pastry, lime cookie or a mild savory hand pie.",
  "nutrition": {
    "calories": 235,
    "protein": "1 g",
    "carbs": "57 g",
    "sugars": "48 g",
    "fat": "0 g",
    "caffeine": "30 mg",
    "caffeineMg": 30,
    "summary": "Est. 235 kcal | Protein 1 g | Carbs 57 g | Sugars 48 g | Fat 0 g | Caffeine 30 mg"
  },
  "imageAlt": "Summer Mango-Chili Boba — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.summerMangoChiliBoba
},
{
  "id": "09-05-summer-watermelon-cucumber-spritz",
  "code": "09.05",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Summer Watermelon-Cucumber Spritz",
  "yield": "16 oz",
  "ingredients": [
    "4 oz watermelon juice",
    "1 oz cucumber juice",
    "½ oz lime juice",
    "½ oz simple syrup",
    "7 oz sparkling water",
    "ice",
    "mint"
  ],
  "ingredientsRaw": "4 oz watermelon juice; 1 oz cucumber juice; ½ oz lime juice; ½ oz simple syrup; 7 oz sparkling water; ice; mint.",
  "methodSteps": [
    "Combine juices, lime and syrup.",
    "Add ice and sparkling water.",
    "Clap mint and add as garnish."
  ],
  "methodRaw": "Combine juices, lime and syrup. Add ice and sparkling water. Clap mint and add as garnish.",
  "inspiration": "Inspired by hot-weather agua fresca traditions and the cooling character of cucumber and watermelon.",
  "pairWith": "Feta-spinach hand pie, lime scone or fruit pastry.",
  "nutrition": {
    "calories": 100,
    "protein": "1 g",
    "carbs": "25 g",
    "sugars": "22 g",
    "fat": "0 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 100 kcal | Protein 1 g | Carbs 25 g | Sugars 22 g | Fat 0 g"
  },
  "imageAlt": "Summer Watermelon-Cucumber Spritz — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.summerWatermelonCucumberSpritz
},
{
  "id": "09-06-autumn-maple-pumpkin-chai-latte",
  "code": "09.06",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Autumn Maple-Pumpkin Chai Latte",
  "yield": "12 oz hot",
  "ingredients": [
    "6 oz strong chai concentrate",
    "5 oz milk",
    "1 oz pumpkin purée",
    "½ oz maple syrup",
    "pinch cinnamon",
    "1 tsp vanilla"
  ],
  "ingredientsRaw": "6 oz strong chai concentrate; 5 oz milk; 1 oz pumpkin purée; ½ oz maple syrup; pinch cinnamon; 1 tsp vanilla.",
  "methodSteps": [
    "Whisk pumpkin, maple and vanilla into chai concentrate until smooth.",
    "Steam milk and combine.",
    "Finish with cinnamon.",
    "Use plain pumpkin purée, not pie filling."
  ],
  "methodRaw": "Whisk pumpkin, maple and vanilla into chai concentrate until smooth. Steam milk and combine. Finish with cinnamon. Use plain pumpkin purée, not pie filling.",
  "inspiration": "Inspired by autumn pumpkin baking and the spice-rich tea traditions associated with masala chai.",
  "pairWith": "Maple pecan pastry, cinnamon cookie or croissant.",
  "nutrition": {
    "calories": 250,
    "protein": "8 g",
    "carbs": "39 g",
    "sugars": "31 g",
    "fat": "7 g",
    "caffeine": "45 mg",
    "caffeineMg": 45,
    "summary": "Est. 250 kcal | Protein 8 g | Carbs 39 g | Sugars 31 g | Fat 7 g | Caffeine 45 mg"
  },
  "imageAlt": "Autumn Maple-Pumpkin Chai Latte — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.autumnPumpkinChai
},
{
  "id": "09-07-autumn-spiced-pear-cold-brew",
  "code": "09.07",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Autumn Spiced Pear Cold Brew",
  "yield": "16 oz",
  "ingredients": [
    "6 oz cold brew",
    "2 oz pear nectar",
    "½ oz cinnamon-ginger syrup",
    "2 oz oat milk",
    "ice",
    "grated nutmeg"
  ],
  "ingredientsRaw": "6 oz cold brew; 2 oz pear nectar; ½ oz cinnamon-ginger syrup; 2 oz oat milk; ice; grated nutmeg.",
  "methodSteps": [
    "Stir pear nectar and syrup into cold brew.",
    "Add ice and oat milk.",
    "Finish with a very light nutmeg dusting."
  ],
  "methodRaw": "Stir pear nectar and syrup into cold brew. Add ice and oat milk. Finish with a very light nutmeg dusting.",
  "inspiration": "Inspired by orchard pears, gingerbread spice and the clean bitterness of cold brew.",
  "pairWith": "Pear pastry, ginger cookie or cheddar hand pie.",
  "nutrition": {
    "calories": 170,
    "protein": "2 g",
    "carbs": "32 g",
    "sugars": "26 g",
    "fat": "4 g",
    "caffeine": "170 mg",
    "caffeineMg": 170,
    "summary": "Est. 170 kcal | Protein 2 g | Carbs 32 g | Sugars 26 g | Fat 4 g | Caffeine 170 mg"
  },
  "imageAlt": "Autumn Spiced Pear Cold Brew — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.longBlackAmericano
},
{
  "id": "09-08-winter-orange-clove-mocha",
  "code": "09.08",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Winter Orange-Clove Mocha",
  "yield": "12 oz hot",
  "ingredients": [
    "Double espresso",
    "7 oz milk",
    "¾ oz dark chocolate sauce",
    "½ oz orange syrup",
    "one clove steeped in syrup batch",
    "cocoa dust"
  ],
  "ingredientsRaw": "Double espresso; 7 oz milk; ¾ oz dark chocolate sauce; ½ oz orange syrup; one clove steeped in syrup batch; cocoa dust.",
  "methodSteps": [
    "Combine espresso, chocolate and orange syrup.",
    "Steam milk and pour.",
    "Use clove only in the syrup infusion and strain it out; it should add depth, not dominate."
  ],
  "methodRaw": "Combine espresso, chocolate and orange syrup. Steam milk and pour. Use clove only in the syrup infusion and strain it out; it should add depth, not dominate.",
  "inspiration": "Inspired by winter citrus and spiced drinking chocolate traditions.",
  "pairWith": "Orange-cardamom loaf, dark chocolate cookie or almond financier.",
  "nutrition": {
    "calories": 275,
    "protein": "10 g",
    "carbs": "37 g",
    "sugars": "32 g",
    "fat": "9 g",
    "caffeine": "125 mg",
    "caffeineMg": 125,
    "summary": "Est. 275 kcal | Protein 10 g | Carbs 37 g | Sugars 32 g | Fat 9 g | Caffeine 125 mg"
  },
  "imageAlt": "Winter Orange-Clove Mocha — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.winterOrangeCloveMocha
},
{
  "id": "09-09-winter-pomegranate-rose-kombucha",
  "code": "09.09",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "Winter Pomegranate-Rose Kombucha",
  "yield": "14 oz",
  "ingredients": [
    "7 oz plain kombucha",
    "1 oz pomegranate juice",
    "¼ oz rose syrup",
    "½ oz lime juice",
    "1 oz chilled hibiscus tea",
    "ice",
    "pomegranate arils"
  ],
  "ingredientsRaw": "7 oz plain kombucha; 1 oz pomegranate juice; ¼ oz rose syrup; ½ oz lime juice; 1 oz chilled hibiscus tea; ice; pomegranate arils.",
  "methodSteps": [
    "Stir juice, rose and lime.",
    "Add ice, hibiscus and kombucha.",
    "Stir gently and garnish with a few arils."
  ],
  "methodRaw": "Stir juice, rose and lime. Add ice, hibiscus and kombucha. Stir gently and garnish with a few arils.",
  "inspiration": "Inspired by winter pomegranate traditions and Persian rosewater flavors, designed as a festive but refreshing fermented-tea special.",
  "pairWith": "Pistachio pastry, almond cookie or orange loaf.",
  "nutrition": {
    "calories": 100,
    "protein": "0 g",
    "carbs": "25 g",
    "sugars": "23 g",
    "fat": "0 g",
    "caffeine": "15 mg",
    "caffeineMg": 15,
    "summary": "Est. 100 kcal | Protein 0 g | Carbs 25 g | Sugars 23 g | Fat 0 g | Caffeine 15 mg"
  },
  "imageAlt": "Winter Pomegranate-Rose Kombucha — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.winterPomegranateRoseKombucha
},
{
  "id": "09-10-new-year-yuzu-citrus-celebration",
  "code": "09.10",
  "categoryId": "seasonal-creations",
  "categoryNumber": 9,
  "categoryLabel": "Seasonal Creations",
  "accentTone": "gold",
  "name": "New-Year Yuzu-Citrus Celebration",
  "yield": "12 oz",
  "ingredients": [
    "¾ oz yuzu cordial",
    "½ oz lemon juice",
    "½ oz honey syrup",
    "4 oz chilled white tea",
    "4 oz alcohol-free sparkling white grape beverage",
    "ice",
    "citrus twist"
  ],
  "ingredientsRaw": "¾ oz yuzu cordial; ½ oz lemon juice; ½ oz honey syrup; 4 oz chilled white tea; 4 oz alcohol-free sparkling white grape beverage; ice; citrus twist.",
  "methodSteps": [
    "Stir yuzu, lemon and honey.",
    "Add chilled white tea and ice.",
    "Top with alcohol-free sparkling grape beverage and garnish with a citrus twist."
  ],
  "methodRaw": "Stir yuzu, lemon and honey. Add chilled white tea and ice. Top with alcohol-free sparkling grape beverage and garnish with a citrus twist.",
  "inspiration": "A bright, celebratory seasonal drink inspired by Japanese citrus and New Year sparkling refreshments. Keep all components alcohol-free.",
  "pairWith": "Almond macaron, lemon loaf or a small fruit tart.",
  "nutrition": {
    "calories": 145,
    "protein": "0 g",
    "carbs": "36 g",
    "sugars": "32 g",
    "fat": "0 g",
    "caffeine": "10 mg",
    "caffeineMg": 10,
    "summary": "Est. 145 kcal | Protein 0 g | Carbs 36 g | Sugars 32 g | Fat 0 g | Caffeine 10 mg"
  },
  "imageAlt": "New-Year Yuzu-Citrus Celebration — Seasonal Creations signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catMocktails
},
{
  "id": "10-01-orange-cardamom-butter-croissant",
  "code": "10.01",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Orange-Cardamom Butter Croissant",
  "yield": "1 croissant",
  "ingredients": [
    "1 fully baked 70 g butter croissant",
    "1 tsp orange zest",
    "½ tsp ground cardamom",
    "1 tbsp orange marmalade",
    "1 tsp softened butter"
  ],
  "ingredientsRaw": "1 fully baked 70 g butter croissant; 1 tsp orange zest; ½ tsp ground cardamom; 1 tbsp orange marmalade; 1 tsp softened butter.",
  "methodSteps": [
    "Warm croissant briefly until crisp.",
    "Mix zest and cardamom into softened butter; spread a very thin layer inside and add marmalade.",
    "Serve warm, not saturated."
  ],
  "methodRaw": "Warm croissant briefly until crisp. Mix zest and cardamom into softened butter; spread a very thin layer inside and add marmalade. Serve warm, not saturated.",
  "inspiration": "The croissant’s modern French form has Austrian kipferl roots. This ZoeBrew variation adds orange and cardamom inspired by aromatic pastry traditions.",
  "pairWith": "Orange-blossom cortado, vanilla oat latte or blood-orange refresher.",
  "nutrition": {
    "calories": 330,
    "protein": "7 g",
    "carbs": "36 g",
    "sugars": "10 g",
    "fat": "18 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 330 kcal | Protein 7 g | Carbs 36 g | Sugars 10 g | Fat 18 g"
  },
  "imageAlt": "Orange-Cardamom Butter Croissant — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.orangeCardamomCroissant
},
{
  "id": "10-02-pistachio-rose-morning-bun",
  "code": "10.02",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Pistachio-Rose Morning Bun",
  "yield": "1 bun",
  "ingredients": [
    "1 laminated morning bun, 85 g",
    "1 tbsp pistachio paste",
    "½ tsp rose syrup",
    "1 tsp fine sugar",
    "1 tsp chopped pistachio"
  ],
  "ingredientsRaw": "1 laminated morning bun, 85 g; 1 tbsp pistachio paste; ½ tsp rose syrup; 1 tsp fine sugar; 1 tsp chopped pistachio.",
  "methodSteps": [
    "Warm bun.",
    "Mix pistachio paste with rose syrup and spread lightly in the center or serve as a side dip.",
    "Finish with fine sugar and chopped pistachio.",
    "Clearly label tree nuts."
  ],
  "methodRaw": "Warm bun. Mix pistachio paste with rose syrup and spread lightly in the center or serve as a side dip. Finish with fine sugar and chopped pistachio. Clearly label tree nuts.",
  "inspiration": "Inspired by the buttery laminated pastry format and the pistachio-rose pairing found in Middle Eastern sweets.",
  "pairWith": "Rose-pistachio mocha, Persian rose-cardamom sharbat or black tea.",
  "nutrition": {
    "calories": 390,
    "protein": "8 g",
    "carbs": "43 g",
    "sugars": "16 g",
    "fat": "21 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 390 kcal | Protein 8 g | Carbs 43 g | Sugars 16 g | Fat 21 g"
  },
  "imageAlt": "Pistachio-Rose Morning Bun — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.rosePistachioMacarons
},
{
  "id": "10-03-lemon-olive-oil-loaf",
  "code": "10.03",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Lemon Olive-Oil Loaf",
  "yield": "1 slice, 90 g",
  "ingredients": [
    "1 slice prepared lemon olive-oil loaf",
    "1 tsp lemon syrup",
    "½ tsp fine lemon zest",
    "1 tsp plain Greek yogurt (optional)"
  ],
  "ingredientsRaw": "1 slice prepared lemon olive-oil loaf; 1 tsp lemon syrup; ½ tsp fine lemon zest; 1 tsp plain Greek yogurt (optional).",
  "methodSteps": [
    "Brush the slice lightly with lemon syrup.",
    "Add zest and a small spoon of yogurt if a plated version is desired.",
    "For takeaway, package the loaf separately from the yogurt."
  ],
  "methodRaw": "Brush the slice lightly with lemon syrup. Add zest and a small spoon of yogurt if a plated version is desired. For takeaway, package the loaf separately from the yogurt.",
  "inspiration": "Inspired by Mediterranean olive-oil cakes, where oil gives a tender crumb and citrus adds fragrance.",
  "pairWith": "Citrus tonic espresso, jasmine-pear tea or classic lemonade.",
  "nutrition": {
    "calories": 310,
    "protein": "4 g",
    "carbs": "39 g",
    "sugars": "24 g",
    "fat": "15 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 310 kcal | Protein 4 g | Carbs 39 g | Sugars 24 g | Fat 15 g"
  },
  "imageAlt": "Lemon Olive-Oil Loaf — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.lemonOliveOilLoaf
},
{
  "id": "10-04-blueberry-lemon-cream-scone",
  "code": "10.04",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Blueberry-Lemon Cream Scone",
  "yield": "1 scone, 90 g",
  "ingredients": [
    "1 baked blueberry scone",
    "1 tsp lemon glaze",
    "½ tsp lemon zest",
    "1 tsp dried blueberry crumb (optional)"
  ],
  "ingredientsRaw": "1 baked blueberry scone; 1 tsp lemon glaze; ½ tsp lemon zest; 1 tsp dried blueberry crumb (optional).",
  "methodSteps": [
    "Apply a thin lemon glaze once the scone is cool.",
    "Finish with zest.",
    "Keep glaze restrained so the scone remains portable and not sticky."
  ],
  "methodRaw": "Apply a thin lemon glaze once the scone is cool. Finish with zest. Keep glaze restrained so the scone remains portable and not sticky.",
  "inspiration": "Inspired by British tea scones and American bakery-style fruit scones, combining berry sweetness with lemon brightness.",
  "pairWith": "Blueberry-sage kombucha, matcha or lavender-honey latte.",
  "nutrition": {
    "calories": 360,
    "protein": "6 g",
    "carbs": "48 g",
    "sugars": "19 g",
    "fat": "16 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 360 kcal | Protein 6 g | Carbs 48 g | Sugars 19 g | Fat 16 g"
  },
  "imageAlt": "Blueberry-Lemon Cream Scone — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.blueberryLemonCreamScone
},
{
  "id": "10-05-maple-pecan-kouign-amann-bite",
  "code": "10.05",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Maple-Pecan Kouign-Amann Bite",
  "yield": "1 pastry, 75 g",
  "ingredients": [
    "1 baked kouign-amann-style pastry",
    "1 tsp maple glaze",
    "1 tbsp toasted chopped pecans",
    "tiny pinch flaky salt"
  ],
  "ingredientsRaw": "1 baked kouign-amann-style pastry; 1 tsp maple glaze; 1 tbsp toasted chopped pecans; tiny pinch flaky salt.",
  "methodSteps": [
    "Warm pastry briefly to refresh the caramelized exterior.",
    "Brush with a thin maple glaze and add pecans and a tiny pinch of salt.",
    "Label tree nuts."
  ],
  "methodRaw": "Warm pastry briefly to refresh the caramelized exterior. Brush with a thin maple glaze and add pecans and a tiny pinch of salt. Label tree nuts.",
  "inspiration": "Inspired by the Breton kouign-amann, a butter-and-sugar laminated pastry, adapted into a café-size bite.",
  "pairWith": "Maple cold brew, pumpkin chai or black tea.",
  "nutrition": {
    "calories": 370,
    "protein": "5 g",
    "carbs": "43 g",
    "sugars": "21 g",
    "fat": "20 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 370 kcal | Protein 5 g | Carbs 43 g | Sugars 21 g | Fat 20 g"
  },
  "imageAlt": "Maple-Pecan Kouign-Amann Bite — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.catPastries
},
{
  "id": "10-06-matcha-white-chocolate-cookie",
  "code": "10.06",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Matcha White-Chocolate Cookie",
  "yield": "1 large cookie, 65 g",
  "ingredients": [
    "1 baked white-chocolate matcha cookie",
    "¼ tsp matcha dust",
    "3 white-chocolate chips for garnish"
  ],
  "ingredientsRaw": "1 baked white-chocolate matcha cookie; ¼ tsp matcha dust; 3 white-chocolate chips for garnish.",
  "methodSteps": [
    "Warm cookie for a few seconds if desired.",
    "Dust lightly with matcha and add white-chocolate chips while warm.",
    "Keep matcha dust subtle."
  ],
  "methodRaw": "Warm cookie for a few seconds if desired. Dust lightly with matcha and add white-chocolate chips while warm. Keep matcha dust subtle.",
  "inspiration": "A modern bakery cookie combining Japanese matcha flavor with a familiar white-chocolate base.",
  "pairWith": "Strawberry matcha latte, sencha cooler or classic matcha.",
  "nutrition": {
    "calories": 305,
    "protein": "4 g",
    "carbs": "40 g",
    "sugars": "27 g",
    "fat": "14 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 305 kcal | Protein 4 g | Carbs 40 g | Sugars 27 g | Fat 14 g"
  },
  "imageAlt": "Matcha White-Chocolate Cookie — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.matchaSesameCroissant
},
{
  "id": "10-07-almond-raspberry-financier",
  "code": "10.07",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Almond-Raspberry Financier",
  "yield": "1 financier, 45 g",
  "ingredients": [
    "1 baked almond financier",
    "1 tsp raspberry jam",
    "2 fresh raspberries",
    "¼ tsp powdered sugar"
  ],
  "ingredientsRaw": "1 baked almond financier; 1 tsp raspberry jam; 2 fresh raspberries; ¼ tsp powdered sugar.",
  "methodSteps": [
    "Warm lightly.",
    "Add a small dot of raspberry jam and two raspberries.",
    "Dust very lightly with powdered sugar.",
    "Clearly label almond and egg."
  ],
  "methodRaw": "Warm lightly. Add a small dot of raspberry jam and two raspberries. Dust very lightly with powdered sugar. Clearly label almond and egg.",
  "inspiration": "The financier is a French almond-based tea cake. Raspberry gives the buttery, nutty crumb a tart contrast.",
  "pairWith": "Espresso cortado, rose sharbat or jasmine tea.",
  "nutrition": {
    "calories": 215,
    "protein": "4 g",
    "carbs": "20 g",
    "sugars": "14 g",
    "fat": "14 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 215 kcal | Protein 4 g | Carbs 20 g | Sugars 14 g | Fat 14 g"
  },
  "imageAlt": "Almond-Raspberry Financier — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.almondRaspberryFinancier
},
{
  "id": "10-08-feta-spinach-hand-pie",
  "code": "10.08",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Feta-Spinach Hand Pie",
  "yield": "1 hand pie, 110 g",
  "ingredients": [
    "1 baked savory hand pie",
    "25 g cooked spinach filling",
    "20 g feta",
    "1 tsp olive oil",
    "pinch dill",
    "black pepper"
  ],
  "ingredientsRaw": "1 baked savory hand pie; 25 g cooked spinach filling; 20 g feta; 1 tsp olive oil; pinch dill; black pepper.",
  "methodSteps": [
    "Warm until the center is hot and the pastry is crisp.",
    "Serve with a small lemon wedge.",
    "Verify filling temperature under the approved reheating procedure."
  ],
  "methodRaw": "Warm until the center is hot and the pastry is crisp. Serve with a small lemon wedge. Verify filling temperature under the approved reheating procedure.",
  "inspiration": "Inspired by Mediterranean and Balkan spinach-and-cheese pastries, made as a portable café savory bite.",
  "pairWith": "Cucumber-mint kombucha, rosemary grapefruit spritz or unsweetened tea.",
  "nutrition": {
    "calories": 320,
    "protein": "10 g",
    "carbs": "31 g",
    "sugars": "3 g",
    "fat": "18 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 320 kcal | Protein 10 g | Carbs 31 g | Sugars 3 g | Fat 18 g"
  },
  "imageAlt": "Feta-Spinach Hand Pie — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.fetaSpinachHandPie
},
{
  "id": "10-09-tomato-mozzarella-pesto-croissant",
  "code": "10.09",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Tomato-Mozzarella Pesto Croissant",
  "yield": "1 croissant sandwich, 115 g",
  "ingredients": [
    "1 baked croissant",
    "35 g mozzarella",
    "25 g drained roasted tomato",
    "1 tsp basil pesto",
    "3 basil leaves",
    "black pepper"
  ],
  "ingredientsRaw": "1 baked croissant; 35 g mozzarella; 25 g drained roasted tomato; 1 tsp basil pesto; 3 basil leaves; black pepper.",
  "methodSteps": [
    "Slice croissant horizontally.",
    "Spread pesto thinly, add mozzarella and tomato, then warm in a suitable oven until cheese softens.",
    "Add basil after heating."
  ],
  "methodRaw": "Slice croissant horizontally. Spread pesto thinly, add mozzarella and tomato, then warm in a suitable oven until cheese softens. Add basil after heating.",
  "inspiration": "Inspired by Italian caprese flavors and the French croissant sandwich format.",
  "pairWith": "Blood-orange rosemary soda, iced latte or lemonade.",
  "nutrition": {
    "calories": 390,
    "protein": "14 g",
    "carbs": "35 g",
    "sugars": "4 g",
    "fat": "22 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 390 kcal | Protein 14 g | Carbs 35 g | Sugars 4 g | Fat 22 g"
  },
  "imageAlt": "Tomato-Mozzarella Pesto Croissant — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.butterCroissantsCrop
},
{
  "id": "10-10-dark-chocolate-sea-salt-cookie",
  "code": "10.10",
  "categoryId": "pastries-light-bites",
  "categoryNumber": 10,
  "categoryLabel": "Pastries & Light Bites",
  "accentTone": "gold",
  "name": "Dark-Chocolate Sea-Salt Cookie",
  "yield": "1 large cookie, 65 g",
  "ingredients": [
    "1 baked dark-chocolate cookie",
    "1 tsp dark chocolate drizzle",
    "3–4 flakes sea salt"
  ],
  "ingredientsRaw": "1 baked dark-chocolate cookie; 1 tsp dark chocolate drizzle; 3–4 flakes sea salt.",
  "methodSteps": [
    "Warm slightly so the center softens.",
    "Add a fine chocolate drizzle and a few flakes of salt.",
    "Avoid over-salting; the finish should sharpen the cocoa."
  ],
  "methodRaw": "Warm slightly so the center softens. Add a fine chocolate drizzle and a few flakes of salt. Avoid over-salting; the finish should sharpen the cocoa.",
  "inspiration": "Inspired by the classic sweet-salty chocolate pairing and designed as a universal coffee companion.",
  "pairWith": "Cold brew, mocha, espresso or coconut matcha.",
  "nutrition": {
    "calories": 315,
    "protein": "4 g",
    "carbs": "42 g",
    "sugars": "26 g",
    "fat": "15 g",
    "caffeine": null,
    "caffeineMg": 0,
    "summary": "Est. 315 kcal | Protein 4 g | Carbs 42 g | Sugars 26 g | Fat 15 g"
  },
  "imageAlt": "Dark-Chocolate Sea-Salt Cookie — Pastries & Light Bites signature recipe",
  "imageUrl": ZOEBREW_IMAGES.darkChocolateCookie
},
];

export const HISTORICAL_REFERENCES: readonly HistoricalReference[] = [
  {
    "title": "Coffee origins and spread",
    "source": "Cambridge World History of Food",
    "description": "Discusses the uncertain early consumption history of coffee, the Ethiopian home of Coffea arabica and the role of Yemen in developing coffee as a beverage.",
    "url": "https://www.cambridge.org/core/books/abs/cambridge-world-history-of-food/coffee/C7B6D608A7B642C62D39B3CDC0C754C5"
  },
  {
    "title": "Coffee trade history",
    "source": "UNCTAD",
    "description": "Summarizes the spread of coffee from Ethiopia to Yemen and onward through the Arabian Peninsula and beyond.",
    "url": "https://unctad.org/system/files/official-document/ditccom2018d1_en.pdf"
  },
  {
    "title": "Kombucha’s contested origins",
    "source": "Smithsonian Center for Folklife and Cultural Heritage",
    "description": "Explains why kombucha’s origin stories are conflicting and why one definitive origin should not be asserted.",
    "url": "https://folklife.si.edu/magazine/cloudy-origins-of-kombucha"
  },
  {
    "title": "Bubble tea origins",
    "source": "Taiwan Immigrants’ Global News Network",
    "description": "Describes competing Taiwanese 1980s invention claims and the drink’s evolution.",
    "url": "https://news.immigration.gov.tw/NewsSection/Detail/8dcaf253-faf4-42c8-87ef-e27eeb7ccee8?lang=EN"
  },
  {
    "title": "Bubble tea origin claim",
    "source": "Chun Shui Tang",
    "description": "Presents Chun Shui Tang’s own account of testing bubble milk tea in 1986 and launching it in 1987; treated as a source’s claim, not as an uncontested conclusion.",
    "url": "https://www.chunshuitang.com.tw/en/bubble-milk-tea/"
  },
  {
    "title": "Japanese tea history",
    "source": "Japan Ministry of Land, Infrastructure, Transport and Tourism",
    "description": "Describes tea’s introduction to Japan from China and the development of powdered matcha preparation toward the end of the twelfth century.",
    "url": "https://www.mlit.go.jp/tagengo-db/common/001565524.pdf"
  },
  {
    "title": "Matcha overview",
    "source": "Japan Matcha Association",
    "description": "Explains matcha processing and its historical development in Japan.",
    "url": "https://matcha.or.jp/en/details/"
  },
  {
    "title": "Smoothie background",
    "source": "The Food Timeline",
    "description": "Notes that there is no single agreed inventor or single recipe for smoothies and places the modern drink in twentieth-century food culture.",
    "url": "https://origin.foodtimeline.org/foodbeverages.html"
  },
  {
    "title": "Rose water in Persian culture",
    "source": "Encyclopaedia Iranica",
    "description": "Documents Persian rosewater production and its use in sherbets and sweets.",
    "url": "https://www.iranicaonline.org/articles/rose-water/"
  },
  {
    "title": "Agua de jamaica history and recipe",
    "source": "UTSA La Cocina",
    "description": "Provides historical discussion and a documented traditional preparation of hibiscus agua fresca in Mexico.",
    "url": "https://lacocina.utsa.edu/agua-de-jamaica-savoring-mexico-a-travel-cookbook-1980/"
  },
  {
    "title": "Lemonade history",
    "source": "Library of Congress",
    "description": "Discusses early citrus drinks in Egypt and later European lemonade culture.",
    "url": "https://blogs.loc.gov/families/2021/07/cooking-up-history-lemonade/"
  },
  {
    "title": "Mocktail definition and history",
    "source": "Oxford Companion to Spirits & Cocktails",
    "description": "Explains the term’s intermittent appearance from the 1910s, wider popularity in the 1970s and the longer history of non-alcoholic mixed drinks.",
    "url": "https://www.spiritsanddistilling.com/dictionary/acref-9780199311132-e-939"
  },
  {
    "title": "Croissant history",
    "source": "Institute of Culinary Education",
    "description": "Explains the Austrian kipferl connection and the development of the modern laminated croissant in France.",
    "url": "https://www.ice.edu/blog/brief-history-croissant-austrian-kipferl-layered-french-luxury"
  },
  {
    "title": "Macaron history",
    "source": "Musée de l’Art du Gâteau (MAGM)",
    "description": "Summarizes accounts of early Italian and French macaron history and the later Paris-style filled macaron.",
    "url": "https://www.magm.fr/en/about-us/the-history-of-macarons"
  }
];

export const LAUNCH_CHECKLIST: readonly string[] = [
  "Convert every recipe to weighed gram specifications and document the precise supplier SKU for each ingredient.",
  "Bench-test each drink with the exact cup, lid, ice load, machine and pickup workflow intended for the kiosk.",
  "Record preparation time, labor touchpoints, waste, yield and ingredient cost per serving.",
  "Run blind taste tests at multiple sweetness and acidity levels; approve a single master recipe.",
  "Validate all allergen declarations, cross-contact controls, caffeine disclosures and nutritional estimates.",
  "Set supplier specifications for kombucha, boba, matcha, syrups, botanical ingredients and alternative milks.",
  "Establish time/temperature controls, shelf-life limits, batch labels and cleaning validation.",
  "Test every recipe in walk-up, mobile-order and drive-through packaging conditions.",
  "Remove recipes that cannot be produced consistently and safely by the selected automation equipment.",
  "Recalculate nutrition from finalized branded ingredients before publishing menu or app information."
];

export function filterSignatureRecipes(
  recipes: readonly SignatureRecipe[],
  categoryId: RecipeCategoryId,
  searchQuery: string,
  caffeineFreeOnly = false,
): SignatureRecipe[] {
  const q = searchQuery.trim().toLowerCase();
  return recipes.filter((recipe) => {
    if (categoryId !== 'all' && recipe.categoryId !== categoryId) {
      return false;
    }
    if (caffeineFreeOnly && recipe.nutrition.caffeineMg > 0) {
      return false;
    }
    if (!q) {
      return true;
    }
    return (
      recipe.name.toLowerCase().includes(q) ||
      recipe.code.toLowerCase().includes(q) ||
      recipe.categoryLabel.toLowerCase().includes(q) ||
      recipe.ingredientsRaw.toLowerCase().includes(q) ||
      recipe.inspiration.toLowerCase().includes(q) ||
      recipe.pairWith.toLowerCase().includes(q)
    );
  });
}

export interface RecipeCategoryGroup {
  category: RecipeCategory;
  recipes: SignatureRecipe[];
}

export function groupRecipesByCategory(
  recipes: readonly SignatureRecipe[],
  categories: readonly RecipeCategory[],
): RecipeCategoryGroup[] {
  const map = new Map<string, SignatureRecipe[]>();
  for (const r of recipes) {
    const list = map.get(r.categoryId);
    if (list) {
      list.push(r);
    } else {
      map.set(r.categoryId, [r]);
    }
  }
  const groups: RecipeCategoryGroup[] = [];
  for (const category of categories) {
    const items = map.get(category.id);
    if (items && items.length > 0) {
      groups.push({category, recipes: items});
    }
  }
  return groups;
}

export function getAdjacentRecipe(
  recipes: readonly SignatureRecipe[],
  currentId: string,
  direction: 'prev' | 'next',
): SignatureRecipe | null {
  const index = recipes.findIndex((r) => r.id === currentId);
  if (index === -1) {
    return null;
  }
  const target = direction === 'next' ? index + 1 : index - 1;
  return recipes[target] ?? null;
}

export function getRecipeCategoryById(
  categoryId: Exclude<RecipeCategoryId, 'all'>,
): RecipeCategory | undefined {
  return RECIPE_CATEGORIES.find((c) => c.id === categoryId);
}
