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
  Korean: 'from-[#F4E3E1] to-[#E6C9C6]',
  French: 'from-[#ECEBF4] to-[#D5D3E7]',
  Spanish: 'from-[#F8E9D8] to-[#ECD0B2]',
  Vietnamese: 'from-[#E6F1E8] to-[#CBE0CE]',
  Turkish: 'from-[#F6E6E0] to-[#E9CCC1]',
  Brazilian: 'from-[#E7F0E1] to-[#CFDFC5]',
  Greek: 'from-[#E4EFF4] to-[#C7DDE7]',
  British: 'from-[#ECECE7] to-[#D6D6CC]',
  German: 'from-[#F2EBDF] to-[#E1D5C1]',
  Polish: 'from-[#F1E7EA] to-[#DFCDD3]',
  Portuguese: 'from-[#E5EFEF] to-[#C9DEDE]',
  Hungarian: 'from-[#F6E5DE] to-[#E8C9BC]',
  Indonesian: 'from-[#F3E9DC] to-[#E3D1BA]',
  Malaysian: 'from-[#EFECE0] to-[#DED8C2]',
  Filipino: 'from-[#F4ECE3] to-[#E5D6C5]',
  Moroccan: 'from-[#F7E7DA] to-[#EACCB5]',
  Lebanese: 'from-[#E8F0E8] to-[#CEE0CE]',
  Egyptian: 'from-[#F3EBD9] to-[#E3D4B5]',
  Caribbean: 'from-[#F7EED4] to-[#EBDCA9]',
  Peruvian: 'from-[#E8F0EC] to-[#CDE0D7]',
  Argentine: 'from-[#EFE9E4] to-[#DDD2C9]',
  Ethiopian: 'from-[#F5E8DC] to-[#E6CEB8]',
  Nigerian: 'from-[#F4E7DA] to-[#E5CCB4]',
  Russian: 'from-[#EAEBF0] to-[#D4D6E0]',
  Swedish: 'from-[#E7EEF3] to-[#CDDBE5]',
  International: 'from-[#EBF2EC] to-[#D6E6D9]',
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
