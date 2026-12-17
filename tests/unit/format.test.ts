import { describe, expect, it } from 'vitest';
import { formatDuration, formatLanguage, formatLevel } from '../../src/utils/format';

describe('formato', () => {
  it('formatea duraciones', () => {
    expect(formatDuration(5)).toBe('0:05');
    expect(formatDuration(60)).toBe('1:00');
    expect(formatDuration(95)).toBe('1:35');
  });

  it('traduce niveles e idiomas', () => {
    expect(formatLevel('basic')).toBe('Básico');
    expect(formatLevel('advanced')).toBe('Avanzado');
    expect(formatLanguage('es')).toBe('Español');
  });
});
