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
];
