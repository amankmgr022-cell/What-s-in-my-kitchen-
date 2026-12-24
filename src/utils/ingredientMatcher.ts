import type { IngredientItem, MatchResult, Recipe, SortOption, SubstitutedMatch } from '../types/recipe';

// Normalizes ONLY genuinely identical ingredients (plurals, spelling variants, exact regional synonyms).
// Distinct varieties or forms (e.g., cumin seeds vs cumin powder vs roasted cumin,
// coriander leaves vs seeds vs powder, ginger vs ginger powder, garlic vs garlic powder,
// fennel seeds vs fennel powder, cheddar vs mozzarella, red vs yellow lentil vs toor dal vs moong dal)
// are kept strictly separate and linked only via SUBSTITUTION_MAP when appropriate.

const EXACT_ALIASES: Record<string, string> = {
  // Plurals & spelling variants — Vegetables
  tomatoes: 'tomato',
  'ripe tomato': 'tomato',
  'cherry tomatoes': 'cherry tomato',
  'sun-dried tomatoes': 'sun-dried tomato',
  'sun dried tomatoes': 'sun-dried tomato',
  potatoes: 'potato',
  'baby potatoes': 'baby potato',
  'new potato': 'baby potato',
  'sweet potatoes': 'sweet potato',
  onions: 'onion',
  'red onions': 'red onion',
  'yellow onions': 'yellow onion',
  'white onions': 'white onion',
  'pearl onions': 'pearl onion',
  shallots: 'shallot',
  leeks: 'leek',
  beets: 'beet',
  beetroot: 'beet',
  beetroots: 'beet',
  radishes: 'radish',
  'artichoke hearts': 'artichoke heart',
  'mixed vegetables': 'mixed vegetable',
  'collard greens': 'collard green',
  'romaine': 'romaine lettuce',
  rocket: 'arugula',
  mushrooms: 'mushroom',
  carrots: 'carrot',
  'green peas': 'green pea',
  peas: 'green pea',
  'snap peas': 'snap pea',
  'sugar snap peas': 'snap pea',
  'green beans': 'green bean',
  'french beans': 'green bean',
  'bean sprouts': 'bean sprout',
  cucumbers: 'cucumber',
  chillies: 'chili',
  chilies: 'chili',
  chilli: 'chili',
  'green chilli': 'green chili',
  'green chillies': 'green chili',
  'green chilies': 'green chili',
  'red chilli': 'red chili',
  'red chillies': 'red chili',
  'red chilies': 'red chili',
  'dried red chilies': 'dried red chili',
  'dried red chillies': 'dried red chili',
  'jalapeno': 'jalapeno pepper',
  'jalapenos': 'jalapeno pepper',
  'jalapeno peppers': 'jalapeno pepper',
  'poblano': 'poblano pepper',
  'poblanos': 'poblano pepper',
  'poblano peppers': 'poblano pepper',
  capsicum: 'bell pepper',
  capsicums: 'bell pepper',
  'bell peppers': 'bell pepper',
  'green capsicum': 'green bell pepper',
  'red capsicum': 'red bell pepper',
  'roasted red peppers': 'roasted red pepper',
  'sweet corn': 'corn',
  'corn kernels': 'corn',
  tomatillos: 'tomatillo',
  scallions: 'green onion',
  scallion: 'green onion',
  'spring onion': 'green onion',
  'spring onions': 'green onion',
  'green onions': 'green onion',
  aubergine: 'eggplant',
  aubergines: 'eggplant',
  brinjal: 'eggplant',
  eggplants: 'eggplant',
  courgette: 'zucchini',
  courgettes: 'zucchini',
  zucchinis: 'zucchini',
  bhindi: 'okra',
  'ladies finger': 'okra',
  'lady s finger': 'okra',
  palak: 'spinach',
  'baby spinach': 'spinach',
  'pak choi': 'bok choy',
  gobhi: 'cauliflower',
  cremini: 'mushroom',
  baingan: 'eggplant',
  matar: 'green pea',
  olives: 'olive',
  'black olives': 'olive',
  'green olives': 'olive',
  capers: 'caper',
  'pumpkin puree': 'pumpkin puree',
  'canned pumpkin': 'pumpkin puree',

  // Fruits
  lemons: 'lemon',
  limes: 'lime',
  avocados: 'avocado',
  bananas: 'banana',
  apples: 'apple',
  pears: 'pear',
  peaches: 'peach',
  figs: 'fig',
  dates: 'date',
  'medjool dates': 'date',
  grapes: 'grape',
  raisins: 'raisin',
  sultanas: 'raisin',
  'dried apricots': 'dried apricot',
  mangoes: 'mango',
  mangos: 'mango',
  pineapples: 'pineapple',
  oranges: 'orange',
  strawberries: 'strawberry',
  blueberries: 'blueberry',
  raspberries: 'raspberry',
  'mixed berries': 'mixed berry',
  'frozen mixed berries': 'frozen mixed berry',
  plantains: 'plantain',
  'pickled plums': 'pickled plum',
  'pomegranate seeds': 'pomegranate seed',
  'pomegranate arils': 'pomegranate seed',
  umeboshi: 'pickled plum',

  // Dairy, eggs & tofu (distinct varieties strictly separated)
  eggs: 'egg',
  'egg whites': 'egg white',
  'egg yolks': 'egg yolk',
  curd: 'yogurt',
  dahi: 'yogurt',
  'plain yogurt': 'yogurt',
  'greek yogurt': 'greek yogurt',
  'hung curd': 'greek yogurt',
  'cheddar cheese': 'cheddar',
  'sharp cheddar': 'cheddar',
  'mozzarella cheese': 'mozzarella',
  'fresh mozzarella': 'mozzarella',
  'parmesan cheese': 'parmesan',
  parmigiano: 'parmesan',
  feta: 'feta cheese',
  'gruyere cheese': 'gruyere',
  'brie cheese': 'brie',
  'monterey jack': 'cheese',
  'swiss': 'swiss cheese',
  'fresh cream': 'cream',
  'whipping cream': 'heavy cream',
  'heavy whipping cream': 'heavy cream',
  'sweetened condensed milk': 'condensed milk',
  'extra-firm tofu': 'firm tofu',
  'soft tofu': 'silken tofu',
  'unsalted butter': 'butter',
  'salted butter': 'butter',

  // Meat, poultry & seafood
  'boneless chicken breast': 'chicken breast',
  'boneless chicken thigh': 'chicken thigh',
  'smoked turkey': 'turkey',
  'lamb stew meat': 'lamb',
  'pork butt': 'pork shoulder',
  'pork loin': 'pork',
  'white fish': 'fish',
  'cod fillet': 'cod',
  prawns: 'shrimp',
  prawn: 'shrimp',
  shrimps: 'shrimp',
  clams: 'clam',
  mussels: 'mussel',
  bratwurst: 'sausage',
  chorizo: 'sausage',
  'sausage links': 'sausage',

  // Aromatics, spices & herbs (distinct forms NEVER merged)
  'garlic cloves': 'garlic',
  'garlic paste': 'garlic',
  'ginger root': 'ginger',
  'fresh ginger': 'ginger',
  'ginger paste': 'ginger',
  'ground ginger': 'ginger powder',
  'cumin seeds': 'cumin seed',
  'whole cumin': 'cumin seed',
  jeera: 'cumin seed',
  'cumin powder': 'cumin powder',
  'ground cumin': 'cumin powder',
  'roasted cumin': 'roasted cumin',
  'roasted cumin powder': 'roasted cumin',
  'bhuna jeera': 'roasted cumin',
  coriander: 'cilantro',
  'coriander leaves': 'cilantro',
  'fresh coriander': 'cilantro',
  'cilantro leaves': 'cilantro',
  dhaniya: 'cilantro',
  'coriander seeds': 'coriander seed',
  'coriander powder': 'coriander powder',
  'ground coriander': 'coriander powder',
  'turmeric powder': 'turmeric',
  'ground turmeric': 'turmeric',
  haldi: 'turmeric',
  'chili flakes': 'chili flake',
  'red pepper flakes': 'chili flake',
  'kashmiri chili': 'kashmiri chili powder',
  'kashmiri red chili powder': 'kashmiri chili powder',
  'paprika powder': 'paprika',
  'ground nutmeg': 'nutmeg',
  'ground cinnamon': 'cinnamon',
  'cinnamon powder': 'cinnamon',
  'cinnamon sticks': 'cinnamon stick',
  'cardamom pods': 'cardamom',
  'green cardamom': 'cardamom',
  cloves: 'clove',
  'whole cloves': 'clove',
  'ground cloves': 'clove',
  'mustard seeds': 'mustard seed',
  'caraway seeds': 'caraway seed',
  'carom seeds': 'carom seed',
  ajwain: 'carom seed',
  'nigella seeds': 'nigella seed',
  kalonji: 'nigella seed',
  'fennel seeds': 'fennel seed',
  'fennel powder': 'fennel powder',
  'ground fennel': 'fennel powder',
  'fenugreek seeds': 'fenugreek seed',
  'methi seeds': 'fenugreek seed',
  'fenugreek leaves': 'fenugreek leaf',
  'kasuri methi': 'fenugreek leaf',
  'curry leaves': 'curry leaf',
  'bay leaves': 'bay leaf',
  'sage leaves': 'sage leaf',
  sage: 'sage leaf',
  'lemon grass': 'lemongrass',
  'lal mirch': 'red chili powder',
  'korean chili flakes': 'gochugaru',
  saunf: 'fennel seed',
  'mint leaves': 'mint',
  'fresh mint': 'mint',
  'basil leaves': 'basil',
  'fresh basil': 'basil',
  'parsley leaves': 'parsley',
  'fresh parsley': 'parsley',
  'fresh thyme': 'thyme',
  'fresh rosemary': 'rosemary',
  'fresh dill': 'dill',
  'fresh oregano': 'oregano',
  'dried oregano': 'oregano',
  'chives': 'chive',
  'black peppercorns': 'black pepper',
  'cracked black pepper': 'black pepper',
  'ground black pepper': 'black pepper',
  'white pepper powder': 'white pepper',
  'ground allspice': 'allspice',

  // Pulses & legumes (distinct varieties kept separate)
  'garbanzo beans': 'chickpea',
  'garbanzo bean': 'chickpea',
  chickpeas: 'chickpea',
  chana: 'chickpea',
  'kabuli chana': 'chickpea',
  'black beans': 'black bean',
  'kidney beans': 'kidney bean',
  rajma: 'kidney bean',
  'pinto beans': 'pinto bean',
  'cannellini beans': 'cannellini bean',
  'white beans': 'cannellini bean',
  'fava beans': 'fava bean',
  'butter beans': 'butter bean',
  'lima beans': 'butter bean',
  'refried beans': 'refried bean',
  'baked beans': 'baked bean',
  lentils: 'lentil',
  'red lentils': 'red lentil',
  'masoor dal': 'red lentil',
  'yellow lentils': 'yellow lentil',
  'toor dal': 'toor dal',
  'pigeon peas': 'toor dal',
  'yellow moong dal': 'yellow moong dal',
  'moong dal': 'yellow moong dal',
  'chana dal': 'chana dal',
  'urad dal': 'urad dal',
  'brown lentils': 'brown lentil',
  'black lentils': 'black lentil',
  'whole urad': 'black lentil',
  'black gram': 'black lentil',
  'green lentils': 'green lentil',
  'french green lentils': 'french green lentil',
  'puy lentil': 'french green lentil',
  anko: 'red bean paste',
  'yellow split peas': 'yellow split pea',

  // Grains, pastas, noodles, breads & flours
  oats: 'oat',
  'rolled oats': 'oat',
  tortillas: 'tortilla',
  'flour tortillas': 'flour tortilla',
  'corn tortillas': 'corn tortilla',
  'tortilla chips': 'tortilla chip',
  'pita bread': 'pita',
  'bread slices': 'bread',
  'burger buns': 'burger bun',
  'dinner rolls': 'dinner roll',
  pav: 'dinner roll',
  breadcrumbs: 'breadcrumb',
  'bread crumbs': 'breadcrumb',
  panko: 'breadcrumb',
  'panko breadcrumbs': 'breadcrumb',
  croutons: 'crouton',
  'basmati rice': 'basmati rice',
  'arborio rice': 'arborio rice',
  'sticky rice': 'sticky rice',
  'glutinous rice': 'sticky rice',
  'white rice': 'rice',
  'cooked rice': 'rice',
  'long grain rice': 'long-grain rice',
  'short grain rice': 'short-grain rice',
  'rice cakes': 'rice cake',
  tteok: 'rice cake',
  'rice noodles': 'rice noodle',
  'rice vermicelli': 'rice noodle',
  'wide rice noodles': 'wide rice noodle',
  'hakka noodles': 'hakka noodle',
  'ramen noodles': 'ramen noodle',
  'egg noodles': 'egg noodle',
  'wheat noodles': 'wheat noodle',
  'soba noodles': 'soba noodle',
  'udon noodles': 'udon noodle',
  'glass noodles': 'glass noodle',
  'cellophane noodles': 'glass noodle',
  'sweet potato noodles': 'glass noodle',
  noodles: 'noodle',
  'lasagna sheets': 'lasagna sheet',
  gnocchi: 'potato gnocchi',
  'macaroni': 'elbow macaroni',
  'nori sheets': 'nori sheet',
  nori: 'nori sheet',
  'dumpling wrappers': 'dumpling wrapper',
  'gyoza wrappers': 'dumpling wrapper',
  'spring roll wrappers': 'spring roll wrapper',
  'rice paper wrappers': 'rice paper wrapper',
  'rice paper': 'rice paper wrapper',
  'all purpose flour': 'all-purpose flour',
  'plain flour': 'all-purpose flour',
  maida: 'all-purpose flour',
  atta: 'whole wheat flour',
  'wholemeal flour': 'whole wheat flour',
  'gram flour': 'gram flour',
  besan: 'gram flour',
  'chickpea flour': 'gram flour',
  semolina: 'semolina',
  rava: 'semolina',
  sooji: 'semolina',
  'flattened rice': 'flattened rice',
  poha: 'flattened rice',
  'puffed rice': 'puffed rice',
  murmura: 'puffed rice',
  cornflour: 'cornstarch',
  polenta: 'cornmeal',
  masa: 'masa harina',

  // Nuts, seeds & coconut
  almonds: 'almond',
  'slivered almonds': 'almond',
  'sliced almonds': 'almond',
  cashews: 'cashew',
  peanuts: 'peanut',
  'roasted peanuts': 'roasted peanut',
  walnuts: 'walnut',
  pecans: 'pecan',
  pistachios: 'pistachio',
  'pine nuts': 'pine nut',
  'sesame seeds': 'sesame seed',
  'chia seeds': 'chia seed',
  'pumpkin seeds': 'pumpkin seed',
  pepitas: 'pumpkin seed',
  'coconut flakes': 'coconut flake',
  'shredded coconut': 'coconut flake',
  'desiccated coconut': 'coconut flake',

  // Oils, sauces & condiments
  oil: 'cooking oil',
  'vegetable oil': 'cooking oil',
  'extra virgin olive oil': 'olive oil',
  'soya sauce': 'soy sauce',
  'toasted sesame oil': 'sesame oil',
  'tomato puree': 'tomato sauce',
  'marinara sauce': 'tomato sauce',
  'marinara': 'tomato sauce',
  pesto: 'basil pesto',
  acv: 'apple cider vinegar',
  'distilled white vinegar': 'white vinegar',
  'sambal oelek': 'chili paste',
  'thai red curry paste': 'red curry paste',
  'thai green curry paste': 'green curry paste',
  'thai sweet chili sauce': 'sweet chili sauce',

  // Baking ingredients
  'chocolate chips': 'chocolate chip',
  'chocolate sprinkles': 'chocolate sprinkle',
  'graham crackers': 'graham cracker',
  ladyfingers: 'ladyfinger',
  savoiardi: 'ladyfinger',
  phyllo: 'phyllo dough',
  'filo dough': 'phyllo dough',
  'filo pastry': 'phyllo dough',
  'icing sugar': 'powdered sugar',
  'confectioners sugar': 'powdered sugar',
  gur: 'jaggery',
  'bicarbonate of soda': 'baking soda',
  'instant yeast': 'active dry yeast',
  'dry yeast': 'active dry yeast',
  'white sugar': 'sugar',
  'granulated sugar': 'sugar',
  'cane sugar': 'sugar',
  'dark brown sugar': 'brown sugar',
  'light brown sugar': 'brown sugar',
  'bittersweet chocolate': 'dark chocolate',
  'table salt': 'salt',
  'kosher salt': 'salt',
  'flaky sea salt': 'sea salt',
  'tapioca pearls': 'tapioca pearl',
  'tapioca starch': 'tapioca flour',
  'pure vanilla extract': 'vanilla extract',
  'pure maple syrup': 'maple syrup',
  'pomegranate molasses': 'pomegranate molasses',
  molasses: 'molasses',

  // Beverages & pantry
  'warm water': 'water',
  'cold water': 'water',
  'hot water': 'water',
  'ice cubes': 'ice cube',
  ice: 'ice cube',
  'club soda': 'sparkling water',
  'soda water': 'sparkling water',
  'black tea leaves': 'black tea leaf',
  'black tea': 'black tea leaf',
  'green tea leaves': 'green tea leaf',
  'green tea': 'green tea leaf',
  matcha: 'matcha powder',
  'espresso beans': 'espresso bean',
  'hibiscus petals': 'dried hibiscus',
};

const NON_STRIPPABLE = new Set([
  'couscous',
  'hummus',
  'asparagus',
  'citrus',
  'basil',
  'lentil',
  'cheese',
  'oil',
  'rice',
  'sauce',
  'paste',
  'lemongrass',
  'molasses',
  'pomegranate molasses',
  'allspice',
  'chives',
  'dill',
]);

// Non-identical ingredients that can reasonably substitute for one another in home cooking.
// Shown separately from exact matches and never inflate matchPercentage to 100%.
const SUBSTITUTION_MAP: Record<string, string[]> = {
  'red onion': ['yellow onion', 'white onion', 'onion'],
  'yellow onion': ['white onion', 'red onion', 'onion'],
  'white onion': ['yellow onion', 'red onion', 'onion'],
  onion: ['yellow onion', 'red onion', 'white onion'],
  'red lentil': ['yellow lentil', 'brown lentil', 'lentil'],
  'yellow lentil': ['red lentil', 'toor dal', 'yellow moong dal', 'lentil'],
  'toor dal': ['yellow lentil', 'yellow moong dal'],
  'yellow moong dal': ['yellow lentil', 'toor dal'],
  lentil: ['red lentil', 'yellow lentil', 'brown lentil', 'french green lentil'],
  'french green lentil': ['brown lentil', 'lentil'],
  'brown lentil': ['french green lentil', 'lentil'],
  cheddar: ['mozzarella', 'cheese'],
  mozzarella: ['cheddar', 'cheese'],
  parmesan: ['cheddar', 'cheese'],
  cheese: ['cheddar', 'mozzarella', 'parmesan', 'gruyere'],
  'green bell pepper': ['red bell pepper', 'bell pepper'],
  'red bell pepper': ['green bell pepper', 'bell pepper'],
  'bell pepper': ['green bell pepper', 'red bell pepper'],
  'green chili': ['red chili', 'chili'],
  'red chili': ['green chili', 'chili'],
  chili: ['green chili', 'red chili', 'chili flake'],
  'cumin seed': ['cumin powder', 'cumin'],
  'cumin powder': ['cumin seed', 'cumin'],
  cumin: ['cumin seed', 'cumin powder'],
  'coriander seed': ['coriander powder'],
  'coriander powder': ['coriander seed'],
  'fennel seed': ['fennel powder'],
  'fennel powder': ['fennel seed'],
  cinnamon: ['cinnamon stick'],
  'cinnamon stick': ['cinnamon'],
  mint: ['dried mint'],
  'dried mint': ['mint'],
  paprika: ['sweet paprika', 'smoked paprika'],
  'sweet paprika': ['paprika'],
  salt: ['sea salt'],
  'sea salt': ['salt'],
  yogurt: ['greek yogurt'],
  'greek yogurt': ['yogurt'],
  cream: ['heavy cream'],
  'heavy cream': ['cream'],
  butter: ['ghee'],
  ghee: ['butter'],
  lemon: ['lime'],
  lime: ['lemon'],
  'basmati rice': ['rice', 'long-grain rice'],
  'arborio rice': ['rice', 'short-grain rice'],
  'long-grain rice': ['rice', 'basmati rice'],
  'short-grain rice': ['rice', 'arborio rice'],
  rice: ['basmati rice', 'long-grain rice', 'short-grain rice', 'arborio rice'],
  spaghetti: ['penne', 'fettuccine', 'pasta'],
  penne: ['spaghetti', 'elbow macaroni', 'ziti pasta', 'pasta'],
  'elbow macaroni': ['penne', 'ditalini pasta', 'pasta'],
  pasta: ['spaghetti', 'penne', 'elbow macaroni', 'fettuccine', 'ziti pasta'],
  'rice noodle': ['wide rice noodle', 'hakka noodle', 'ramen noodle', 'noodle'],
  'hakka noodle': ['ramen noodle', 'egg noodle', 'noodle'],
  'ramen noodle': ['hakka noodle', 'egg noodle', 'noodle'],
  noodle: ['rice noodle', 'hakka noodle', 'ramen noodle', 'egg noodle'],
  'all-purpose flour': ['whole wheat flour', 'flour'],
  'whole wheat flour': ['all-purpose flour', 'flour'],
  flour: ['all-purpose flour', 'whole wheat flour'],
  'chicken breast': ['chicken thigh', 'chicken'],
  'chicken thigh': ['chicken breast', 'chicken'],
  chicken: ['chicken breast', 'chicken thigh'],
  'ground beef': ['beef'],
  beef: ['ground beef'],
  'ground lamb': ['lamb'],
  lamb: ['ground lamb'],
  'ground pork': ['pork'],
  pork: ['pork shoulder', 'ground pork'],
  'pork shoulder': ['pork'],
  'firm tofu': ['tofu'],
  tofu: ['firm tofu'],
  'olive oil': ['cooking oil'],
  'cooking oil': ['olive oil'],
  honey: ['maple syrup', 'sugar'],
  'maple syrup': ['honey'],
  sugar: ['brown sugar', 'honey'],
  'brown sugar': ['sugar', 'jaggery'],
  'pine nut': ['walnut', 'cashew'],
  'peanut butter': ['peanut'],
  peanut: ['roasted peanut', 'peanut butter'],
  'roasted peanut': ['peanut'],
};

export function normalizeIngredient(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '';
  if (EXACT_ALIASES[cleaned]) return EXACT_ALIASES[cleaned];
  if (NON_STRIPPABLE.has(cleaned)) return cleaned;

  if (
    cleaned.length > 3 &&
    cleaned.endsWith('s') &&
    !cleaned.endsWith('ss') &&
    !cleaned.endsWith('us') &&
    !cleaned.endsWith('is')
  ) {
    const singular = cleaned.slice(0, -1);
    return EXACT_ALIASES[singular] || singular;
  }

  return cleaned;
}

export function getSubstitutesFor(canonicalIngredient: string): string[] {
  return SUBSTITUTION_MAP[canonicalIngredient] || [];
}

export function formatIngredientDisplay(raw: string): string {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((w) => (w.length ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : ''))
    .join(' ');
}

export function isValidIngredientInput(raw: string): boolean {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  return trimmed.length >= 2 && trimmed.length <= 40 && /[a-zA-Z]{2,}/.test(trimmed);
}

/**
 * Evaluates a recipe against selected user ingredients.
 * - Match percentage uses EXACT essential matches only.
 * - Compatible substitutions are tracked separately and never inflate matchPercentage to 100%.
 * - Optional ingredients never reduce matchPercentage.
 */
export function evaluateRecipeMatch(recipe: Recipe, selectedIngredients: string[]): MatchResult {
  const userNormMap = new Map<string, string>();
  for (const raw of selectedIngredients || []) {
    const norm = normalizeIngredient(raw);
    if (norm && !userNormMap.has(norm)) userNormMap.set(norm, raw);
  }

  const essentialIngredients = (recipe.ingredients || []).filter((i) => i.essential);
  const optionalIngredients = (recipe.ingredients || []).filter((i) => !i.essential);

  const availableEssential: IngredientItem[] = [];
  const substitutedEssential: SubstitutedMatch[] = [];
  const missingEssential: IngredientItem[] = [];

  for (const ing of essentialIngredients) {
    const norm = normalizeIngredient(ing.name);
    if (userNormMap.has(norm)) {
      availableEssential.push(ing);
    } else {
      const subNorm = getSubstitutesFor(norm).find((c) => userNormMap.has(c));
      if (subNorm) {
        substitutedEssential.push({ ingredient: ing, substitutedWith: userNormMap.get(subNorm)! });
      } else {
        missingEssential.push(ing);
      }
    }
  }

  const availableOptional: IngredientItem[] = [];
  const substitutedOptional: SubstitutedMatch[] = [];
  const missingOptional: IngredientItem[] = [];

  for (const ing of optionalIngredients) {
    const norm = normalizeIngredient(ing.name);
    if (userNormMap.has(norm)) {
      availableOptional.push(ing);
    } else {
      const subNorm = getSubstitutesFor(norm).find((c) => userNormMap.has(c));
      if (subNorm) {
        substitutedOptional.push({ ingredient: ing, substitutedWith: userNormMap.get(subNorm)! });
      } else {
        missingOptional.push(ing);
      }
    }
  }

  const totalEssential = essentialIngredients.length;
  let matchPercentage = 0;
  let flexiblePercentage = 0;

  if (totalEssential > 0 && userNormMap.size > 0) {
    matchPercentage =
      availableEssential.length === totalEssential
        ? 100
        : Math.min(99, Math.round((availableEssential.length / totalEssential) * 100));

    const covered = availableEssential.length + substitutedEssential.length;
    flexiblePercentage =
      availableEssential.length === totalEssential
        ? 100
        : Math.min(99, Math.round((covered / totalEssential) * 100));
  }

  let matchGroup: MatchResult['matchGroup'] = 'below-50';
  let matchLabel = 'Needs More Ingredients';
  if (matchPercentage === 100) {
    matchGroup = 'ready';
    matchLabel = 'Ready to Cook';
  } else if (matchPercentage >= 80) {
    matchGroup = 'almost';
    matchLabel = 'Almost Ready';
  } else if (matchPercentage >= 50) {
    matchGroup = 'partial';
    matchLabel = 'Some Ingredients Missing';
  }

  return {
    recipe,
    matchPercentage,
    flexiblePercentage,
    matchGroup,
    matchLabel,
    totalEssential,
    availableEssential,
    substitutedEssential,
    missingEssential,
    availableOptional,
    substitutedOptional,
    missingOptional,
  };
}

const DIFFICULTY_RANK: Record<string, number> = { Easy: 1, Medium: 2, Hard: 3 };

export function sortEvaluatedRecipes(items: MatchResult[], sortBy: SortOption = 'best-match'): MatchResult[] {
  const copy = [...items];
  copy.sort((a, b) => {
    if (sortBy === 'fastest') {
      if (a.recipe.totalTime !== b.recipe.totalTime) return a.recipe.totalTime - b.recipe.totalTime;
      if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
      return a.missingEssential.length - b.missingEssential.length;
    }
    if (sortBy === 'easiest') {
      const rA = DIFFICULTY_RANK[a.recipe.difficulty] || 2;
      const rB = DIFFICULTY_RANK[b.recipe.difficulty] || 2;
      if (rA !== rB) return rA - rB;
      if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
      return a.recipe.totalTime - b.recipe.totalTime;
    }
    if (b.matchPercentage !== a.matchPercentage) return b.matchPercentage - a.matchPercentage;
    if (a.missingEssential.length !== b.missingEssential.length) {
      return a.missingEssential.length - b.missingEssential.length;
    }
    return a.recipe.totalTime - b.recipe.totalTime;
  });
  return copy;
}

export function scaleQuantity(quantity: number, baseServings: number, targetServings: number): string {
  if (typeof quantity !== 'number' || Number.isNaN(quantity)) return String(quantity ?? '');
  if (!baseServings || baseServings <= 0) return formatNumber(quantity);
  return formatNumber((quantity * targetServings) / baseServings);
}

function formatNumber(num: number): string {
  if (num <= 0) return '0';
  const rounded = Math.round(num * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const fractions: Array<[number, string]> = [
    [0.25, '¼'],
    [0.33, '⅓'],
    [0.5, '½'],
    [0.67, '⅔'],
    [0.75, '¾'],
  ];
  for (const [val, symbol] of fractions) {
    if (Math.abs(frac - val) < 0.06) return whole > 0 ? `${whole} ${symbol}` : symbol;
  }
  if (Math.abs(frac) < 0.05) return String(whole);
  if (Math.abs(frac - 1) < 0.05) return String(whole + 1);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
