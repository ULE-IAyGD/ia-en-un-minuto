async function initShareButtons(): Promise<void> {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-share-url]');

  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const url = button.dataset.shareUrl;
      const title = button.dataset.shareTitle ?? document.title;
      const status = button.parentElement?.querySelector<HTMLElement>('[data-share-status]');

      if (!url || !status) {
        return;
      }

      try {
        if (navigator.share) {
          await navigator.share({ title, url });
          status.textContent = 'Enlace compartido.';
        } else {
          await navigator.clipboard.writeText(url);
          status.textContent = 'Enlace copiado al portapapeles.';
        }
      } catch {
        status.textContent = 'No se pudo compartir el enlace.';
      }
    });
  }
}

export function initShareButtonsOnReady(): void {
  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        void initShareButtons();
      },
      { once: true },
    );
  } else {
    void initShareButtons();
  }
}

export { initShareButtons };
