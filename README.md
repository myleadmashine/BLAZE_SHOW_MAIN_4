# BLAZE_SHOW_MAIN_4

Самостоятельный лендинг BLAZE SHOW v4 («Звёзды Болливуда», батыры и интерактивы в Алматы) для GitHub Pages.

Публичный адрес: https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/

Это отдельный репозиторий и отдельный сайт. Главная страница — `index.html` в корне публикуемой сборки, без `/campaigns/` и без вложенного маршрута внутри `BLAZE_SHOW_MAIN`.

## Структура

- `index.html` — главная страница v4;
- `privacy.html` — политика конфиденциальности;
- `404.html` — страница ошибки;
- `assets/css/styles.css` — стили v4; `assets/css/site.css` — стили правовых страниц;
- `assets/js/` — `site-config.js` (контакты и общие настройки), `config.js` (контент v4),
  `gallery-data.js`, `app.js`, `quiz.js`, `video-manager.js`, `tracking.js`, `batyr-clans.js`;
- `assets/media/blaze-main-4/` — реальные фото, постеры и 6 логотипов из папки владельца;
- `marketing/` — документы `01-…`–`13-…`, `09-media-inventory-v4.csv`, QA-отчёт и `WORKLOG_V4.md`;
- `scripts/build_site.py` — собирает `dist/` (только публикуемые файлы);
- `scripts/verify_site.py` — проверяет standalone-структуру, SEO, пути, медиа и данные;
- `tests/` — Node.js-тесты;
- `.github/workflows/pages.yml` — сборка, проверки, загрузка `dist/` как Pages artifact и деплой.

## Локальная сборка и проверки

```bash
python scripts/build_site.py
python scripts/verify_site.py
node --test tests/blaze-main-4.test.mjs tests/blaze.test.mjs
```

`build_site.py` кладёт `index.html` непосредственно в корень `dist/`. Именно `dist/` публикуется workflow.

## GitHub Pages

Workflow `.github/workflows/pages.yml` запускается на pull request и push в `main`:

1. собирает `dist/`;
2. проверяет наличие `dist/index.html` и отсутствие `dist/campaigns`;
3. запускает `verify_site.py` и Node-тесты;
4. загружает `dist/` через `actions/upload-pages-artifact`;
5. публикует artifact через `actions/deploy-pages` (только не для pull request).

Источник GitHub Pages — GitHub Actions. Отдельный `gh-pages` не используется.

## Важное

- Все ID счётчиков в `assets/js/tracking.js` намеренно пустые; очередь `window.BlazeTracking` работает, реальные счётчики подключаются отдельно.
- Цены и условия пакетов: Silver — от 125 000 ₸ (3 танца — 375 000 ₸), Gold — 899 000 ₸, Platinum — от 2 500 000 ₸. Скидочных механик нет.
- Непереносимые в репозиторий вещи из старого `BLAZE_SHOW_MAIN` не используются: ни старых маршрутов, ни старой v3.
