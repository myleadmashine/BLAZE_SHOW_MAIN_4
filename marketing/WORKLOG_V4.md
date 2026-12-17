# BLAZE SHOW MAIN 4 — WORKLOG

Updated: 2026-12-16
Status: standalone v4 site published on GitHub Pages at
https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/

## Current state

- Repository: `myleadmashine/BLAZE_SHOW_MAIN_4` (public, separate from
  `myleadmashine/BLAZE_SHOW_MAIN`).
- Published branch: `blaze-main-4` → PR #1 → `main`.
- PR #1: https://github.com/myleadmashine/BLAZE_SHOW_MAIN_4/pull/1
  (merged; merge commit `dc83b229e1b991e696720dccf59a7d7ac6e265d1`).
- Public URL: https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/
  (`index.html` in the artifact root; no `/campaigns/` route).
- GitHub Pages: `build_type: workflow`, source `main` `/`; deployment
  `8595920126` (sha `dc83b229e1`) — **success**.
- CI: PR run `49768985513` — success (deploy skipped for PR); push/main run
  `49769157026` — completed/success (build and deploy jobs success).
- Standalone project layout: `index.html`, `privacy.html`, `404.html`,
  `robots.txt`, `sitemap.xml`, `.nojekyll`, `assets/`, `marketing/`,
  `scripts/`, `tests/`, `.github/workflows/pages.yml`.
- Old repository `myleadmashine/BLAZE_SHOW_MAIN`, its `main` and
  `blaze-show-main-3` were not modified. v4 was published only from the new
  standalone repository.

## Addendum №2 — implemented refinements

### First screen and offer

- Hero left visual is the original 9:16 poster
  `assets/media/blaze-main-4/01-bollywood/bollywood-vertical-poster.webp`
  (`0 Звёзды Болливуда 9x16`); the player uses a distinct real photo
  `assets/media/blaze-main-4/photos/bollywood/1.webp` as its poster.
- Hero carousel: 3 videos (Wistia `fh3sidioha`, Drive battle and flashmob).
  Thumbnails stay under the player; player height does not jump on switch.
- Hero mini-form has 3 fields (date, event type, guest count), a button and a
  note; it opens the quiz with answers prefilled and does not send anything.
- Hero top padding was reduced to `var(--header-h) + 34px`, so at 1440×950 the
  mini-form button and note fit on the first screen.
- Three hero advantages, offer explanation and CTA hierarchy preserved.
- Prices: BLAZE SILVER — от 125 000 ₸ (three dance numbers — 375 000 ₸),
  BLAZE GOLD — 899 000 ₸, BLAZE PLATINUM — от 2 500 000 ₸. No discount
  mechanism or discount copy; discount wording was also removed from
  `404.html`.
- GORA 5U is written as the project 5U formulation (Useful, Urgent, Unique,
  Ultra-specific, User-friendly) because no exact external definition exists;
  the “salad price” appears only as a hypothesis in marketing docs.
- No fonts, typography, button style, first-screen composition or photo
  character were redesigned.

### Video

- `assets/js/video-manager.js` keeps one active player on the page.
- Wistia Aurora (`player.js`, `<wistia-player>`), YouTube IFrame API
  (`enablejsapi=1`, `origin`, `playsinline=1`) and Drive preview iframes.
- Controls are outside the players; titles/thumbnails are not masked.
- Switching a thumbnail stops and destroys the previous player, resets to the
  poster, does not resume and does not autoplay. Closing a modal destroys its
  player.
- Batyrs carousel has 5 entries: YouTube `wMjaOZtEwvs`, Wistia
  `owz7uufpqn`, `4nnek73dvf`, `3qq20rqm23`, Drive
  `1ZsJanwUxkcINt2Io-B5vJA7XYfUHEZe6`. Wistia titles are kept verbatim.
- 16:9 Bollywood block keeps restaurant then hall Drive order:
  `1icfYY_yil5xXlDEQp5OZ8QBkO2TU3Gue`, `1Zy_EC280N6vYqJextPMl5JFDxu0Qenal`.
- Reviews use real videos: Drive `1Uwgw4H63icdAyCDCQTN-lrHfWUQ8jTlC` plus
  Wistia `sx1i8mpjne`, `7bjmxjnqsf`, `ormmw7bfpu`, `ioph7lksed`; modal closes
  with 0 players left inside.

### Batyrs and quiz

- Batyrs section uses a real batyrs background photo and 13 unique batyr
  photos in the gallery; no duplicated product-block photos without reason.
- Quiz stays 6 questions + contacts screen; progress starts at 14 %.
- Batyr branch separates groom and bride: legends `Ру / род жениха` and
  `Ру / род невесты`; zhuz select (Кіші жүз, Орта жүз, Ұлы жүз, Төре, Қожа,
  plus «Не знаю»), ru text field with datalist of 28 public suggestions and
  manual entry, optional tamga text field, and a “skip” checkbox.
- There is no authoritative clan registry or tamga image set. The UI includes
  an explicit note that the list is incomplete; no tamga images are invented.
- Skip disables and clears the batyr fields; the WhatsApp text then shows
  `уточним позже` for both sides and no tamga line.
- Lead id uses the `blaze-main4-…` prefix; WhatsApp text includes source
  `BLAZE_SHOW_MAIN_4` and campaign name; no auto-send occurs.
- `quiz_step` is also tracked when entering the contacts screen; batyr values
  are zeroed when skip is checked.

### India

- Only confirmed facts are stated: October 2023, official reception of the
  Embassy of the Republic of Kazakhstan in India, ITC Maurya hotel, New Delhi.
- The Taj Mahal photo is explicitly described as a separate trip, not the
  performance venue.
- The 30th-anniversary wording and “~100 embassies” claim are not used.
- Four real India photos are shown in the India section; they are not mixed
  into the 15-category photo gallery.

### Logos, trust and reviews

- Trust strip uses 6 real logos from the owner’s Drive folder «Логотипы
  Организаций которые нам доверяют»: centerkredit, eurasian, halyk, kaspi,
  kazmunaygaz, rbk.
- Heading: «Организации, которые нам доверяют.»; a note states that this is
  not a partnership claim. The word «партнёры» is not used.
- No confirmed corporate event photos exist; the block stays limited to the
  real logo strip and no corporate case is invented.
- Reviews show 5 real video reviews with modal playback.

### Povara and Ruh

- «Повора» keeps its 2 real photos with natural aspect ratio and the approved
  spelling «Повора».
- «Рух» is approved by Addendum №2: a dedicated section with 3 real Rukh
  photos in a one-row triptych (`.ruh-photos` 3 columns; `.ruh-grid`
  `1.35fr / .75fr`), heading «Рух — казахский характер в движении.», copy,
  button «Обсудить Рух» and micro-note; all 12 Rukh photos remain in the
  gallery.
- Ruh layout fix: at 1440 the section is now 500 px tall (photos 430 px, copy
  500 px) instead of ~1895 px; at 768 photos are 230×409; at 390 photos are
  112×199 and stacked above the copy.

### Gallery

- 102 real gallery photos rendered from `assets/js/gallery-data.js` (generated
  from `assets/media/blaze-main-4/media-manifest.json`); counts: Bollywood 7,
  Flash-table 8, Carnival 4, Povara 2, Repeat 3, Batyrs 13, Kazakh 3, Rukh 12,
  Classical 6, Antre 11, Barocco 5, Latina 14, Spanish 10, Lezginka 2,
  Boogie-Woogie 2.
- 16 filters: «Все» + 15 categories.
- Masonry via CSS `columns` (4 at 1440/1280, 3 at 1024/768, 2 at 390); cards
  carry real `width`/`height` attributes; zero-height cards eliminated.
- Ordering: 86 vertical (tall) photos first, then 16 horizontal (wide) photos;
  faces, costumes and aspect ratios are not cropped by fixed frames; no
  duplicates; AI Bollywood posters excluded from the photo gallery.
- Gallery CTA «Хочу так же» restored. Lightbox supports keyboard, arrows, Esc
  and zoom.

### Analytics and tracking

- Separate `assets/js/tracking.js` for v4 with intentionally empty ID
  placeholders: GTM, GA4, Google Ads + label, Meta Pixel, Yandex Metrika,
  Direct goal prefix, Clarity, Webvisor.
- `window.BlazeTracking` queue + `blaze:track` event dispatch; `app.js` calls
  `window.BlazeTracking?.log`. No real counters are loaded while IDs are empty.
- Queue verified end to end: `page_view`, `quiz_view`, `first_screen_view`,
  `video_play`, `video_select`, `gallery_filter`, `gallery_open`, `cta_click`,
  `quiz_start`, `quiz_open`, `quiz_step`, `batyr_select`, `lead_submit`,
  `quiz_complete`, `bride_groom_data`; `whatsapp_transition`, `phone_click`
  handlers are wired in `app.js`.

### Standalone assembly and shared config

- Publishable files were moved to the repository root of the standalone
  project: `index.html` at the artifact root, `assets/` beside it; JS media
  paths are document-relative (`assets/media/...`), CSS keeps `../media/...`
  relative to `assets/css/`.
- Shared contacts config is the minimal `assets/js/site-config.js`
  (`window.BLAZE_CONFIG`: real phone/WhatsApp/Instagram, empty analytics
  placeholders, new site URL); v4 content remains in `assets/js/config.js`
  (`window.BLAZE_MAIN4_CONFIG`).
- Canonical, OG/Twitter URLs, JSON-LD, `robots.txt` and `sitemap.xml` use only
  `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`; `privacy.html` and
  `404.html` link `assets/css/site.css` and stay inside the standalone site.
- `scripts/build_site.py` assembles `dist/` (publishable files only) and checks
  required files, forbidden paths and root `index.html`; `scripts/verify_site.py`
  performs static/SEO/asset/data checks.
- `.github/workflows/pages.yml` builds and verifies `dist/`, runs Node tests,
  uploads `dist/` as the Pages artifact, and deploys (deploy skipped on PRs).

### Marketing package

- Preserved in `marketing/`: `01-audience-segments.md`,
  `02-offer-positioning.md`, `03-landing-structure-v4.md`,
  `04-copy-deck-v4.md`, `05-seo-semantics-v4.md`,
  `06-quiz-and-lead-flow-v4.md`, `07-media-and-content-map-v4.md`,
  `08-advertising-plan-v4.md`, `09-unit-economics-v4.md`,
  `09-media-inventory-v4.csv`, `10-content-plan-v4.md`,
  `11-test-and-qa-report-v4.md`, `12-publishing-checklist-v4.md`,
  `13-tracking-plan-v4.md`.
- `09-media-inventory-v4.csv` has 122 rows (123 lines with header).
  `07-media-and-content-map-v4.md` points to
  `assets/media/blaze-main-4/media-manifest.json`.
- `05-seo-semantics-v4.md`, `11-test-and-qa-report-v4.md` and this WORKLOG now
  contain the standalone repository/publication status and URL.

## Media source and audit

The owner-supplied Google Drive folder `1VWLLrqmNQ9BnQ6xGdQt6gxuiR9TuUq0e`
(«Фото с лого BLAZE») is publicly readable. Originals were downloaded with
their original filenames preserved (15 folders, 99 Drive files, 106 included
photo copies; 122 inventory rows). Optimized files are WebP copies; originals
are not replaced.

Audit notes preserved from the source review:

- Batyrs: 19 files → 13 unique photos (blank `28.jpg` and duplicates removed);
  all 13 used.
- Flash-table: 11 unique photos; eight in «Флеш стол», three in «Повтори».
- Barocco: all five restored photos used.
- Rukh: 12 unique photos; three in the «Рух» section and all 12 in the gallery.
- Povara: both photos used.
- Classical: 6 unique photos used (one duplicate removed).
- Boogie-Woogie: 2 unique photos used.
- AI posters from the Bollywood folder are excluded from the photo gallery.
- Logos: 6 real files from the owner’s logo folder.

## Verification (final run, 2026-12-16)

- `node --check` on all 8 JS files — OK.
- `node --test tests/blaze-main-4.test.mjs tests/blaze.test.mjs` — **23/23**
  passed (17 v4 + 6 environment tests).
- `python scripts/build_site.py` — **build OK**: 192 files in `dist/`,
  25,207,206 bytes, sha256
  `b0ac6b6314416ada5d0a7fa54f4a30dd55e3fbd7a5b7aaab6b34fee8e747d296`;
  `dist/index.html` 43,051 bytes at the artifact root.
- `python scripts/verify_site.py` — **verify OK**.
- GitHub Actions:
  - PR run `49768985513` — success (build job success, deploy skipped).
  - push/main run `49769157026` — completed/success (build job
    `153323177850` success, deploy job `153323346231` success).
- GitHub Pages deployment `8595920126` — **success**, environment_url
  `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`.
- Public HTTP checks: root `/` — 200 (43,051 bytes, HTML), `privacy.html`,
  `robots.txt`, `sitemap.xml`, CSS, JS, OG image, hero poster and logo — 200.
- Playwright (real Chrome, headless) against the public URL at 1440×950 and
  widths 1440/1280/1024/768/390:
  - no horizontal overflow at any width (scrollWidth == clientWidth);
  - 102/102 gallery images, 6/6 logos, 2/2 Povara, 3/3 Ruh, 5/5 reviews
    loaded, 0 failed requests;
  - gallery: 102 cards, 16 filters, 0 zero-height cards, heights 169–535 px
    at 1440, columns 4/4/3/3/2; 86 tall then 16 wide, 0 tall after first wide;
    filters Батыры 13, Рух 12, Все 102; lightbox opens and closes by Escape;
  - video: Wistia hero play → 1 player / 0 iframes; switch → 0 players;
    Drive show first/second correct; YouTube batyr iframe with
    `autoplay=0&playsinline=1&enablejsapi=1`, switch to Wistia
    `owz7uufpqn` → 0 iframes / 1 Wistia; review modal open → 1 Drive iframe,
    close → 0 players;
  - quiz: Gold preset on batyrs source, validation and back navigation work,
    batyr contacts screen with both zhuz selects and 28 datalist suggestions,
    consent validation, result screen, WhatsApp text contains BLAZE_SHOW_MAIN_4
    and clan/tamga lines, skip flow disables fields and outputs
    `уточним позже` with no tamga line;
  - tracking queue contains all expected events; all tracking IDs remain
    empty;
  - 0 console errors (`console.error`, `pageerror`), 0 network 4xx/5xx in main,
    mobile skip and privacy scenarios;
  - `privacy.html`: canonical new URL, back link `index.html#top`, 0 errors.
- Screenshots saved during the public run: hero 1440×950, Ruh 1440, mobile
  390×844 hero and result. Details and exact numbers are in
  `11-test-and-qa-report-v4.md`.

## Owner review round 1 (17.12.2026, branch `fix/owner-review-1`)

- Section order now follows the owner's review: hero → show 16:9 → reviews →
  offer → three stages → batyrs → interactives → carnival → povara → dances →
  ruh → corporate → New Delhi → gallery → packages → booking → quiz →
  general-videos → FAQ. The three stages stay above batyrs.
- Hero: the separate static poster card was removed; the 9:16 poster is now
  the cover inside the vertical player. All three `heroVertical` videos sit
  in a visible 3-up thumbnail row below the player and were verified
  selectable/playable. Show 16:9: the separate static card was removed and
  the wide poster is the in-player cover; two `showWide` videos are available
  (no third source exists, nothing invented).
- Hero copy: offer and short description replaced, “hypothesis”/salad wording
  and any all-guests-will-dance promise removed, the three required advantages
  kept, date mini-form and lower CTA preserved. Longer repeated paragraphs in
  hero/offer/carnival shortened.
- Typography: base copy 17.98–19.44 px on desktop widths (1024–1440), 17.6 px
  on mobile (390–768); stronger player/gallery captions and headings.
- Reviews: new heading “РЕАЛЬНЫЕ ЭМОЦИИ ПОСЛЕ ИНДИЙСКОГО ФЛЕШМОБА” and owner
  description. Only three genuine video reviews remain (Drive
  `1Uwgw4H63icdAyCDCQTN-lrHfWUQ8jTlC`, Wistia `ioph7lksed`,
  Wistia `ormmw7bfpu`) with unique real-frame covers extracted from those
  videos (`photos/reviews/review-01/03/04.webp`). Wistia `7bjmxjnqsf` and
  `sx1i8mpjne` were removed and reported as non-review promo/engagement clips.
- Flash-table: `oisn3re9ac` is titled “Флеш-стол на Чимбулаке” with the real
  red-costume still `photos/video/flash-chimbulak.webp`; `90274gzmlr` is
  “Флеш-стол в клетчатом” with the real checkered-costume still
  `photos/video/flash-checkered.webp`. Videos untouched. Added 3 real
  red-costume photos (`red-01..03.webp`) to the gallery and clarified the 8
  checkered captions.
- India: merged into one section “НЬЮ-ДЕЛИ, ИНДИЯ · 2023”, venue corrected to
  Taj Mahal New Delhi, 2 official-reception photos + 1 separate Taj Mahal trip
  photo with distinct labels; ITC Maurya sign photo excluded.
- Dance media: restored 3 Kazakh photos (`kazakh-01..03.webp`, 6 total) and
  2 boogie-woogie photos (`boogie-01..02.webp`, 4 total). Spanish 54–59 were
  visually confirmed as Spanish (flamenco-style) and stay in `spanish`
  (10 total); lezginka 2. No cross-category duplicates. Gallery total 110
  (90 tall + 20 wide), 16 filters.
- Checks: 29/29 Node tests, build OK, verify OK, Playwright 210 pass / 0 fail
  across 1440/1280/1024/768/390 (order, posters inside players, play/stop,
  3 vertical + 2 horizontal videos, single active player, reviews, Flash-table
  covers, fonts, no overflow, gallery/filters, 0 JS/console/local network
  errors).

## Remaining blockers / decisions

1. No authoritative batyr clan registry or tamga images; current UX uses
   zhuz, 28 public suggestions, manual entry, skip and optional tamga text
   with an explicit incomplete-list note. Owner may supply an official list.
2. Exact GORA 5U definition is absent; project 5U formulation is used and
   documented as such.
3. Sixth interactive name is unconfirmed; only confirmed names are shown.
4. “Hypothesis/salad price” wording was removed from the offer in owner-review
   round 1; pricing is calculated individually for each event.
5. No confirmed corporate event photos; only the real logo strip is shown.
6. India is limited to confirmed facts (October 2023 Embassy reception at Taj
   Mahal New Delhi; Taj Mahal as a separate trip). The ITC Maurya sign photo
   is excluded from the merged section.
7. Tracking IDs are empty placeholders; they must be filled with confirmed
   values when real counters are connected. The site is published with empty
   IDs by design, and the analytics event queue works.
8. Nothing from the old repository was published; `myleadmashine/BLAZE_SHOW_MAIN`
   remains untouched.

## Key files in the standalone repository

- Root pages: `index.html`, `privacy.html`, `404.html`, `robots.txt`,
  `sitemap.xml`, `.nojekyll`.
- Source/config: `assets/css/styles.css`, `assets/css/site.css`,
  `assets/js/site-config.js`, `assets/js/config.js`, `assets/js/app.js`,
  `assets/js/quiz.js`, `assets/js/gallery-data.js`,
  `assets/js/video-manager.js`, `assets/js/tracking.js`,
  `assets/js/batyr-clans.js`.
- Media: `assets/media/blaze-main-4/` (`photos/`, `01-bollywood/`, `logos/`,
  `03-carnival/`, `12-india/`, `media-manifest.json`, `og-blaze-main-4.jpg`),
  `assets/media/blaze-logo.webp`, `assets/media/poster-shorts-01..06.webp`.
- Build/verify/CI: `scripts/build_site.py`, `scripts/verify_site.py`,
  `.github/workflows/pages.yml`, `tests/blaze-main-4.test.mjs`,
  `tests/blaze.test.mjs`, `package.json`, `README.md`, `.gitignore`.
- Marketing: `marketing/01-…`–`13-…`, `09-media-inventory-v4.csv`,
  `11-test-and-qa-report-v4.md`, `WORKLOG_V4.md`.
