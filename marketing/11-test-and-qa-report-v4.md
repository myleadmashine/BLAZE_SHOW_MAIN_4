# 11. QA-отчёт v4 (standalone-публикация)

Дата финального прогона: 16.12.2026.

- Репозиторий: `myleadmashine/BLAZE_SHOW_MAIN_4` (отдельный публичный репозиторий).
- Публичный URL: `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`.
- Ветка публикации: `blaze-main-4` → PR #1 → `main`.
- PR #1: https://github.com/myleadmashine/BLAZE_SHOW_MAIN_4/pull/1 (merged).
- Merge-коммит публикации: `dc83b229e1b991e696720dccf59a7d7ac6e265d1`.
- CI (pull_request): run `49768985513` — **success** (job `build` success, job `deploy` skipped для PR).
- CI (push в `main`): run `49769157026` — **completed / success** (job `build` success, job `deploy` success).
- GitHub Pages: deployment `8595920126` (`github-pages`, sha `dc83b229e1`) — статус **success**, environment_url `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`.
- Pages настроен как `build_type: workflow` (artifact = `dist/`, `index.html` в корне артефакта; без `/campaigns/`).
- Старый репозиторий `myleadmashine/BLAZE_SHOW_MAIN`, его `main` и `blaze-show-main-3` не изменялись.

## Статические проверки

- `node --check` для всех 8 JS-файлов (`app.js`, `batyr-clans.js`, `config.js`,
  `gallery-data.js`, `quiz.js`, `site-config.js`, `tracking.js`,
  `video-manager.js`) — **8/8 OK**.
- `node --test tests/blaze-main-4.test.mjs tests/blaze.test.mjs` — **23/23**
  passed, 0 failed (17 тестов v4 + 6 тестов окружения).
- `python scripts/build_site.py` — **build OK**:
  - `dist`: 192 files, 25,207,206 bytes,
    `sha256=b0ac6b6314416ada5d0a7fa54f4a30dd55e3fbd7a5b7aaab6b34fee8e747d296`;
  - `dist/index.html`: 43,051 bytes в корне артефакта;
  - в `dist/` нет `campaigns/`, `marketing/`, `scripts/`, `tests/`, `.github/`.
- `python scripts/verify_site.py` — **verify OK**:
  - standalone-структура, SEO/canonical/OG/Twitter/JSON-LD, robots, sitemap;
  - все локальные ссылки HTML и CSS и все `assets/media/...` из JS существуют;
  - запрещённые старые пути и написание «Повара» отсутствуют;
  - 102 фото галереи (86 вертикальных + 16 горизонтальных), 6 реальных
    логотипов, 5 отзывов, 2 «Повора», 3 «Рух»;
  - `tracking.js`: ID счётчиков пустые; все события объявлены;
  - `batyr-clans.js`: 28 публичных подсказок;
  - workflow `.github/workflows/pages.yml` содержит сборку, проверки, тесты,
    загрузку `dist/` как Pages artifact и деплой.

## Что проверено в браузере (публичный URL)

Playwright, реальный Chrome (headless), прогон непосредственно на
`https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`. Базовый viewport
1440×950, ширины 1440/1280/1024/768/390, отдельный мобильный контекст 390×844
для сценария skip, отдельная проверка `privacy.html`.

### Первый экран и начальное состояние (1440×950)

- `<title>`: «Шоу-балет Алматы — «Звёзды Болливуда», батыры и интерактивы на
  свадьбу и корпоратив | Blaze Show».
- canonical: `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`.
- `og:url`: `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/`.
- robots: `index,follow,max-image-preview:large`.
- WhatsApp: `https://wa.me/77002626425`; favicon отвечает **200**.
- Мини-форма в hero: 3 поля; преимуществ в hero — 3.
- Постер hero: `assets/media/blaze-main-4/01-bollywood/bollywood-vertical-poster.webp`
  (натуральная ширина 941); постер плеера — отдельный
  `assets/media/blaze-main-4/photos/bollywood/1.webp`.
- Карусели: hero — 3 миниатюры, блок 16:9 — 2, батыры — 5.
- Отзывов — 5, логотипов — 6, карточек галереи — 102, фильтров — 16,
  «Повора» — 2 фото, «Рух» — 3 фото.
- Старых ссылок на прежний репозиторий и маршрут `/campaigns/` в ссылках страницы — 0.
- `tracking.js`: все ID пустые (`gtm`, `ga4`, `googleAds`, `googleAdsLabel`,
  `metaPixel`, `yandexMetrika`, `yandexDirectGoalPrefix`, `clarity` — `""`,
  `webvisor: false`); стартовая очередь событий:
  `page_view`, `quiz_view`, `first_screen_view`.

### Медиа после прокрутки всей страницы

- Галерея: **102/102** изображений загружены, 0 ошибок; карточек с нулевой
  высотой — **0**; высоты карточек 169–535 px на 1440; колонок — 4.
- Логотипы: **6/6**; «Повора»: **2/2**; «Рух»: **3/3**; отзывы: **5/5**;
  ошибок загрузки — 0.
- Порядок галереи: первые 86 кадров вертикальные (720×1280 на старте),
  первый горизонтальный — индекс 86; после него вертикальных кадров — **0**.
- «Рух»: трио вертикальных фото в один ряд; на 1440 сетка 500 px (фото 430 px,
  текст 500 px).

### Видео

- Hero: Play → 1 `<wistia-player>`, 0 iframe, 1 `.is-playing`; переключение
  миниатюры → 0 плееров, 0 `.is-playing` (возврат к постеру, без
  автозапуска и продолжения).
- Блок 16:9: первый Play → 1 Drive iframe
  `1icfYY_yil5xXlDEQp5OZ8QBkO2TU3Gue/preview`; переключение и Play →
  1 Drive iframe `1Zy_EC280N6vYqJextPMl5JFDxu0Qenal/preview`.
- Батыры: первый Play → 1 YouTube iframe `wMjaOZtEwvs` с
  `autoplay=0`, `playsinline=1`, `enablejsapi=1`, `origin=https://myleadmashine.github.io`;
  переключение на Wistia и Play → 0 iframe, 1 `<wistia-player media-id="owz7uufpqn">`.
- Модалка отзыва: открытие → 1 Drive iframe; закрытие → модалка скрыта,
  плееров внутри 0.

### Галерея и лайтбокс

- Фильтры: «Батыры» → 13 карточек, «Рух» → 12, «Все» → 102.
- Лайтбокс: открывается с `assets/media/blaze-main-4/photos/carnival/carnival-01.webp`,
  подпись «Карнавал с гостями · 1 / 102», изображение загружено;
  закрывается по Escape; событие `gallery_open` записано.

### Квиз

- Открытие по CTA «Батыры»: шаг «Какое мероприятие планируете?», пакет
  BLAZE GOLD предустановлен, прогресс `aria-valuenow="14"`; в очереди
  `cta_click`, `quiz_start`, `quiz_open`.
- Валидация шага 1 без выбора: ошибка «Выберите формат мероприятия.»;
  после выбора «Свадьба» и перехода «Назад» ответ сохранён.
- Экран контактов ветки батыров: 1 блок `.batyr-fields`, оба поля ру
  («Ру / род жениха» и «Ру / род невесты»), селекты жузов с вариантами
  «Не выбрано», «Кіші жүз», «Орта жүз», «Ұлы жүз», «Төре», «Қожа»,
  «Не знаю»; datalist публичных подсказок — **28** вариантов.
- Без согласия: ошибка «Нужно согласие на обработку персональных данных.».
- Успешная заявка (свадьба, 12.06.2027, 18:00, выступление 20:30,
  100–199 гостей, BLAZE GOLD, «Звёзды Болливуда», Алматы, «Тестовый зал»,
  «В течение недели», жених: Ұлы жүз · Дулат, невеста: Орта жүз · Арғын,
  тамга: «Тестовая тамга»): экран результата сформирован, ссылка `wa.me`
  содержит текст заявки с `Источник: BLAZE_SHOW_MAIN_4`,
  `Кампания: Звёзды Болливуда в Алматы`, строки
  `Батыры · сторона жениха: Ұлы жүз · Дулат`,
  `Батыры · сторона невесты: Орта жүз · Арғын`,
  `Тамга: Тестовая тамга`; автоотправки/перехода нет.
- Skip (отдельный контекст 390×844): после отметки «Пропустить» поля ветки
  батыров заблокированы; в WhatsApp-тексте
  `Батыры · сторона жениха: уточним позже`,
  `Батыры · сторона невесты: уточним позже`, строка тамги отсутствует.
- Итоговая очередь событий:
  `page_view`, `quiz_view`, `first_screen_view`,
  `video_play` ×6, `video_select` ×3,
  `gallery_filter` ×3, `gallery_open`, `cta_click`, `quiz_start`, `quiz_open`,
  `quiz_step` ×8, `batyr_select` ×2, `lead_submit`, `quiz_complete`,
  `bride_groom_data`.

### Ширины (высота 900)

| Ширина | scrollWidth / clientWidth | hero, px | Колонок галереи | Колонок логотипов |
|---|---|---|---|---|
| 1440 | 1440 / 1440 | 1112 | 4 | 6 |
| 1280 | 1280 / 1280 | 1086 | 4 | 6 |
| 1024 | 1024 / 1024 | 1153 | 3 | 3 |
| 768 | 768 / 768 | 1702 | 3 | 3 |
| 390 | 390 / 390 | 2754 | 2 | 2 |

- Горизонтального переполнения нет ни на одной ширине; мини-форма присутствует
  на всех ширинах.
- Консоль: **0** ошибок (`console.error`, `pageerror`) во всех сценариях
  (основной, мобильный skip, `privacy.html`).
- Сеть: **0** ответов 4xx/5xx и 0 неуспешных запросов в основном и мобильном
  сценариях.

### Правовая страница и HTTP

- `privacy.html`: title «Политика конфиденциальности — BLAZE SHOW»,
  canonical `https://myleadmashine.github.io/BLAZE_SHOW_MAIN_4/privacy.html`,
  ссылка «Назад» → `index.html#top`, 0 ошибок консоли/сети.
- Прямые HTTP-проверки публичного URL: `/` — **200** (43,051 bytes,
  `text/html; charset=utf-8`), `privacy.html` — 200, `robots.txt` — 200,
  `sitemap.xml` — 200, `assets/css/styles.css` — 200, `assets/js/app.js` — 200,
  `assets/js/quiz.js` — 200, `og-blaze-main-4.jpg` — 200,
  `bollywood-vertical-poster.webp` — 200, `logos/halyk.webp` — 200.

## Ограничения и открытые данные

1. Нет утверждённого реестра родов и изображений тамг: реализованы жузы,
   публичные подсказки (28), ручной ввод, пропуск и текстовая тамга; в
   интерфейсе есть примечание о неполноте списка.
2. Точное определение GORA 5U в источниках отсутствует — использована
   проектная формулировка 5U (Useful, Urgent, Unique, Ultra-specific,
   User-friendly).
3. Название шестого интерактива не подтверждено — показаны только
   согласованные «Звёзды Болливуда», «Флеш стол», «Карнавал» (плюс разделы
   «Повора» и «Повтори»).
4. «Цена салата» остаётся гипотезой; точных данных для расчёта нет.
5. Подтверждённых фото корпоративов нет — блок доверия ограничен реальной
   полосой логотипов из папки «Логотипы Организаций которые нам доверяют»,
   без формулировки «партнёры».
6. По Индии подтверждён только приём в посольстве Казахстана (октябрь 2023,
   ITC Maurya, Нью-Дели) и отдельная поездка к Тадж-Махалу; иных деталей нет.
7. ID счётчиков в `tracking.js` пустые — после подключения реальных счётчиков
   их нужно заполнить подтверждёнными значениями; очередь `BlazeTracking`
   работает и без них.
