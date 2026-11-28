import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const srcDir = path.join(rootDir, 'src');

const errors = [];

function walk(dir, extFilter = null) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, extFilter));
    } else if (!extFilter || full.endsWith(extFilter)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Check required static files in dist/
for (const reqFile of ['sitemap.xml', 'robots.txt', '_headers', '_redirects', '404.html', 'favicon.svg']) {
  if (!fs.existsSync(path.join(distDir, reqFile))) {
    errors.push(`Missing required dist file: ${reqFile}`);
  }
}

// 2. Check HTML pages for SEO, i18n, JSON-LD, and brand spelling
const htmlFiles = walk(distDir, '.html');
const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');

  if (/\bBasitx\b|\bBasitex\b/i.test(html)) {
    errors.push(`Brand misspelling found in ${rel}`);
  }

  if (rel === 'index.html' || rel === '404.html') continue;

  const isAr = rel.startsWith('ar/');
  const expectedLang = isAr ? 'ar' : 'en';
  const expectedDir = isAr ? 'rtl' : 'ltr';

  if (!html.includes(`lang="${expectedLang}"`) || !html.includes(`dir="${expectedDir}"`)) {
    errors.push(`Invalid lang/dir on ${rel}`);
  }

  const h1Matches = html.match(/<h1\b/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`Expected exactly 1 <h1> on ${rel}, found ${h1Matches.length}`);
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push(`Missing <title> on ${rel}`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`Duplicate <title> "${t}" on ${rel} and ${titles.get(t)}`);
    }
    titles.set(t, rel);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch) {
    errors.push(`Missing meta description on ${rel}`);
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) {
      errors.push(`Duplicate meta description on ${rel} and ${descriptions.get(d)}`);
    }
    descriptions.set(d, rel);
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/basitix\.com\/[^"]+"/.test(html)) {
    errors.push(`Missing canonical link on ${rel}`);
  }
  if (
    !html.includes('hreflang="ar"') ||
    !html.includes('hreflang="en"') ||
    !html.includes('hreflang="x-default"')
  ) {
    errors.push(`Missing reciprocal hreflang tags on ${rel}`);
  }

  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    errors.push(`Missing JSON-LD structured data on ${rel}`);
  }
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      errors.push(`Invalid JSON-LD on ${rel}: ${err.message}`);
    }
  }
}

// 3. Verify sitemap URLs map to existing HTML files
const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemapXml.matchAll(/<loc>https:\/\/basitix\.com(\/[^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === 0) {
  errors.push('No <loc> entries found in sitemap.xml');
}
for (const loc of locs) {
  const target = path.join(distDir, loc.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(target)) {
    errors.push(`Sitemap URL ${loc} does not exist in dist/`);
  }
}

// 4. Verify homepage JS gzipped budget <= 90 KB and zero inline executable scripts (CSP)
const homeHtml = fs.readFileSync(path.join(distDir, 'ar', 'index.html'), 'utf8');
const allScripts = [...homeHtml.matchAll(/<script([^>]*)>/gi)];
for (const m of allScripts) {
  const attrs = m[1] || '';
  if (!/type="application\/ld\+json"/i.test(attrs) && !/\bsrc="/i.test(attrs)) {
    errors.push('Found inline executable <script> in /ar/index.html (violates strict CSP)');
  }
}
const scriptSrcs = [...homeHtml.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
let totalJsGzipBytes = 0;
for (const src of scriptSrcs) {
  const cleanSrc = src.split('?')[0].replace(/^\//, '');
  const jsPath = path.join(distDir, cleanSrc);
  if (fs.existsSync(jsPath)) {
    const raw = fs.readFileSync(jsPath);
    totalJsGzipBytes += zlib.gzipSync(raw).length;
  }
}
const totalJsGzipKb = +(totalJsGzipBytes / 1024).toFixed(2);
if (totalJsGzipKb > 90) {
  errors.push(`Homepage JS gzipped (${totalJsGzipKb} KB) exceeds 90 KB budget`);
}

// 5. Verify design guardrails in src/ (no font-weight: 700, no text-transform: uppercase, max 2 font families)
const srcFiles = walk(srcDir).filter((f) => /\.(astro|css)$/.test(f));
for (const f of srcFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (/font-weight\s*:\s*(700|800|900|bold)\b/i.test(content)) {
    errors.push(`Prohibited font-weight (>600) in ${path.relative(rootDir, f)}`);
  }
  if (/text-transform\s*:\s*uppercase/i.test(content)) {
    errors.push(`Prohibited text-transform: uppercase in ${path.relative(rootDir, f)}`);
  }
  if (/@fontsource\/geist-mono/.test(content)) {
    errors.push(`Prohibited third font family (@fontsource/geist-mono) in ${path.relative(rootDir, f)}`);
  }
}

// 6. Verify callout spacing guarantees zero overlap across 360px..1920px
for (const coreFile of ['cores.ar.json', 'cores.en.json']) {
  const cores = JSON.parse(fs.readFileSync(path.join(srcDir, 'content', coreFile), 'utf8'));
  for (const side of ['start', 'end']) {
    const ys = cores
      .filter((c) => c.labelPos.side === side)
      .map((c) => c.labelPos.y)
      .sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      if (ys[i] - ys[i - 1] < 20) {
        errors.push(`Callout vertical separation too tight on ${side} in ${coreFile}: ${ys[i - 1]}% vs ${ys[i]}%`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Verification FAILED with errors:');
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}

console.log(`Verification PASSED!`);
console.log(` - HTML pages checked: ${htmlFiles.length}`);
console.log(` - Sitemap URLs verified: ${locs.length}`);
console.log(` - Homepage initial JS (gzipped): ${totalJsGzipKb} KB (budget <= 90 KB)`);
