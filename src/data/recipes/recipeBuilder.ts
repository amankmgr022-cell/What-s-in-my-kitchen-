import type { Difficulty, FoodType, Recipe } from '../../types/recipe';
import { RECIPE_IMAGES } from './imageRegistry';
import { GENERATED_RECIPE_IMAGES } from './generatedImageRegistry';

type RawIngredientTuple = [name: string, quantity: number, unit: string];

const BUDGET_STAPLES = new Set([
  'rice', 'basmati rice', 'long-grain rice', 'short-grain rice', 'potato', 'onion',
  'yellow onion', 'red onion', 'garlic', 'tomato', 'egg', 'lentil', 'red lentil',
  'yellow lentil', 'toor dal', 'yellow moong dal', 'chana dal', 'brown lentil',
  'chickpea', 'black bean', 'kidney bean', 'pinto bean', 'oat', 'all-purpose flour',
  'whole wheat flour', 'spaghetti', 'penne', 'elbow macaroni', 'carrot', 'cabbage',
  'banana', 'bread', 'semolina', 'flattened rice',
]);

function buildRecipeTags(
  name: string,
  description: string,
  cuisine: string,
  foodType: FoodType,
  totalTime: number,
  difficulty: Difficulty,
  essentials: RawIngredientTuple[],
  explicitTags?: string[]
): string[] {
  const tags = new Set<string>();
  const lowerAll = `${name} ${description}`.toLowerCase();

  tags.add(cuisine.toLowerCase());
  tags.add(foodType.toLowerCase());
  tags.add(difficulty.toLowerCase());

  if (totalTime <= 25) {
    tags.add('quick');
    tags.add('30-minute');
  } else if (totalTime <= 35) {
    tags.add('weeknight');
  }

  // Meal/category tags inferred accurately from dish title and description
  const mealRules: Array<[string, RegExp]> = [
    ['breakfast', /\b(breakfast|brunch|pancake|waffle|crepe|omelette|omelet|toast|oatmeal|oats|porridge|granola|parfait|bagel|muffin|frittata|dosa|idli|upma|poha|paratha|scramble|egg bhurji|shakshuka|benedict|huevos|hash)\b/],
    ['snack', /\b(snack|dip|chutney|salsa|chips|fries|fritter|pakora|samosa|chaat|bhel|vada|poppers|skewers|bite|energy|bruschetta|crostini|nachos|wrap|roll|toast|pita|hummus)\b/],
    ['dessert', /\b(dessert|cake|cookie|brownie|pie|tart|pudding|mousse|ice cream|sorbet|granita|halwa|kheer|ladoo|jamun|baklava|tiramisu|creme brulee|panna cotta|churro|sweet|bar|loaf|biscotti|shortbread|crisp|cobbler|clafoutis|mochi|daifuku|brigadeiro|sutlac|truffle|fudge|bark|compote|parfait)\b/],
    ['beverage', /\b(drink|tea|chai|coffee|latte|espresso|cold brew|lassi|chaas|ayran|smoothie|shake|milkshake|juice|lemonade|limeade|cooler|fizz|punch|mojito|mocktail|horchata|agua fresca|cider|hot chocolate|milk)\b/],
    ['soup', /\b(soup|broth|rasam|chowder|bisque|gazpacho|ramen|pho|udon|laksa|minestrone|pozole|harira|sinigang|borscht|tom yum|tom kha|gumbo|stew|chili)\b/],
    ['salad', /\b(salad|slaw|tabbouleh|fattoush|ceviche|poke|caprese|waldorf|nicoise|cobb|caesar|som tam|sunomono)\b/],
    ['curry', /\b(curry|masala|korma|vindaloo|rogan josh|tikka|makhani|saag|dal|sambar|kadhi|tagine|rendang|adobo)\b/],
    ['pasta', /\b(pasta|spaghetti|penne|fettuccine|linguine|rigatoni|ziti|orzo|gnocchi|lasagna|macaroni|ravioli|risotto|carbonara|alfredo|pesto|arrabbiata|aglio)\b/],
    ['noodles', /\b(noodle|ramen|udon|soba|pho|pad thai|pad see ew|chow mein|hakka|dan dan|japchae|laksa|bun|lo mein)\b/],
    ['rice', /\b(rice|biryani|pulao|pilaf|fried rice|risotto|paella|jambalaya|donburi|bibimbap|koshari|jollof|khichdi|congee|pongal|nasi)\b/],
    ['sandwich', /\b(sandwich|burger|panini|melt|taco|burrito|quesadilla|wrap|fajita|banh mi|arepa|reuben|blt|club)\b/],
  ];

  for (const [tag, regex] of mealRules) {
    if (regex.test(lowerAll)) tags.add(tag);
  }

  // Flag budget-friendly honestly when at least half of essential ingredients are everyday pantry staples
  const essLower = essentials.map(([n]) => n.toLowerCase().trim());
  const stapleHits = essLower.filter((n) => BUDGET_STAPLES.has(n)).length;
  if (essentials.length >= 2 && stapleHits / essentials.length >= 0.45) {
    tags.add('budget-friendly');
  }

  // Include core essential ingredient names for search convenience
  for (const [ingName] of essentials.slice(0, 5)) {
    tags.add(ingName.toLowerCase().trim());
  }

  if (explicitTags) {
    for (const t of explicitTags) {
      if (t.trim()) tags.add(t.toLowerCase().trim());
    }
  }

  return Array.from(tags);
}

export function makeRecipe(
  id: string,
  name: string,
  description: string,
  cuisine: string,
  foodType: FoodType,
  prepTime: number,
  cookTime: number,
  difficulty: Difficulty,
  servings: number,
  imgKey: string,
  essentials: RawIngredientTuple[],
  optionals: RawIngredientTuple[],
  instructions: string[],
  explicitTags?: string[]
): Recipe {
  const totalTime = prepTime + cookTime;
  const imgMeta = (RECIPE_IMAGES[imgKey]?.url ? RECIPE_IMAGES[imgKey] : null) ||
    GENERATED_RECIPE_IMAGES[id] || {
      url: '',
      credit: 'Built-in dish illustration',
      sourceUrl: '',
    };

  return {
    id,
    name,
    description,
    cuisine,
    foodType,
    prepTime,
    cookTime,
    totalTime,
    difficulty,
    servings,
    image: imgMeta.url,
    imageCredit: imgMeta.credit,
    imageSourceUrl: imgMeta.sourceUrl,
    ingredients: [
      ...essentials.map(([ingName, quantity, unit]) => ({
        name: ingName,
        quantity,
        unit,
        essential: true,
      })),
      ...optionals.map(([ingName, quantity, unit]) => ({
        name: ingName,
        quantity,
        unit,
        essential: false,
      })),
    ],
    instructions,
    tags: buildRecipeTags(name, description, cuisine, foodType, totalTime, difficulty, essentials, explicitTags),
  };
}
