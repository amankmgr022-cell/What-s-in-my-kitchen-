import { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { getAvailableCuisines } from '../services/recipeRepository';
import type { Difficulty, FoodType, MatchResult } from '../types/recipe';
import {
  BROWSE_PAGE_SIZE,
  DEFAULT_BROWSE_FILTERS,
  buildBrowseSearchParams,
  filterAndSortBrowseRecipes,
  paginateBrowseRecipes,
  parseBrowseSearchParams,
  type BrowseRecipeFilters,
  type BrowseSortOption,
} from '../utils/recipeBrowse';

interface RecipesPageProps {
  evaluatedRecipes: MatchResult[];
  totalRecipeCount: number;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onOpenRecipe: (id: string) => void;
}

export default function RecipesPage({
  evaluatedRecipes,
  totalRecipeCount,
  favourites,
  onToggleFavourite,
  onOpenRecipe,
}: RecipesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const resultsTopRef = useRef<HTMLDivElement>(null);
  const cuisines = useMemo(() => ['all', ...getAvailableCuisines()], []);

  const { filters, page: requestedPage } = useMemo(
    () => parseBrowseSearchParams(searchParams, cuisines),
    [searchParams, cuisines]
  );

  const filteredRecipes = useMemo(
    () => filterAndSortBrowseRecipes(evaluatedRecipes, filters),
    [evaluatedRecipes, filters]
  );

  const pagination = useMemo(
    () => paginateBrowseRecipes(filteredRecipes, requestedPage, BROWSE_PAGE_SIZE),
    [filteredRecipes, requestedPage]
  );

  const { pageItems, totalItems, totalPages, currentPage, startIndex, endIndex } = pagination;

  const activeFilterCount =
    (filters.cuisine !== 'all' ? 1 : 0) +
    (filters.foodType !== 'all' ? 1 : 0) +
    (filters.difficulty !== 'all' ? 1 : 0) +
    (filters.maxTime !== 'all' ? 1 : 0);

  const hasSearch = filters.searchQuery.trim().length > 0;
  const hasAnyActiveControl = hasSearch || activeFilterCount > 0;

  const updateFilter = <K extends keyof BrowseRecipeFilters>(
    key: K,
    value: BrowseRecipeFilters[K]
  ) => {
    const nextFilters = { ...filters, [key]: value };
    setSearchParams(buildBrowseSearchParams(nextFilters, 1), { replace: true });
  };

  const handleClearSearch = () => {
    const nextFilters = { ...filters, searchQuery: '' };
    setSearchParams(buildBrowseSearchParams(nextFilters, 1), { replace: true });
  };

  const handleResetAll = () => {
    setSearchParams(buildBrowseSearchParams(DEFAULT_BROWSE_FILTERS, 1), { replace: true });
  };

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    if (next !== currentPage) {
      setSearchParams(buildBrowseSearchParams(filters, next), { replace: false });
    }
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const visiblePageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxButtons = 5;
    let start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);
    for (let p = start; p <= end; p++) pages.push(p);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Page Header */}
      <div className="max-w-2xl mb-6 sm:mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2D8A4E] mb-2">
          Full Collection
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E2421] tracking-tight">
          Recipes
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#525F58] leading-relaxed">
          Browse all {totalRecipeCount} recipes or search directly by name, then refine by cuisine,
          diet, difficulty, or cooking time.
        </p>
      </div>

      {/* Search & Controls Panel */}
      <div className="bg-white border border-[#E4DFD3] rounded-2xl p-4 sm:p-5 shadow-[0_2px_12px_rgba(30,36,33,0.04)] mb-6 sm:mb-8">
        {/* Prominent Name Search Bar */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#6B7770] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => updateFilter('searchQuery', e.target.value)}
              placeholder="Search recipes by name (e.g., Paneer, Pasta, Chaat)..."
              aria-label="Search recipes by name"
              autoComplete="off"
              className="w-full h-12 pl-10 sm:pl-11 pr-10 text-sm sm:text-base bg-[#FAF8F3] border border-[#E4DFD3] rounded-xl text-[#1E2421] placeholder:text-[#6B7770] focus:bg-white focus:border-[#2D8A4E] focus:outline-none focus:ring-2 focus:ring-[#2D8A4E]/15 transition-colors"
            />
            {hasSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#525F58] hover:bg-[#ECE7DA] hover:text-[#1E2421] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className={`lg:hidden h-12 px-3.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              mobileFiltersOpen || activeFilterCount > 0
                ? 'bg-[#E6F4EB] border-[#2D8A4E] text-[#1E4D30]'
                : 'bg-[#FAF8F3] border-[#E4DFD3] text-[#1E2421]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="text-xs font-bold tabular-nums">({activeFilterCount})</span>
            )}
          </button>
        </div>

        {/* Filters & Sorting */}
        <div
          className={`mt-4 pt-4 border-t border-[#ECE7DA] grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 ${
            mobileFiltersOpen ? 'grid' : 'hidden lg:grid'
          }`}
        >
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#525F58]">Cuisine</span>
            <select
              value={filters.cuisine}
              onChange={(e) => updateFilter('cuisine', e.target.value)}
              aria-label="Filter by cuisine"
              className="h-10 px-3 text-sm bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:bg-white focus:border-[#2D8A4E] focus:outline-none"
            >
              {cuisines.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All cuisines' : c}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#525F58]">Food type</span>
            <select
              value={filters.foodType}
              onChange={(e) => updateFilter('foodType', e.target.value as 'all' | FoodType)}
              aria-label="Filter by food type"
              className="h-10 px-3 text-sm bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:bg-white focus:border-[#2D8A4E] focus:outline-none"
            >
              <option value="all">All food types</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="non-vegetarian">Non-Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="egg-based">Egg-Based</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#525F58]">Difficulty</span>
            <select
              value={filters.difficulty}
              onChange={(e) => updateFilter('difficulty', e.target.value as 'all' | Difficulty)}
              aria-label="Filter by difficulty"
              className="h-10 px-3 text-sm bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:bg-white focus:border-[#2D8A4E] focus:outline-none"
            >
              <option value="all">All levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#525F58]">Max cooking time</span>
            <select
              value={filters.maxTime}
              onChange={(e) => updateFilter('maxTime', e.target.value)}
              aria-label="Filter by maximum cooking time"
              className="h-10 px-3 text-sm bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:bg-white focus:border-[#2D8A4E] focus:outline-none"
            >
              <option value="all">Any time</option>
              <option value="15">Up to 15 min</option>
              <option value="30">Up to 30 min</option>
              <option value="45">Up to 45 min</option>
              <option value="60">Up to 60 min</option>
              <option value="90">Up to 90 min</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[#525F58]">Sort by</span>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value as BrowseSortOption)}
              aria-label="Sort recipes"
              className="h-10 px-3 text-sm bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:bg-white focus:border-[#2D8A4E] focus:outline-none"
            >
              <option value="name-asc">Recipe name (A–Z)</option>
              <option value="time-asc">Shortest cooking time</option>
              <option value="time-desc">Longest cooking time</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Summary Bar */}
      <div
        ref={resultsTopRef}
        className="scroll-mt-20 flex flex-wrap items-center justify-between gap-3 mb-5"
      >
        <p className="text-sm text-[#525F58] tabular-nums" aria-live="polite">
          {totalItems === 0 ? (
            <span>No matching recipes found</span>
          ) : (
            <>
              Showing <strong className="font-semibold text-[#1E2421]">{startIndex}–{endIndex}</strong>{' '}
              of <strong className="font-semibold text-[#1E2421]">{totalItems}</strong>{' '}
              {totalItems === 1 ? 'recipe' : 'recipes'}
              {hasSearch && (
                <>
                  {' '}for &ldquo;<span className="font-medium text-[#1E2421]">{filters.searchQuery.trim()}</span>&rdquo;
                </>
              )}
            </>
          )}
        </p>

        {hasAnyActiveControl && (
          <button
            type="button"
            onClick={handleResetAll}
            className="text-xs font-semibold text-[#2D8A4E] hover:underline whitespace-nowrap"
          >
            Clear search &amp; filters
          </button>
        )}
      </div>

      {/* Recipe Grid or Empty State */}
      {totalItems === 0 ? (
        <div className="bg-white border border-[#E4DFD3] rounded-2xl px-6 py-14 text-center">
          <div className="w-12 h-12 rounded-full bg-[#FAF8F3] border border-[#E4DFD3] text-[#525F58] flex items-center justify-center mx-auto mb-4">
            <Search className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#1E2421] mb-2">
            No recipes found
          </h2>
          <p className="text-sm text-[#525F58] max-w-md mx-auto leading-relaxed mb-6">
            {hasSearch ? (
              <>
                We couldn&apos;t find any recipe matching &ldquo;
                <span className="font-medium text-[#1E2421]">{filters.searchQuery.trim()}</span>
                &rdquo;{activeFilterCount > 0 ? ' with your selected filters' : ''}. Try a shorter
                name, check your spelling, or clear your filters.
              </>
            ) : (
              'No recipes match the selected filter combination. Try loosening one or more filters to browse more dishes.'
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {hasSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="px-4 py-2.5 text-sm font-semibold text-[#1E2421] bg-[#FAF8F3] hover:bg-[#F2EFE6] border border-[#E4DFD3] rounded-lg transition-colors"
              >
                Clear search
              </button>
            )}
            <button
              type="button"
              onClick={handleResetAll}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors"
            >
              Show all recipes
            </button>
            <Link
              to="/find"
              className="px-4 py-2.5 text-sm font-semibold text-[#E86F2C] hover:underline"
            >
              Find by ingredients instead
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {pageItems.map((matchResult) => (
              <RecipeCard
                key={matchResult.recipe.id}
                matchResult={matchResult}
                hasSelectedIngredients={false}
                isFavourite={favourites.includes(matchResult.recipe.id)}
                onToggleFavourite={onToggleFavourite}
                onOpenRecipe={onOpenRecipe}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Recipes pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-10 px-3 rounded-lg border border-[#E4DFD3] bg-white text-sm font-medium text-[#1E2421] hover:bg-[#F2EFE6] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              {visiblePageNumbers[0] > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goToPage(1)}
                    className="w-10 h-10 rounded-lg border border-[#E4DFD3] bg-white text-sm font-medium text-[#1E2421] hover:bg-[#F2EFE6] tabular-nums transition-colors"
                  >
                    1
                  </button>
                  {visiblePageNumbers[0] > 2 && (
                    <span className="px-1 text-sm text-[#6B7770]" aria-hidden="true">
                      …
                    </span>
                  )}
                </>
              )}

              {visiblePageNumbers.map((pageNum) => {
                const isActive = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-10 h-10 rounded-lg border text-sm font-semibold tabular-nums transition-colors ${
                      isActive
                        ? 'bg-[#2D8A4E] border-[#2D8A4E] text-white'
                        : 'bg-white border-[#E4DFD3] text-[#1E2421] hover:bg-[#F2EFE6]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {visiblePageNumbers[visiblePageNumbers.length - 1] < totalPages && (
                <>
                  {visiblePageNumbers[visiblePageNumbers.length - 1] < totalPages - 1 && (
                    <span className="px-1 text-sm text-[#6B7770]" aria-hidden="true">
                      …
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => goToPage(totalPages)}
                    className="w-10 h-10 rounded-lg border border-[#E4DFD3] bg-white text-sm font-medium text-[#1E2421] hover:bg-[#F2EFE6] tabular-nums transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="h-10 px-3 rounded-lg border border-[#E4DFD3] bg-white text-sm font-medium text-[#1E2421] hover:bg-[#F2EFE6] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1 transition-colors"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
