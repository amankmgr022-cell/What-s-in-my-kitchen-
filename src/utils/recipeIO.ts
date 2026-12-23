import type { CollectionValidationReport, Recipe } from '../types/recipe';
import { validateRecipeCollection } from './recipeValidator';

export interface ParseImportResult {
  success: boolean;
  recipes: Recipe[];
  validation: CollectionValidationReport | null;
  error: string | null;
}

export function exportRecipesToJSON(recipeList: Recipe[], pretty = true): string {
  return JSON.stringify(recipeList, null, pretty ? 2 : 0);
}

export function parseAndValidateRecipesJSON(jsonText: string): ParseImportResult {
  try {
    const parsed = JSON.parse(jsonText);
    const list = Array.isArray(parsed) ? parsed : parsed?.recipes;
    if (!Array.isArray(list)) {
      return {
        success: false,
        recipes: [],
        validation: null,
        error: 'JSON must contain an array of recipes or a { "recipes": [...] } object.',
      };
    }
    const validation = validateRecipeCollection(list);
    return {
      success: validation.isHealthy,
      recipes: list,
      validation,
      error: validation.isHealthy ? null : 'Some recipes failed validation checks.',
    };
  } catch (err) {
    return {
      success: false,
      recipes: [],
      validation: null,
      error: `Invalid JSON: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

function escapeCSVField(value: unknown): string {
  const str = String(value ?? '');
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export function exportRecipesToCSV(recipeList: Recipe[]): string {
  const headers = [
    'id',
    'name',
    'description',
    'cuisine',
    'foodType',
    'prepTime',
    'cookTime',
    'totalTime',
    'difficulty',
    'servings',
    'image',
    'imageCredit',
    'imageSourceUrl',
    'ingredients_json',
    'instructions_json',
  ];

  const rows = [headers.join(',')];
  for (const r of recipeList) {
    rows.push(
      [
        r.id,
        r.name,
        r.description,
        r.cuisine,
        r.foodType,
        r.prepTime,
        r.cookTime,
        r.totalTime,
        r.difficulty,
        r.servings,
        r.image,
        r.imageCredit,
        r.imageSourceUrl,
        JSON.stringify(r.ingredients),
        JSON.stringify(r.instructions),
      ]
        .map(escapeCSVField)
        .join(',')
    );
  }
  return rows.join('\n');
}

function parseCSVRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && next === '\n') i += 1;
      row.push(field);
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export function parseAndValidateRecipesCSV(csvText: string): ParseImportResult {
  try {
    const rows = parseCSVRows(csvText);
    if (rows.length < 2) {
      return {
        success: false,
        recipes: [],
        validation: null,
        error: 'CSV must contain a header row and at least one recipe row.',
      };
    }

    const headers = rows[0].map((h) => h.trim());
    const idxMap = new Map(headers.map((h, i) => [h, i]));
    const getCol = (r: string[], key: string) => (idxMap.has(key) ? r[idxMap.get(key)!] ?? '' : '');

    const parsedRecipes = rows.slice(1).map((r) => {
      const prepTime = Number(getCol(r, 'prepTime'));
      const cookTime = Number(getCol(r, 'cookTime'));
      const totalRaw = getCol(r, 'totalTime');
      return {
        id: getCol(r, 'id').trim(),
        name: getCol(r, 'name').trim(),
        description: getCol(r, 'description').trim(),
        cuisine: getCol(r, 'cuisine').trim(),
        foodType: getCol(r, 'foodType').trim() as Recipe['foodType'],
        prepTime,
        cookTime,
        totalTime: totalRaw ? Number(totalRaw) : prepTime + cookTime,
        difficulty: getCol(r, 'difficulty').trim() as Recipe['difficulty'],
        servings: Number(getCol(r, 'servings')),
        image: getCol(r, 'image').trim(),
        imageCredit: getCol(r, 'imageCredit').trim(),
        imageSourceUrl: getCol(r, 'imageSourceUrl').trim(),
        ingredients: JSON.parse(getCol(r, 'ingredients_json') || '[]'),
        instructions: JSON.parse(getCol(r, 'instructions_json') || '[]'),
      };
    });

    const validation = validateRecipeCollection(parsedRecipes);
    return {
      success: validation.isHealthy,
      recipes: parsedRecipes,
      validation,
      error: validation.isHealthy ? null : 'Some CSV recipes failed validation.',
    };
  } catch (err) {
    return {
      success: false,
      recipes: [],
      validation: null,
      error: `Failed to parse CSV: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}
