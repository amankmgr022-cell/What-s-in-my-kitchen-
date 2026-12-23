import { useEffect, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import type { Recipe } from '../types/recipe';

const CUISINE_SURFACES: Record<string, string> = {
  Indian: 'from-[#F8EAD9] to-[#EED4B8]',
  Italian: 'from-[#E8F1E7] to-[#D1E3CE]',
  Chinese: 'from-[#F6E4E1] to-[#E8C8C3]',
  Japanese: 'from-[#E6ECF3] to-[#CDD9E8]',
  Mexican: 'from-[#F7EED7] to-[#EBD9AF]',
  Mediterranean: 'from-[#E3F0EE] to-[#C8DFDC]',
  Thai: 'from-[#EFE8F3] to-[#DDD0E5]',
  American: 'from-[#F5E7DD] to-[#E7CEBC]',
  'Middle Eastern': 'from-[#F2E9DE] to-[#E0CEB9]',
};

interface RecipeImageProps {
  recipe: Recipe;
  className?: string;
}

export default function RecipeImage({ recipe, className = '' }: RecipeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [recipe?.id, recipe?.image]);

  if (!recipe || !recipe.image || hasError) {
    const surface = CUISINE_SURFACES[recipe?.cuisine] || 'from-[#EBF2EC] to-[#D6E6D9]';
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${surface} flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        role="img"
        aria-label={`${recipe?.name || 'Recipe'} culinary illustration`}
      >
        <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center text-[#2D8A4E] mb-3">
          <UtensilsCrossed className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <p className="font-display text-base font-medium text-[#1E2421] leading-snug max-w-[18ch]">
          {recipe?.name || 'Home Kitchen Dish'}
        </p>
        <p className="mt-1 text-xs font-medium text-[#525F58]">
          {recipe?.cuisine || 'Home Kitchen'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={recipe.image}
      alt={recipe.name}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
