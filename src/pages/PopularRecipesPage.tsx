import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import type { FoodType, MatchResult, PageId } from '../types/recipe';

// Curated popular dishes across global cuisines (leading with the 5 locally photographed flagships)
const POPULAR_RECIPE_IDS = [
  'rec-002', // Paneer Butter Masala (Indian, vegetarian)
  'rec-015', // Classic Margherita Pizza (Italian, vegetarian)
  'rec-068', // Shrimp Pad Thai (Thai, non-vegetarian)
  'rec-060', // Shakshuka Poached Eggs (Mediterranean, egg-based)
  'rec-047', // Black Bean Tacos (Mexican, vegan)
  'rec-008', // Butter Chicken (Indian, non-vegetarian)
  'rec-021', // Spaghetti Carbonara (Italian, non-vegetarian)
  'rec-037', // Teriyaki Chicken Bowl (Japanese, non-vegetarian)
  'rec-057', // Greek Village Salad (Mediterranean, vegetarian)
  'rec-077', // Classic Beef Cheeseburger (American, non-vegetarian)
  'rec-088', // Spiced Red Lentil Soup (Middle Eastern, vegan)
  'rec-094', // Korean Vegetable Bibimbap (Korean, egg-based)
];

type DietTab = 'all' | FoodType;

const DIET_TABS: Array<{ id: DietTab; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'egg-based', label: 'Egg-based' },
  { id: 'non-vegetarian', label: 'Non-vegetarian' },
];

interface PopularRecipesPageProps {
  evaluatedRecipesMap: Map<string, MatchResult>;
  hasSelectedIngredients: boolean;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onOpenRecipe: (id: string) => void;
  onNavigate: (page: PageId) => void;
  totalRecipeCount: number;
}

export default function PopularRecipesPage({
  evaluatedRecipesMap,
  hasSelectedIngredients,
  favourites,
  onToggleFavourite,
  onOpenRecipe,
  onNavigate,
  totalRecipeCount,
}: PopularRecipesPageProps) {
  const [dietFilter, setDietFilter] = useState<DietTab>('all');

  const popularItems = useMemo(
    () =>
      POPULAR_RECIPE_IDS.map((id) => evaluatedRecipesMap.get(id)).filter(
        (item): item is MatchResult => Boolean(item)
      ),
    [evaluatedRecipesMap]
  );

  const filteredItems = useMemo(() => {
    if (dietFilter === 'all') return popularItems;
    if (dietFilter === 'vegetarian') {
      return popularItems.filter(
        (item) => item.recipe.foodType === 'vegetarian' || item.recipe.foodType === 'vegan'
      );
    }
    return popularItems.filter((item) => item.recipe.foodType === dietFilter);
  }, [popularItems, dietFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2421]">
            Popular Recipes
          </h1>
          <p className="text-sm sm:text-base text-[#525F58] mt-1 max-w-xl">
            A curated selection of everyday favourites from Indian, Italian, Thai, Mexican,
            Japanese, Mediterranean, Middle Eastern, American, and Korean kitchens.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('find')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D8A4E] hover:underline whitespace-nowrap shrink-0 tabular-nums"
        >
          Search all {totalRecipeCount} recipes
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Diet Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-[#E4DFD3]">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE6] rounded-lg"
          role="tablist"
          aria-label="Filter popular recipes by diet"
        >
          {DIET_TABS.map((tab) => {
            const active = dietFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDietFilter(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#1E2421] shadow-sm'
                    : 'text-[#525F58] hover:text-[#1E2421]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#525F58] tabular-nums">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'recipe' : 'recipes'}
        </p>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white border border-[#E4DFD3] rounded-xl px-6 py-14 text-center">
          <p className="text-base font-medium text-[#1E2421] mb-3">
            No popular recipes match this diet filter.
          </p>
          <button
            type="button"
            onClick={() => setDietFilter('all')}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors"
          >
            Show All Popular Recipes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((matchResult) => (
            <RecipeCard
              key={matchResult.recipe.id}
              matchResult={matchResult}
              hasSelectedIngredients={hasSelectedIngredients}
              isFavourite={favourites.includes(matchResult.recipe.id)}
              onToggleFavourite={onToggleFavourite}
              onOpenRecipe={onOpenRecipe}
            />
          ))}
        </div>
      )}

      {/* Subtle CTA to ingredient matcher */}
      <div className="mt-12 pt-8 border-t border-[#E4DFD3] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#1E2421]">
            Want recipes matched to what you already have?
          </h2>
          <p className="text-sm text-[#525F58] mt-1">
            Add your pantry ingredients to see exact match percentages and smart substitutions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('find')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E86F2C] hover:bg-[#C9581A] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Start Cooking
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
