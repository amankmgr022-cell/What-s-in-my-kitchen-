import type { Difficulty, FoodType, MatchResult } from '../types/recipe';

export type BrowseSortOption = 'name-asc' | 'time-asc' | 'time-desc';

export interface BrowseRecipeFilters {
  searchQuery: string;
  cuisine: string;
  foodType: 'all' | FoodType;
  difficulty: 'all' | Difficulty;
  maxTime: string;
  sortBy: BrowseSortOption;
}

export const DEFAULT_BROWSE_FILTERS: BrowseRecipeFilters = {
  searchQuery: '',
  cuisine: 'all',
  foodType: 'all',
  difficulty: 'all',
  maxTime: 'all',
  sortBy: 'name-asc',
};

export const BROWSE_PAGE_SIZE = 20;

export function filterAndSortBrowseRecipes(
  evaluatedList: MatchResult[],
  filters: BrowseRecipeFilters
): MatchResult[] {
  const normalizedQuery = filters.searchQuery.toLowerCase().replace(/\s+/g, ' ').trim();
  const queryTokens = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];
  const maxMinutes =
    filters.maxTime !== 'all' && Number.isFinite(Number(filters.maxTime))
      ? Number(filters.maxTime)
      : null;

  const filtered = evaluatedList.filter(({ recipe }) => {
    if (queryTokens.length > 0) {
      const searchable = `${recipe.name} ${(recipe.tags || []).join(' ')}`.toLowerCase();
      // Every search token must match so specific queries like "Papdi Chaat"
      // never pull in unrelated dishes.
      const allTokensMatch = queryTokens.every((token) => searchable.includes(token));
      if (!allTokensMatch) return false;
    }

    if (filters.cuisine !== 'all' && recipe.cuisine !== filters.cuisine) {
      return false;
    }

    if (filters.foodType !== 'all' && recipe.foodType !== filters.foodType) {
      return false;
    }

    if (filters.difficulty !== 'all' && recipe.difficulty !== filters.difficulty) {
      return false;
    }

    if (maxMinutes !== null && recipe.totalTime > maxMinutes) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (filters.sortBy === 'time-asc') {
      if (a.recipe.totalTime !== b.recipe.totalTime) {
        return a.recipe.totalTime - b.recipe.totalTime;
      }
      return a.recipe.name.localeCompare(b.recipe.name);
    }

    if (filters.sortBy === 'time-desc') {
      if (b.recipe.totalTime !== a.recipe.totalTime) {
        return b.recipe.totalTime - a.recipe.totalTime;
      }
      return a.recipe.name.localeCompare(b.recipe.name);
    }

    return a.recipe.name.localeCompare(b.recipe.name);
  });

  return sorted;
}

export function paginateBrowseRecipes(
  items: MatchResult[],
  page: number,
  pageSize = BROWSE_PAGE_SIZE
): {
  pageItems: MatchResult[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
} {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const offset = (currentPage - 1) * pageSize;
  const pageItems = items.slice(offset, offset + pageSize);
  const startIndex = totalItems === 0 ? 0 : offset + 1;
  const endIndex = Math.min(offset + pageItems.length, totalItems);

  return {
    pageItems,
    totalItems,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
  };
}
