import type { CollectionValidationReport, Recipe, ValidationResult } from '../types/recipe';

const VALID_FOOD_TYPES = new Set(['vegetarian', 'non-vegetarian', 'vegan', 'egg-based']);
const VALID_DIFFICULTIES = new Set(['Easy', 'Medium', 'Hard']);

const NON_VEGAN_ITEMS = new Set([
  'chicken', 'chicken breast', 'chicken thigh', 'ground chicken',
  'beef', 'ground beef', 'beef broth', 'lamb', 'ground lamb', 'pork', 'pork belly',
  'pork shoulder', 'ground pork', 'pork broth', 'bacon', 'ham', 'prosciutto',
  'pancetta', 'turkey', 'duck', 'sausage', 'lard', 'gelatin',
  'fish', 'salmon', 'shrimp', 'prawns', 'tuna', 'cod', 'crab', 'squid',
  'mussels', 'clams', 'anchovy', 'anchovies', 'fish sauce', 'oyster sauce',
  'worcestershire sauce', 'egg', 'eggs', 'egg yolk', 'egg white',
  'milk', 'buttermilk', 'condensed milk', 'evaporated milk', 'whey',
  'butter', 'ghee', 'cream', 'heavy cream', 'whipping cream', 'sour cream',
  'cream cheese', 'mascarpone', 'yogurt', 'greek yogurt', 'curd',
  'cheese', 'cheddar', 'mozzarella', 'parmesan', 'feta cheese', 'feta',
  'ricotta', 'gouda', 'gruyere', 'swiss cheese', 'blue cheese', 'goat cheese',
  'halloumi', 'paneer', 'mayonnaise', 'honey', 'chicken broth',
]);

const MEAT_FISH_ITEMS = new Set([
  'chicken', 'chicken breast', 'chicken thigh', 'ground chicken', 'chicken broth',
  'beef', 'ground beef', 'beef broth', 'lamb', 'ground lamb', 'pork', 'pork belly',
  'pork shoulder', 'ground pork', 'pork broth', 'bacon', 'ham', 'prosciutto',
  'pancetta', 'turkey', 'duck', 'sausage', 'lard', 'gelatin',
  'fish', 'salmon', 'shrimp', 'prawns', 'tuna', 'cod', 'crab', 'squid',
  'mussels', 'clams', 'anchovy', 'anchovies', 'fish sauce', 'oyster sauce',
  'worcestershire sauce',
]);

export function validateRecipe(recipe: Partial<Recipe>): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!recipe || typeof recipe !== 'object') {
    return { valid: false, errors: ['Recipe must be a non-null object.'], warnings };
  }

  for (const field of ['id', 'name', 'description', 'cuisine'] as const) {
    const val = recipe[field];
    if (typeof val !== 'string' || !val.trim()) {
      errors.push(`Missing or invalid required string field: "${field}".`);
    }
  }

  if (typeof recipe.image !== 'string') {
    errors.push('Missing or invalid required string field: "image".');
  } else if (!recipe.image.trim() && !recipe.imageCredit?.trim()) {
    errors.push('Recipe must provide either an image URL or an imageCredit for the built-in dish card.');
  }

  if (!recipe.foodType || !VALID_FOOD_TYPES.has(recipe.foodType)) {
    errors.push(`Invalid foodType "${recipe.foodType}".`);
  }

  if (!recipe.difficulty || !VALID_DIFFICULTIES.has(recipe.difficulty)) {
    errors.push(`Invalid difficulty "${recipe.difficulty}".`);
  }

  if (typeof recipe.prepTime !== 'number' || Number.isNaN(recipe.prepTime) || recipe.prepTime < 0) {
    errors.push('prepTime must be a non-negative number.');
  }
  if (typeof recipe.cookTime !== 'number' || Number.isNaN(recipe.cookTime) || recipe.cookTime < 0) {
    errors.push('cookTime must be a non-negative number.');
  }
  if (
    typeof recipe.prepTime === 'number' &&
    typeof recipe.cookTime === 'number' &&
    recipe.totalTime !== recipe.prepTime + recipe.cookTime
  ) {
    errors.push('totalTime must equal prepTime + cookTime.');
  }

  if (typeof recipe.servings !== 'number' || !Number.isInteger(recipe.servings) || recipe.servings < 1) {
    errors.push('servings must be a positive integer.');
  }

  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length === 0) {
    errors.push('ingredients must be a non-empty array.');
  } else {
    let essentialCount = 0;
    recipe.ingredients.forEach((ing, idx) => {
      if (!ing?.name?.trim()) errors.push(`Ingredient at index ${idx} is missing a name.`);
      if (typeof ing?.quantity !== 'number' || Number.isNaN(ing.quantity) || ing.quantity <= 0) {
        errors.push(`Ingredient "${ing?.name || idx}" must have a positive numeric quantity.`);
      }
      if (!ing?.unit?.trim()) errors.push(`Ingredient "${ing?.name || idx}" is missing a unit.`);
      if (typeof ing?.essential !== 'boolean') {
        errors.push(`Ingredient "${ing?.name || idx}" must specify boolean "essential".`);
      } else if (ing.essential) {
        essentialCount += 1;
      }

      const lower = (ing?.name || '').toLowerCase().trim();
      if (recipe.foodType === 'vegan' && NON_VEGAN_ITEMS.has(lower)) {
        errors.push(`Vegan recipe "${recipe.name}" contains non-vegan ingredient "${ing.name}".`);
      }
      if ((recipe.foodType === 'vegetarian' || recipe.foodType === 'egg-based') && MEAT_FISH_ITEMS.has(lower)) {
        errors.push(`${recipe.foodType} recipe "${recipe.name}" contains meat/fish ingredient "${ing.name}".`);
      }
      if (recipe.foodType === 'vegetarian' && lower === 'egg') {
        warnings.push(`Recipe "${recipe.name}" contains Egg but is marked "vegetarian".`);
      }
    });

    if (essentialCount === 0) {
      errors.push('Recipe must classify at least one ingredient as essential.');
    }
  }

  if (!Array.isArray(recipe.instructions) || recipe.instructions.length === 0) {
    errors.push('instructions must be a non-empty array.');
  } else {
    recipe.instructions.forEach((step, idx) => {
      if (typeof step !== 'string' || !step.trim()) {
        errors.push(`Instruction step ${idx + 1} is empty.`);
      }
    });
  }

  return { valid: errors.length === 0, errors, warnings };
}

export function validateRecipeCollection(list: Recipe[]): CollectionValidationReport {
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  const report: CollectionValidationReport = {
    total: Array.isArray(list) ? list.length : 0,
    validCount: 0,
    invalidRecipes: [],
    duplicateIds: [],
    duplicateNames: [],
    warnings: [],
    isHealthy: false,
  };

  if (!Array.isArray(list)) {
    report.invalidRecipes.push({ id: undefined, errors: ['Collection must be an array.'] });
    return report;
  }

  for (const r of list) {
    if (r?.id) {
      if (seenIds.has(r.id)) report.duplicateIds.push(r.id);
      seenIds.add(r.id);
    }
    if (r?.name) {
      const normalized = r.name.toLowerCase().trim();
      if (seenNames.has(normalized)) report.duplicateNames.push(r.name);
      seenNames.add(normalized);
    }
    const res = validateRecipe(r);
    if (res.valid) report.validCount += 1;
    else report.invalidRecipes.push({ id: r?.id, name: r?.name, errors: res.errors });
    if (res.warnings.length > 0) report.warnings.push({ id: r?.id, name: r?.name, warnings: res.warnings });
  }

  report.isHealthy =
    report.invalidRecipes.length === 0 &&
    report.duplicateIds.length === 0 &&
    report.duplicateNames.length === 0;

  return report;
}
