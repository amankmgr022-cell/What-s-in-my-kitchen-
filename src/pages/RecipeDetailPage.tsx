import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus } from 'lucide-react';
import RecipeImage from '../components/RecipeImage';
import NotFoundPage from './NotFoundPage';
import { getRecipeBySlug, getRecipeSlug } from '../services/recipeRepository';
import type { IngredientItem, MatchResult } from '../types/recipe';
import { normalizeIngredient, scaleQuantity } from '../utils/ingredientMatcher';
import { applyDocumentSEO, buildNotFoundSEO, buildRecipeSEO } from '../utils/seo';

const FOOD_TYPE_LABELS: Record<string, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'egg-based': 'Egg-Based',
  'non-vegetarian': 'Non-Vegetarian',
};

interface RecipeDetailPageProps {
  evaluatedRecipesMap: Map<string, MatchResult>;
  hasSelectedIngredients: boolean;
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onAddIngredient: (name: string) => void;
}

export default function RecipeDetailPage({
  evaluatedRecipesMap,
  hasSelectedIngredients,
  favourites,
  onToggleFavourite,
  onAddIngredient,
}: RecipeDetailPageProps) {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const decodedSlug = decodeURIComponent(slug).trim();

  const matchedRecipe = getRecipeBySlug(decodedSlug);
  const canonicalSlug = matchedRecipe ? getRecipeSlug(matchedRecipe.id) : null;
  const matchResult = matchedRecipe ? evaluatedRecipesMap.get(matchedRecipe.id) : undefined;
  const recipe = matchResult?.recipe;
  const isFavourite = recipe ? favourites.includes(recipe.id) : false;

  const [servings, setServings] = useState(recipe?.servings || 2);
  const [preppedSet, setPreppedSet] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings || 2);
      setPreppedSet(new Set());
    }
  }, [recipe?.id]);

  useEffect(() => {
    if (recipe && canonicalSlug) {
      applyDocumentSEO(buildRecipeSEO(recipe, canonicalSlug));
    } else {
      applyDocumentSEO(buildNotFoundSEO());
    }
  }, [recipe, canonicalSlug]);

  // Redirect non-canonical casing/whitespace variants to the canonical lowercase slug
  if (matchedRecipe && canonicalSlug && decodedSlug !== canonicalSlug) {
    return <Navigate to={`/recipes/${canonicalSlug}`} state={location.state} replace />;
  }

  if (!recipe || !matchResult) {
    return <NotFoundPage missingSlug={decodedSlug || slug} />;
  }

  const fromPath = (location.state as { from?: string } | null)?.from;
  const cameFromRecipes = Boolean(fromPath && /^\/recipes(\?|$)/.test(fromPath));
  const handleBack = () => {
    if (fromPath && fromPath.startsWith('/')) {
      navigate(fromPath);
    } else {
      navigate('/find');
    }
  };

  const {
    matchPercentage,
    availableEssential,
    substitutedEssential,
    missingEssential,
    availableOptional,
    substitutedOptional,
    missingOptional,
  } = matchResult;

  const availEssSet = new Set(availableEssential.map((i) => normalizeIngredient(i.name)));
  const subEssMap = new Map(
    substitutedEssential.map((s) => [normalizeIngredient(s.ingredient.name), s.substitutedWith])
  );
  const availOptSet = new Set(availableOptional.map((i) => normalizeIngredient(i.name)));
  const subOptMap = new Map(
    substitutedOptional.map((s) => [normalizeIngredient(s.ingredient.name), s.substitutedWith])
  );

  const essentialIngredients = recipe.ingredients.filter((i) => i.essential);
  const optionalIngredients = recipe.ingredients.filter((i) => !i.essential);

  const togglePrepped = (key: string) => {
    setPreppedSet((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const renderIngredientRow = (ing: IngredientItem, idx: number, isEssential: boolean) => {
    const key = `${isEssential ? 'ess' : 'opt'}-${idx}-${ing.name}`;
    const isChecked = preppedSet.has(key);
    const norm = normalizeIngredient(ing.name);
    const isAvailable = isEssential ? availEssSet.has(norm) : availOptSet.has(norm);
    const subUsed = isEssential ? subEssMap.get(norm) : subOptMap.get(norm);
    const scaled = scaleQuantity(ing.quantity, recipe.servings, servings);

    return (
      <li
        key={key}
        className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#E4DFD3] last:border-b-0"
      >
        <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-[200px]">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => togglePrepped(key)}
            className="w-4 h-4 accent-[#2D8A4E] rounded cursor-pointer shrink-0"
          />
          <span
            className={`text-sm transition-opacity ${
              isChecked ? 'line-through opacity-55' : 'text-[#1E2421]'
            }`}
          >
            <strong className="font-semibold tabular-nums">
              {scaled} {ing.unit}
            </strong>{' '}
            {ing.name}
          </span>
        </label>

        <div className="text-xs font-semibold shrink-0">
          {hasSelectedIngredients ? (
            isAvailable ? (
              <span className="text-[#2D8A4E]">Have exact</span>
            ) : subUsed ? (
              <span className="text-[#1D5B9B]">Sub: {subUsed}</span>
            ) : isEssential ? (
              <button
                type="button"
                onClick={() => onAddIngredient(ing.name)}
                className="text-[#C9581A] hover:underline"
              >
                Missing · Mark as available
              </button>
            ) : (
              <span className="text-[#525F58] font-medium">Optional</span>
            )
          ) : (
            <span className={isEssential ? 'text-[#1E2421] font-medium' : 'text-[#525F58] font-normal'}>
              {isEssential ? 'Essential' : 'Optional'}
            </span>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#525F58] flex flex-wrap items-center gap-1.5">
        <Link to="/" className="hover:text-[#2D8A4E] transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={cameFromRecipes && fromPath ? fromPath : '/find'}
          className="hover:text-[#2D8A4E] transition-colors"
        >
          {cameFromRecipes ? 'Recipes' : 'Find Recipes'}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#1E2421] font-medium truncate max-w-[260px]" aria-current="page">
          {recipe.name}
        </span>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#1E2421] bg-white border border-[#E4DFD3] rounded-lg hover:bg-[#F2EFE6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Results
        </button>

        <button
          type="button"
          onClick={() => onToggleFavourite(recipe.id)}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors ${
            isFavourite
              ? 'bg-[#FDF0E8] border-[#E86F2C] text-[#C9581A]'
              : 'bg-white border-[#E4DFD3] text-[#1E2421] hover:bg-[#F2EFE6]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavourite ? 'currentColor' : 'none'} />
          {isFavourite ? 'Saved in Favourites' : 'Save to Favourites'}
        </button>
      </div>

      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4DFD3] rounded-2xl p-5 sm:p-7 mb-8">
        <div className="lg:col-span-6 flex flex-col gap-2">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F2EFE6]">
            <RecipeImage recipe={recipe} size="detail" />
          </div>
          {recipe.imageCredit && (
            <p className="text-xs text-[#525F58]">
              Photo:{' '}
              {recipe.imageSourceUrl ? (
                <a
                  href={recipe.imageSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2D8A4E] hover:underline"
                >
                  {recipe.imageCredit}
                </a>
              ) : (
                recipe.imageCredit
              )}
            </p>
          )}
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#525F58] mb-2 tabular-nums">
            {recipe.cuisine}
            <span aria-hidden="true" className="mx-1.5">·</span>
            {FOOD_TYPE_LABELS[recipe.foodType] || recipe.foodType}
            {hasSelectedIngredients && (
              <>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="text-[#2D8A4E] font-semibold">
                  {matchPercentage}% exact match
                </span>
              </>
            )}
          </p>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2421] leading-tight">
            {recipe.name}
          </h1>
          <p className="mt-3 text-base text-[#525F58] leading-relaxed">{recipe.description}</p>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E4DFD3] tabular-nums">
            <div>
              <dt className="text-xs text-[#525F58]">Prep time</dt>
              <dd className="text-base font-semibold text-[#1E2421] mt-0.5">{recipe.prepTime} min</dd>
            </div>
            <div>
              <dt className="text-xs text-[#525F58]">Cook time</dt>
              <dd className="text-base font-semibold text-[#1E2421] mt-0.5">{recipe.cookTime} min</dd>
            </div>
            <div>
              <dt className="text-xs text-[#525F58]">Total time</dt>
              <dd className="text-base font-semibold text-[#1E2421] mt-0.5">{recipe.totalTime} min</dd>
            </div>
            <div>
              <dt className="text-xs text-[#525F58]">Difficulty</dt>
              <dd className="text-base font-semibold text-[#1E2421] mt-0.5">{recipe.difficulty}</dd>
            </div>
          </dl>

          {hasSelectedIngredients && (
            <div className="mt-5 text-sm text-[#1E2421] space-y-1 tabular-nums">
              <p>
                <strong className="font-semibold">Essential ingredients:</strong>{' '}
                {availableEssential.length} exact match
                {substitutedEssential.length > 0 && `, ${substitutedEssential.length} substitutable`}
                , {missingEssential.length} missing.
              </p>
              {missingOptional.length > 0 && (
                <p className="text-xs text-[#525F58]">
                  Missing optional: {missingOptional.map((o) => o.name).join(', ')} (never reduces
                  your match percentage).
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Ingredients + Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-5 bg-white border border-[#E4DFD3] rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4DFD3]">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1E2421]">Ingredients</h2>
              <p className="text-xs text-[#525F58] mt-0.5 tabular-nums">
                {preppedSet.size} of {recipe.ingredients.length} prepared
              </p>
            </div>

            <div
              className="inline-flex items-center gap-2 bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg px-2 py-1"
              aria-label="Adjust number of servings"
            >
              <button
                type="button"
                onClick={() => setServings((s) => Math.max(1, s - 1))}
                aria-label="Decrease servings"
                className="w-7 h-7 rounded-md inline-flex items-center justify-center hover:bg-[#E4DFD3] text-[#1E2421] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-sm font-semibold text-[#1E2421] tabular-nums min-w-[68px] text-center">
                {servings} {servings === 1 ? 'serving' : 'servings'}
              </span>
              <button
                type="button"
                onClick={() => setServings((s) => Math.min(24, s + 1))}
                aria-label="Increase servings"
                className="w-7 h-7 rounded-md inline-flex items-center justify-center hover:bg-[#E4DFD3] text-[#1E2421] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="font-sans text-xs font-semibold text-[#525F58] tracking-wide mb-1">
              Essential ({essentialIngredients.length})
            </h3>
            <ul>
              {essentialIngredients.map((ing, idx) => renderIngredientRow(ing, idx, true))}
            </ul>
          </div>

          {optionalIngredients.length > 0 && (
            <div className="mt-6">
              <h3 className="font-sans text-xs font-semibold text-[#525F58] tracking-wide mb-1">
                Optional ({optionalIngredients.length})
              </h3>
              <ul>
                {optionalIngredients.map((ing, idx) => renderIngredientRow(ing, idx, false))}
              </ul>
            </div>
          )}
        </section>

        <section className="lg:col-span-7 bg-white border border-[#E4DFD3] rounded-2xl p-5 sm:p-7">
          <h2 className="font-display text-2xl font-semibold text-[#1E2421] pb-4 border-b border-[#E4DFD3]">
            Instructions
          </h2>
          <ol className="mt-5 space-y-5">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-[#E86F2C] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {index + 1}
                </span>
                <p className="text-sm sm:text-base text-[#1E2421] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
