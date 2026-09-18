import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OLD = 'https://simranshri.com';
const WWW_OLD = 'https://www.simranshri.com';
const NEW = 'https://simranshrirehab.com';
const allowedOldDomainFiles = new Set([
  'src/data/seoMigrationMap.ts',
  'seo-migration-audit.md',
  'cpanel-simranshri-com-htaccess.txt',
  'scripts/check-seo-migration.mjs',
]);

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function parseMap() {
  const text = read('src/data/seoMigrationMap.ts');
  const entries = [];
  const blockRe = /\{\s*oldPath:\s*'([^']+)',\s*newPath:\s*'([^']+)',\s*status:\s*'([^']+)',\s*notes:\s*'([^']*)',\s*targetExists:\s*(true|false)\s*\}/g;
  let match;
  while ((match = blockRe.exec(text))) {
    entries.push({
      oldPath: match[1],
      newPath: match[2],
      status: match[3],
      notes: match[4],
      targetExists: match[5] === 'true',
      oldUrl: `${OLD}${match[1] === '/' ? '' : match[1]}`,
      newUrl: `${NEW}${match[2] === '/' ? '/' : match[2]}`,
    });
  }
  return entries;
}

function appPathExists(routePath) {
  if (routePath === '/') return fs.existsSync(path.join(ROOT, 'app/page.tsx'));
  const slug = routePath.slice(1);
  const page = path.join(ROOT, 'app', slug, 'page.tsx');
  if (fs.existsSync(page)) return true;
  if (!fs.existsSync(path.join(ROOT, 'app/[slug]/page.tsx'))) return false;
  const longtail = read('lib/seo/longtail.ts');
  const citySlugs = [...longtail.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
  const clusterPrefixes = [...longtail.matchAll(/slugPrefix:\s*'([^']+)'/g)].map((m) => m[1]);
  return clusterPrefixes.some((prefix) => citySlugs.some((city) => slug === `${prefix}-${city}`));
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.next', '.git', 'test-results'].includes(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

async function fetchText(url) {
  const res = await fetch(url, { redirect: 'manual' });
  return { status: res.status, text: await res.text(), location: res.headers.get('location') };
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((m) => m[1].trim());
}

async function checkRedirect(url) {
  let current = url;
  const hops = [];
  for (let i = 0; i < 5; i += 1) {
    const res = await fetch(current, { redirect: 'manual' });
    const location = res.headers.get('location');
    hops.push({ url: current, status: res.status, location });
    if (![301, 308, 302, 307].includes(res.status)) return hops;
    current = new URL(location, current).toString();
  }
  return hops;
}

const errors = [];
const warnings = [];
const map = parseMap();

if (!map.length) errors.push('seoMigrationMap parsed 0 entries.');

for (const entry of map) {
  if (!entry.targetExists) errors.push(`${entry.oldPath} is marked targetExists=false.`);
  if (!appPathExists(entry.newPath)) errors.push(`Missing local route target for ${entry.oldPath} -> ${entry.newPath}`);
}

const htaccessPath = path.join(ROOT, 'cpanel-simranshri-com-htaccess.txt');
if (!fs.existsSync(htaccessPath)) errors.push('cpanel-simranshri-com-htaccess.txt is missing.');
else {
  const ht = fs.readFileSync(htaccessPath, 'utf8');
  for (const entry of map) {
    if (entry.oldPath === '/') continue;
    const rulePath = entry.oldPath.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\//g, '\\/');
    if (!ht.includes(`^${entry.oldPath.slice(1).replace(/\//g, '/')}/?$`)) errors.push(`.htaccess missing old path ${entry.oldPath}`);
  }
}

for (const abs of walk(ROOT)) {
  const rel = path.relative(ROOT, abs).replace(/\\/g, '/');
  const ext = path.extname(rel);
  if (!['.ts', '.tsx', '.js', '.jsx', '.mjs', '.md', '.txt', '.json'].includes(ext)) continue;
  const text = fs.readFileSync(abs, 'utf8');
  if (text.includes('simranshri.com') && !allowedOldDomainFiles.has(rel) && !rel.startsWith('deployment/')) errors.push(`Forbidden old-domain reference in ${rel}`);
}

let sitemapText = '';
const localSitemapPath = path.join(ROOT, 'out', 'sitemap.xml');
if (fs.existsSync(localSitemapPath)) {
  sitemapText = fs.readFileSync(localSitemapPath, 'utf8');
} else {
  const sitemap = await fetchText(`${NEW}/sitemap.xml`);
  if (sitemap.status === 200) sitemapText = sitemap.text;
}

const locs = extractLocs(sitemapText);
if (!locs.length) warnings.push('Sitemap has no URLs or local build not completed.');
for (const loc of locs) {
  if (!loc.startsWith(`${NEW}`)) errors.push(`Non-production sitemap URL: ${loc}`);
  if (loc.includes('simranshri.com') || loc.includes('simranshri.in')) errors.push(`Legacy domain in sitemap: ${loc}`);
}

if (process.env.SEO_LIVE_TARGETS === '1') {
  for (const entry of map) {
    const res = await fetch(entry.newUrl, { redirect: 'manual' });
    if (res.status !== 200) errors.push(`Redirect target ${entry.newUrl} returned ${res.status}`);
  }
}

const liveTests = [
  `${OLD}/`,
  `${WWW_OLD}/`,
  `${OLD}/contact-us`,
  `${OLD}/about-us`,
  `${OLD}/centres/rehabilitation-centre-in-ghaziabad`,
  `${OLD}/addiction-treatment/alcohol-abuse`,
  `${OLD}/counselling-services/de-addiction-counselling`,
];

for (const url of liveTests) {
  try {
    const hops = await checkRedirect(url);
    const first = hops[0];
    const last = hops[hops.length - 1];
    if (![301, 308].includes(first.status)) warnings.push(`${url} currently returns ${first.status}, expected 301/308 after cPanel update.`);
    if (hops.length > 2) warnings.push(`${url} has a redirect chain of ${hops.length - 1} hops.`);
    const finalUrl = [301, 308, 302, 307].includes(last.status) && last.location ? new URL(last.location, last.url).toString() : last.url;
    if (!finalUrl.startsWith(NEW)) warnings.push(`${url} final URL is not .in yet: ${finalUrl}`);
    if (finalUrl.startsWith(NEW)) {
      const finalRes = await fetch(finalUrl, { redirect: 'manual' });
      if (finalRes.status === 404) errors.push(`${url} final .in target returns 404: ${finalUrl}`);
    }
  } catch (err) {
    warnings.push(`${url} live redirect test failed: ${err.message}`);
  }
}

if (warnings.length) {
  console.warn('Warnings:');
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (errors.length) {
  console.error('SEO migration check failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`SEO migration check passed for ${map.length} redirect mappings and ${locs.length} sitemap URLs.`);
