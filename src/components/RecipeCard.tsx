import { Link, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { getRecipePath } from '../services/recipeRepository';
import type { MatchResult } from '../types/recipe';
import RecipeImage from './RecipeImage';

const FOOD_TYPE_LABELS: Record<string, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'egg-based': 'Egg-Based',
  'non-vegetarian': 'Non-Veg',
};

interface RecipeCardProps {
  matchResult: MatchResult;
  hasSelectedIngredients: boolean;
  isFavourite: boolean;
  onToggleFavourite: (recipeId: string) => void;
  onOpenRecipe?: (recipeId: string) => void;
}

export default function RecipeCard({
  matchResult,
  hasSelectedIngredients,
  isFavourite,
  onToggleFavourite,
}: RecipeCardProps) {
  const location = useLocation();
  const {
    recipe,
    matchPercentage,
    availableEssential,
    substitutedEssential,
    missingEssential,
    totalEssential,
  } = matchResult;

  const recipeUrl = getRecipePath(recipe.id);
  const dietLabel = FOOD_TYPE_LABELS[recipe.foodType] || recipe.foodType;
  const matchColor =
    matchPercentage === 100
      ? 'text-[#2D8A4E]'
      : matchPercentage >= 80
      ? 'text-[#236E3E]'
      : matchPercentage >= 50
      ? 'text-[#C9581A]'
      : 'text-[#525F58]';

  return (
    <article className="relative group bg-white border border-[#E4DFD3] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CFC8B7] hover:shadow-[0_10px_28px_rgba(30,36,33,0.08)] focus-within:ring-2 focus-within:ring-[#2D8A4E]">
      <div className="relative aspect-[4/3] bg-[#F2EFE6] overflow-hidden">
        <RecipeImage
          recipe={recipe}
          className="transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent pointer-events-none"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavourite(recipe.id);
          }}
          aria-label={isFavourite ? `Remove ${recipe.name} from favourites` : `Save ${recipe.name} to favourites`}
          aria-pressed={isFavourite}
          className={`absolute top-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center border shadow-xs transition-all ${
            isFavourite
              ? 'bg-white border-white text-[#D63638]'
              : 'bg-white/90 border-white/60 text-[#1E2421] hover:bg-white'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavourite ? 'currentColor' : 'none'} strokeWidth={2} />
        </button>

        {hasSelectedIngredients && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 shadow-xs text-xs font-semibold tabular-nums text-[#1E2421]">
            <span className={matchColor}>{matchPercentage}% exact</span>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <p className="text-xs text-[#525F58] font-medium mb-1.5 tabular-nums">
          {recipe.cuisine}
          <span aria-hidden="true" className="mx-1.5">·</span>
          {dietLabel}
          <span aria-hidden="true" className="mx-1.5">·</span>
          {recipe.totalTime} min
        </p>

        <h3 className="font-display text-lg font-semibold text-[#1E2421] leading-snug mb-1.5 group-hover:text-[#2D8A4E] transition-colors">
          <Link
            to={recipeUrl}
            state={{ from: `${location.pathname}${location.search}` }}
            className="focus:outline-none after:absolute after:inset-0 after:z-10"
          >
            {recipe.name}
          </Link>
        </h3>

        <p className="text-sm text-[#525F58] leading-relaxed line-clamp-2 flex-1">
          {recipe.description}
        </p>

        {hasSelectedIngredients && (
          <div className="mt-4 pt-3 border-t border-[#E4DFD3] text-xs space-y-2">
            <div className="h-1.5 w-full rounded-full bg-[#F2EFE6] overflow-hidden" aria-hidden="true">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  matchPercentage === 100
                    ? 'bg-[#2D8A4E]'
                    : matchPercentage >= 80
                    ? 'bg-[#469A63]'
                    : matchPercentage >= 50
                    ? 'bg-[#E86F2C]'
                    : 'bg-[#A6AEA9]'
                }`}
                style={{ width: `${matchPercentage}%` }}
              />
            </div>
            <p className="font-semibold text-[#1E2421] tabular-nums">
              {availableEssential.length}/{totalEssential} essential exact
              {substitutedEssential.length > 0 && (
                <span className="text-[#236E3E] font-medium">
                  {' '}({substitutedEssential.length} sub)
                </span>
              )}
            </p>
            {missingEssential.length === 0 && substitutedEssential.length === 0 ? (
              <p className="text-[#2D8A4E] font-medium">Ready to cook with your pantry</p>
            ) : missingEssential.length === 0 ? (
              <p className="text-[#525F58] truncate">
                Sub: {substitutedEssential[0].ingredient.name} → {substitutedEssential[0].substitutedWith}
              </p>
            ) : (
              <p className="text-[#C9581A] font-medium truncate">
                Missing: {missingEssential.slice(0, 2).map((i) => i.name).join(', ')}
                {missingEssential.length > 2 ? ` +${missingEssential.length - 2} more` : ''}
              </p>
            )}
          </div>
        )}

        {!hasSelectedIngredients && (
          <div className="mt-4 pt-3 border-t border-[#E4DFD3] flex items-center justify-between text-xs text-[#525F58] font-medium tabular-nums">
            <span>
              {recipe.difficulty}
              <span aria-hidden="true" className="mx-1.5">·</span>
              {recipe.servings} servings
            </span>
            <span className="text-[#2D8A4E] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              View recipe
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
