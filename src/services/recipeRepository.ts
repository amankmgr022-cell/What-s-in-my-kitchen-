import { recipes as localRecipes } from '../data/recipes/index';
import type { MatchResult, Recipe, RecipeFilters, RecipeQueryResult } from '../types/recipe';
import {
  evaluateRecipeMatch,
  normalizeIngredient,
  sortEvaluatedRecipes,
} from '../utils/ingredientMatcher';
import { buildRecipeSlugIndexes, type RecipeSlugEntry } from '../utils/recipeSlug';

// Precomputed indexes so searching, filtering, and slug routing remain fast at 5,000+ recipes.
const recipeById = new Map<string, Recipe>();
const cuisineSet = new Set<string>();
const ingredientPoolMap = new Map<string, string>();
const slugIndexes = buildRecipeSlugIndexes(localRecipes);

for (const recipe of localRecipes) {
  recipeById.set(recipe.id, recipe);
  if (recipe.cuisine) cuisineSet.add(recipe.cuisine);
  for (const ing of recipe.ingredients || []) {
    const norm = normalizeIngredient(ing.name);
    if (norm && !ingredientPoolMap.has(norm)) {
      ingredientPoolMap.set(norm, ing.name);
    }
  }
}

export function getAllRecipes(): Recipe[] {
  return localRecipes;
}

export function getRecipeCount(): number {
  return localRecipes.length;
}

export function getRecipeById(id: string): Recipe | null {
  return recipeById.get(id) || null;
}

export function getRecipeSlug(recipeId: string): string | null {
  return slugIndexes.slugById.get(recipeId) || null;
}

export function getRecipeBySlug(slug: string): Recipe | null {
  const normalized = (slug || '').trim().toLowerCase();
  return slugIndexes.recipeBySlug.get(normalized) || null;
}

export function getRecipePath(recipeId: string): string {
  const slug = getRecipeSlug(recipeId);
  return slug ? `/recipes/${slug}` : '/find';
}

export function getRecipeSlugEntries(): RecipeSlugEntry[] {
  return slugIndexes.entries;
}

export function getAvailableCuisines(): string[] {
  return Array.from(cuisineSet).sort((a, b) => a.localeCompare(b));
}

export function getRecipeIngredientNames(): string[] {
  return Array.from(ingredientPoolMap.values());
}

export function evaluateAllRecipes(selectedIngredients: string[]): MatchResult[] {
  return localRecipes.map((r) => evaluateRecipeMatch(r, selectedIngredients));
}

export function queryEvaluatedRecipes({
  evaluatedList,
  selectedIngredients = [],
  filters,
  page = 1,
  pageSize = 12,
}: {
  evaluatedList: MatchResult[];
  selectedIngredients?: string[];
  filters: RecipeFilters;
  page?: number;
  pageSize?: number;
}): RecipeQueryResult {
  const hasIngredients = selectedIngredients.length > 0;
  const searchQuery = (filters.searchQuery || '').trim().toLowerCase();

  const baseFiltered = evaluatedList.filter(({ recipe }) => {
    if (filters.foodType && filters.foodType !== 'all') {
      if (filters.foodType === 'vegetarian') {
        if (recipe.foodType !== 'vegetarian' && recipe.foodType !== 'vegan') return false;
      } else if (recipe.foodType !== filters.foodType) {
        return false;
      }
    }
    if (filters.cuisine && filters.cuisine !== 'all' && recipe.cuisine !== filters.cuisine) {
      return false;
    }
    if (filters.difficulty && filters.difficulty !== 'all' && recipe.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.maxTime && filters.maxTime !== 'all' && recipe.totalTime > Number(filters.maxTime)) {
      return false;
    }
    if (searchQuery) {
      const hay = `${recipe.name} ${recipe.cuisine} ${recipe.description}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  });

  const groupCounts = { ready: 0, almost: 0, partial: 0, low: 0 };
  if (hasIngredients) {
    for (const item of baseFiltered) {
      if (item.matchPercentage === 100) groupCounts.ready += 1;
      else if (item.matchPercentage >= 80) groupCounts.almost += 1;
      else if (item.matchPercentage >= 50) groupCounts.partial += 1;
      else groupCounts.low += 1;
    }
  }

  const threshold = filters.matchFilter || '50+';
  const matchFiltered = hasIngredients
    ? baseFiltered.filter((item) => {
        if (threshold === '100') return item.matchPercentage === 100;
        if (threshold === '80+') return item.matchPercentage >= 80;
        if (threshold === '50+') return item.matchPercentage >= 50;
        return true;
      })
    : baseFiltered;

  const sorted = sortEvaluatedRecipes(matchFiltered, filters.sortBy || 'best-match');
  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    items: sorted.slice(start, start + pageSize),
    totalItems,
    totalPages,
    currentPage: safePage,
    pageSize,
    groupCounts,
    hiddenBelow50Count: threshold === '50+' ? groupCounts.low : 0,
  };
}
