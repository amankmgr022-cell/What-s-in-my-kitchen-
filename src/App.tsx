import { useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PopularRecipesPage from './pages/PopularRecipesPage';
import RecipesPage from './pages/RecipesPage';
import FindRecipesPage from './pages/FindRecipesPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import FavouritesPage from './pages/FavouritesPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import { ALL_LIBRARY_INGREDIENTS } from './data/ingredientLibrary';
import {
  evaluateAllRecipes,
  getAllRecipes,
  getRecipeIngredientNames,
  getRecipePath,
} from './services/recipeRepository';
import type { MatchResult, PageId, RecipeFilters } from './types/recipe';
import {
  formatIngredientDisplay,
  loadFromStorage,
  normalizeIngredient,
  saveToStorage,
} from './utils/ingredientMatcher';
import {
  applyDocumentSEO,
  buildHomeSEO,
  buildNotFoundSEO,
  buildStaticPageSEO,
} from './utils/seo';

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

const PAGE_TO_PATH: Record<Exclude<PageId, 'detail'>, string> = {
  home: '/',
  popular: '/popular',
  recipes: '/recipes',
  find: '/find',
  favourites: '/favourites',
  about: '/about',
};

function getActivePageFromPath(pathname: string): PageId {
  if (pathname === '/') return 'home';
  if (pathname === '/popular') return 'popular';
  if (pathname === '/recipes' || pathname === '/recipes/') return 'recipes';
  if (pathname === '/find') return 'find';
  if (pathname === '/favourites') return 'favourites';
  if (pathname === '/about') return 'about';
  if (pathname.startsWith('/recipes/')) return 'detail';
  return 'find';
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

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

  // Scroll to top cleanly when navigating between routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Apply SEO metadata for non-recipe routes (RecipeDetailPage manages /recipes/:slug)
  useEffect(() => {
    const path = location.pathname;
    if (path === '/') {
      applyDocumentSEO(buildHomeSEO());
    } else if (path === '/popular') {
      applyDocumentSEO(buildStaticPageSEO('/popular', recipes.length));
    } else if (path === '/recipes' || path === '/recipes/') {
      applyDocumentSEO(buildStaticPageSEO('/recipes', recipes.length));
    } else if (path === '/find') {
      applyDocumentSEO(buildStaticPageSEO('/find', recipes.length));
    } else if (path === '/favourites') {
      applyDocumentSEO(buildStaticPageSEO('/favourites', recipes.length));
    } else if (path === '/about') {
      applyDocumentSEO(buildStaticPageSEO('/about', recipes.length));
    } else if (!path.startsWith('/recipes/')) {
      applyDocumentSEO(buildNotFoundSEO());
    }
  }, [location.pathname, recipes.length]);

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
    if (pageId === 'detail') return;
    navigate(PAGE_TO_PATH[pageId]);
  };

  const handleOpenRecipe = (recipeId: string) => {
    navigate(getRecipePath(recipeId), {
      state: { from: `${location.pathname}${location.search}` },
    });
  };

  const activePage = getActivePageFromPath(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1E2421]">
      <Navbar
        activePage={activePage}
        isHome={location.pathname === '/'}
        onNavigate={handleNavigate}
        favouritesCount={favourites.length}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage recipeCount={recipes.length} onNavigate={handleNavigate} />}
          />
          <Route
            path="/popular"
            element={
              <PopularRecipesPage
                evaluatedRecipesMap={evaluatedRecipesMap}
                hasSelectedIngredients={selectedIngredients.length > 0}
                favourites={favourites}
                onToggleFavourite={handleToggleFavourite}
                onOpenRecipe={handleOpenRecipe}
                onNavigate={handleNavigate}
                totalRecipeCount={recipes.length}
              />
            }
          />
          <Route
            path="/find"
            element={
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
            }
          />
          <Route
            path="/recipes"
            element={
              <RecipesPage
                evaluatedRecipes={evaluatedRecipes}
                totalRecipeCount={recipes.length}
                favourites={favourites}
                onToggleFavourite={handleToggleFavourite}
                onOpenRecipe={handleOpenRecipe}
              />
            }
          />
          <Route
            path="/recipes/:slug"
            element={
              <RecipeDetailPage
                evaluatedRecipesMap={evaluatedRecipesMap}
                hasSelectedIngredients={selectedIngredients.length > 0}
                favourites={favourites}
                onToggleFavourite={handleToggleFavourite}
                onAddIngredient={handleAddIngredient}
              />
            }
          />
          <Route
            path="/favourites"
            element={
              <FavouritesPage
                evaluatedRecipes={evaluatedRecipes}
                favourites={favourites}
                hasSelectedIngredients={selectedIngredients.length > 0}
                onToggleFavourite={handleToggleFavourite}
                onOpenRecipe={handleOpenRecipe}
                onNavigate={handleNavigate}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutPage onNavigate={handleNavigate} recipeCount={recipes.length} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="bg-white border-t border-[#E4DFD3] py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[#525F58]">
          <p>
            <strong className="font-semibold text-[#1E2421]">What's in My Kitchen?</strong> — Cook
            with what you already have.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/" className="hover:text-[#2D8A4E] transition-colors">
              Home
            </Link>
            <Link to="/popular" className="hover:text-[#2D8A4E] transition-colors">
              Popular Recipes
            </Link>
            <Link to="/recipes" className="hover:text-[#2D8A4E] transition-colors">
              Recipes
            </Link>
            <Link to="/find" className="hover:text-[#2D8A4E] transition-colors">
              Find Recipes
            </Link>
            <Link to="/favourites" className="hover:text-[#2D8A4E] transition-colors">
              Favourites
            </Link>
            <Link to="/about" className="hover:text-[#2D8A4E] transition-colors">
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
