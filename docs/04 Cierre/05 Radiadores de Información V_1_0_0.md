[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_5.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_5.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_5.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_5.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_5.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 05. Radiadores de Información (Information Radiators)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Marco ágil utilizado:** Scrum híbrido (sprints de 2 semanas, backlog y tablero en Jira Software, key ECO, fecha objetivo de cierre **04/12/2026** registrada en Jira para el Sprint 6; la línea base documental del Acta situaba el Hito 4 el 13/12/2026) combinado con hitos predictivos del Acta  |  **Versión:** 1.0.1
- **Fecha de corte:** 03/12/2026 (America/Lima)

> Las capturas de Jira que sí existen en el repositorio se reproducen aquí. No hay en `docs/` un Burndown, un Burnup ni un Mood Chart exportados durante la ejecución. Esas tres piezas se declaran **Pendiente** (las exporta el PM desde Jira, o el equipo levanta un pulso de cierre). No se dibujan series «reales» de story points ni se asignan estados de ánimo por integrante.

## 1. Burndown Chart (Trabajo restante)

**Captura de Jira:** Pendiente. En [evidencias de planificación](../02%20Planificaci%C3%B3n/evidencias/README.md) no hay un PNG de burndown. La retrospectiva del Sprint 1 registra expresamente que no hubo Daily con inspección del burndown real.

Línea **ideal de planificación** (no es el burndown ejecutado). Compromiso del cronograma V_1_0_6: 26 SP por sprint, 156 SP en seis sprints. La fecha objetivo de cierre vigente es el **04/12/2026** (Jira, Sprint 6); no se cargan SP nuevos en esa ventana. La línea ideal del gráfico sigue el cronograma V_1_0_6 (Fin S6 en aquel plan: 10/12) y no se redistribuye inventando un nuevo ritmo diario.

```mermaid
xychart-beta
    title "Linea ideal de trabajo restante (26 SP/sprint, cronograma V_1_0_6). Actual de Jira: Pendiente"
    x-axis ["Inicio", "Fin S1", "Fin S2", "Fin S3", "Fin S4", "Fin S5", "Fin S6"]
    y-axis "SP restantes (plan)" 0 --> 156
    line "Ideal planificado" [156, 130, 104, 78, 52, 26, 0]
```

**Análisis de velocidad y tasa de finalización:** La velocidad de **compromiso** es 26 SP/sprint. La velocidad **real** (SP aceptados por sprint en Jira) es Pendiente: no hay un export de completed points. El cronograma documenta el cierre en código de S1–S4 y este reporte usa las fechas de merge de `main` como evidencia de entrega, no como EV. El Sprint 1 no quemó el trabajo de forma lineal (bloque al final, +15 días). S3 y S4 cerraron en código dentro o antes de su ventana. El lote de S5–S6 se fusionó sobre todo entre el 20/11 y el 29/11, con incrementos adicionales el 02/12 y el 03/12 (PRs #52–#54). Sin el burndown de Jira no se afirma una tasa diaria.

## 2. Burnup Chart (Trabajo completado y cambios de alcance)

**Captura de Jira:** Pendiente (misma laguna: no hay PNG de burnup en evidencias).

El alcance de compromiso (156 SP) y el BAC (S/ 13,000) no se incrementaron por un segundo rebaseline de monto. Sí hubo **adiciones de producto** ya en producción (rol CLIENTE, catastro INEI, edición/cancelación de pedidos PENDIENTE, indicadores anuales de GNV, restricción diésel con zona SIMULADA, notificaciones in-app, UI de auditoría RF-012, offline mínimo) sin un change request versionado en el Acta. Eso debe verse en un burnup como subida de alcance cuando el PM las estime en SP.

**Análisis de crecimiento de alcance vs. trabajo aceptado:** El trabajo aceptado en código creció de forma visible en octubre–noviembre (PRs #15, #16, #32 y #36–#51) y el 02/12–03/12 (PRs #52–#54). El alcance formal del Acta (RF-001 a RF-010 y RNF) no se reabrió por escrito. Hasta que Jira exporte el acumulado de SP Done y el scope del release `v1.0.3-MVP`, el burnup ejecutado permanece Pendiente. No se usa el conteo de PRs como eje Y de SP.

## 3. Task Board / Tablero Kanban

Captura real del tablero Jira (columnas To Do, In Progress, In Review / QA, Done), recortada para las evidencias de planificación. Es una fotografía de configuración y flujo **al momento de esas evidencias**, no necesariamente el tablero del 03/12/2026.

![Task Board](../02%20Planificaci%C3%B3n/evidencias/evidencia-04-tablero.png)

Contexto del mismo juego de radiadores Jira:

| Radiador | Captura | Lectura breve |
|---|---|---|
| Roadmap de épicas | ![Roadmap](../02%20Planificaci%C3%B3n/evidencias/evidencia-01-roadmap.png) | Timeline de las 7 épicas (evidencia de planificación). |
| Backlog con SP | ![Backlog](../02%20Planificaci%C3%B3n/evidencias/evidencia-02-backlog.png) | Story points y responsables al momento de la captura. El impedimento IMP-05 (backlog incompleto en S1) se dio por resuelto el 29/09. |
| Sprint 1 + Sprint Goal | ![Sprint 1](../02%20Planificaci%C3%B3n/evidencias/evidencia-03-sprint-1.png) | Cabecera del primer sprint. |
| Release | ![Release](../02%20Planificaci%C3%B3n/evidencias/evidencia-05-release.png) | La evidencia nombra `v1.0.0-MVP`; el cronograma V_1_0_6 y las evidencias de planificación aún documentan el 13/12/2026 (no se editan en este PR). La fecha objetivo de cierre/entrega vigente es el **04/12/2026** (Jira, Sprint 6). Hay que mostrar en la sustentación la versión que realmente se etiqueta. |

**Análisis de flujo y cuellos de botella identificados:** El tablero de cuatro columnas cumple el diseño de la consigna de planificación. Cuellos ya documentados: (1) arranque tardío y trabajo en bloque al final del Sprint 1 (no se partió ENB-003 en subtareas visibles); (2) acciones de retrospectiva que «se caen» si no entran al sprint con SP (CodeQL/Staging en S2); (3) en noviembre, la prueba e2e y el deploy a producción se volvieron el cuello (PRs #49 y #50) más que el desarrollo de historias; (4) el 02/12–03/12, la pestaña de Auditoría en blanco en producción (corregida en PR #54). Un tablero actualizado al 03/12 es **Pendiente** (exportación o captura nueva del PM).

## 4. Mood Chart (Estado de Ánimo del Equipo)

No hay mediciones diarias ni por sprint de ánimo en el repositorio. **No se rellenan celdas con valores inventados.** El PM o el equipo puede completar esta tabla en una revisión posterior tras un pulso de cierre (una escala acordada, por ejemplo 1–5, aplicada a todos los sprints o solo al cierre).

Integrantes y roles: [presupuesto V_1_0_2](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_2.md) y README.

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint 4 | Sprint 5 | Sprint 6 / cierre |
|---|---|---|---|---|---|---|
| Carhuapoma Fano, Eilene Elizabeth — PM / Líder | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Cruz Salazar, Jorge Luiz — Arquitecto / Integrador | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Estrada Flores, Axel Sebastian — Full-Stack / QA | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Huaman Baldeon, Katheryn Elena — Frontend / UI-UX | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Leon Taza, Brayan Angel — BD / Junior Developer | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

La plantilla de la consigna muestra columnas hasta «Sprint Final»; se añadieron S4 y S5 porque el proyecto tiene seis sprints. Si el docente exige exactamente cuatro columnas, el equipo puede condensar S4–S6 en «Sprint Final» cuando tenga los pulsos.

**Interpretación del clima laboral:** Pendiente de datos cuantitativos. Cualitativamente, las retrospectivas escritas de Sprints 1–4 no registran un conflicto interpersonal; sí registran presión de calendario (S1), acciones que no se retoman en el planning siguiente (S2) y tensión de calidad (cobertura, Railway, mediciones). Eso no se traduce aquí a un score por persona.

## 5. Tableros de Retrospectiva

No hay fotografía de un tablero físico de notas. La evidencia versionada son las retrospectivas en Markdown:

- [Sprint 1](../03%20Implementaci%C3%B3n/Sprint%201/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 2](../03%20Implementaci%C3%B3n/Sprint%202/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 3](../03%20Implementaci%C3%B3n/Sprint%203/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 4](../03%20Implementaci%C3%B3n/Sprint%204/02%20Retrospectiva%20del%20Sprint%20V_1_0_1.md)

El Sprint 5 no tiene retrospectiva en su carpeta (solo mediciones de rendimiento y WCAG del modo conductor). El Sprint 6 y la retrospectiva de **cierre** están **Pendiente / antes del 04/12/2026** (equipo). No se inventa un día intermedio.

- **Lo que funcionó bien:** Vertical slice con CI desde el Sprint 1; acuerdo de puerto 5433 y `.gitattributes` LF; en S3 se corrigió la lectura de coberturas para SonarQube; en S4 se llevó a cero el audit de npm y se sostuvo Vitest tras saltos de versión; a partir del 20/11 el producto quedó en producción y el CI (e2e, Lighthouse, CodeQL) se usó como radiador real de calidad.
- **Oportunidades de mejora:** Inspeccionar el burndown en el Daily (S1); no dejar acciones de retrospectiva fuera del sprint sin SP (S2, IMP-04); generar reportes de cobertura antes de SonarQube (S3); no dar por cerrado un ambiente de nube solo porque está «descrito» (S4, Railway aún pendiente el 20/11 en aquella acta, resuelto el mismo día en código).
- **Acciones implementadas (con evidencia posterior):** Puerto 5433 y aviso CRLF/LF en el README (A6, S1). CodeQL y producción: cerrados el 20/11/2026 (IMP-04, PR #32 y cronograma V_1_0_6), aunque el registro de impedimentos del Sprint 1 no se re-versionó. Playwright y acta SUS: existentes en la carpeta del Sprint 4 (las acciones del 20/11 que las daban por no hechas se cumplieron el mismo día o inmediatamente después en PRs #30 y #34). El detalle consolidado pasa al [reporte 07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md).

**Fuentes:** evidencias Jira, retrospectivas S1–S4, cronograma V_1_0_6, impedimentos S1, PRs citados, fecha objetivo de cierre en Jira para el Sprint 6 (04/12/2026).
