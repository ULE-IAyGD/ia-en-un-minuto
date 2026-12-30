# Plan de checkpoints — 2026-12-20-referencias-r01

- Objetivo y alcance: rediseñar la página de fuentes y referencias, crear modelo de datos y componentes reutilizables, incorporar búsqueda/filtros, trazabilidad bidireccional con vídeos, transparencia, documentación y verificación.
- Exclusiones: sin commits, pushes, operaciones remotas, publicación, cambios en `dist/` ni modificación de datos preexistentes ajenos.
- Baseline por repositorio/artefacto: `ia-en-un-minuto@84c9cb797640a2830cf7c2b5d19cd28f5e17f556`, Node v22.23.5, npm 10.9.9.
- Ubicación de auditorías: `docs/audits/referencias-2026-12-20/`.
- Modelo/agente: `opencode/deepseek-v4.1-flash-free`.
- Autorización requerida: implementación local solicitada por el usuario; sin autorización remota.

| CP   | Fase          | Entregable                                                                | Método                           | Gates            | Revisor               | Estado             |
| ---- | ------------- | ------------------------------------------------------------------------- | -------------------------------- | ---------------- | --------------------- | ------------------ |
| CP00 | Inicial       | Baseline e inventario                                                     | Inventario y lectura de código   | QG01, QG02, QG11 | SELF_REVIEW           | PASS_WITH_WARNINGS |
| CP01 | Plan          | Plan y criterios                                                          | Registro de plan y gates         | QG01, QG06, QG07 | SELF_REVIEW           | PASS               |
| CP02 | Datos         | Colecciones, esquemas y contenidos de referencias/categorías              | Zod + validación de contenidos   | QG03, QG04, QG13 | SELF_REVIEW           | Pendiente          |
| CP03 | Interfaz      | Página, cabecera, tarjetas, búsqueda, filtros y estilos                   | Astro + script cliente + e2e     | QG09, QG10, QG12 | SELF_REVIEW           | Pendiente          |
| CP04 | Trazabilidad  | «Fuentes de este episodio» y vínculos bidireccionales                     | Utilidades + componentes + tests | QG04, QG09       | SELF_REVIEW           | Pendiente          |
| CP05 | Documentación | Guía de mantenimiento, estado y trazabilidad                              | Documentación y revisión         | QG14             | SELF_REVIEW           | Pendiente          |
| CP06 | Verificación  | Ejecución de check, lint, contenido, tests, build, dist, enlaces, e2e/axe | Comandos reales                  | QG09, QG10, QG12 | SELF_REVIEW           | Pendiente          |
| CP07 | Revisión      | Revisión independiente                                                    | `process-auditor`                | QG10, QG14       | process-auditor       | Pendiente          |
| CP08 | Cierre        | Informe final y correcciones                                              | `FINAL_AUDIT_REPORT.md`          | Todos            | SELF_REVIEW + revisor | Pendiente          |

## Dependencias, riesgos y estrategia de verificación

CP02 debe cerrarse antes de CP03 porque la página consume las nuevas colecciones. CP03 y CP04 comparten utilidades de referencias; se verificarán con pruebas unitarias y e2e. Los vínculos con vídeos no se inventan: se deja el campo vacío y la interfaz informa del estado pendiente. Las verificaciones técnicas se ejecutarán tras CP05 para detectar regresiones de build, rutas `base`, accesibilidad y enlaces.

## Aprobación del plan (referencia HR o no requerida)

El usuario solicitó expresamente la implementación y la documentación; no se requiere aprobación intermedia adicional. No se autoriza publicación ni operación remota.
