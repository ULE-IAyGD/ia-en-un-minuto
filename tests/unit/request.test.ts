import { describe, expect, it } from 'vitest';
import { buildVideoRequestMailto, videoRequestEmail } from '../../src/utils/request';

function parse(mailto: string) {
  const url = new URL(mailto);
  return {
    to: url.pathname,
    subject: url.searchParams.get('subject') ?? '',
    body: url.searchParams.get('body') ?? '',
  };
}

describe('solicitud de vídeos', () => {
  it('usa el correo institucional como destinatario', () => {
    const { to } = parse(buildVideoRequestMailto({ topic: 'Privacidad' }));

    expect(videoRequestEmail).toBe('ia@unileon.es');
    expect(to).toBe(videoRequestEmail);
  });

  it('incluye tema, colectivo, nombre, correo y comentarios', () => {
    const { body } = parse(
      buildVideoRequestMailto({
        topic: 'Privacidad y datos',
        audience: 'Estudiantes',
        name: 'Ana',
        email: 'ana@example.com',
        comments: 'Gracias por la iniciativa',
      }),
    );

    expect(body).toContain('Tema o idea: Privacidad y datos');
    expect(body).toContain('Colectivo destinatario: Estudiantes');
    expect(body).toContain('Nombre: Ana');
    expect(body).toContain('Correo de contacto: ana@example.com');
    expect(body).toContain('Gracias por la iniciativa');
  });

  it('omite los campos opcionales vacíos', () => {
    const { body } = parse(
      buildVideoRequestMailto({
        topic: 'IA en el aula',
        audience: '  ',
        name: '',
        email: '',
        comments: '   ',
      }),
    );

    expect(body).toContain('Tema o idea: IA en el aula');
    expect(body).not.toContain('Colectivo destinatario:');
    expect(body).not.toContain('Nombre:');
    expect(body).not.toContain('Correo de contacto:');
  });

  it('codifica caracteres especiales en la URL', () => {
    const mailto = buildVideoRequestMailto({ topic: '¿Qué es la IA? & ética' });

    expect(mailto).toContain('mailto:ia@unileon.es?subject=');
    expect(mailto).toContain('body=');
    expect(mailto).not.toContain(' ');
    expect(parse(mailto).body).toContain('¿Qué es la IA? & ética');
  });

  it('evita saltos de línea en los datos de una sola línea', () => {
    const { body, subject } = parse(
      buildVideoRequestMailto({
        topic: 'Tema\r\nBcc: intruso@example.com',
        name: 'Ana\nBcc: x@y',
      }),
    );

    expect(subject).not.toContain('\n');
    expect(body).toContain('Tema o idea: Tema Bcc: intruso@example.com');
    expect(body).toContain('Nombre: Ana Bcc: x@y');
  });
});
