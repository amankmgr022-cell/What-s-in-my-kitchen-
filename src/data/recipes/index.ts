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
];
