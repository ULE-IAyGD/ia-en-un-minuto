function initVideoPlayers(): void {
  const containers = document.querySelectorAll<HTMLElement>('[data-video-player]');

  containers.forEach((container) => {
    const button = container.querySelector<HTMLButtonElement>('[data-load-player]');
    const facade = container.querySelector<HTMLElement>('[data-player-facade]');

    if (!button || !facade) {
      return;
    }

    facade.addEventListener('click', () => {
      const embedUrl = container.dataset.embedUrl;
      const renderKind = container.dataset.renderKind;
      const title = container.dataset.title ?? 'Vídeo';
      const poster = container.dataset.poster ?? '';

      if (!embedUrl) {
        return;
      }

      if (renderKind === 'iframe') {
        const iframe = document.createElement('iframe');
        iframe.className = 'video-player__frame';
        iframe.src = embedUrl;
        iframe.title = title;
        iframe.loading = 'lazy';
        iframe.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.tabIndex = 0;
        facade.replaceWith(iframe);
        iframe.focus();
        return;
      }

      const video = document.createElement('video');
      video.className = 'video-player__video';
      video.controls = true;
      video.preload = 'none';
      video.poster = poster;
      video.src = embedUrl;
      video.setAttribute('playsinline', '');
      video.tabIndex = 0;
      facade.replaceWith(video);
      video.focus();
    });
  });
}

export function initVideoPlayersOnReady(): void {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideoPlayers, { once: true });
  } else {
    initVideoPlayers();
  }
}

export { initVideoPlayers };
