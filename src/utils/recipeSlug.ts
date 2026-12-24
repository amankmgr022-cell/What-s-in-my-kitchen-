import type { Recipe } from '../types/recipe';

export const DEFAULT_SITE_URL = 'https://kitchen.musttry.workers.dev';

/**
 * Resolves the canonical site origin without trailing slash.
 * Works safely in both Vite browser builds and Node.js build scripts.
 */
export function getSiteUrl(): string {
  const envUrl =
    (typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string> }).env?.VITE_SITE_URL) ||
    (typeof process !== 'undefined' && process.env?.SITE_URL) ||
    '';

  const base = (envUrl || DEFAULT_SITE_URL).trim();
  return base.replace(/\/+$/, '');
}

/**
 * Generates a clean, ASCII, hyphenated URL slug from a recipe name.
 * Example: "French Provençal Ratatouille" -> "french-provencal-ratatouille"
 */
export function generateSlug(raw: string): string {
  if (!raw || typeof raw !== 'string') return 'recipe';
  const slug = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Strip diacritics
    .toLowerCase()
    .replace(/['’]/g, '') // Drop apostrophes cleanly ("Chef's" -> "chefs")
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumerics with hyphens
    .replace(/^-+|-+$/g, '') // Trim leading/trailing hyphens
    .replace(/-{2,}/g, '-'); // Collapse repeated hyphens

  return slug || 'recipe';
}

export interface RecipeSlugEntry {
  recipe: Recipe;
  slug: string;
  path: string;
}

export interface RecipeSlugIndex {
  slugById: Map<string, string>;
  recipeBySlug: Map<string, Recipe>;
  entries: RecipeSlugEntry[];
}

/**
 * Builds deterministic, collision-free slug lookup indexes for any recipe collection.
 * Runs in O(n) time so it stays fast at 5,000+ recipes.
 *
 * Duplicate recipe names safely receive numeric suffixes (-2, -3, ...).
 * If a numeric suffix collides with an existing slug, the loop increments until unique.
 */
export function buildRecipeSlugIndexes(recipes: Recipe[]): RecipeSlugIndex {
  const slugById = new Map<string, string>();
  const recipeBySlug = new Map<string, Recipe>();
  const entries: RecipeSlugEntry[] = [];

  for (const recipe of recipes) {
    const base = generateSlug(recipe.name);
    let candidate = base;
    let suffix = 2;

    while (recipeBySlug.has(candidate)) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }

    slugById.set(recipe.id, candidate);
    recipeBySlug.set(candidate, recipe);
    entries.push({
      recipe,
      slug: candidate,
      path: `/recipes/${candidate}`,
    });
  }

  return { slugById, recipeBySlug, entries };
}

export function resolveAbsoluteUrl(pathOrUrl: string, siteUrl = getSiteUrl()): string {
  if (!pathOrUrl) return siteUrl;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteUrl}${normalizedPath}`;
}
