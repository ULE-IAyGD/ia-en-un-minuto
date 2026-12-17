# Registro de decisiones arquitectónicas (ADR)

Este directorio contiene las decisiones arquitectónicas del proyecto `ia-en-un-minuto`.

## 1. Propósito

Registrar las decisiones que afectan a la arquitectura, el modelo de contenidos, la privacidad, la seguridad, la accesibilidad o el despliegue, con su contexto, alternativas, consecuencias y estado.

## 2. Formato

- Nombre: `ADR-NNNN-titulo-corto.md`.
- Numeración secuencial de cuatro dígitos.
- Título descriptivo en español.
- Estado: `Propuesto`, `Aceptado`, `Rechazado`, `Sustituido` o `Obsoleto`.
- Fecha de la última revisión.
- Contexto, decisión, alternativas, consecuencias y referencias.

## 3. Procedimiento

1. Identificar una decisión que afecte de forma significativa al proyecto.
2. Crear el ADR con estado `Propuesto`.
3. Documentar alternativas y consecuencias.
4. Solicitar revisión humana cuando la decisión afecte a arquitectura, privacidad, seguridad, licencias o despliegue.
5. Actualizar el estado a `Aceptado` solo tras la aprobación.
6. Si una decisión se sustituye, actualizar el estado y enlazar el nuevo ADR.
7. Registrar el ADR en la auditoría de la fase correspondiente.

## 4. Índice

| ADR                                              | Título                                                           | Estado    | Fecha      |
| ------------------------------------------------ | ---------------------------------------------------------------- | --------- | ---------- |
| [ADR-0001](ADR-0001-arquitectura-general.md)     | Arquitectura general estática con Astro y GitHub Pages           | Propuesto | 2026-12-17 |
| [ADR-0002](ADR-0002-contenidos-y-taxonomias.md)  | Contenidos en Markdown, colecciones y taxonomías extensibles     | Propuesto | 2026-12-17 |
| [ADR-0003](ADR-0003-proveedores-y-privacidad.md) | Abstracción de proveedores audiovisuales y fachada de privacidad | Propuesto | 2026-12-17 |
| [ADR-0004](ADR-0004-licencias-propuestas.md)     | Propuesta de licencias diferenciadas                             | Propuesto | 2026-12-17 |

## 5. Plantilla

```markdown
# ADR-NNNN — Título

- **Estado:** Propuesto | Aceptado | Rechazado | Sustituido | Obsoleto
- **Fecha:** YYYY-MM-DD
- **Decisores:** ...
- **Relacionado con:** ...

## Contexto

## Decisión

## Alternativas consideradas

## Consecuencias

## Decisiones pendientes

## Referencias
```
