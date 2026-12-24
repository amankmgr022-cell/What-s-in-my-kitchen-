import type { Difficulty, FoodType, Recipe } from '../../types/recipe';
import { RECIPE_IMAGES } from './imageRegistry';
import { GENERATED_RECIPE_IMAGES } from './generatedImageRegistry';

type RawIngredientTuple = [name: string, quantity: number, unit: string];

export function makeRecipe(
  id: string,
  name: string,
  description: string,
  cuisine: string,
  foodType: FoodType,
  prepTime: number,
  cookTime: number,
  difficulty: Difficulty,
  servings: number,
  imgKey: string,
  essentials: RawIngredientTuple[],
  optionals: RawIngredientTuple[],
  instructions: string[]
): Recipe {
  const imgMeta = RECIPE_IMAGES[imgKey] ||
    GENERATED_RECIPE_IMAGES[id] || {
      url: '',
      credit: 'Built-in dish illustration',
      sourceUrl: '',
    };

  return {
    id,
    name,
    description,
    cuisine,
    foodType,
    prepTime,
    cookTime,
    totalTime: prepTime + cookTime,
    difficulty,
    servings,
    image: imgMeta.url,
    imageCredit: imgMeta.credit,
    imageSourceUrl: imgMeta.sourceUrl,
    ingredients: [
      ...essentials.map(([ingName, quantity, unit]) => ({
        name: ingName,
        quantity,
        unit,
        essential: true,
      })),
      ...optionals.map(([ingName, quantity, unit]) => ({
        name: ingName,
        quantity,
        unit,
        essential: false,
      })),
    ],
    instructions,
  };
}
