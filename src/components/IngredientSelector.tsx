import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { ALL_LIBRARY_INGREDIENTS, INGREDIENT_CATEGORIES } from '../data/ingredientLibrary';
import { normalizeIngredient } from '../utils/ingredientMatcher';

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  vegetables: 'Vegetables',
  fruits: 'Fruits',
  dairy: 'Dairy & alt.',
  eggs: 'Eggs',
  'meat-and-poultry': 'Meat',
  'fish-and-seafood': 'Seafood',
  'grains-and-cereals': 'Grains',
  'pulses-and-legumes': 'Legumes',
  spices: 'Spices',
  herbs: 'Herbs',
  'sauces-and-condiments': 'Oils & sauces',
  'nuts-and-seeds': 'Nuts & seeds',
  'baking-ingredients': 'Baking',
  'beverages-and-pantry': 'Pantry & drinks',
};

function IngredientVisual({ name, icon, image }: { name: string; icon: string; image?: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={name}
        className="w-4 h-4 rounded-sm object-cover shrink-0"
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }
  return (
    <span aria-hidden="true" className="text-sm leading-none shrink-0">
      {icon}
    </span>
  );
}

interface IngredientSelectorProps {
  selectedIngredients: string[];
  onAddIngredient: (name: string) => void;
  onRemoveIngredient: (name: string) => void;
  onClearAll: () => void;
  onLoadSample?: () => void;
}

export default function IngredientSelector({
  selectedIngredients,
  onAddIngredient,
  onRemoveIngredient,
  onClearAll,
  onLoadSample,
}: IngredientSelectorProps) {
  const [librarySearch, setLibrarySearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>(INGREDIENT_CATEGORIES[0].id);

  const selectedNormSet = useMemo(
    () => new Set(selectedIngredients.map((i) => normalizeIngredient(i))),
    [selectedIngredients]
  );

  const iconByNorm = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of ALL_LIBRARY_INGREDIENTS) {
      map.set(normalizeIngredient(item.name), item.icon);
    }
    return map;
  }, []);

  const isSearching = librarySearch.trim().length > 0;

  const displayedItems = useMemo(() => {
    const q = librarySearch.trim().toLowerCase();
    if (q) {
      return ALL_LIBRARY_INGREDIENTS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          normalizeIngredient(item.name).includes(q) ||
          item.categoryName.toLowerCase().includes(q) ||
          (item.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false)
      );
    }
    const category = INGREDIENT_CATEGORIES.find((c) => c.id === activeCategory);
    return category ? category.items.map((i) => ({ ...i, categoryId: category.id, categoryName: category.name })) : [];
  }, [librarySearch, activeCategory]);

  const activeCategoryMeta = useMemo(
    () => INGREDIENT_CATEGORIES.find((c) => c.id === activeCategory) || INGREDIENT_CATEGORIES[0],
    [activeCategory]
  );

  const toggleItem = (name: string) => {
    if (selectedNormSet.has(normalizeIngredient(name))) {
      onRemoveIngredient(name);
    } else {
      onAddIngredient(name);
    }
  };

  const countSelectedInCategory = (categoryId: string) => {
    const cat = INGREDIENT_CATEGORIES.find((c) => c.id === categoryId);
    if (!cat) return 0;
    return cat.items.filter((i) => selectedNormSet.has(normalizeIngredient(i.name))).length;
  };

  return (
    <div className="bg-white border border-[#E4DFD3] rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(30,36,33,0.04)]">
      {/* Selected Pantry Basket */}
      <div className="p-4 sm:p-5 bg-[#FDFCF9]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-baseline gap-2">
            <h2 className="font-display text-lg font-semibold text-[#1E2421]">Your Pantry</h2>
            <span className="text-xs font-semibold text-[#525F58] tabular-nums">
              {selectedIngredients.length}
            </span>
          </div>
          {selectedIngredients.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-semibold text-[#B83227] hover:underline whitespace-nowrap"
            >
              Clear all
            </button>
          )}
        </div>

        {selectedIngredients.length === 0 ? (
          <div className="rounded-xl bg-[#FAF8F3] border border-dashed border-[#D8D1C1] p-3.5 text-center">
            <p className="text-xs text-[#525F58] leading-relaxed">
              Add ingredients above or tap items below to match recipes to your kitchen.
            </p>
            {onLoadSample && (
              <button
                type="button"
                onClick={onLoadSample}
                className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2D8A4E] bg-[#E6F4EB] hover:bg-[#D4ECDD] rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Try sample staples
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-0.5" aria-live="polite">
            {selectedIngredients.map((ing) => {
              const icon = iconByNorm.get(normalizeIngredient(ing));
              return (
                <span
                  key={ing}
                  className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-lg bg-[#E6F4EB] text-[#1E4D30] text-xs font-semibold"
                >
                  {icon && <span aria-hidden="true" className="text-xs leading-none">{icon}</span>}
                  <span>{ing}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveIngredient(ing)}
                    aria-label={`Remove ${ing}`}
                    className="w-5 h-5 rounded inline-flex items-center justify-center hover:bg-[#2D8A4E]/15 text-[#1E4D30] transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Category Ingredient Picker */}
      <div className="p-4 sm:p-5 border-t border-[#E4DFD3] space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-sans text-xs font-semibold text-[#525F58] tracking-wide">
            Browse by category
          </h3>
          <span className="text-[11px] text-[#6B7770] tabular-nums">
            {INGREDIENT_CATEGORIES.length} categories
          </span>
        </div>

        {/* Library search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#6B7770] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={librarySearch}
            onChange={(e) => setLibrarySearch(e.target.value)}
            placeholder="Filter pantry items..."
            aria-label="Search within the ingredient library"
            className="w-full pl-8 pr-3 py-2 text-xs bg-[#FAF8F3] border border-[#E4DFD3] rounded-lg text-[#1E2421] placeholder:text-[#6B7770] focus:bg-white focus:border-[#2D8A4E] focus:outline-none transition-colors"
          />
        </div>

        {/* Category selector */}
        {!isSearching && (
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Ingredient categories"
          >
            {INGREDIENT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              const selectedCount = countSelectedInCategory(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  title={cat.name}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#2D8A4E] text-white shadow-xs'
                      : 'bg-[#FAF8F3] text-[#1E2421] hover:bg-[#F2EFE6]'
                  }`}
                >
                  <span aria-hidden="true" className="text-xs leading-none">{cat.icon}</span>
                  <span>{SHORT_CATEGORY_LABELS[cat.id] || cat.name}</span>
                  {selectedCount > 0 && (
                    <span
                      className={`text-[10px] font-bold tabular-nums ${
                        active ? 'text-white/90' : 'text-[#2D8A4E]'
                      }`}
                    >
                      {selectedCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Category Label */}
        <div className="flex items-center justify-between pt-1">
          <p className="text-xs font-semibold text-[#1E2421] flex items-center gap-1.5">
            {isSearching ? (
              <>
                <span>Matches for "{librarySearch.trim()}"</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">{activeCategoryMeta.icon}</span>
                <span>{activeCategoryMeta.name}</span>
              </>
            )}
          </p>
          <span className="text-[11px] text-[#6B7770] tabular-nums">
            {displayedItems.length} items
          </span>
        </div>

        {/* Item Tap Grid */}
        {displayedItems.length === 0 ? (
          <div className="py-6 text-center">
            <p className="text-xs text-[#525F58] mb-2">No pantry item matches "{librarySearch}".</p>
            <button
              type="button"
              onClick={() => setLibrarySearch('')}
              className="text-xs font-semibold text-[#2D8A4E] hover:underline"
            >
              Clear filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-1.5 max-h-[320px] overflow-y-auto pr-0.5">
            {displayedItems.map((item) => {
              const isSelected = selectedNormSet.has(normalizeIngredient(item.name));
              return (
                <button
                  key={`${item.categoryId}-${item.name}`}
                  type="button"
                  onClick={() => toggleItem(item.name)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-left flex items-center gap-1.5 text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#E6F4EB] border-[#2D8A4E] text-[#1E4D30] font-semibold'
                      : 'bg-white border-[#E4DFD3] text-[#1E2421] hover:bg-[#FAF8F3] hover:border-[#CFC8B7]'
                  }`}
                >
                  <IngredientVisual name={item.name} icon={item.icon} image={item.image} />
                  <span className="flex-1 truncate">{item.name}</span>
                  {isSelected ? (
                    <Check className="w-3.5 h-3.5 text-[#2D8A4E] shrink-0" strokeWidth={2.5} />
                  ) : (
                    <Plus className="w-3 h-3 text-[#88938D] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
