# BLAZE SHOW MAIN 4 — WORKLOG

Updated: 2026-12-16
Status: Addendum №2 implemented, rebuilt and verified. v4 is not committed or
published; publishing requires separate owner approval.

## Current state

- Repository: `myleadmashine/BLAZE_SHOW_MAIN`
- Working branch: `blaze-main-4` (starting commit `9b5a714`)
- v4 page: `site-src/campaigns/blaze-show-main-4/`
- v4 media: `site-src/assets/media/blaze-main-4/`
- v4 marketing: `marketing/blaze-show-main-4/`
- `main` and `blaze-show-main-3` have not been modified.
- v4 has not been merged, committed or published. Working-tree changes and
  regenerated `deploy-parts/` are intentionally uncommitted.

## Addendum №2 — implemented refinements

### First screen and offer

- Hero left visual is the original 9:16 poster `bollywood-vertical-poster.webp`
  (`0 Звёзды Болливуда 9x16`); the player uses a distinct real photo
  `photos/bollywood/1.webp` as its poster.
- Hero carousel: 3 videos (Wistia `fh3sidioha`, Drive battle and flashmob).
  Thumbnails stay under the player; player height does not jump on switch.
- Hero mini-form has 3 fields (date, event type, guest count), a button and a
  note; it opens the quiz with answers prefilled and does not send anything.
- Hero top padding was reduced to `var(--header-h) + 34px`, so at 1440×950 the
  mini-form button and note fit on the first screen.
- Three hero advantages, offer explanation and CTA hierarchy preserved.
- Prices: BLAZE SILVER — от 125 000 ₸ (three dance numbers — 375 000 ₸),
  BLAZE GOLD — 899 000 ₸, BLAZE PLATINUM — от 2 500 000 ₸. No discount
  mechanism or discount copy.
- GORA 5U is written as the project 5U formulation (Useful, Urgent, Unique,
  Ultra-specific, User-friendly) because no exact external definition exists;
  the “salad price” appears only as a hypothesis in marketing docs.
- No fonts, typography, button style, first-screen composition or photo
  character were redesigned.

### Video

- Added `video-manager.js` with one active player on the page.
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

- 102 real gallery photos rendered from `gallery-data.js` (generated from
  `media-manifest.json`); counts: Bollywood 7, Flash-table 8, Carnival 4,
  Povara 2, Repeat 3, Batyrs 13, Kazakh 3, Rukh 12, Classical 6, Antre 11,
  Barocco 5, Latina 14, Spanish 10, Lezginka 2, Boogie-Woogie 2.
- 16 filters: «Все» + 15 categories.
- Masonry via CSS `columns` (4 at 1440/1280, 3 at 1024/768, 2 at 390); cards
  carry real `width`/`height` attributes; zero-height cards eliminated.
- Ordering: 86 vertical (tall) photos first, then 16 horizontal (wide) photos;
  faces, costumes and aspect ratios are not cropped by fixed frames; no
  duplicates; AI Bollywood posters excluded from the photo gallery.
- Gallery CTA «Хочу так же» restored. Lightbox supports keyboard, arrows, Esc
  and zoom.

### Analytics and tracking

- Separate `tracking.js` for v4 with intentionally empty ID placeholders:
  GTM, GA4, Google Ads + label, Meta Pixel, Yandex Metrika, Direct goal
  prefix, Clarity, Webvisor.
- `window.BlazeTracking` queue + `blaze:track` event dispatch; `app.js` calls
  `window.BlazeTracking?.log`. No real counters are loaded while IDs are empty.
- Queue verified end to end: `page_view`, `quiz_view`, `first_screen_view`,
  `video_play`, `video_select`, `gallery_filter`, `gallery_open`, `cta_click`,
  `quiz_start`, `quiz_open`, `quiz_step`, `batyr_select`, `lead_submit`,
  `quiz_complete`, `bride_groom_data`; `whatsapp_transition`, `phone_click`
  handlers are wired in `app.js`.

### Marketing package

- Created/updated marketing files in `marketing/blaze-show-main-4/`:
  `01-audience-segments.md`, `02-offer-positioning.md`,
  `03-landing-structure-v4.md`, `04-copy-deck-v4.md`,
  `05-seo-semantics-v4.md`, `06-quiz-and-lead-flow-v4.md`,
  `07-media-and-content-map-v4.md`, `08-advertising-plan-v4.md`,
  `09-unit-economics-v4.md`, `09-media-inventory-v4.csv`,
  `10-content-plan-v4.md`, `11-test-and-qa-report-v4.md`,
  `12-publishing-checklist-v4.md`, `13-tracking-plan-v4.md`.
- `09-media-inventory-v4.csv` replaces the old `media-inventory-v4.csv`
  name (122 rows, 16,551 bytes). `07-media-and-content-map-v4.md` points to
  the actual manifest path `site-src/assets/media/blaze-main-4/media-manifest.json`.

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

- `node --check` on all 7 v4 JS files — OK.
- `node --test tests/blaze-main-4.test.mjs tests/blaze.test.mjs` — **42/42**
  passed (10 v4 + 32 legacy).
- `python scripts/build_site.py` — **build OK**: 3882 parts × ≤10000 chars,
  archive 29,114,544 bytes,
  sha256 `6ae7af585f8beb5f4ddd2e355928a0efd20713188e194708797cee4966a7fbd6`,
  site 320 files, `app.js` 37,227 bytes.
- `python scripts/verify_site.py` — **verify OK**.
  - `Рух`/`Barocco` are allowed only in v4 campaign/media; other legacy
    forbidden phrases are still checked in v4 in both `verify_site.py` and
    `tests/blaze.test.mjs`.
- Playwright (real Chrome, headless) at 1440×950 and widths
  1440/1280/1024/768/390:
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
  - 0 console errors (`console.error`, `pageerror`), 0 network 4xx/5xx.
- Screenshots reviewed: 1440×950 and 390×844 hero, Ruh section at 1440, 768
  and 390. Details and numbers are in `11-test-and-qa-report-v4.md`.

## Remaining blockers / decisions

1. No authoritative batyr clan registry or tamga images; current UX uses
   zhuz, 28 public suggestions, manual entry, skip and optional tamga text
   with an explicit incomplete-list note. Owner may supply an official list.
2. Exact GORA 5U definition is absent; project 5U formulation is used and
   documented as such.
3. Sixth interactive name is unconfirmed; only confirmed names are shown.
4. “Salad price” calculation data is absent; kept as a hypothesis only.
5. No confirmed corporate event photos; only the real logo strip is shown.
6. India is limited to confirmed facts (October 2023 Embassy reception at ITC
   Maurya, New Delhi; Taj Mahal as a separate trip).
7. Tracking IDs are empty placeholders; they must be filled with confirmed
   values before publishing.
8. v4 is not published, merged or committed. Owner approval is required before
   publishing; `main` and `blaze-show-main-3` remain untouched.

## Changed / new files (working tree)

Source and config:

- `site-src/campaigns/blaze-show-main-4/`: `config.js`, `index.html`,
  `app.js`, `quiz.js`, `styles.css` (modified); `gallery-data.js`,
  `video-manager.js`, `tracking.js`, `batyr-clans.js` (new).
- `site-src/assets/media/blaze-main-4/`: `media-manifest.json`,
  `og-blaze-main-4.jpg`, `README.md` (updated) plus optimized media copies
  and logos under `photos/`, `01-bollywood/`, `logos/`.
- `tests/blaze-main-4.test.mjs`, `tests/blaze.test.mjs`,
  `scripts/verify_site.py` (modified).
- `marketing/blaze-show-main-4/`: 13 numbered documents, inventory CSV and
  this WORKLOG (old `media-inventory-v4.csv` removed/renamed).
- `site/` and `deploy-parts/` were regenerated by `build_site.py`; they are
  build artifacts and must not be committed/deployed without approval.
