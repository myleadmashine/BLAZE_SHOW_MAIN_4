/*
 * BLAZE SHOW — единый менеджер видео для BLAZE_SHOW_MAIN_4.
 *
 * Правила:
 *  - один активный плеер на странице;
 *  - при переключении и закрытии модалки предыдущий плеер останавливается
 *    и уничтожается;
 *  - автозапуска нет: плеер создаётся только по нажатию пользователя;
 *  - Wistia — официальный Aurora Player (player.js + <wistia-player>);
 *  - YouTube — IFrame API с enablejsapi=1, origin и playsinline=1;
 *  - Drive — встроенный preview-iframe (API плеера у Drive нет).
 */
(() => {
  'use strict';

  const state = {
    active: null,
    wistiaLoading: null,
    youtubeLoading: null,
    youtubeQueue: []
  };

  function loadScript(src, marker) {
    if (document.querySelector(`script[${marker}]`)) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.setAttribute(marker, '1');
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Не удалось загрузить ${src}`));
      document.head.appendChild(script);
    });
  }

  function ensureWistia() {
    if (window.customElements && window.customElements.get('wistia-player')) return Promise.resolve();
    if (!state.wistiaLoading) {
      state.wistiaLoading = loadScript('https://fast.wistia.com/player.js', 'data-blaze-wistia');
    }
    return state.wistiaLoading;
  }

  function ensureYouTube() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (!state.youtubeLoading) {
      state.youtubeLoading = new Promise(resolve => {
        state.youtubeQueue.push(resolve);
        if (!document.querySelector('script[data-blaze-youtube]')) {
          const previous = window.onYouTubeIframeAPIReady;
          window.onYouTubeIframeAPIReady = () => {
            if (typeof previous === 'function') previous();
            const queue = state.youtubeQueue.splice(0);
            queue.forEach(cb => cb(window.YT));
          };
          const script = document.createElement('script');
          script.src = 'https://www.youtube.com/iframe_api';
          script.async = true;
          script.setAttribute('data-blaze-youtube', '1');
          document.head.appendChild(script);
        }
      });
    }
    return state.youtubeLoading;
  }

  function stopActive() {
    if (!state.active) return;
    try { state.active.stop(); } catch (_) {}
    state.active = null;
  }

  function mountDrive(host, item) {
    stopActive();
    const iframe = document.createElement('iframe');
    iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(item.id)}/preview`;
    iframe.title = item.title || 'Видео Blaze Show';
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    iframe.setAttribute('allowfullscreen', '');
    host.appendChild(iframe);
    const controller = {
      provider: 'drive',
      stop() {
        iframe.remove();
      }
    };
    state.active = controller;
    return controller;
  }

  function mountWistia(host, item) {
    stopActive();
    const player = document.createElement('wistia-player');
    player.setAttribute('media-id', item.id);
    player.setAttribute('playsinline', '');
    player.style.width = '100%';
    player.style.height = '100%';
    player.style.display = 'block';
    host.appendChild(player);
    ensureWistia()
      .then(() => {
        if (typeof player.play === 'function') player.play();
      })
      .catch(() => {});
    const controller = {
      provider: 'wistia',
      stop() {
        try { if (typeof player.pause === 'function') player.pause(); } catch (_) {}
        player.remove();
      }
    };
    state.active = controller;
    return controller;
  }

  function mountYouTube(host, item) {
    stopActive();
    const mount = document.createElement('div');
    mount.style.width = '100%';
    mount.style.height = '100%';
    host.appendChild(mount);
    let player = null;
    ensureYouTube()
      .then(YT => {
        player = new YT.Player(mount, {
          videoId: item.id,
          playerVars: {
            autoplay: 0,
            playsinline: 1,
            enablejsapi: 1,
            rel: 0,
            modestbranding: 1,
            origin: location.origin
          },
          events: {
            onReady: event => {
              try { event.target.playVideo(); } catch (_) {}
            }
          }
        });
        controller.player = player;
      })
      .catch(() => {});
    const controller = {
      provider: 'youtube',
      player: null,
      stop() {
        try { if (player && typeof player.stopVideo === 'function') player.stopVideo(); } catch (_) {}
        try { if (player && typeof player.destroy === 'function') player.destroy(); } catch (_) {}
        mount.remove();
      }
    };
    state.active = controller;
    return controller;
  }

  function mount(host, item) {
    if (!host || !item) return null;
    host.innerHTML = '';
    if (item.provider === 'wistia') return mountWistia(host, item);
    if (item.provider === 'youtube') return mountYouTube(host, item);
    if (item.provider === 'drive') return mountDrive(host, item);
    return null;
  }

  window.BlazeVideo = {
    mount,
    stopAll: stopActive,
    get active() { return state.active; },
    ensureWistia,
    ensureYouTube
  };
})();
