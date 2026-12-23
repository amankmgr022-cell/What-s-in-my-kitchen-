import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PopularRecipesPage from './pages/PopularRecipesPage';
import FindRecipesPage from './pages/FindRecipesPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import FavouritesPage from './pages/FavouritesPage';
import AboutPage from './pages/AboutPage';
import { ALL_LIBRARY_INGREDIENTS } from './data/ingredientLibrary';
import {
  evaluateAllRecipes,
  getAllRecipes,
  getRecipeIngredientNames,
} from './services/recipeRepository';
import type { MatchResult, PageId, RecipeFilters } from './types/recipe';
import {
  formatIngredientDisplay,
  loadFromStorage,
  normalizeIngredient,
  saveToStorage,
} from './utils/ingredientMatcher';

const STORAGE_KEYS = {
  FAVOURITES: 'wimk_favourites_v1',
  INGREDIENTS: 'wimk_selected_ingredients_v1',
};

const DEFAULT_FILTERS: RecipeFilters = {
  searchQuery: '',
  foodType: 'all',
  cuisine: 'all',
  difficulty: 'all',
  maxTime: 'all',
  matchFilter: '50+',
  sortBy: 'best-match',
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [previousPage, setPreviousPage] = useState<PageId>('find');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  const [selectedIngredients, setSelectedIngredients] = useState<string[]>(() => {
    const saved = loadFromStorage<string[]>(STORAGE_KEYS.INGREDIENTS, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [favourites, setFavourites] = useState<string[]>(() => {
    const saved = loadFromStorage<string[]>(STORAGE_KEYS.FAVOURITES, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [filters, setFilters] = useState<RecipeFilters>(DEFAULT_FILTERS);
  const recipes = useMemo(() => getAllRecipes(), []);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.INGREDIENTS, selectedIngredients);
  }, [selectedIngredients]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.FAVOURITES, favourites);
  }, [favourites]);

  const allKnownIngredients = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of ALL_LIBRARY_INGREDIENTS) {
      map.set(normalizeIngredient(item.name), item.name);
    }
    for (const ingName of getRecipeIngredientNames()) {
      const norm = normalizeIngredient(ingName);
      if (!map.has(norm)) map.set(norm, ingName);
    }
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, []);

  const evaluatedRecipes = useMemo(
    () => evaluateAllRecipes(selectedIngredients),
    [selectedIngredients]
  );

  const evaluatedRecipesMap = useMemo(() => {
    const map = new Map<string, MatchResult>();
    for (const item of evaluatedRecipes) map.set(item.recipe.id, item);
    return map;
  }, [evaluatedRecipes]);

  const handleAddIngredient = (rawName: string) => {
    const formatted = formatIngredientDisplay(rawName);
    const norm = normalizeIngredient(formatted);
    if (!norm) return;
    setSelectedIngredients((prev) =>
      prev.some((existing) => normalizeIngredient(existing) === norm) ? prev : [...prev, formatted]
    );
  };

  const handleRemoveIngredient = (rawName: string) => {
    const norm = normalizeIngredient(rawName);
    setSelectedIngredients((prev) => prev.filter((item) => normalizeIngredient(item) !== norm));
  };

  const handleToggleFavourite = (recipeId: string) => {
    setFavourites((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );
  };

  const handleNavigate = (pageId: PageId) => {
    setActivePage(pageId);
    setSelectedRecipeId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRecipe = (recipeId: string) => {
    if (activePage !== 'detail') setPreviousPage(activePage);
    setSelectedRecipeId(recipeId);
    setActivePage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1E2421]">
      <Navbar
        activePage={activePage === 'detail' ? previousPage : activePage}
        isHome={activePage === 'home'}
        onNavigate={handleNavigate}
        favouritesCount={favourites.length}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage recipeCount={recipes.length} onNavigate={handleNavigate} />
        )}

        {activePage === 'popular' && (
          <PopularRecipesPage
            evaluatedRecipesMap={evaluatedRecipesMap}
            hasSelectedIngredients={selectedIngredients.length > 0}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
            onOpenRecipe={handleOpenRecipe}
            onNavigate={handleNavigate}
            totalRecipeCount={recipes.length}
          />
        )}

        {activePage === 'find' && (
          <FindRecipesPage
            recipes={recipes}
            evaluatedRecipes={evaluatedRecipes}
            selectedIngredients={selectedIngredients}
            onAddIngredient={handleAddIngredient}
            onRemoveIngredient={handleRemoveIngredient}
            onClearAll={() => setSelectedIngredients([])}
            allKnownIngredients={allKnownIngredients}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
            onOpenRecipe={handleOpenRecipe}
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          />
        )}

        {activePage === 'detail' && (
          <RecipeDetailPage
            matchResult={selectedRecipeId ? evaluatedRecipesMap.get(selectedRecipeId) : undefined}
            hasSelectedIngredients={selectedIngredients.length > 0}
            isFavourite={selectedRecipeId ? favourites.includes(selectedRecipeId) : false}
            onToggleFavourite={handleToggleFavourite}
            onBack={() => {
              setActivePage(previousPage || 'find');
              setSelectedRecipeId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onAddIngredient={handleAddIngredient}
          />
        )}

        {activePage === 'favourites' && (
          <FavouritesPage
            evaluatedRecipes={evaluatedRecipes}
            favourites={favourites}
            hasSelectedIngredients={selectedIngredients.length > 0}
            onToggleFavourite={handleToggleFavourite}
            onOpenRecipe={handleOpenRecipe}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onNavigate={handleNavigate} recipeCount={recipes.length} />
        )}
      </main>

      <footer className="bg-white border-t border-[#E4DFD3] py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[#525F58]">
          <p>
            <strong className="font-semibold text-[#1E2421]">What's in My Kitchen?</strong> — Cook
            with what you already have.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => handleNavigate('home')} className="hover:text-[#2D8A4E] transition-colors">
              Home
            </button>
            <button type="button" onClick={() => handleNavigate('popular')} className="hover:text-[#2D8A4E] transition-colors">
              Popular Recipes
            </button>
            <button type="button" onClick={() => handleNavigate('find')} className="hover:text-[#2D8A4E] transition-colors">
              Find Recipes
            </button>
            <button type="button" onClick={() => handleNavigate('favourites')} className="hover:text-[#2D8A4E] transition-colors">
              Favourites
            </button>
            <button type="button" onClick={() => handleNavigate('about')} className="hover:text-[#2D8A4E] transition-colors">
              About
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
