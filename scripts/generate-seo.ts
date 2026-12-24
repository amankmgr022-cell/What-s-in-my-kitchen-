import fs from 'node:fs';
import path from 'node:path';
import { recipes } from '../src/data/recipes/index.ts';
import type { Recipe } from '../src/types/recipe.ts';
import { validateRecipe } from '../src/utils/recipeValidator.ts';
import { buildRecipeSlugIndexes, getSiteUrl } from '../src/utils/recipeSlug.ts';
import {
  buildHomeSEO,
  buildRecipeSEO,
  buildStaticPageSEO,
  type PageSEO,
} from '../src/utils/seo.ts';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = getSiteUrl();
const isPostBuild = process.argv.includes('--post-build');

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Returns only valid recipes with unique IDs so invalid/duplicate records
 * never leak into sitemap.xml or pre-rendered recipe pages.
 */
function getValidUniqueRecipes(): { valid: Recipe[]; skipped: Array<{ id?: string; reason: string }> } {
  const seenIds = new Set<string>();
  const valid: Recipe[] = [];
  const skipped: Array<{ id?: string; reason: string }> = [];

  for (const recipe of recipes) {
    const check = validateRecipe(recipe);
    if (!check.valid) {
      skipped.push({ id: recipe?.id, reason: check.errors.join(' ') });
      continue;
    }
    if (seenIds.has(recipe.id)) {
      skipped.push({ id: recipe.id, reason: `Duplicate recipe ID "${recipe.id}".` });
      continue;
    }
    seenIds.add(recipe.id);
    valid.push(recipe);
  }

  return { valid, skipped };
}

function buildSitemapXml(urls: Array<{ loc: string; changefreq: string; priority: string }>): string {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = urls
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function writeSitemapAndRobots(): void {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const { valid, skipped } = getValidUniqueRecipes();
  const { entries } = buildRecipeSlugIndexes(valid);

  const staticEntries = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/popular`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${SITE_URL}/recipes`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE_URL}/find`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE_URL}/about`, changefreq: 'monthly', priority: '0.5' },
  ];

  const recipeEntries = entries.map((item) => ({
    loc: `${SITE_URL}${item.path}`,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  const sitemapXml = buildSitemapXml([...staticEntries, ...recipeEntries]);
  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');

  // Preserve any existing robots.txt directives; only create default or append Sitemap line if missing.
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');
  const sitemapDirective = `Sitemap: ${SITE_URL}/sitemap.xml`;

  if (fs.existsSync(robotsPath)) {
    const existing = fs.readFileSync(robotsPath, 'utf8');
    if (!/^Sitemap:/im.test(existing)) {
      const updated = `${existing.trimEnd()}\n\n${sitemapDirective}\n`;
      fs.writeFileSync(robotsPath, updated, 'utf8');
    }
  } else {
    const robotsTxt = `User-agent: *
Allow: /

${sitemapDirective}
`;
    fs.writeFileSync(robotsPath, robotsTxt, 'utf8');
  }

  console.log(
    `[seo] Generated sitemap.xml with ${staticEntries.length + recipeEntries.length} URLs (${recipeEntries.length} recipes, ${skipped.length} skipped).`
  );
  if (skipped.length > 0) {
    console.warn('[seo] Skipped invalid recipes:', skipped);
  }
}

function replaceMetaTag(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\s+[^>]*${attr}="${escapedKey}"[^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function injectHeadSEO(templateHtml: string, seo: PageSEO): string {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(seo.title)}</title>`);
  html = replaceMetaTag(html, 'name', 'description', seo.description);
  html = replaceMetaTag(html, 'name', 'robots', seo.robots || 'index, follow');
  html = replaceMetaTag(html, 'property', 'og:type', seo.ogType || 'website');
  html = replaceMetaTag(html, 'property', 'og:title', seo.title);
  html = replaceMetaTag(html, 'property', 'og:description', seo.description);
  html = replaceMetaTag(html, 'name', 'twitter:card', 'summary_large_image');
  html = replaceMetaTag(html, 'name', 'twitter:title', seo.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', seo.description);

  if (seo.ogImage) {
    html = replaceMetaTag(html, 'property', 'og:image', seo.ogImage);
    html = replaceMetaTag(html, 'name', 'twitter:image', seo.ogImage);
  }

  if (seo.canonicalUrl) {
    html = replaceMetaTag(html, 'property', 'og:url', seo.canonicalUrl);
    const canonicalTag = `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`;
    if (/<link\s+[^>]*rel="canonical"[^>]*>/i.test(html)) {
      html = html.replace(/<link\s+[^>]*rel="canonical"[^>]*>/i, () => canonicalTag);
    } else {
      html = html.replace('</head>', () => `    ${canonicalTag}\n  </head>`);
    }
  }

  if (seo.jsonLd) {
    const ldScript = `<script id="structured-data-jsonld" type="application/ld+json">${safeJsonLd(seo.jsonLd)}</script>`;
    html = html.replace(/<script\s+id="structured-data-jsonld"[\s\S]*?<\/script>/i, '');
    html = html.replace('</head>', () => `    ${ldScript}\n  </head>`);
  }

  return html;
}

function buildRecipeNoscriptHtml(recipe: Recipe): string {
  const ingItems = recipe.ingredients
    .map(
      (i) =>
        `<li>${escapeHtml(`${i.quantity} ${i.unit} ${i.name}`)}${i.essential ? '' : ' (optional)'}</li>`
    )
    .join('');
  const steps = recipe.instructions.map((s) => `<li>${escapeHtml(s)}</li>`).join('');

  return `<main style="max-width:720px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif"><h1>${escapeHtml(recipe.name)}</h1><p>${escapeHtml(recipe.description)}</p><p>${escapeHtml(recipe.cuisine)} · ${recipe.totalTime} min · ${escapeHtml(recipe.difficulty)} · ${recipe.servings} servings</p><h2>Ingredients</h2><ul>${ingItems}</ul><h2>Instructions</h2><ol>${steps}</ol></main>`;
}

/**
 * Generates static per-route HTML snapshots in dist/ so search engines and social crawlers
 * receive unique title, description, canonical URL, JSON-LD, and crawlable recipe text
 * immediately in the initial HTTP 200 response on Cloudflare Workers Static Assets.
 */
function writeStaticRouteHtml(): void {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build before --post-build.');
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const { valid } = getValidUniqueRecipes();
  const { entries } = buildRecipeSlugIndexes(valid);

  // Enrich root dist/index.html with homepage WebApplication JSON-LD
  const homeHtml = injectHeadSEO(templateHtml, buildHomeSEO(SITE_URL));
  fs.writeFileSync(templatePath, homeHtml, 'utf8');

  // Static public routes
  const staticPaths: Array<'/popular' | '/recipes' | '/find' | '/about'> = [
    '/popular',
    '/recipes',
    '/find',
    '/about',
  ];
  for (const routePath of staticPaths) {
    const outDir = path.join(DIST_DIR, routePath.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    const html = injectHeadSEO(templateHtml, buildStaticPageSEO(routePath, valid.length, SITE_URL));
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }

  // Individual recipe routes: dist/recipes/<slug>/index.html
  for (const { recipe, slug } of entries) {
    const outDir = path.join(DIST_DIR, 'recipes', slug);
    fs.mkdirSync(outDir, { recursive: true });
    let html = injectHeadSEO(templateHtml, buildRecipeSEO(recipe, slug, SITE_URL));
    html = html.replace(
      '<div id="root"></div>',
      () => `<div id="root"><noscript>${buildRecipeNoscriptHtml(recipe)}</noscript></div>`
    );
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }

  console.log(
    `[seo] Generated static HTML for homepage, ${staticPaths.length} public pages, and ${entries.length} recipe routes.`
  );
}

if (isPostBuild) {
  writeStaticRouteHtml();
} else {
  writeSitemapAndRobots();
}
