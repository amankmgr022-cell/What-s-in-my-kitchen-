import type { Recipe } from '../../types/recipe';
import { indianRecipes } from './indian';
import { italianRecipes } from './italian';
import { chineseRecipes } from './chinese';
import { japaneseRecipes } from './japanese';
import { mexicanRecipes } from './mexican';
import { mediterraneanRecipes } from './mediterranean';
import { thaiRecipes } from './thai';
import { americanRecipes } from './american';
import { middleEasternRecipes } from './middleEastern';
import { internationalRecipes } from './international';
import { indianExtraRecipes } from './indianExtra';
import { breakfastAndBrunchRecipes } from './breakfastAndBrunch';
import { dessertsAndBakingRecipes } from './dessertsAndBaking';
import { beveragesRecipes } from './beverages';
import { europeanExtraRecipes } from './europeanExtra';
import { asianExtraRecipes } from './asianExtra';
import { americasAndMenaExtraRecipes } from './americasAndMenaExtra';
import { quickSnacksAndSaladsRecipes } from './quickSnacksAndSalads';
import { indianWave2Recipes } from './indianWave2';
import { italianWave2Recipes } from './italianWave2';
import { eastAsianWave2Recipes } from './eastAsianWave2';
import { southeastAsianWave2Recipes } from './southeastAsianWave2';
import { europeanWave2Recipes } from './europeanWave2';
import { americasWave2Recipes } from './americasWave2';
import { menaAfricaWave2Recipes } from './menaAfricaWave2';
import { breakfastSnacksWave2Recipes } from './breakfastSnacksWave2';
import { soupsSaladsWave2Recipes } from './soupsSaladsWave2';
import { dessertsDrinksWave2Recipes } from './dessertsDrinksWave2';

export const recipes: Recipe[] = [
  ...indianRecipes,
  ...italianRecipes,
  ...chineseRecipes,
  ...japaneseRecipes,
  ...mexicanRecipes,
  ...mediterraneanRecipes,
  ...thaiRecipes,
  ...americanRecipes,
  ...middleEasternRecipes,
  ...internationalRecipes,
  ...indianExtraRecipes,
  ...breakfastAndBrunchRecipes,
  ...dessertsAndBakingRecipes,
  ...beveragesRecipes,
  ...europeanExtraRecipes,
  ...asianExtraRecipes,
  ...americasAndMenaExtraRecipes,
  ...quickSnacksAndSaladsRecipes,
  ...indianWave2Recipes,
  ...italianWave2Recipes,
  ...eastAsianWave2Recipes,
  ...southeastAsianWave2Recipes,
  ...europeanWave2Recipes,
  ...americasWave2Recipes,
  ...menaAfricaWave2Recipes,
  ...breakfastSnacksWave2Recipes,
  ...soupsSaladsWave2Recipes,
  ...dessertsDrinksWave2Recipes,
];
