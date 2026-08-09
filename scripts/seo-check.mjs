#!/usr/bin/env node
/**
 * seo:check — verifica post-build su dist/
 * - esattamente 1 <h1> per pagina HTML
 * - title e meta description unici tra le pagine
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');

async function walkHtml(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    console.error(`[seo:check] Cartella dist non trovata: ${DIST}`);
    console.error('Esegui prima `npm run build`.');
    process.exit(1);
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walkHtml(full)));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? stripTags(m[1]) : null;
}

function extractMetaDescription(html) {
  const patterns = [
    /<meta[^>]+name="description"[^>]+content="([^"]*)"[^>]*>/i,
    /<meta[^>]+content="([^"]*)"[^>]+name="description"[^>]*>/i,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m) return m[1].trim();
  }
  return null;
}

function countH1(html) {
  const matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  return matches.map((block) => stripTags(block));
}

const files = await walkHtml(DIST);
if (files.length === 0) {
  console.error('[seo:check] Nessun HTML in dist/.');
  process.exit(1);
}

const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();

for (const file of files) {
  const rel = path.relative(DIST, file);
  const html = await readFile(file, 'utf8');
  const h1s = countH1(html);
  const title = extractTitle(html);
  const description = extractMetaDescription(html);

  if (h1s.length !== 1) {
    errors.push(
      `${rel}: atteso 1 <h1>, trovati ${h1s.length}` +
        (h1s.length ? ` → ${h1s.map((t) => `"${t.slice(0, 60)}"`).join(', ')}` : '')
    );
  }

  if (!title) errors.push(`${rel}: <title> mancante`);
  else {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(rel);
  }

  if (!description) errors.push(`${rel}: meta description mancante`);
  else {
    if (!descriptions.has(description)) descriptions.set(description, []);
    descriptions.get(description).push(rel);
  }

  if (description && (description.length < 140 || description.length > 155)) {
    warnings.push(`${rel}: description ${description.length} caratteri (consigliato 140–155)`);
  }

  if (html.includes('www.agriturismolarondine.it')) {
    errors.push(`${rel}: contiene URL con www`);
  }
  if (html.includes('+39-0565-749-XXX')) {
    errors.push(`${rel}: telefono placeholder non sostituito`);
  }
}

for (const [title, pages] of titles) {
  if (pages.length > 1) errors.push(`Title duplicato "${title.slice(0, 70)}" su: ${pages.join(', ')}`);
}
for (const [desc, pages] of descriptions) {
  if (pages.length > 1) errors.push(`Description duplicata "${desc.slice(0, 70)}" su: ${pages.join(', ')}`);
}

console.log(`[seo:check] Analizzate ${files.length} pagine in dist/`);
if (warnings.length) {
  console.log(`[seo:check] ${warnings.length} warning:`);
  for (const w of warnings) console.log(`  ⚠ ${w}`);
}
if (errors.length) {
  console.error(`[seo:check] ${errors.length} errori:`);
  for (const e of errors) console.error(`  ✖ ${e}`);
  process.exit(1);
}
console.log('[seo:check] OK — 1 H1 per pagina, title/description unici, nessun www.');
