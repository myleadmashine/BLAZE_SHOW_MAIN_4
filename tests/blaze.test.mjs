import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const loadWindow = rel => {
  const ctx = { window: {} };
  vm.runInNewContext(read(rel), ctx, { filename: rel });
  return ctx.window;
};

test('project files for a standalone repository are present', () => {
  for (const file of ['README.md', 'package.json', '.gitignore', '.nojekyll', 'index.html', 'privacy.html', '404.html']) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), `missing ${file}`);
  }
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.name, 'blaze-show-main-4');
  assert.equal(pkg.scripts.build, 'python scripts/build_site.py');
  assert.equal(pkg.scripts.verify, 'python scripts/verify_site.py');
  assert.equal(pkg.scripts.test, 'node --test tests/blaze-main-4.test.mjs tests/blaze.test.mjs');
});

test('shared site config contains real contacts and empty analytics placeholders', () => {
  const cfg = loadWindow('assets/js/site-config.js').BLAZE_CONFIG;
  assert.equal(cfg.contacts.phoneDisplay, '+7 700 262 64 25');
  assert.equal(cfg.contacts.phoneLink, 'tel:+77002626425');
  assert.equal(cfg.contacts.whatsappNumber, '77002626425');
  assert.equal(cfg.site.instagramUrl, 'https://www.instagram.com/blaze.kz/');
  assert.equal(cfg.site.url, 'https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/');
  assert.equal(cfg.analytics.ga4MeasurementId, '');
  assert.equal(cfg.analytics.googleAdsId, '');
  assert.equal(cfg.analytics.yandexMetricaId, '');
  assert.equal(cfg.analytics.metaPixelId, '');
  assert.equal(cfg.leadDelivery.endpoint, '');
});

test('dist contains all gallery photos, real logos and og image', () => {
  const photos = [];
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.webp')) photos.push(full);
  });
  walk(path.join(DIST, 'assets/media/blaze-main-4/photos'));
  assert.ok(photos.length >= 106, `expected >=106 real photo files, got ${photos.length}`);
  const logos = fs.readdirSync(path.join(DIST, 'assets/media/blaze-main-4/logos')).filter(name => name.endsWith('.webp'));
  assert.equal(logos.length, 6);
  assert.ok(fs.statSync(path.join(DIST, 'assets/media/blaze-main-4/og-blaze-main-4.jpg')).size > 50_000);
});

test('the built artifact is large enough to contain all real media and has no build cruft', () => {
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
  const files = walk(DIST);
  assert.ok(files.length > 180, `unexpectedly small artifact: ${files.length} files`);
  const total = files.reduce((sum, file) => sum + fs.statSync(file).size, 0);
  assert.ok(total > 20_000_000, `unexpectedly small media payload: ${total} bytes`);
  for (const file of files) {
    const rel = path.relative(DIST, file);
    assert.ok(!rel.startsWith('marketing/') && !rel.startsWith('scripts/') && !rel.startsWith('tests/') && !rel.startsWith('.github/'), `leaked ${rel}`);
  }
});

test('favicon, preload and OG image references point to existing dist files', () => {
  const html = read('index.html');
  const refs = [
    'assets/media/blaze-logo.webp',
    'assets/media/blaze-main-4/01-bollywood/bollywood-vertical-poster.webp',
    'assets/media/blaze-main-4/01-bollywood/bollywood-wide-poster.webp',
    'assets/media/blaze-main-4/photos/carnival/carnival-01.webp',
    'assets/media/blaze-main-4/photos/ruh/17.webp',
    'assets/media/blaze-main-4/photos/povara/1-interaktiv.webp'
  ];
  assert.ok(html.includes('rel="icon" href="assets/media/blaze-logo.webp"'));
  assert.ok(html.includes('rel="preload" as="image" href="assets/media/blaze-main-4/01-bollywood/bollywood-vertical-poster.webp"'));
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(DIST, ref)), `missing dist/${ref}`);
  }
});

test('sitemap and robots use only the standalone root URL', () => {
  const sitemap = read('sitemap.xml');
  const robots = read('robots.txt');
  assert.ok(sitemap.includes('<loc>https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/</loc>'));
  assert.ok(sitemap.includes('<loc>https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/privacy.html</loc>'));
  assert.ok(robots.includes('Sitemap: https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/sitemap.xml'));
  assert.ok(!sitemap.includes('BLAZE_SHOW_MAIN/'));
  assert.ok(!robots.includes('BLAZE_SHOW_MAIN/'));
});
