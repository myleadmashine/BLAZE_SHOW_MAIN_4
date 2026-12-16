/*
 * BLAZE SHOW — единая конфигурация счётчиков кампании BLAZE_SHOW_MAIN_4.
 *
 * ID намеренно пустые: в проекте нет подтверждённых идентификаторов, а
 * выдумывать их нельзя. Заполните значения ниже перед публикацией — код
 * подхватит их автоматически.
 *
 * GTM:        window.BLAZE_MAIN4_TRACKING.ids.gtm
 * GA4:        ids.ga4
 * Google Ads: ids.googleAds + ids.googleAdsLabel
 * Meta Pixel: ids.metaPixel
 * Метрика:    ids.yandexMetrika + ids.webvisor
 * Директ:     goals.* (имена целей Метрики/Директа)
 *
 * События страницы:
 *   first_screen_view, cta_click, quiz_open, quiz_start, quiz_step,
 *   program_select, batyr_select, bride_groom_data, lead_submit,
 *   whatsapp_transition, server_form, gallery_filter, gallery_open,
 *   video_play, video_select.
 */
window.BLAZE_MAIN4_TRACKING = {
  ids: {
    gtm: "",
    ga4: "",
    googleAds: "",
    googleAdsLabel: "",
    metaPixel: "",
    yandexMetrika: "",
    yandexDirectGoalPrefix: "",
    clarity: "",
    webvisor: false
  },
  goals: {
    first_screen_view: "",
    cta_click: "",
    quiz_open: "",
    quiz_start: "",
    quiz_step: "",
    program_select: "",
    batyr_select: "",
    bride_groom_data: "",
    lead_submit: "",
    whatsapp_transition: "",
    server_form: ""
  },
  debug: false
};

/*
 * Единая точка входа для событий страницы. app.js и quiz.js вызывают
 * BlazeTracking.log(); очередь полезна для отладки и для проверки в тестах.
 * Реальная отправка в счётчики выполняется в app.js только после согласия
 * пользователя на аналитику.
 */
window.BlazeTracking = {
  queue: [],
  log(eventName, params) {
    const entry = {
      event: String(eventName || ''),
      params: params && typeof params === 'object' ? params : {},
      at: new Date().toISOString()
    };
    this.queue.push(entry);
    document.dispatchEvent(new CustomEvent('blaze:track', { detail: entry }));
    return entry;
  }
};
