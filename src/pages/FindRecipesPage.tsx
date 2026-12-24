import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import IngredientSelector from '../components/IngredientSelector';
import RecipeCard from '../components/RecipeCard';
import { ALL_LIBRARY_INGREDIENTS, POPULAR_INGREDIENTS } from '../data/ingredientLibrary';
import { HERO_SPREAD_IMAGE } from '../data/recipes/imageRegistry';
import { getAvailableCuisines, queryEvaluatedRecipes } from '../services/recipeRepository';
import type {
  Difficulty,
  FoodType,
  MatchFilter,
  MatchResult,
  Recipe,
  RecipeFilters,
  SortOption,
} from '../types/recipe';
import {
  formatIngredientDisplay,
  isValidIngredientInput,
  normalizeIngredient,
} from '../utils/ingredientMatcher';

const PAGE_SIZE = 12;

interface FindRecipesPageProps {
  recipes: Recipe[];
  evaluatedRecipes: MatchResult[];
  selectedIngredients: string[];
  onAddIngredient: (name: string) => void;
  onRemoveIngredient: (name: string) => void;
  onClearAll: () => void;
  allKnownIngredients: string[];
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onOpenRecipe: (id: string) => void;
  filters: RecipeFilters;
  onChangeFilters: (next: RecipeFilters) => void;
  onResetFilters: () => void;
}

export default function FindRecipesPage({
  recipes,
  evaluatedRecipes,
  selectedIngredients,
  onAddIngredient,
  onRemoveIngredient,
  onClearAll,
  allKnownIngredients,
  favourites,
  onToggleFavourite,
  onOpenRecipe,
  filters,
  onChangeFilters,
  onResetFilters,
}: FindRecipesPageProps) {
  const [heroInput, setHeroInput] = useState('');
  const [heroFeedback, setHeroFeedback] = useState<{
    type: 'error' | 'info' | 'success';
    text: string;
  } | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [mobilePantryOpen, setMobilePantryOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const resultsTopRef = useRef<HTMLDivElement>(null);

  const hasIngredients = selectedIngredients.length > 0;
  const cuisines = useMemo(() => ['all', ...getAvailableCuisines()], []);

  const selectedNormSet = useMemo(
    () => new Set(selectedIngredients.map((i) => normalizeIngredient(i))),
    [selectedIngredients]
  );

  const aliasMap = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const item of ALL_LIBRARY_INGREDIENTS) {
      if (item.aliases?.length) {
        map.set(normalizeIngredient(item.name), item.aliases.map((a) => a.toLowerCase()));
      }
    }
    return map;
  }, []);

  const suggestions = useMemo(() => {
    const q = heroInput.trim().toLowerCase();
    if (!q) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of allKnownIngredients) {
      const norm = normalizeIngredient(item);
      if (seen.has(norm)) continue;
      const aliasHit = aliasMap.get(norm)?.some((a) => a.includes(q)) ?? false;
      if (item.toLowerCase().includes(q) || norm.includes(q) || aliasHit) {
        seen.add(norm);
        list.push(item);
      }
      if (list.length >= 8) break;
    }
    return list;
  }, [heroInput, allKnownIngredients, aliasMap]);

  const handleHeroAdd = (overrideVal?: string) => {
    const raw = typeof overrideVal === 'string' ? overrideVal : heroInput;
    const trimmed = raw.trim();
    if (!trimmed) {
      setHeroFeedback({ type: 'error', text: 'Type an ingredient name first.' });
      return;
    }
    if (!isValidIngredientInput(trimmed)) {
      setHeroFeedback({ type: 'error', text: 'Please enter a valid ingredient using letters.' });
      return;
    }
    const formatted = formatIngredientDisplay(trimmed);
    if (selectedNormSet.has(normalizeIngredient(formatted))) {
      setHeroFeedback({ type: 'info', text: `${formatted} is already in your pantry.` });
      setHeroInput('');
      setShowDropdown(false);
      return;
    }
    onAddIngredient(formatted);
    setHeroInput('');
    setShowDropdown(false);
    setHeroFeedback({ type: 'success', text: `Added ${formatted} to your pantry.` });
  };

  const handleLoadSample = () => {
    ['Yellow Onion', 'Tomato', 'Garlic', 'Egg'].forEach((item) => onAddIngredient(item));
    setHeroFeedback(null);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, selectedIngredients]);

  useEffect(() => {
    if (!mobilePantryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobilePantryOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobilePantryOpen]);

  const queryResult = useMemo(
    () =>
      queryEvaluatedRecipes({
        evaluatedList: evaluatedRecipes,
        selectedIngredients,
        filters,
        page: currentPage,
        pageSize: PAGE_SIZE,
      }),
    [evaluatedRecipes, selectedIngredients, filters, currentPage]
  );

  const { items: pageItems, totalItems, totalPages, groupCounts, hiddenBelow50Count } = queryResult;

  const activeExtraFilterCount =
    (filters.searchQuery.trim() ? 1 : 0) +
    (filters.cuisine !== 'all' ? 1 : 0) +
    (filters.difficulty !== 'all' ? 1 : 0) +
    (filters.maxTime !== 'all' ? 1 : 0);

  const groupedPageItems = useMemo(() => {
    const g: {
      ready: MatchResult[];
      almost: MatchResult[];
      partial: MatchResult[];
      low: MatchResult[];
    } = { ready: [], almost: [], partial: [], low: [] };
    for (const item of pageItems) {
      if (item.matchPercentage === 100) g.ready.push(item);
      else if (item.matchPercentage >= 80) g.almost.push(item);
      else if (item.matchPercentage >= 50) g.partial.push(item);
      else g.low.push(item);
    }
    return g;
  }, [pageItems]);

  const dietOptions: Array<{ id: 'all' | FoodType; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'egg-based', label: 'Egg-Based' },
    { id: 'non-vegetarian', label: 'Non-Veg' },
  ];

  const totalMatched50Plus = groupCounts.ready + groupCounts.almost + groupCounts.partial;
  const totalAll = totalMatched50Plus + groupCounts.low;

  const matchTabs: Array<{ id: MatchFilter; label: string; count: number; tone: string }> = [
    { id: '50+', label: '50%+ match', count: totalMatched50Plus, tone: 'text-[#1E2421]' },
    { id: '100', label: 'Ready now', count: groupCounts.ready, tone: 'text-[#2D8A4E]' },
    { id: '80+', label: '80%+ match', count: groupCounts.ready + groupCounts.almost, tone: 'text-[#236E3E]' },
    { id: 'all', label: 'All recipes', count: totalAll, tone: 'text-[#525F58]' },
  ];

  const goToPage = (nextPage: number) => {
    setCurrentPage(nextPage);
    if (resultsTopRef.current) {
      const y = resultsTopRef.current.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const renderGroupSection = (
    title: string,
    subtitle: string,
    colorClass: string,
    items: MatchResult[],
    totalInGroup: number
  ) => {
    if (items.length === 0) return null;
    return (
      <section className="mb-10">
        <div className="mb-4 pb-2.5 border-b border-[#E4DFD3] flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <h3 className={`font-display text-xl font-semibold ${colorClass}`}>{title}</h3>
            <span className="text-sm font-medium text-[#525F58] tabular-nums">
              {totalInGroup}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#525F58]">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {items.map((matchResult) => (
            <RecipeCard
              key={matchResult.recipe.id}
              matchResult={matchResult}
              hasSelectedIngredients={hasIngredients}
              isFavourite={favourites.includes(matchResult.recipe.id)}
              onToggleFavourite={onToggleFavourite}
              onOpenRecipe={onOpenRecipe}
            />
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      {/* Warm Culinary Search Banner */}
      <section className="relative overflow-hidden bg-[#1D2D24] border-b border-[#E4DFD3]">
        <img
          src={HERO_SPREAD_IMAGE}
          alt="Fresh kitchen ingredients on a warm wooden table"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#142019]/92 via-[#1A2920]/82 to-[#1A2920]/62"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-9 sm:py-12">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              Find Recipes
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#FAF8F3]/90 leading-relaxed">
              Type what is in your kitchen or pick from the pantry below. We rank{' '}
              <span className="tabular-nums font-medium">{recipes.length}</span> dishes by exact
              essential matches and show substitutions too.
            </p>

            {/* Primary Search & Add Ingredient Input */}
            <div className="mt-5 relative">
              <div className="flex gap-2 bg-white/95 backdrop-blur-sm p-1.5 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#525F58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={heroInput}
                    onChange={(e) => {
                      setHeroInput(e.target.value);
                      setShowDropdown(true);
                      if (heroFeedback) setHeroFeedback(null);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 120)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleHeroAdd();
                      } else if (e.key === 'Escape') {
                        setShowDropdown(false);
                      }
                    }}
                    placeholder="Add an ingredient (e.g., Potato, Tomato, Egg, Mozzarella)"
                    aria-label="Enter an ingredient from your kitchen"
                    className="w-full pl-10 pr-3 py-2.5 text-sm bg-transparent text-[#1E2421] placeholder:text-[#6B7770] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleHeroAdd()}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#E86F2C] hover:bg-[#C9581A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>

              {showDropdown && suggestions.length > 0 && (
                <ul
                  role="listbox"
                  aria-label="Ingredient suggestions"
                  className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white border border-[#E4DFD3] rounded-xl shadow-xl p-1.5 max-h-64 overflow-y-auto"
                >
                  {suggestions.map((sug) => {
                    const already = selectedNormSet.has(normalizeIngredient(sug));
                    return (
                      <li key={sug}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleHeroAdd(sug);
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-[#F2EFE6] text-left transition-colors"
                        >
                          <span className="font-medium text-[#1E2421]">{sug}</span>
                          <span
                            className={`text-xs font-semibold ${
                              already ? 'text-[#525F58]' : 'text-[#2D8A4E]'
                            }`}
                          >
                            {already ? 'In pantry' : 'Add'}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {heroFeedback && (
              <p
                role="status"
                className={`mt-2 text-xs font-semibold ${
                  heroFeedback.type === 'error'
                    ? 'text-[#FFD2CC]'
                    : heroFeedback.type === 'info'
                    ? 'text-[#FFE2CE]'
                    : 'text-[#B8F0CB]'
                }`}
              >
                {heroFeedback.text}
              </p>
            )}

            {/* Quick-add popular staples */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-[#FAF8F3]/75 mr-1">Quick add:</span>
              {POPULAR_INGREDIENTS.slice(0, 8).map((ing) => {
                const isSelected = selectedNormSet.has(normalizeIngredient(ing));
                return (
                  <button
                    key={ing}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => (isSelected ? onRemoveIngredient(ing) : onAddIngredient(ing))}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#2D8A4E] text-white'
                        : 'bg-white/12 text-white hover:bg-white/22 backdrop-blur-xs'
                    }`}
                  >
                    {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3 opacity-80" />}
                    <span>{ing}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 lg:py-9">
        {/* Mobile Pantry Launcher Bar */}
        <div className="lg:hidden mb-5 flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E4DFD3] rounded-xl px-4 py-3">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-[#1E2421]">Your Pantry</span>
            <span className="text-[#525F58] tabular-nums">
              · {selectedIngredients.length} {selectedIngredients.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {selectedIngredients.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="text-xs font-semibold text-[#B83227] px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobilePantryOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors whitespace-nowrap"
            >
              Browse Ingredients
            </button>
          </div>

          {selectedIngredients.length > 0 && (
            <div className="w-full pt-2.5 border-t border-[#E4DFD3] flex flex-wrap gap-1.5">
              {selectedIngredients.map((ing) => (
                <span
                  key={ing}
                  className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-lg bg-[#E6F4EB] text-[#1E4D30] text-xs font-semibold"
                >
                  <span>{ing}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveIngredient(ing)}
                    aria-label={`Remove ${ing}`}
                    className="w-5 h-5 rounded inline-flex items-center justify-center hover:bg-[#2D8A4E]/15"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="lg:grid lg:grid-cols-[316px_minmax(0,1fr)] lg:gap-8 items-start">
          {/* Desktop Sticky Pantry Sidebar */}
          <aside className="hidden lg:block sticky top-20" aria-label="Pantry ingredient selector">
            <IngredientSelector
              selectedIngredients={selectedIngredients}
              onAddIngredient={onAddIngredient}
              onRemoveIngredient={onRemoveIngredient}
              onClearAll={onClearAll}
              onLoadSample={handleLoadSample}
            />
          </aside>

          {/* Right Main Recipe Feed */}
          <div ref={resultsTopRef} className="min-w-0">
            {/* Match Summary Strip (only when user has ingredients) */}
            {hasIngredients && (
              <div
                className="mb-5 flex flex-wrap items-center gap-2 pb-4 border-b border-[#E4DFD3]"
                role="tablist"
                aria-label="Filter by ingredient match level"
              >
                {matchTabs.map((tab) => {
                  const active = filters.matchFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onChangeFilters({ ...filters, matchFilter: tab.id })}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#1E2421] border-[#1E2421] text-white'
                          : 'bg-white border-[#E4DFD3] text-[#1E2421] hover:bg-[#F2EFE6]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          active ? 'text-white/85' : tab.tone
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Clean Single-Row Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE6] rounded-xl"
                role="group"
                aria-label="Dietary filter"
              >
                {dietOptions.map((opt) => {
                  const active = filters.foodType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeFilters({ ...filters, foodType: opt.id })}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white text-[#1E2421] shadow-xs'
                          : 'text-[#525F58] hover:text-[#1E2421]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <select
                  aria-label="Sort recipes"
                  value={filters.sortBy}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, sortBy: e.target.value as SortOption })
                  }
                  className="py-2 px-3 text-xs sm:text-sm font-medium bg-white border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:border-[#2D8A4E] focus:outline-none"
                >
                  <option value="best-match">Sort: Best Match</option>
                  <option value="fastest">Sort: Fastest</option>
                  <option value="easiest">Sort: Easiest</option>
                </select>

                <button
                  type="button"
                  onClick={() => setShowMoreFilters((prev) => !prev)}
                  aria-expanded={showMoreFilters}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    showMoreFilters || activeExtraFilterCount > 0
                      ? 'bg-[#E6F4EB] border-[#2D8A4E] text-[#1E4D30]'
                      : 'bg-white border-[#E4DFD3] text-[#1E2421] hover:bg-[#F2EFE6]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                  {activeExtraFilterCount > 0 && (
                    <span className="text-xs font-bold tabular-nums">({activeExtraFilterCount})</span>
                  )}
                </button>
              </div>
            </div>

            {/* Collapsible Secondary Filters */}
            {showMoreFilters && (
              <div className="mb-6 p-4 sm:p-5 bg-white border border-[#E4DFD3] rounded-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                  <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#525F58]">
                    <span>Recipe name</span>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-[#6B7770] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        placeholder="Biryani, Pasta, Soup..."
                        value={filters.searchQuery}
                        onChange={(e) => onChangeFilters({ ...filters, searchQuery: e.target.value })}
                        className="w-full pl-8 pr-3 py-2 text-sm font-normal bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:bg-white focus:border-[#2D8A4E] focus:outline-none"
                      />
                    </div>
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#525F58]">
                    <span>Cuisine</span>
                    <select
                      value={filters.cuisine}
                      onChange={(e) => onChangeFilters({ ...filters, cuisine: e.target.value })}
                      className="py-2 px-3 text-sm font-normal bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:border-[#2D8A4E] focus:outline-none"
                    >
                      {cuisines.map((c) => (
                        <option key={c} value={c}>
                          {c === 'all' ? 'All Cuisines' : c}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#525F58]">
                    <span>Total time</span>
                    <select
                      value={filters.maxTime}
                      onChange={(e) => onChangeFilters({ ...filters, maxTime: e.target.value })}
                      className="py-2 px-3 text-sm font-normal bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:border-[#2D8A4E] focus:outline-none"
                    >
                      <option value="all">Any Time</option>
                      <option value="15">Under 15 min</option>
                      <option value="25">Under 25 min</option>
                      <option value="35">Under 35 min</option>
                      <option value="45">Under 45 min</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#525F58]">
                    <span>Difficulty</span>
                    <select
                      value={filters.difficulty}
                      onChange={(e) =>
                        onChangeFilters({
                          ...filters,
                          difficulty: e.target.value as 'all' | Difficulty,
                        })
                      }
                      className="py-2 px-3 text-sm font-normal bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] focus:border-[#2D8A4E] focus:outline-none"
                    >
                      <option value="all">Any Difficulty</option>
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </label>
                </div>

                {(activeExtraFilterCount > 0 || filters.foodType !== 'all') && (
                  <div className="mt-3.5 pt-3 border-t border-[#E4DFD3] flex justify-end">
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="text-xs font-semibold text-[#B83227] hover:underline"
                    >
                      Reset all filters
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Calm Context Count Line */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm text-[#525F58]">
              <p className="tabular-nums">
                {hasIngredients ? (
                  <>
                    <strong className="font-semibold text-[#1E2421]">{totalItems}</strong> matching{' '}
                    {totalItems === 1 ? 'recipe' : 'recipes'}
                    {hiddenBelow50Count > 0 && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <button
                          type="button"
                          onClick={() => onChangeFilters({ ...filters, matchFilter: 'all' })}
                          className="text-[#2D8A4E] font-medium hover:underline"
                        >
                          Show {hiddenBelow50Count} under 50%
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    Showing <strong className="font-semibold text-[#1E2421]">{totalItems}</strong>{' '}
                    recipes
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>Add pantry items to rank by what you have</span>
                  </>
                )}
              </p>
            </div>

            {/* Results Grid / Empty State */}
            {totalItems === 0 ? (
              <div className="bg-white border border-[#E4DFD3] rounded-2xl px-6 py-14 text-center">
                <h2 className="font-display text-2xl font-semibold text-[#1E2421] mb-2">
                  No recipes match right now
                </h2>
                <p className="text-sm sm:text-base text-[#525F58] max-w-md mx-auto mb-6">
                  {hiddenBelow50Count > 0
                    ? `None reached 50% with your current filters, though ${hiddenBelow50Count} recipes have partial matches under 50%.`
                    : 'Try widening your diet, cuisine, or time filters.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {hiddenBelow50Count > 0 && (
                    <button
                      type="button"
                      onClick={() => onChangeFilters({ ...filters, matchFilter: 'all' })}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors tabular-nums"
                    >
                      Show {hiddenBelow50Count} partial matches
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="px-5 py-2.5 text-sm font-semibold text-[#1E2421] border border-[#E4DFD3] hover:bg-[#F2EFE6] rounded-lg transition-colors"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            ) : hasIngredients && filters.sortBy === 'best-match' ? (
              <>
                {renderGroupSection(
                  'Ready to Cook',
                  'Every essential ingredient is in your pantry.',
                  'text-[#2D8A4E]',
                  groupedPageItems.ready,
                  groupCounts.ready
                )}
                {renderGroupSection(
                  'Almost Ready',
                  '80–99% match — just one or two items away.',
                  'text-[#236E3E]',
                  groupedPageItems.almost,
                  groupCounts.almost
                )}
                {renderGroupSection(
                  'Partial Match',
                  '50–79% match — good ideas if you can grab a few extras.',
                  'text-[#C9581A]',
                  groupedPageItems.partial,
                  groupCounts.partial
                )}
                {renderGroupSection(
                  'Under 50% Match',
                  'Shown because you included lower matches.',
                  'text-[#525F58]',
                  groupedPageItems.low,
                  groupCounts.low
                )}
              </>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
                {pageItems.map((matchResult) => (
                  <RecipeCard
                    key={matchResult.recipe.id}
                    matchResult={matchResult}
                    hasSelectedIngredients={hasIngredients}
                    isFavourite={favourites.includes(matchResult.recipe.id)}
                    onToggleFavourite={onToggleFavourite}
                    onOpenRecipe={onOpenRecipe}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                className="mt-10 flex items-center justify-center gap-4"
                aria-label="Recipe results pagination"
              >
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => goToPage(currentPage - 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg border border-[#E4DFD3] bg-white text-[#1E2421] hover:bg-[#F2EFE6] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <span className="text-sm font-medium text-[#525F58] tabular-nums">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg border border-[#E4DFD3] bg-white text-[#1E2421] hover:bg-[#F2EFE6] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Pantry Drawer */}
      {mobilePantryOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end" role="dialog" aria-modal="true" aria-label="Pantry ingredient selector">
          <button
            type="button"
            aria-label="Close pantry drawer"
            onClick={() => setMobilePantryOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-sm h-full bg-[#FAF8F3] shadow-2xl flex flex-col">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E4DFD3] bg-white">
              <span className="font-display text-lg font-semibold text-[#1E2421]">
                Pantry Ingredients
              </span>
              <button
                type="button"
                onClick={() => setMobilePantryOpen(false)}
                aria-label="Close pantry drawer"
                className="w-9 h-9 rounded-lg border border-[#E4DFD3] flex items-center justify-center text-[#1E2421]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <IngredientSelector
                selectedIngredients={selectedIngredients}
                onAddIngredient={onAddIngredient}
                onRemoveIngredient={onRemoveIngredient}
                onClearAll={onClearAll}
                onLoadSample={handleLoadSample}
              />
            </div>
            <div className="p-4 border-t border-[#E4DFD3] bg-white">
              <button
                type="button"
                onClick={() => setMobilePantryOpen(false)}
                className="w-full py-3 text-sm font-semibold text-white bg-[#E86F2C] hover:bg-[#C9581A] rounded-xl transition-colors tabular-nums"
              >
                See {totalItems} {totalItems === 1 ? 'Recipe' : 'Recipes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
