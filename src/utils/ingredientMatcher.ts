import type { IngredientItem, MatchResult, Recipe, SortOption, SubstitutedMatch } from '../types/recipe';

// Normalizes ONLY genuinely identical ingredients (plurals, spelling variants, exact regional synonyms).
// Distinct varieties (e.g., red vs yellow onion, cheddar vs mozzarella, red vs yellow lentil,
// coriander leaves vs seeds vs powder) are kept strictly separate and handled via SUBSTITUTION_MAP.

const EXACT_ALIASES: Record<string, string> = {
  // Plurals & spelling variants
  tomatoes: 'tomato',
  potatoes: 'potato',
  'sweet potatoes': 'sweet potato',
  onions: 'onion',
  'red onions': 'red onion',
  'yellow onions': 'yellow onion',
  'white onions': 'white onion',
  eggs: 'egg',
  chillies: 'chili',
  chilies: 'chili',
  chilli: 'chili',
  'green chilli': 'green chili',
  'green chillies': 'green chili',
  'green chilies': 'green chili',
  'red chilli': 'red chili',
  'red chillies': 'red chili',
  'red chilies': 'red chili',
  'chili flakes': 'chili flake',
  'red pepper flakes': 'chili flake',
  capsicum: 'bell pepper',
  capsicums: 'bell pepper',
  'bell peppers': 'bell pepper',
  'green capsicum': 'green bell pepper',
  'red capsicum': 'red bell pepper',

  // Coriander leaves vs seeds vs ground powder kept strictly distinct
  coriander: 'cilantro',
  'coriander leaves': 'cilantro',
  'fresh coriander': 'cilantro',
  'cilantro leaves': 'cilantro',
  'coriander seeds': 'coriander seed',
  'coriander powder': 'coriander powder',
  'ground coriander': 'coriander powder',

  // Dairy & cheese varieties kept strictly distinct
  curd: 'yogurt',
  dahi: 'yogurt',
  'plain yogurt': 'yogurt',
  'greek yogurt': 'greek yogurt',
  'cheddar cheese': 'cheddar',
  'mozzarella cheese': 'mozzarella',
  'fresh mozzarella': 'mozzarella',
  'parmesan cheese': 'parmesan',
  parmigiano: 'parmesan',
  feta: 'feta cheese',

  // Exact regional produce synonyms
  scallions: 'green onion',
  scallion: 'green onion',
  'spring onion': 'green onion',
  'spring onions': 'green onion',
  'green onions': 'green onion',
  prawns: 'shrimp',
  prawn: 'shrimp',
  shrimps: 'shrimp',
  aubergine: 'eggplant',
  aubergines: 'eggplant',
  brinjal: 'eggplant',
  eggplants: 'eggplant',
  courgette: 'zucchini',
  courgettes: 'zucchini',
  zucchinis: 'zucchini',
  bhindi: 'okra',
  palak: 'spinach',
  'garbanzo beans': 'chickpea',
  'garbanzo bean': 'chickpea',
  chickpeas: 'chickpea',
  chana: 'chickpea',
  'black beans': 'black bean',
  'kidney beans': 'kidney bean',
  rajma: 'kidney bean',

  // Lentil varieties kept strictly distinct
  lentils: 'lentil',
  'red lentils': 'red lentil',
  'masoor dal': 'red lentil',
  'yellow lentils': 'yellow lentil',
  'toor dal': 'yellow lentil',
  'moong dal': 'yellow lentil',
  'green lentils': 'green lentil',
  'brown lentils': 'brown lentil',

  // Produce
  mushrooms: 'mushroom',
  carrots: 'carrot',
  'green peas': 'green pea',
  peas: 'green pea',
  cucumbers: 'cucumber',
  avocados: 'avocado',
  lemons: 'lemon',
  limes: 'lime',
  bananas: 'banana',
  apples: 'apple',
  mangoes: 'mango',
  mangos: 'mango',
  pineapples: 'pineapple',
  oranges: 'orange',
  strawberries: 'strawberry',
  blueberries: 'blueberry',
  olives: 'olive',
  'black olives': 'olive',

  // Aromatics & spices
  'garlic cloves': 'garlic',
  'ginger root': 'ginger',
  'fresh ginger': 'ginger',
  'cumin seeds': 'cumin',
  'cumin powder': 'cumin',
  jeera: 'cumin',
  'turmeric powder': 'turmeric',
  haldi: 'turmeric',
  'red chili powder': 'chili powder',
  'paprika powder': 'paprika',
  'mustard seeds': 'mustard seed',
  'curry leaves': 'curry leaf',
  'bay leaves': 'bay leaf',
  'mint leaves': 'mint',
  'basil leaves': 'basil',
  'fresh basil': 'basil',
  'parsley leaves': 'parsley',
  'cardamom pods': 'cardamom',
  cloves: 'clove',

  // Grains, pastas, flours kept distinct by variety/form
  oats: 'oat',
  'rolled oats': 'oat',
  tortillas: 'tortilla',
  'pita bread': 'pita',
  'bread slices': 'bread',
  'burger buns': 'burger bun',
  breadcrumbs: 'breadcrumb',
  'bread crumbs': 'breadcrumb',
  'basmati rice': 'basmati rice',
  'arborio rice': 'arborio rice',
  'white rice': 'rice',
  'cooked rice': 'rice',
  'rice noodles': 'rice noodle',
  'hakka noodles': 'hakka noodle',
  'ramen noodles': 'ramen noodle',
  noodles: 'noodle',
  'all purpose flour': 'all-purpose flour',
  maida: 'all-purpose flour',
  atta: 'whole wheat flour',
  cornflour: 'cornstarch',

  // Nuts, seeds & condiments
  almonds: 'almond',
  cashews: 'cashew',
  peanuts: 'peanut',
  walnuts: 'walnut',
  'pine nuts': 'pine nut',
  'sesame seeds': 'sesame seed',
  'chia seeds': 'chia seed',
  'soya sauce': 'soy sauce',
  'tomato puree': 'tomato sauce',
  'heavy cream': 'cream',
  'fresh cream': 'cream',
  'vegetable oil': 'cooking oil',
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
]);

// Non-identical ingredients that can substitute for one another in cooking
const SUBSTITUTION_MAP: Record<string, string[]> = {
  'red onion': ['yellow onion', 'white onion', 'onion'],
  'yellow onion': ['white onion', 'red onion', 'onion'],
  'white onion': ['yellow onion', 'red onion', 'onion'],
  onion: ['yellow onion', 'red onion', 'white onion'],
  'red lentil': ['yellow lentil', 'brown lentil', 'lentil'],
  'yellow lentil': ['red lentil', 'green lentil', 'lentil'],
  lentil: ['red lentil', 'yellow lentil', 'green lentil', 'brown lentil'],
  cheddar: ['mozzarella', 'cheese'],
  mozzarella: ['cheddar', 'cheese'],
  parmesan: ['cheddar', 'cheese'],
  cheese: ['cheddar', 'mozzarella', 'parmesan'],
  'green bell pepper': ['red bell pepper', 'bell pepper'],
  'red bell pepper': ['green bell pepper', 'bell pepper'],
  'bell pepper': ['green bell pepper', 'red bell pepper'],
  'green chili': ['red chili', 'chili'],
  'red chili': ['green chili', 'chili'],
  chili: ['green chili', 'red chili', 'chili flake'],
  'coriander seed': ['coriander powder'],
  'coriander powder': ['coriander seed'],
  yogurt: ['greek yogurt'],
  'greek yogurt': ['yogurt'],
  butter: ['ghee'],
  ghee: ['butter'],
  lemon: ['lime'],
  lime: ['lemon'],
  'basmati rice': ['rice'],
  'arborio rice': ['rice'],
  rice: ['basmati rice', 'arborio rice'],
  spaghetti: ['penne', 'pasta'],
  penne: ['spaghetti', 'elbow macaroni', 'pasta'],
  'elbow macaroni': ['penne', 'pasta'],
  pasta: ['spaghetti', 'penne', 'elbow macaroni'],
  'rice noodle': ['hakka noodle', 'ramen noodle', 'noodle'],
  'hakka noodle': ['ramen noodle', 'noodle'],
  'ramen noodle': ['hakka noodle', 'noodle'],
  noodle: ['rice noodle', 'hakka noodle', 'ramen noodle'],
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
  'olive oil': ['cooking oil'],
  'cooking oil': ['olive oil'],
  honey: ['maple syrup', 'sugar'],
  'maple syrup': ['honey'],
  sugar: ['brown sugar', 'honey'],
  'pine nut': ['walnut', 'cashew'],
  'peanut butter': ['peanut'],
  peanut: ['peanut butter'],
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
