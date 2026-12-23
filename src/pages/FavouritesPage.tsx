import { useMemo } from 'react';
import { Heart } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import type { MatchResult, PageId } from '../types/recipe';

interface FavouritesPageProps {
  evaluatedRecipes: MatchResult[];
  favourites: string[];
  hasSelectedIngredients: boolean;
  onToggleFavourite: (id: string) => void;
  onOpenRecipe: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

export default function FavouritesPage({
  evaluatedRecipes,
  favourites,
  hasSelectedIngredients,
  onToggleFavourite,
  onOpenRecipe,
  onNavigate,
}: FavouritesPageProps) {
  const favouriteItems = useMemo(() => {
    const favSet = new Set(favourites);
    return evaluatedRecipes.filter((item) => favSet.has(item.recipe.id));
  }, [evaluatedRecipes, favourites]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2421]">
            Your Favourite Recipes
          </h1>
          <p className="text-sm sm:text-base text-[#525F58] mt-1">
            Saved locally in your browser so your go-to meals remain ready when you return.
          </p>
        </div>
        {favouriteItems.length > 0 && (
          <p className="text-sm font-medium text-[#525F58] tabular-nums">
            {favouriteItems.length} {favouriteItems.length === 1 ? 'recipe' : 'recipes'} saved
          </p>
        )}
      </div>

      {favouriteItems.length === 0 ? (
        <div className="bg-white border border-[#E4DFD3] rounded-xl px-6 py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-[#FAF8F3] border border-[#E4DFD3] inline-flex items-center justify-center text-[#525F58] mb-4">
            <Heart className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#1E2421] mb-2">
            No favourite recipes yet
          </h2>
          <p className="text-sm sm:text-base text-[#525F58] max-w-md mx-auto mb-6">
            Select the heart icon on any recipe card or detail page to save dishes here for quick
            access later.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('find')}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors"
          >
            Explore Recipes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favouriteItems.map((matchResult) => (
            <RecipeCard
              key={matchResult.recipe.id}
              matchResult={matchResult}
              hasSelectedIngredients={hasSelectedIngredients}
              isFavourite={true}
              onToggleFavourite={onToggleFavourite}
              onOpenRecipe={onOpenRecipe}
            />
          ))}
        </div>
      )}
    </div>
  );
}
