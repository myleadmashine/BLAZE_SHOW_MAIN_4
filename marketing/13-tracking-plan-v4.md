# 13. План аналитики v4

## Файлы

- `tracking.js` — единственная точка конфигурации ID и очереди событий.
- `app.js` — отправка событий после согласия.
- `quiz.js` — события квиза и заявки.

Все ID намеренно пустые. Заполнять только реальными значениями из аккаунтов
владельца. Выдуманные идентификаторы запрещены.

## Заглушки

| Параметр | Назначение | Значение |
|---|---|---|
| `ids.gtm` | Google Tag Manager | пусто |
| `ids.ga4` | GA4 measurement ID | пусто |
| `ids.googleAds` | Google Ads ID | пусто |
| `ids.googleAdsLabel` | Метка конверсии | пусто |
| `ids.metaPixel` | Meta Pixel | пусто |
| `ids.yandexMetrika` | Яндекс Метрика | пусто |
| `ids.webvisor` | Вебвизор | `false` |
| `ids.clarity` | Microsoft Clarity | пусто |
| `goals.*` | Имена целей Директа/Метрики | пусто |

## События

| Событие | Когда | Параметры |
|---|---|---|
| `page_view` | загрузка страницы | `page`, `campaign` |
| `first_screen_view` | первый экран виден ≥35% | `page` |
| `cta_click` | любой CTA, включая мини-форму | `source`, `target` |
| `quiz_open` | открытие квиза | `source`, `interest` |
| `quiz_start` | первый старт | `source`, `entry_interest` |
| `quiz_step` | переход между шагами | `step`, `step_id`, `direction` |
| `program_select` | выбран пакет | `package` |
| `batyr_select` | выбран жуз | `side`, `zhuz` |
| `bride_groom_data` | заявка содержит ру рода | `groom_zhuz`, `bride_zhuz`, `has_groom_ru`, `has_bride_ru`, `skipped` |
| `lead_submit` | нажата кнопка формирования заявки | `method`, `delivery`, `event_type`, `guests`, `package`, `interactives` |
| `quiz_complete` | показан результат | `event_type`, `package` |
| `whatsapp_transition` | переход в WhatsApp | `source` |
| `server_form` | ответ серверного endpoint | `status` |
| `video_play` | запуск видео | `player`, `provider`, `media_id` |
| `video_select` | переключение ролика | `player`, `index`, `media_id` |
| `gallery_filter` | фильтр галереи | `filter` |
| `gallery_open` | открытие фото | `index`, `category` |
| `phone_click` | клик по телефону | `source` |

`BlazeTracking.log()` складывает события в локальную очередь и отправляет
`blaze:track`; внешние счётчики получают их только после согласия.

## Согласие

Баннер показывается, только если задан хотя бы один ID. До согласия события
не уходят в сеть. «Только необходимые» отключает необязательные счётчики.

## UTM

Ключ `blaze_main4_utm_v1`. UTM остаются в аналитике и не попадают в WhatsApp.

## Проверка

1. Включить debug-режим в консоли: `BLAZE_MAIN4_TRACKING.debug = true`.
2. Пройти страницу и квиз.
3. Проверить `BlazeTracking.queue` и события в GTM/GA4/Метрике.
4. Убедиться, что `lead_submit` не отправляет заявку автоматически.
