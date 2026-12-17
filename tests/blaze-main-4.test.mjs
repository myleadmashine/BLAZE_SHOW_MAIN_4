import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const NEW_URL = 'https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/';
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const readDist = rel => fs.readFileSync(path.join(DIST, rel), 'utf8');
const exists = rel => fs.existsSync(path.join(ROOT, rel));
const loadWindow = rel => {
  const ctx = {
    window: {},
    document: { dispatchEvent() {} },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } }
  };
  vm.runInNewContext(read(rel), ctx, { filename: rel });
  return ctx.window;
};

const config = loadWindow('assets/js/config.js').BLAZE_MAIN4_CONFIG;
const gallery = loadWindow('assets/js/gallery-data.js').BLAZE_MAIN4_GALLERY;
const tracking = loadWindow('assets/js/tracking.js').BLAZE_MAIN4_TRACKING;
const clans = loadWindow('assets/js/batyr-clans.js').BLAZE_MAIN4_BATYR_CLANS;
const siteConfig = loadWindow('assets/js/site-config.js').BLAZE_CONFIG;

test('index.html is the standalone root page with new canonical and social URLs', () => {
  const html = read('index.html');
  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /<html lang="ru">/);
  assert.match(html, /Звёзды Болливуда/);
  assert.match(html, /<link rel="canonical" href="https:\/\/myleadmashine\.github\.io\/BLAZE_SHOW_MAIN_4\/">/);
  assert.match(html, /<meta property="og:url" content="https:\/\/myleadmashine\.github\.io\/BLAZE_SHOW_MAIN_4\/">/);
  assert.match(html, /<meta name="robots" content="index,follow,max-image-preview:large">/);
  assert.ok(html.includes(`<meta property="og:image" content="${NEW_URL}assets/media/blaze-main-4/og-blaze-main-4.jpg">`));
  assert.ok(html.includes(`<meta name="twitter:image" content="${NEW_URL}assets/media/blaze-main-4/og-blaze-main-4.jpg">`));
  assert.ok(html.includes(`"url": "${NEW_URL}"`));
  assert.ok(!html.includes('BLAZE_SHOW_MAIN/'));
  assert.ok(!html.includes('/campaigns/'));
});

test('publishable files contain no old repository route or parent campaign paths', () => {
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
  const files = walk(DIST).filter(file => /\.(html|css|js|txt|xml|json)$/i.test(file));
  const forbidden = [
    'https://myleadmashine.github.io/BLAZE_SHOW_MAIN/',
    '/campaigns/',
    'campaigns/blaze-show-main-4',
    '../../assets/',
    '../../privacy.html',
    'Повара'
  ];
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const bad of forbidden) {
      assert.ok(!text.includes(bad), `${path.relative(DIST, file)} contains ${bad}`);
    }
  }
});

test('every local asset reference resolves in dist', () => {
  for (const html of ['index.html', 'privacy.html', '404.html']) {
    const text = readDist(html);
    for (const attr of text.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const value = attr[1];
      if (/^(https?:)?\/\//.test(value) || value.startsWith('#') || value.startsWith('mailto:') || value.startsWith('tel:') || value.startsWith('data:')) continue;
      const local = value.split('#')[0].split('?')[0];
      if (!local) continue;
      assert.ok(fs.existsSync(path.join(DIST, local)), `${html}: missing ${value}`);
    }
  }
  for (const js of fs.readdirSync(path.join(DIST, 'assets/js')).filter(name => name.endsWith('.js'))) {
    const text = readDist(`assets/js/${js}`);
    for (const match of text.matchAll(/["'](assets\/[A-Za-z0-9_./-]+\.(?:webp|jpg|jpeg|png|svg))["']/g)) {
      assert.ok(fs.existsSync(path.join(DIST, match[1])), `${js}: missing ${match[1]}`);
    }
    assert.ok(!text.includes('../../assets/'), `${js}: old parent path remains`);
  }
  const css = readDist('assets/css/styles.css');
  for (const match of css.matchAll(/url\(["']?(\.\.\/media\/[^)"']+)/g)) {
    const target = path.resolve(path.join(DIST, 'assets/css'), match[1]);
    assert.ok(fs.existsSync(target), `styles.css: missing ${match[1]}`);
  }
  assert.ok(!css.includes('../../assets/'));
});

test('dist is a clean standalone artifact with index.html at root', () => {
  for (const file of ['index.html', 'privacy.html', '404.html', 'robots.txt', 'sitemap.xml', '.nojekyll', 'assets/css/styles.css', 'assets/css/site.css']) {
    assert.ok(fs.existsSync(path.join(DIST, file)), `missing dist/${file}`);
  }
  for (const dir of ['campaigns', 'marketing', 'scripts', 'tests', '.github']) {
    assert.equal(fs.existsSync(path.join(DIST, dir)), false, `dist/${dir} must not exist`);
  }
  assert.ok(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').toLowerCase().startsWith('<!doctype html>'));
});

test('packages keep confirmed prices and contain no discount mechanics', () => {
  assert.equal(config.pricing.silverDanceBundle, 375000);
  assert.equal(config.pricing.goldPrice, 899000);
  assert.equal(config.pricing.platinumFrom, 2500000);
  assert.equal(config.pricing.packages.length, 3);
  const byId = Object.fromEntries(config.pricing.packages.map(pkg => [pkg.id, pkg]));
  assert.equal(byId.silver.price, 'от 125 000 ₸');
  assert.equal(byId.silver.priceNote, 'Три танцевальных номера — 375 000 ₸');
  assert.equal(byId.gold.price, '899 000 ₸');
  assert.equal(byId.platinum.price, 'от 2 500 000 ₸');
  const packageText = JSON.stringify(config.pricing).toLowerCase();
  assert.ok(!packageText.includes('скидк'));
  assert.ok(!JSON.stringify(config.pricing.packages).toLowerCase().includes('discount'));
});

test('standalone script paths and minimal shared config are correct', () => {
  const html = read('index.html');
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(scripts, [
    'assets/js/site-config.js',
    'assets/js/config.js',
    'assets/js/tracking.js',
    'assets/js/batyr-clans.js',
    'assets/js/gallery-data.js',
    'assets/js/video-manager.js',
    'assets/js/app.js',
    'assets/js/quiz.js'
  ]);
  assert.equal(config.campaign.baseUrl, NEW_URL);
  assert.equal(config.campaign.canonical, NEW_URL);
  assert.equal(config.campaign.sourceLabel, 'BLAZE_SHOW_MAIN_4');
  assert.equal(siteConfig.contacts.whatsappNumber, '77002626425');
  assert.equal(siteConfig.contacts.phoneDisplay, '+7 700 262 64 25');
  assert.equal(siteConfig.site.url, NEW_URL);
  assert.equal(siteConfig.analytics.ga4MeasurementId, '');
  assert.equal(siteConfig.leadDelivery.endpoint, '');
  assert.ok(!read('assets/js/config.js').includes('../media/'));
  assert.ok(!read('assets/js/gallery-data.js').includes('../media/'));
});

test('gallery has 110 unique real photos with 90 tall before 20 wide', () => {
  assert.equal(gallery.length, 110);
  assert.equal(new Set(gallery.map(item => item.src)).size, 110);
  assert.equal(gallery.filter(item => item.orientation === 'tall').length, 90);
  assert.equal(gallery.filter(item => item.orientation === 'wide').length, 20);
  for (const item of gallery) {
    assert.ok(item.src.startsWith('assets/media/blaze-main-4/photos/'), item.src);
    assert.ok(fs.existsSync(path.join(DIST, item.src)), `missing ${item.src}`);
    assert.ok(item.width > 0 && item.height > 0, item.src);
    assert.ok(item.enabled !== false, item.src);
  }
  const sorted = gallery.slice().sort((a, b) => Number(a.orientation === 'wide') - Number(b.orientation === 'wide'));
  assert.ok(sorted.slice(0, 90).every(item => item.orientation === 'tall'));
  assert.ok(sorted.slice(90).every(item => item.orientation === 'wide'));
  const counts = {};
  for (const item of gallery) counts[item.category] = (counts[item.category] || 0) + 1;
  assert.deepEqual(counts, {
    carnival: 4, lezginka: 2, bollywood: 7, 'flash-table': 11, repeat: 3,
    batyrs: 13, povara: 2, ruh: 12, kazakh: 6, classical: 6,
    barocco: 5, antre: 11, latina: 14, spanish: 10, 'boogie-woogie': 4
  });
});

test('gallery has exactly 16 filters and the required labels', () => {
  assert.equal(config.gallery.categories.length, 16);
  assert.equal(
    config.gallery.categories.map(category => category.id).join(','),
    ['all', 'bollywood', 'flash-table', 'carnival', 'povara', 'repeat',
      'batyrs', 'kazakh', 'ruh', 'classical', 'antre', 'barocco', 'latina',
      'spanish', 'lezginka', 'boogie-woogie'].join(',')
  );
  const labels = config.gallery.categories.map(category => category.label).join(' ');
  for (const label of ['Все', 'Повора', 'Рух', 'Батыры', 'Лезгинка', 'Буги-вуги']) {
    assert.ok(labels.includes(label), `filter label missing: ${label}`);
  }
});

test('video carousels, reviews and real logos are preserved', () => {
  assert.equal(
    config.videos.heroVertical.map(v => `${v.provider}:${v.id}`).join(','),
    ['wistia:fh3sidioha', 'drive:1Ct2NSd6WSC_hZtoOzpjM1EELlfqHXZb1',
      'drive:1wIopZJnrHW4vJkCV2DdThWB-oyhYEKcn'].join(',')
  );
  assert.equal(
    config.videos.showWide.map(v => `${v.provider}:${v.id}`).join(','),
    ['drive:1icfYY_yil5xXlDEQp5OZ8QBkO2TU3Gue',
      'drive:1Zy_EC280N6vYqJextPMl5JFDxu0Qenal'].join(',')
  );
  assert.equal(
    config.videos.batyr.map(v => `${v.provider}:${v.id}`).join(','),
    ['youtube:wMjaOZtEwvs', 'wistia:owz7uufpqn', 'wistia:4nnek73dvf',
      'wistia:3qq20rqm23', 'drive:1ZsJanwUxkcINt2Io-B5vJA7XYfUHEZe6'].join(',')
  );
  assert.equal(config.reviews.items.length, 3);
  assert.equal(
    config.reviews.items.map(v => `${v.provider}:${v.id}`).join(','),
    ['drive:1Uwgw4H63icdAyCDCQTN-lrHfWUQ8jTlC',
      'wistia:ioph7lksed', 'wistia:ormmw7bfpu'].join(',')
  );
  assert.equal(config.corporate.logos.length, 6);
  for (const logo of config.corporate.logos) {
    assert.ok(fs.existsSync(path.join(DIST, logo.src)), `missing logo ${logo.src}`);
  }
  assert.ok(config.corporate.title.includes('Организации'));
  assert.ok(config.corporate.lead.includes('Логотипы из папки'));
});

test('Ruh and Povara sections use real photos and the approved spelling', () => {
  assert.equal(config.ruh.photos.length, 3);
  assert.equal(config.povara.photos.length, 2);
  for (const photo of [...config.ruh.photos, ...config.povara.photos]) {
    assert.ok(fs.existsSync(path.join(DIST, photo.src)), `missing ${photo.src}`);
  }
  const text = `${config.ruh.title} ${config.povara.title} ${JSON.stringify(config.povara.photos)}`;
  assert.ok(text.includes('Рух'));
  assert.ok(text.includes('Повора'));
  assert.ok(!text.includes('Повара'));
});

test('India is one merged section with Taj Mahal New Delhi and separate trip labels', () => {
  const india = `${config.international.title} ${config.international.lead} ${JSON.stringify(config.international.facts)} ${JSON.stringify(config.international.india)}`;
  for (const token of ['октябрь 2023', 'Посольства Республики Казахстан', 'Taj Mahal New Delhi', 'Нью-Дели', 'Тадж-Махал', 'Официальный приём', 'Отдельная поездка']) {
    assert.ok(india.toLowerCase().includes(token.toLowerCase()), `missing India fact: ${token}`);
  }
  for (const bad of ['ITC Maurya', '30-лет', '30 лет', '~100 посольств', '100 посольств', 'юбилей посольства', 'Мы были там', 'Вот доказательства']) {
    assert.ok(!india.toLowerCase().includes(bad.toLowerCase()), `unconfirmed/old India text: ${bad}`);
  }
  const html = read('index.html');
  assert.ok(!html.includes('ITC Maurya'));
  assert.ok(!html.includes('Мы были там'));
  assert.ok(!html.includes('Вот доказательства'));
  assert.equal((html.match(/id="international"/g) || []).length, 1);
  assert.equal((html.match(/id="india"/g) || []).length, 1);
  assert.equal(config.international.title, 'НЬЮ-ДЕЛИ, ИНДИЯ · 2023');
  assert.equal(config.international.india.photos.length, 3);
  assert.ok(!config.international.india.photos.some(p => p.src.includes('itc-maurya')));
});

test('quiz, batyr branch, 28 suggestions and empty tracking IDs are preserved', () => {
  assert.equal(config.quiz.steps.length, 6);
  assert.equal(
    config.quiz.steps.map(step => step.id).join(','),
    ['eventType', 'guestCount', 'eventDate', 'package', 'venue', 'decision'].join(',')
  );
  assert.ok(config.quiz.title.includes('6 вопросов'));
  assert.equal(clans.groups.reduce((sum, group) => sum + group.clans.length, 0), 28);
  assert.ok(clans.note.includes('неполный'));
  for (const zhuz of ['Ұлы жүз', 'Орта жүз', 'Кіші жүз', 'Төре', 'Қожа']) {
    assert.ok(clans.groups.some(group => group.zhuz === zhuz), `missing zhuz ${zhuz}`);
  }
  assert.equal(tracking.ids.gtm, '');
  assert.equal(tracking.ids.ga4, '');
  assert.equal(tracking.ids.clarity, '');
  assert.equal(tracking.ids.webvisor, false);
  assert.ok('first_screen_view' in tracking.goals);
  assert.ok('quiz_step' in tracking.goals);
  assert.ok('lead_submit' in tracking.goals);
  assert.ok('whatsapp_transition' in tracking.goals);
});

test('privacy, 404, robots.txt and sitemap.xml are standalone and consistent', () => {
  const privacy = readDist('privacy.html');
  assert.ok(privacy.includes(`<link rel="canonical" href="${NEW_URL}privacy.html">`));
  assert.ok(privacy.includes('href="assets/css/site.css"'));
  const notFound = readDist('404.html');
  assert.ok(!notFound.toLowerCase().includes('скидк'));
  assert.ok(notFound.includes('href="index.html"'));
  assert.ok(notFound.includes('href="assets/css/site.css"'));
  const robots = readDist('robots.txt');
  assert.ok(robots.includes(`Sitemap: ${NEW_URL}sitemap.xml`));
  const sitemap = readDist('sitemap.xml');
  assert.ok(sitemap.includes(`<loc>${NEW_URL}</loc>`));
  assert.ok(sitemap.includes(`<loc>${NEW_URL}privacy.html</loc>`));
  assert.ok(!sitemap.includes('campaigns'));
});

test('GitHub Actions builds, verifies and deploys dist with root index.html', () => {
  const wf = read('.github/workflows/pages.yml');
  for (const token of [
    'python scripts/build_site.py',
    'python scripts/verify_site.py',
    'node --test tests/blaze-main-4.test.mjs tests/blaze.test.mjs',
    'test -f dist/index.html',
    'test ! -e dist/campaigns',
    'actions/upload-pages-artifact@v3',
    'path: dist',
    'actions/deploy-pages@v4',
    'pages: write',
    'id-token: write',
    'pull_request:'
  ]) {
    assert.ok(wf.includes(token), `workflow missing ${token}`);
  }
});

test('marketing documents and the media inventory are preserved', () => {
  for (const file of [
    '01-audience-segments.md', '02-offer-positioning.md', '03-landing-structure-v4.md',
    '04-copy-deck-v4.md', '05-seo-semantics-v4.md', '06-quiz-and-lead-flow-v4.md',
    '07-media-and-content-map-v4.md', '08-advertising-plan-v4.md',
    '09-unit-economics-v4.md', '09-media-inventory-v4.csv', '10-content-plan-v4.md',
    '11-test-and-qa-report-v4.md', '12-publishing-checklist-v4.md',
    '13-tracking-plan-v4.md', 'WORKLOG_V4.md'
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, 'marketing', file)), `missing marketing/${file}`);
  }
  assert.equal(exists('marketing/media-inventory-v4.csv'), false);
  const csv = read('marketing/09-media-inventory-v4.csv').trim().split(/\r?\n/);
  assert.equal(csv.length, 123);
});

test('hero, sections and explainer blocks are present in the standalone HTML', () => {
  const html = read('index.html');
  for (const id of [
    'hero', 'hero-mini-form', 'hero-video', 'show', 'show-video', 'reviews',
    'batyrs', 'batyr-video', 'offer', 'interactives', 'carnival', 'povara',
    'dances', 'ruh', 'corporate', 'international', 'india', 'gallery',
    'packages', 'quiz', 'faq', 'lightbox', 'video-modal'
  ]) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
  assert.equal(config.hero.advantages.length, 3);
  assert.ok(!html.includes('hero-poster-card'));
  assert.ok(!html.includes('show-poster'));
  assert.ok(!html.includes('hero-salad'));
  assert.equal(config.videos.heroVertical[0].poster, 'assets/media/blaze-main-4/01-bollywood/bollywood-vertical-poster.webp');
  assert.equal(config.videos.showWide[0].poster, 'assets/media/blaze-main-4/01-bollywood/bollywood-wide-poster.webp');
  assert.equal(config.videos.heroBackground.poster, 'assets/media/blaze-main-4/01-bollywood/hero-horizontal.webp');
});

test('first sections follow the approved order and stages stay above batyrs', () => {
  const html = read('index.html');
  const ids = ['hero', 'show', 'reviews', 'offer', 'how', 'batyrs', 'interactives',
    'carnival', 'povara', 'dances', 'ruh', 'corporate', 'international', 'gallery',
    'packages', 'booking', 'quiz', 'general-videos', 'faq'];
  const positions = ids.map(id => html.indexOf(`id="${id}"`));
  assert.ok(positions.every(pos => pos >= 0), 'every ordered section must exist');
  assert.deepEqual(positions.slice().sort((a, b) => a - b), positions, `section order is wrong: ${ids.join(' → ')}`);
  const batyrsPos = html.indexOf('id="batyrs"');
  for (const title of ['Яркое начало', 'Вовлечение гостей', 'Понятные движения', 'Совместный финал']) {
    assert.ok(html.indexOf(title) > 0 && html.indexOf(title) < batyrsPos, `${title} must stay above batyrs`);
  }
  for (const stage of ['Артисты забирают внимание', 'Гости пробуют без риска', 'Вечер получает общий финал']) {
    assert.ok(config.stages.items.some(item => item.title === stage), `missing stage: ${stage}`);
  }
});

test('hero and show posters live inside players and all three hero videos are available', () => {
  assert.equal(config.videos.heroVertical.length, 3);
  assert.ok(config.videos.heroVertical.every(v => v.enabled !== false && v.poster));
  assert.equal(config.videos.heroVertical[2].id, '1wIopZJnrHW4vJkCV2DdThWB-oyhYEKcn');
  assert.ok(fs.existsSync(path.join(DIST, config.videos.heroVertical[2].poster)));
  for (const video of [...config.videos.heroVertical, ...config.videos.showWide]) {
    assert.ok(fs.existsSync(path.join(DIST, video.poster)), `missing player cover ${video.poster}`);
  }
  assert.equal(config.videos.showWide.length, 2);
  assert.ok(config.videos.showWide.every(v => v.enabled !== false && v.poster));
  const app = read('assets/js/app.js');
  assert.ok(app.includes('frameMarkup'));
  assert.ok(app.includes('player-poster'));
  assert.ok(app.includes('player-thumbs'));
  assert.ok(app.indexOf('class="player-poster"') > app.indexOf('class="player-frame"'), 'poster must be rendered inside player-frame');
  const html = read('index.html');
  assert.equal((html.match(/class="[^"]*hero-poster-card/g) || []).length, 0);
  assert.equal((html.match(/class="[^"]*show-poster/g) || []).length, 0);
});

test('hero copy removes hypothesis and salad wording and keeps three advantages', () => {
  const text = JSON.stringify(config.hero);
  for (const bad of ['Гипотеза', 'гипотез', 'салата', 'проверяем на каждом зале']) {
    assert.ok(!text.toLowerCase().includes(bad.toLowerCase()), `hero still contains: ${bad}`);
  }
  assert.equal(config.hero.utp, 'Пригласите индийское шоу на свой праздник — и превратите гостей в участников яркого общего флешмоба!');
  assert.ok(config.hero.lead.startsWith('Болливуд знаком нескольким поколениям'));
  assert.ok(!/все гости.*танцевать/i.test(text));
  assert.equal(config.hero.advantages.map(a => a.title).join('|'), 'Живой интерактив|Участие добровольное|Реальные выступления');
  assert.equal(config.hero.advantages[0].text, 'Артисты показывают движения, гости подхватывают.');
  assert.ok(config.hero.advantages[2].text.includes('Никаких стоковых фотографий и чужих выступлений'));
  const html = read('index.html');
  assert.ok(html.includes('id="hero-mini-form"'));
  assert.ok(html.includes('Проверить дату'));
});

test('reviews have the new heading, genuine review IDs and unique real-frame covers', () => {
  assert.equal(config.reviews.title.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), 'РЕАЛЬНЫЕ ЭМОЦИИ ПОСЛЕ ИНДИЙСКОГО ФЛЕШМОБА');
  assert.equal(config.reviews.lead, 'Ощущения и живые эмоции людей, которые увидели индийский флешмоб вживую и сами стали частью праздника. Только настоящие впечатления участников — без подстановок.');
  assert.equal(config.reviews.items.length, 3);
  const ids = config.reviews.items.map(v => `${v.provider}:${v.id}`);
  assert.ok(ids.includes('drive:1Uwgw4H63icdAyCDCQTN-lrHfWUQ8jTlC'));
  assert.ok(!ids.includes('wistia:7bjmxjnqsf'), 'poll/story clip is not a review');
  assert.ok(!ids.includes('wistia:sx1i8mpjne'), 'promo clip is not a review');
  const covers = config.reviews.items.map(v => v.poster);
  assert.equal(new Set(covers).size, covers.length, 'review covers must not repeat');
  const gallerySources = new Set(gallery.map(item => item.src));
  for (const cover of covers) {
    assert.ok(cover.startsWith('assets/media/blaze-main-4/photos/reviews/'), cover);
    assert.ok(fs.existsSync(path.join(DIST, cover)), `missing review cover ${cover}`);
    assert.ok(!gallerySources.has(cover), `review cover copied from gallery: ${cover}`);
  }
});

test('Flash-table videos and photos are linked to red and checkered costumes', () => {
  const first = config.videos.interactive.find(v => v.id === 'oisn3re9ac');
  const second = config.videos.interactive.find(v => v.id === '90274gzmlr');
  assert.ok(first && first.title.includes('Чимбулак'));
  assert.equal(first.poster, 'assets/media/blaze-main-4/photos/video/flash-chimbulak.webp');
  assert.ok(first.caption.toLowerCase().includes('красн'));
  assert.ok(second && second.title.includes('клетчат'));
  assert.equal(second.poster, 'assets/media/blaze-main-4/photos/video/flash-checkered.webp');
  assert.ok(second.caption.toLowerCase().includes('клетчат'));
  assert.ok(fs.existsSync(path.join(DIST, first.poster)));
  assert.ok(fs.existsSync(path.join(DIST, second.poster)));
  const flash = gallery.filter(item => item.category === 'flash-table');
  assert.equal(flash.length, 11);
  for (const name of ['red-01.webp', 'red-02.webp', 'red-03.webp']) {
    const item = flash.find(entry => entry.src.endsWith(`/flash-table/${name}`));
    assert.ok(item, `missing red flash-table photo ${name}`);
    assert.ok(item.caption.includes('красные костюмы'));
  }
  const checkered = flash.filter(item => item.src.includes('/flash-table/') && !item.src.includes('/red-'));
  assert.equal(checkered.length, 8);
  assert.ok(checkered.every(item => item.caption.includes('клетчатом')));
});

test('dance media keeps categories separate and restores Kazakh and boogie-woogie photos', () => {
  const byCat = category => gallery.filter(item => item.category === category);
  assert.equal(byCat('boogie-woogie').length, 4);
  assert.equal(byCat('kazakh').length, 6);
  assert.equal(byCat('spanish').length, 10);
  assert.equal(byCat('lezginka').length, 2);
  for (const name of ['boogie-01.webp', 'boogie-02.webp']) {
    assert.ok(byCat('boogie-woogie').some(item => item.src.endsWith(`/boogie-woogie/${name}`)), `missing ${name}`);
  }
  for (const name of ['kazakh-01.webp', 'kazakh-02.webp', 'kazakh-03.webp']) {
    assert.ok(byCat('kazakh').some(item => item.src.endsWith(`/kazakh/${name}`)), `missing ${name}`);
  }
  for (const num of ['54', '55', '56', '57', '58', '59']) {
    assert.ok(byCat('spanish').some(item => item.src.endsWith(`/spanish/${num}.webp`)), `Spanish photo ${num}.webp must stay in spanish`);
  }
  const allSources = gallery.map(item => item.src);
  assert.equal(new Set(allSources).size, allSources.length, 'no cross-category duplicate files');
  const boogieCovers = byCat('boogie-woogie').map(item => item.src);
  assert.ok(!boogieCovers.some(src => src.includes('/spanish/')));
});

test('analytics hooks for page, video, gallery, quiz and WhatsApp remain in app/quiz', () => {
  const app = read('assets/js/app.js');
  const quiz = read('assets/js/quiz.js');
  for (const event of [
    'page_view', 'first_screen_view', 'video_play', 'video_select',
    'gallery_filter', 'gallery_open', 'cta_click', 'whatsapp_transition', 'phone_click'
  ]) {
    assert.ok(app.includes(event), `app.js missing ${event}`);
  }
  for (const event of [
    'quiz_view', 'quiz_start', 'quiz_open', 'quiz_step', 'batyr_select', 'lead_submit',
    'quiz_complete', 'bride_groom_data'
  ]) {
    assert.ok(quiz.includes(event), `quiz.js missing ${event}`);
  }
  assert.ok(quiz.includes('privacy.html'));
  assert.ok(quiz.includes('BLAZE_SHOW_MAIN_4'));
});
