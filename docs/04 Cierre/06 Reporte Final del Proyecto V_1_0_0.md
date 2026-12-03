[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_0.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 06. Reporte Final del Proyecto (Final Project Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Fecha de cierre:** Pendiente / antes del **04/12/2026** (fecha objetivo registrada en Jira para el Sprint 6; la línea base documental del Acta V_1_0_7 situaba el Hito 4 el 13/12/2026). Este informe se corta el 03/12/2026, America/Lima, y no anticipa esa reunión  |  **Versión:** 1.0.1

> Este es un **reporte final anticipado al cierre**, alineado al [Acta de constitución V_1_0_7](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_7.md) y a la fecha objetivo vigente (04/12/2026). Las cifras de operación (150 pedidos DEMO, 32 rutas, 151.871 kg de CO₂, S/ 215.13 de combustible, etc.) son **simuladas**: corresponden al conjunto de prueba 02/11/2026–27/11/2026 cargado en el entorno de demostración, no a tráfico real de DistriRápido. El polígono de Centro Histórico en producción es **SIMULADO – no oficial, aproximado**; no se presenta como límite oficial. PV, EV, AC y el costo final real del proyecto son **Pendiente** (PM).

## 1. Descripción General del Proyecto

EcoLogística Lima es el Proyecto Final de Carrera del curso Taller de Proyectos 2 (Universidad Continental). El producto es una plataforma web de optimización de rutas de reparto urbano (VRPTW + Green VRP) para DistriRápido S.A.C. en Lima Este (San Juan de Lurigancho, Ate, El Agustino y Santa Anita). La gestión es **híbrida**: hitos y presupuesto predictivos del Acta, y ejecución en seis sprints Scrum de dos semanas. La línea base documental (Acta y cronograma V_1_0_6) cubría 02/09/2026 – 10/12/2026 más tres días de cierre (11/12–13/12/2026). La fecha objetivo de cierre/entrega **vigente** es el **04/12/2026**, registrada en Jira para el Sprint 6; esos artefactos de planificación no se re-versionan en este PR.

El MVP en producción (desde el 20/11/2026) cubre identidad y RBAC, flota (incluido el tipo de combustible), conductores, pedidos (alta, edición y cancelación de PENDIENTE), preferencias del cliente, optimización asíncrona (worker + Redis), mapa Leaflet con zonas DEMO, capa opcional de catastro INEI oficial y zona de Centro Histórico **SIMULADA** (restricción de diésel), re-optimización de rutas activas, modo conductor (ENTREGADO / FALLIDO, bandeja de avisos in-app y caché offline mínima), UI de auditoría RF-012 (solo lectura), tablero, PDF de sostenibilidad y plan de compensación (incluido el horizonte anual y el ejercicio de GNV). Front: [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app). API: [https://api-production-b8dfa3c0.up.railway.app](https://api-production-b8dfa3c0.up.railway.app). Repositorio: [AxlTech25/PFA-taller](https://github.com/AxlTech25/PFA-taller).

Equipo (5 personas): Carhuapoma Fano, Eilene Elizabeth (PM); Cruz Salazar, Jorge Luiz (arquitecto); Estrada Flores, Axel Sebastian (full-stack / QA); Huaman Baldeon, Katheryn Elena (frontend / UI-UX); Leon Taza, Brayan Angel (base de datos).

## 2. Resumen de Desempeño

### 2.1 Alcance (Predictivo y Adaptativo)

- **Objetivos y criterios de éxito:** El Acta fija el MVP en RF-001 a RF-010 y RNF-001 a RNF-010, con hitos 1–4 y un presupuesto de S/ 13,000. El enfoque adaptativo descompuso ese alcance en 156 SP (26 por sprint) y un DoD de calidad (CI, cobertura mínima 80 %, WCAG 2.2 AA, OWASP, staging/producción).
- **Evidencia de cumplimiento:** El software comprometido para Sprints 1–6 está en `main` y en producción (IMP-04, 20/11/2026; incrementos #36–#51 hasta el 29/11; PRs #52–#54 el 02/12 y el 03/12). El 02/12 se cargó el recorte oficial INEI de los cuatro distritos y, tras el PR #53, un polígono de Centro Histórico **SIMULADO – no oficial, aproximado**. La demostración puede recorrer flota, pedidos, rutas (con la restricción diésel y la zona SIMULADA), tablero, PDF, compensación, modo conductor (avisos in-app y caché offline), auditoría RF-012 y catastro con datos DEMO. Detalle de PRs y de lo que sigue abierto: [reporte de estado](./01%20Reporte%20de%20Estado%20V_1_0_0.md).
- **Variaciones, causas y su impacto:** Se añadieron en producción, sin change request formal al Acta, el rol CLIENTE, el catastro INEI, la edición/cancelación autónoma de pedidos PENDIENTE, los indicadores anuales de compensación/GNV, la restricción diésel (zona SIMULADA), las notificaciones in-app, la UI de auditoría y el offline mínimo. Quedan **parciales** el tráfico en vivo real y el correo SMTP (véase §2.2). El impacto es positivo para la demo (más flujos enseñables) y exige honestidad sobre lo que no está: no se debe presentar el factor de hora punta como API de Waze, ni la zona SIMULADA como límite oficial, ni los kg de CO₂ DEMO como operación real.

### 2.2 Calidad

- **Requisitos y criterios de aceptación:** Motor ≤ 45 s (150×15) y re-opt < 30 s; OWASP Top 10; WCAG 2.2 AA; Quality Gate y CI; Lighthouse con CLS ≤ 0.02 en el flujo presupuestado; UAT en el cierre; umbral SUS de referencia 68. Detalle en el [reporte de variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) §3.
- **Resultados de verificación y validación:** Con fuente: Quality Gate Sprint 3 (cobertura 97.6 % en esa medición); informes OWASP y WCAG; Playwright documentado en Sprint 4; PRs #51, #53 y #54 con Tests y CI en verde al fusionarse; SUS 20/11 media oficial 68.33 (grado C, n = 9 estudiantes, salvedades en el acta). Informe Green IT: umbrales de escritorio cumplidos en la medición de cierre; FCP móvil simulado 1,352 s no cumplió 1,0 s.
- **Requisitos eximidos o variaciones (declaración honesta, no un cierre implícito):**
  - Tráfico en tiempo real (Waze, Google Maps, TomTom o SIMAT): **Pendiente de credencial de proveedor**, alcance parcial. El PR #53 dejó una interfaz y el factor de hora punta como respaldo; sin clave no se inventan datos de tráfico.
  - Restricción de diésel en el Centro Histórico (RES-N4 / RF-01 y RF-03): **implementada** (PR #53). El polígono en producción es **SIMULADO – no oficial, aproximado**; no se presenta como límite oficial. El optimizador respeta la zona para vehículos diésel.
  - Notificaciones in-app al conductor (leído/no leído): **implementadas** (PR #53). Correo SMTP (canal externo): **Pendiente de credencial SMTP**, alcance parcial; el envío queda desactivado si no hay credenciales.
  - UI de auditoría RF-012 (listado filtrable, solo lectura): **implementada** (PR #53). La pestaña en blanco en producción se corrigió en el PR #54.
  - Offline mínimo (caché de la jornada del conductor): **implementado** (PR #53).
  - Manual de usuario y manual de administrador (RNF-007): **Pendiente / antes del 04/12/2026** (equipo).
  - UAT formal: **Pendiente / antes del 04/12/2026** (equipo). No se inventa un día intermedio.
  - RNF-004 (carga 1 000×50) y RNF-006 (disponibilidad 99,5 % medida): **no evidenciados** en un ensayo de cierre.
  - AES-256 en reposo: **no se afirma** como cumplido en este reporte (no hay acta de cifrado en reposo citada aquí).
  - Video MP4 (~5 min) y sustentación (20 min): **Pendiente / antes del 04/12/2026** (equipo).

### 2.3 Cronograma

| Hito / Entrega | Enfoque | Fecha planificada | Fecha real | Variación / Impacto |
|---|---|---|---|---|
| Hito 1 — Inicio formal (Acta, Sprint 1) | Predictivo | 02/09/2026 | 02/09/2026 (arranque formal). Cierre en código del Sprint 1: 30/09/2026 (PR #9) | El software del primer incremento llegó +15 días (IMP-03). Comprimió el Sprint 2. |
| Hito 2 — Identidad, flota, conductores y pedidos base | Predictivo + adaptativo | 29/09/2026 | Cierre en código: 01/10/2026 (PR #10) | +2 días. Ritmo recuperado respecto de S1. |
| Rebaseline de calendario | Predictivo | — | 16/10/2026 | S3–cierre se recorrieron 16 días. Hito 3 = 12/11; Hito 4 documental = 13/12. |
| Sprint 3 en código | Adaptativo | 16/10–29/10/2026 | 17/10/2026 (PR #15) | Dentro de ventana. |
| Hito 3 — Motor, mapa y dashboard integrados | Predictivo + adaptativo | 12/11/2026 | Código del Sprint 4: 18/10/2026 (PR #16). Producción: 20/11/2026 (PR #32, IMP-04) | Código adelantado; producción +8 días vs. la fecha del hito. |
| Sprints 5 y 6 (historias de producto) | Adaptativo | 13/11–10/12/2026 (ventana documental del cronograma V_1_0_6) | En `main` y producción al 03/12/2026 (PRs #36–#54) | Entrega de software anticipada al fin documental de S6. Fecha objetivo de cierre vigente: **04/12/2026** (Jira, Sprint 6). El cronograma V_1_0_6 no actualizó aún su tabla de seguimiento real (no se edita en este PR). |
| Cierre / entrega final (UAT, documentación, presentación, release) | Predictivo | Línea base documental: 13/12/2026. Fecha objetivo vigente: **04/12/2026** (Jira, Sprint 6) | Pendiente | La fecha objetivo se adelantó 9 días respecto de la línea base documental. UAT, video y sustentación: **Pendiente / antes del 04/12/2026**. |

### 2.4 Costo

- **Presupuesto aprobado (y rango de tolerancia):** S/ 13,000 (línea base de ejecución). Tolerancia del Acta: variación acumulada no mayor al 10 % por categoría de gasto; meta CPI ≥ 0.9, control quincenal. Reserva de contingencia: S/ 1,500, uso solo con autorización del PM.
- **Costo final real del proyecto:** **Pendiente.** No hay AC acumulado en el repositorio. No se usa como «costo del proyecto» el S/ 892.77 (combustible + mantenimiento) ni el S/ 70.11 de ahorro del reporte DEMO 02/11–27/11: son costos **simulados** de la operación de prueba.
- **Análisis de variaciones e impacto:** Pendiente en soles (véase [EVM](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) y [variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) §2). El BAC no se ha reabierto. El impacto de los desfases de calendario sobre el costo es desconocido hasta que el PM entregue el ejecutado y el uso (o no) de la reserva.

## 3. Resumen de Riesgos, Incidentes e Impedimentos

| ID / Descripción | Tipo | Impacto real | Respuesta aplicada |
|---|---|---|---|
| IMP-01 — Puerto 5432 ocupado en el host | Impedimento | Bloqueo local del Sprint 1 | Resuelto (30/09): PostGIS en 5433. |
| IMP-02 — CRLF en `entrypoint.sh` | Impedimento | Compose no arrancaba en Windows | Resuelto (30/09): `.gitattributes` LF. |
| IMP-03 — Sprint 1 +15 días | Impedimento / cronograma (RSK-05) | Compresión del Sprint 2 | Aceptado (30/09); timebox de arranque en sprints siguientes. |
| IMP-04 — Staging/producción y CodeQL pendientes del DoD | Impedimento | Calidad percibida y Hito 3 incompleto en nube hasta noviembre | En el registro del Sprint 1 quedó «en curso» a Hito 3; el cronograma V_1_0_6 y el README lo dan por **cerrado el 20/11/2026**. Ese registro no se re-versionó. |
| IMP-05 — Backlog Jira incompleto en S1 | Impedimento | Trazabilidad ALM débil | Resuelto (29/09). |
| IMP-06 — `SEED_*_PASSWORD` vacío | Impedimento | Falsa falla de login en la demo | Resuelto (30/09), documentado en README. |
| Incidente CI/e2e tras PRs de noviembre (preferencias y re-opt) | Incidente | Pruebas de `main` en rojo | Corregido en PR #49 (29/11). |
| Incidente de deploy: Railway no se actualizaba si el diff era contra el padre | Incidente | API de producción desfasada respecto del front | Corregido en PR #50 (29/11). |
| Pestaña de Auditoría en blanco en producción | Incidente | RF-012 no visible en el front desplegado | Corregido en PR #54 (03/12): faltaba el rewrite de `/auditoria` en Vercel. |
| RSK-03 algoritmo / RSK-01 nube (registro de riesgos V_1_0_4) | Riesgo | Exposición media del registro (10.6); reserva dimensionada a S/ 1,500 | Mitigación: motor en CPU, CI con bench, producción en Railway/Vercel el 20/11. Uso efectivo de la reserva: Pendiente (PM). |
| Riesgo residual de cierre (UAT, video, sustentación, EVM sin AC; fecha objetivo adelantada al 04/12) | Riesgo | Puede afectar la rúbrica de la consigna final más que el software; al corte queda un día | Respuesta: esta carpeta `docs/04 Cierre`; el equipo produce video, UAT y sustentación **Pendiente / antes del 04/12/2026**; el PM completa EVM. |

## 4. Evaluación del Éxito y Cierre

- **Satisfacción de los interesados (stakeholders):** Evidencia cuantitativa disponible: SUS del 20/11/2026, media oficial **68.33**, grado C, 5/9 en o sobre 68, muestra de estudiantes en el sitio público, con salvedades de aquiescencia ([04 Usabilidad V_1_0_1](../03%20Implementaci%C3%B3n/Sprint%204/04%20Usabilidad%20V_1_0_1.md)). **Pendiente:** encuesta o acta de satisfacción de DistriRápido, del docente o de perfiles de operación/gerencia. No se afirma un % de satisfacción de patrocinio sin esa fuente.
- **Satisfacción y reconocimiento del equipo:** **Pendiente** (no hay Mood Chart ni encuesta de equipo; la tabla del [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) está en blanco a la espera de un pulso). Las retrospectivas S1–S4 no registran un conflicto de clima; sí registran carga de calendario. El reconocimiento formal de cierre lo define el equipo en la reunión de cierre (**Pendiente / antes del 04/12/2026**).
- **Transición operativa y cierre administrativo:** El sistema ya opera en un entorno de producción académico (Vercel + Railway + PostGIS + Redis), con usuarios semilla y datos DEMO, el catastro oficial de cuatro distritos y una zona de Centro Histórico marcada como SIMULADA. **No hay** aún: acta de UAT, entrega de manuales, etiqueta de release `v1.0.3-MVP` documentada, video en `docs/05 Video proyecto`, ni libro de cierre de costos. Esos pendientes son del equipo y del PM, **Pendiente / antes del 04/12/2026**. Este juego de reportes deja trazabilidad en `docs/04 Cierre`. No se declara el proyecto «cerrado administrativamente» en esta fecha de corte.

**Fuentes:** Acta V_1_0_7, presupuesto V_1_0_2, cronograma V_1_0_6, registro de riesgos V_1_0_4, impedimentos S1, README (producción), PRs #9–#54, acta SUS, conjunto DEMO 02/11–27/11 (simulados), importación de catastro del 02/12/2026, fecha objetivo de cierre en Jira para el Sprint 6 (04/12/2026).
