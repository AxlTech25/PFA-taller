[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_0.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 01. Reporte de Estado del Proyecto (Status Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.
- **Fecha de corte:** 02/12/2026 (America/Lima)
- **Periodo actual:** Sprint 6 (27/11/2026 – 10/12/2026), corte al día 6 de 14
- **Periodo anterior de referencia:** Sprint 5 (13/11/2026 – 26/11/2026)
- **Versión:** 1.0.0
- **Project Manager:** Carhuapoma Fano, Eilene Elizabeth

> **Criterio de evidencia.** Toda cifra de costo, valor ganado, SUS o aceptación que no tenga fuente en este repositorio o en una medición citada se declara **Pendiente**. No se interpolan PV, EV, AC, CPI, SPI ni EAC. Los indicadores de la demostración (pedidos DEMO, rutas, kg de CO₂, soles de combustible) son **datos simulados** de la operación de prueba 02/11/2026–27/11/2026; no se presentan como operación real de DistriRápido.


## 1. Información de Alcance

- **Logros completados:** El software del MVP está en **producción** ([front](https://ecologistica-lima-beige.vercel.app), [API](https://api-production-b8dfa3c0.up.railway.app)), con IMP-04 cerrado el 20/11/2026 ([cronograma V_1_0_6](../02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_6.md), [README](../../README.md)). Desde el cierre documental del Sprint 5 se fusionaron en `main`, entre otros, el modo conductor y las zonas (PRs #36 y #37, 21/11), la re-optimización US-011 y la confirmación de entrega US-018 (PRs #40 y #39, 26/11), el PDF de sostenibilidad US-016, el plan de compensación US-017 y las preferencias US-009 (PRs #42–#44, 26/11), la compensación anual y el ROI de GNV (PR #46, 28/11), el rediseño de interfaz (PR #47, 28/11), el rol CLIENTE y la importación del catastro INEI (PR #48, 28/11), la corrección del despliegue Railway (PR #50, 29/11) y la capa opcional de catastro en el mapa más la edición/cancelación de un pedido PENDIENTE (PR #51, 29/11). El 02/12/2026, a las 18:50 (America/Lima), se importó en producción un recorte **oficial** del WFS IDE INEI (`Interoperabilidad:ig_distrito`) con los cuatro distritos de Lima Este (UBIGEO 150132, 150103, 150111 y 150137). La capa dejó de estar vacía (GET `/rutas/catastro-inei`, total = 4, `es_muestra=false`).
- **Cambios al alcance (adiciones, eliminaciones o modificaciones):** No hay un change request formal posterior al Acta V_1_0_7. En la práctica se añadieron, ya en producción, el rol CLIENTE (RF-09), la importación y el overlay del catastro INEI, la edición y cancelación autónoma de pedidos PENDIENTE, y los indicadores anuales de compensación/GNV. Siguen **parciales o no implementados** (se declaran en el [reporte final](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md), no se dan por cerrados): tráfico en vivo (hoy factor de hora punta, no Waze/Google/SIMAT), restricción de diésel en el Centro Histórico, notificaciones al conductor, UI de auditoría RF-012, modo offline y medición del SLA 99,5 %.
- **Información de calidad (defectos o incidentes detectados):** En el periodo se corrigieron la carrera de preferencias y el aislamiento del e2e de re-optimización (PR #49) y el comparador del despliegue Railway, que omitía el `railway up` cuando el diff se tomaba contra el padre y no contra el último despliegue exitoso (PR #50, tras el PR #49). El CI de `main` en el PR #51 quedó en verde (unitarias, integración, Playwright E2E, Lighthouse y CodeQL). No hay un registro de UAT. La usabilidad SUS del 20/11/2026 (acta [04 Usabilidad V_1_0_1](../03%20Implementaci%C3%B3n/Sprint%204/04%20Usabilidad%20V_1_0_1.md)) dio media oficial **68.33** (grado C, 5/9 en o sobre 68), con la salvedad documentada de aquiescencia en tres participantes y muestra solo de estudiantes.

## 2. Información de Cronograma

- **Actividades/Hitos planificados pero no completados:** El Hito 4 (entrega final) está planificado el **13/12/2026**. A la fecha de corte faltan, según el cronograma de cierre (11/12–13/12): UAT, manuales de usuario y de administrador, el video de 5 minutos en `docs/05 Video proyecto` y la sustentación de 20 minutos (10 de gestión + 10 de demostración). Esos dos últimos los realiza el **equipo**; no se asigna aquí una fecha distinta de la del Hito 4. El Sprint 6 cierra en calendario el 10/12/2026. La tabla de «seguimiento real» del cronograma V_1_0_6 aún marca Sprints 5 y 6 como «Planificado»: el código de esas ventanas ya está en `main` (PRs #36–#51), pero ese artefacto no se re-versionó en este PR.
- **Causa raíz de las desviaciones:** El desfase histórico está documentado: Sprint 1 se fusionó el 30/09/2026 (+15 días, IMP-03 / RSK-05, carga académica y arranque tardío). Sprint 2 se fusionó el 01/10/2026 (+2 días). El rebaseline del 16/10/2026 recorrió S3–cierre 16 días y fijó el Hito 4 el 13/12/2026. El Hito 3 (12/11, motor/mapa/dashboard) tuvo el código adelantado (PR #16, 18/10) y la **producción** recién el 20/11 (+8 días respecto de la fecha del hito). En este periodo, el incidente de despliegue (PR #49 frente a #50) retrasó la llegada a producción de cambios ya fusionados, no el calendario del Hito 4.
- **Impacto en próximos hitos o en la ruta crítica:** La ruta crítica de cierre es UAT + documentación de gestión (esta carpeta) + video + sustentación, con fecha firme **13/12/2026**. No hay holgura formal documentada después de esa fecha. Un retraso en UAT, video o exposición comprime o pone en riesgo el Hito 4.
- **Acciones correctivas o preventivas planificadas:** Mantener el software en producción estable (sin cambios de umbral CI ni de configuración de Railway/Vercel en este cierre). El equipo ensaya el guion de 10 minutos (preparado fuera del repositorio) y produce el MP4 y la sustentación. El PM actualiza, si lo considera, el seguimiento real del cronograma a V_1_1_0. Registrar la UAT entre el 11/12 y el 13/12.

## 3. Información de Costos

- **Fondos ejecutados en este periodo:** **Pendiente.** En el repositorio no hay un libro de AC (horas reales, facturas de nube ni consumo de la reserva). La línea base sigue siendo **S/ 13,000** ([presupuesto V_1_0_2](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_2.md): RR. HH. S/ 10,000, hardware/software S/ 1,000, servicios externos S/ 500, contingencia S/ 1,500). El PM debe aportar el ejecutado del periodo.
- **Causa raíz de la variación (mano de obra, materiales o estimaciones):** **Pendiente** de cuantificar. No se declara una variación en soles sin AC. Cualquier retraso de calendario (Sprint 1, producción el 20/11) no se traduce aquí a costo sin evidencia.
- **Impacto en el presupuesto general o reserva de contingencia:** **Pendiente.** No hay registro de autorización ni de consumo de la reserva de S/ 1,500. El techo del Acta se mantiene en S/ 13,000. El objetivo SMART del Acta (CPI ≥ 0.9, variación por categoría ≤ 10 %) no puede evaluarse hasta disponer de AC y EV.
- **Acciones correctivas o preventivas planificadas:** El PM completa el [reporte EVM](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) con PV/EV/AC del corte y, si hubo uso de reserva, lo deja en el historial de control de cambios del presupuesto (nueva versión). Mientras tanto no se proyecta un EAC numérico.

## 4. Proyección (Look Ahead)

- **Logros/Entregables planificados para el próximo periodo:** Cierre del Sprint 6 (hasta el 10/12/2026). Entre el 11/12 y el **13/12/2026 (Hito 4):** UAT, entrega de esta carpeta `docs/04 Cierre` (el presente juego de reportes), video MP4 en `docs/05 Video proyecto` (equipo), sustentación de 20 minutos (equipo) y release objetivo `v1.0.3-MVP` según el cronograma. No se agregan historias nuevas en la ventana de cierre.
- **Costos planificados para el próximo periodo:** **Pendiente.** El presupuesto no desagrega un PV quincenal o de cierre en soles. El PM indica el monto planificado del 03/12 al 13/12 si existe un acuerdo interno de horas o de nube.

## 5. Riesgos, Incidentes y Comentarios

- **Nuevos riesgos identificados:** (1) El Hito 4 depende de entregables de equipo aún no versionados (video, sustentación, UAT, manuales). (2) En la demostración, una pregunta sobre tráfico en vivo, diésel en el Centro Histórico o avisos al conductor puede exponer un alcance parcial si no se declara con claridad. (3) Sin libro de EVM, el criterio de reportes narrativos de la consigna final queda incompleto en la parte cuantitativa hasta que el PM aporte AC/EV.
- **Nuevos incidentes (Issues) surgidos:** En el periodo: fallos de Playwright e2e por aislamiento de capacidad y carrera en preferencias (corregidos en PR #49); el workflow de producción no actualizaba la API tras un PR solo de front (corregido en PR #50). Ambos están resueltos en `main`.
- **Comentarios relevantes:** Este reporte es el estado al 02/12/2026, once días antes del Hito 4. El producto está operable en producción con datos DEMO y un recorte oficial de catastro. Los 7 documentos de `docs/04 Cierre` cubren la estructura exigida por la consigna final; las celdas **Pendiente** son trabajo explícito del PM o del equipo, no cifras inventadas.

**Fuentes:** cronograma V_1_0_6, presupuesto V_1_0_2, Acta V_1_0_7, README (producción), PRs #36–#51, acta SUS V_1_0_1, GET de catastro en producción el 02/12/2026.
