export type FoodType = 'vegetarian' | 'non-vegetarian' | 'vegan' | 'egg-based';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type SortOption = 'best-match' | 'fastest' | 'easiest';
export type MatchFilter = '50+' | '100' | '80+' | 'all';
export type PageId = 'home' | 'popular' | 'find' | 'recipes' | 'favourites' | 'about' | 'detail';

export interface IngredientItem {
  name: string;
  quantity: number;
  unit: string;
  essential: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  foodType: FoodType;
  prepTime: number;
  cookTime: number;
  totalTime: number;
  difficulty: Difficulty;
  servings: number;
  image: string;
  imageCredit: string;
  imageSourceUrl: string;
  ingredients: IngredientItem[];
  instructions: string[];
  tags?: string[];
}

export interface SubstitutedMatch {
  ingredient: IngredientItem;
  substitutedWith: string;
}

export interface MatchResult {
  recipe: Recipe;
  matchPercentage: number;
  flexiblePercentage: number;
  matchGroup: 'ready' | 'almost' | 'partial' | 'below-50';
  matchLabel: string;
  totalEssential: number;
  availableEssential: IngredientItem[];
  substitutedEssential: SubstitutedMatch[];
  missingEssential: IngredientItem[];
  availableOptional: IngredientItem[];
  substitutedOptional: SubstitutedMatch[];
  missingOptional: IngredientItem[];
}

export interface RecipeFilters {
  searchQuery: string;
  foodType: 'all' | FoodType;
  cuisine: string;
  difficulty: 'all' | Difficulty;
  maxTime: string;
  matchFilter: MatchFilter;
  sortBy: SortOption;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface CollectionValidationReport {
  total: number;
  validCount: number;
  invalidRecipes: Array<{ id?: string; name?: string; errors: string[] }>;
  duplicateIds: string[];
  duplicateNames: string[];
  warnings: Array<{ id?: string; name?: string; warnings: string[] }>;
  isHealthy: boolean;
}

export interface RecipeQueryResult {
  items: MatchResult[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  groupCounts: {
    ready: number;
    almost: number;
    partial: number;
    low: number;
  };
  hiddenBelow50Count: number;
}
