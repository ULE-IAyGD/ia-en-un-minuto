import { buildVideoRequestMailto } from '../utils/request';

export function initVideoRequest(): void {
  const form = document.querySelector<HTMLFormElement>('[data-request-form]');
  const button = document.querySelector<HTMLButtonElement>('[data-request-submit]');

  if (!form || !button) {
    return;
  }

  button.addEventListener('click', () => {
    if (!form.reportValidity()) {
      return;
    }

    const data = new FormData(form);
    const get = (name: string) => String(data.get(name) ?? '').trim();

    window.location.href = buildVideoRequestMailto({
      topic: get('tema'),
      audience: get('colectivo'),
      name: get('nombre'),
      email: get('correo'),
      comments: get('comentarios'),
    });
  });
}
