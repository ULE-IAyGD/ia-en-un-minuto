# ADR-0004 — Licencias diferenciadas para código, documentación y materiales educativos

- **Estado:** Aceptado y aplicado (2026-12-18).
- **Fecha:** 2026-12-17
- **Decisores:** responsables del proyecto, asesoría jurídica y autoridad institucional competente.
- **Relacionado con:** `PROMPT.md` §22, §23, §27; `AGENTS.md` §4, §6, §10; `docs/REQUIREMENTS_TRACEABILITY.md` R-103–R-106.

## Resolución

Con fecha 2026-12-18 el proyecto adopta el siguiente esquema definitivo:

- **Código fuente:** Apache-2.0.
- **Contenidos educativos propios, documentación y materiales metodológicos:** CC BY 4.0, salvo indicación expresa en contrario.
- **Recursos de terceros:** sujetos a sus respectivas licencias y condiciones de utilización.
- **Identidad visual institucional:** escudos, logotipos, marcas y demás elementos identificativos de la Universidad de León excluidos de las licencias anteriores; su utilización queda sujeta a la normativa y las autorizaciones correspondientes.

La reutilización del proyecto no implica respaldo, reconocimiento institucional ni vinculación oficial con la Universidad de León.

Este esquema sustituye la propuesta inicial (que contemplaba Apache-2.0/MIT para código y CC BY-SA 4.0 para materiales educativos). `package.json` declara `"license": "Apache-2.0"`; el texto de la licencia de código está en `LICENSE` y el aviso de licencia de contenidos en `LICENSE-CONTENT.md`.

## Contexto

El repositorio será público y contiene elementos con titularidades y condiciones diferentes: código fuente, documentación técnica, materiales educativos, guiones, prompts, transcripciones, recursos gráficos institucionales y de terceros, vídeos alojados en YouTube y la identidad visual de la Universidad de León. `PROMPT.md` exige diferenciar estos elementos y no aplicar automáticamente una licencia abierta a logotipos, marcas, recursos de terceros o materiales cuya titularidad no esté acreditada. La selección definitiva requiere autorización institucional.

`package.json` mantiene `"license": "UNLICENSED"` y no se ha añadido ningún fichero `LICENSE`. Esta ADR es una **propuesta**, no una licencia aplicada.

## Propuesta inicial (histórico)

Se propone un esquema de licencias diferenciadas, sujeto a revisión jurídica:

| Elemento                                                                                                         | Licencia propuesta                                                        | Notas                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Código fuente (Astro, TypeScript, scripts de build y utilidades)                                                 | **Apache-2.0** (alternativa: MIT)                                         | Apache-2.0 incluye concesión explícita de patentes y es adecuada para instituciones; MIT es más simple y ampliamente compatible. |
| Documentación técnica (`docs/`, `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, ADR)                              | **CC BY 4.0**                                                             | Permite reutilización con atribución; no impone compartir igual.                                                                 |
| Materiales educativos, guiones, prompts y transcripciones originales                                             | **CC BY-SA 4.0** (alternativa: CC BY 4.0)                                 | CC BY-SA favorece la continuidad del conocimiento abierto; CC BY 4.0 si la institución prefiere menor reciprocidad.              |
| Recursos gráficos institucionales (escudo, logotipos, identidad visual)                                          | **Sin licencia abierta; todos los derechos reservados**                   | Requieren autorización institucional expresa; no se relicencian.                                                                 |
| Recursos de terceros (logos de EURECA-PRO, Crusoe, Universia, Digis3, Compostela, HR Excellence, fuente Socicon) | **Condiciones originales de sus titulares**                               | No se relicencian; se documenta su origen y se verifica su permiso de uso antes de publicar.                                     |
| Vídeos y miniaturas de YouTube                                                                                   | **Sujetos a las condiciones de YouTube y a la titularidad institucional** | No se relicencian desde el repositorio; su publicación requiere autorización (PROJ-D-06).                                        |
| Contenidos de vídeos publicados en el sitio                                                                      | **CC BY-SA 4.0** para el texto original, si se autoriza                   | Las imágenes y vídeos mantienen sus condiciones propias.                                                                         |

Propuesta concreta recomendada:

- **Código:** Apache-2.0.
- **Documentación técnica:** CC BY 4.0.
- **Materiales educativos, guiones, prompts y transcripciones:** CC BY-SA 4.0.
- **Branding y recursos de terceros:** excluidos de la licencia abierta.
- **Vídeos:** condiciones de YouTube y titularidad institucional; no cubiertos por la licencia del repositorio.

La aplicación efectiva requerirá:

1. Aprobación institucional y revisión jurídica.
2. Añadir `LICENSE` (Apache-2.0) y avisos de licencia para documentación y materiales educativos.
3. Actualizar `package.json` con el identificador SPDX acordado.
4. Documentar la titularidad y condiciones de los recursos de terceros.
5. Revisar que las contribuciones aceptadas puedan incorporarse bajo las licencias elegidas.

## Alternativas consideradas

| Alternativa                                 | Valoración                                                                                                   |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| MIT para todo el código                     | Sencilla y compatible, pero sin concesión explícita de patentes.                                             |
| Apache-2.0 para todo el código              | Concesión de patentes y compatibilidad institucional; requiere avisos más detallados.                        |
| CC BY 4.0 para materiales educativos        | Permite reutilización con atribución; no exige compartir igual.                                              |
| CC BY-SA 4.0 para materiales educativos     | Favorece la continuidad del conocimiento abierto; puede limitar la combinación con materiales incompatibles. |
| Una única licencia para todo el repositorio | No respeta las titularidades y condiciones diferenciadas; descartada.                                        |
| Sin licencia hasta nuevo aviso              | Situación actual; impide la reutilización clara y no resuelve las autorizaciones pendientes.                 |

## Consecuencias

- La propuesta no se aplicará hasta recibir autorización institucional.
- Los recursos de branding y de terceros no quedan cubiertos por una licencia abierta.
- La documentación y los materiales educativos podrán reutilizarse con atribución (y compartir igual si se elige CC BY-SA).
- Será necesario mantener un inventario de titularidades y condiciones.
- Las contribuciones externas deberán aceptar las licencias aplicables.
- La licencia del código no se extiende a los vídeos ni a las marcas.
- La decisión debe revisarse si cambia el alcance del proyecto o se incorporan nuevos materiales.

## Decisiones pendientes en la propuesta inicial (histórico)

- Aprobación institucional y revisión jurídica de la propuesta.
- Elección definitiva entre Apache-2.0 y MIT para el código.
- Elección definitiva entre CC BY 4.0 y CC BY-SA 4.0 para materiales educativos.
- Verificación de la titularidad y condiciones de los recursos de terceros.
- Autorización de publicación de branding, vídeos y miniaturas.
- Procedimiento para contribuciones y cesión de derechos.

## Referencias

- `PROMPT.md` §22.
- `AGENTS.md` §4, §6, §10.
- `docs/REQUIREMENTS_TRACEABILITY.md` R-103–R-106.
- Creative Commons: CC BY 4.0 y CC BY-SA 4.0.
- Apache Software Foundation: Apache License 2.0.
- Open Source Initiative: MIT License.
- `package.json` (`"license": "UNLICENSED"`).
