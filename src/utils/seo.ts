import type { Recipe } from '../types/recipe';
import { getSiteUrl, resolveAbsoluteUrl } from './recipeSlug';

export const SITE_NAME = "What's in My Kitchen?";
export const HOME_TITLE = "What's in My Kitchen? — Turn Your Ingredients Into Delicious Meals";
export const HOME_DESCRIPTION =
  'Discover vegetarian, vegan, egg-based, and non-vegetarian recipes from ingredients you already have at home, with accurate matching, substitutions, serving scaling, and local favourites.';
export const DEFAULT_OG_IMAGE_PATH = '/src/assets/images/colourful_food_hero_1797998464678.jpg';

const FOOD_TYPE_DISPLAY: Record<string, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  'egg-based': 'Egg-based',
  'non-vegetarian': 'Non-vegetarian',
};

export interface PageSEO {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  robots?: string;
  jsonLd?: Record<string, unknown>;
}

function truncateText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:—–-]+$/, '')}…`;
}

function toIsoDuration(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes || 0));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hours > 0 && mins > 0) return `PT${hours}H${mins}M`;
  if (hours > 0) return `PT${hours}H`;
  return `PT${mins}M`;
}

export function buildHomeSEO(siteUrl = getSiteUrl()): PageSEO {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonicalUrl: `${siteUrl}/`,
    ogType: 'website',
    ogImage: resolveAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, siteUrl),
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: `${siteUrl}/`,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'All',
      description: HOME_DESCRIPTION,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  };
}

export function buildStaticPageSEO(
  path: '/popular' | '/find' | '/recipes' | '/favourites' | '/about',
  recipeCount: number,
  siteUrl = getSiteUrl()
): PageSEO {
  const canonicalUrl = `${siteUrl}${path}`;
  const ogImage = resolveAbsoluteUrl(DEFAULT_OG_IMAGE_PATH, siteUrl);

  switch (path) {
    case '/popular':
      return {
        title: `Popular Recipes | ${SITE_NAME}`,
        description: truncateText(
          'Explore curated popular dishes from Indian, Italian, Thai, Mexican, Japanese, Mediterranean, Middle Eastern, American, and Korean kitchens.',
          160
        ),
        canonicalUrl,
        ogType: 'website',
        ogImage,
        robots: 'index, follow',
      };
    case '/find':
      return {
        title: `Find Recipes by Ingredients | ${SITE_NAME}`,
        description: truncateText(
          `Add ingredients from your kitchen to search ${recipeCount} recipes with exact match scores, smart substitutions, and dietary filters.`,
          160
        ),
        canonicalUrl,
        ogType: 'website',
        ogImage,
        robots: 'index, follow',
      };
    case '/recipes':
      return {
        title: `Browse All Recipes | ${SITE_NAME}`,
        description: truncateText(
          `Browse and search all ${recipeCount} recipes by name, cuisine, food type, difficulty, and cooking time on ${SITE_NAME}.`,
          160
        ),
        canonicalUrl,
        ogType: 'website',
        ogImage,
        robots: 'index, follow',
      };
    case '/favourites':
      return {
        title: `Your Favourite Recipes | ${SITE_NAME}`,
        description: 'View and manage the favourite recipes saved locally in your browser.',
        canonicalUrl,
        ogType: 'website',
        ogImage,
        robots: 'noindex, follow',
      };
    case '/about':
      return {
        title: `About | ${SITE_NAME}`,
        description: truncateText(
          `Learn how ${SITE_NAME} matches pantry ingredients accurately across ${recipeCount} recipes using browser-local storage with no account required.`,
          160
        ),
        canonicalUrl,
        ogType: 'website',
        ogImage,
        robots: 'index, follow',
      };
  }
}

export function buildRecipeSEO(
  recipe: Recipe,
  slug: string,
  siteUrl = getSiteUrl()
): PageSEO {
  const canonicalUrl = `${siteUrl}/recipes/${slug}`;
  const ogImage = resolveAbsoluteUrl(recipe.image || DEFAULT_OG_IMAGE_PATH, siteUrl);
  const dietLabel = FOOD_TYPE_DISPLAY[recipe.foodType] || recipe.foodType;
  const essentialNames = recipe.ingredients
    .filter((i) => i.essential)
    .slice(0, 4)
    .map((i) => i.name)
    .join(', ');

  const rawDescription = `${recipe.description} ${dietLabel} ${recipe.cuisine} recipe ready in ${recipe.totalTime} min (${recipe.difficulty})${
    essentialNames ? ` using ${essentialNames}.` : '.'
  }`;

  const title = `${recipe.name} Recipe | ${SITE_NAME}`;
  const description = truncateText(rawDescription, 160);

  return {
    title,
    description,
    canonicalUrl,
    ogType: 'article',
    ogImage,
    robots: 'index, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Recipe',
      name: recipe.name,
      description: recipe.description,
      image: [ogImage],
      recipeCuisine: recipe.cuisine,
      recipeCategory: dietLabel,
      prepTime: toIsoDuration(recipe.prepTime),
      cookTime: toIsoDuration(recipe.cookTime),
      totalTime: toIsoDuration(recipe.totalTime),
      recipeYield: `${recipe.servings} ${recipe.servings === 1 ? 'serving' : 'servings'}`,
      url: canonicalUrl,
      recipeIngredient: recipe.ingredients.map(
        (ing) => `${ing.quantity} ${ing.unit} ${ing.name}`.trim()
      ),
      recipeInstructions: recipe.instructions.map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        text,
      })),
    },
  };
}

export function buildNotFoundSEO(): PageSEO {
  return {
    title: `Page Not Found | ${SITE_NAME}`,
    description: `The page or recipe you requested could not be found on ${SITE_NAME}.`,
    ogType: 'website',
    robots: 'noindex, follow',
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href?: string): void {
  const existing = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!href) {
    existing?.remove();
    return;
  }
  const el = existing || document.createElement('link');
  el.setAttribute('rel', 'canonical');
  el.setAttribute('href', href);
  if (!existing) document.head.appendChild(el);
}

function upsertJsonLd(data?: Record<string, unknown>): void {
  const id = 'structured-data-jsonld';
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

/**
 * Updates document <head> SEO tags on client-side navigation.
 */
export function applyDocumentSEO(meta: PageSEO): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'robots', meta.robots || 'index, follow');
  upsertMetaTag('property', 'og:site_name', SITE_NAME);
  upsertMetaTag('property', 'og:type', meta.ogType || 'website');
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);

  if (meta.canonicalUrl) {
    upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  } else {
    document.head.querySelector('meta[property="og:url"]')?.remove();
  }

  if (meta.ogImage) {
    upsertMetaTag('property', 'og:image', meta.ogImage);
    upsertMetaTag('name', 'twitter:image', meta.ogImage);
  }

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);

  upsertCanonical(meta.canonicalUrl);
  upsertJsonLd(meta.jsonLd);
}
