[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_0.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 02. Reporte de Variación (Variance Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Periodo reportado:** Sprint 5 y Sprint 6 hasta el corte (13/11/2026 – 02/12/2026)  |  **Fecha de corte:** 02/12/2026 (America/Lima)  |  **Versión:** 1.0.0

> **Criterio de evidencia.** Toda cifra de costo, valor ganado, SUS o aceptación que no tenga fuente en este repositorio o en una medición citada se declara **Pendiente**. No se interpolan PV, EV, AC, CPI, SPI ni EAC. Los indicadores de la demostración (pedidos DEMO, rutas, kg de CO₂, soles de combustible) son **datos simulados** de la operación de prueba 02/11/2026–27/11/2026; no se presentan como operación real de DistriRápido.


Comparación respecto de la línea base vigente: [cronograma V_1_0_6](../02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_6.md), [presupuesto V_1_0_2](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_2.md) y [Acta V_1_0_7](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_7.md). El detalle EVM está en el [reporte 03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md).

## 1. Variación de Cronograma

| Métrica / Aspecto | Detalle |
|---|---|
| Resultados planificados | Seis sprints de 2 semanas (02/09/2026 – 10/12/2026) más cierre 11/12–13/12/2026. Velocidad de compromiso: 26 SP por sprint (156 SP en total). Hitos del Acta: Hito 1 el 02/09, Hito 2 el 29/09, Hito 3 el 12/11 (motor, mapa y dashboard integrados), Hito 4 el **13/12/2026** (UAT, documentación y presentación). Release Jira objetivo: `v1.0.3-MVP` el 13/12. |
| Resultados reales | Hito 1: arranque formal en la fecha planificada. Cierre en código del Sprint 1: 30/09/2026 (PR #9), **+15 días**. Sprint 2: 01/10/2026 (PR #10), **+2 días**. Rebaseline 16/10/2026 (Sprint 3 en adelante recorrido 16 días). Sprint 3: 17/10, dentro de ventana. Sprint 4 en código: 18/10, adelantado a su ventana 30/10–12/11. Producción (IMP-04): **20/11/2026**, **+8 días** respecto del Hito 3 (12/11). Historias de Sprints 5 y 6 (modo conductor, zonas, re-opt, PDF, compensación, preferencias, catastro, edición de pedidos, rediseño) están en `main` y en producción al 02/12, antes del fin de ventana del Sprint 6 (10/12). Hito 4: **no completado** (falta UAT, video, sustentación y manuales). |
| Variación obtenida | Desfase inicial recuperado en parte con el rebaseline y con entregas adelantadas de código (S3–S4). La puesta en producción se atrasó 8 días respecto del Hito 3. A la fecha de corte el software previsto para S5–S6 está entregado; el paquete de **cierre administrativo y de evaluación** (11/12–13/12) sigue abierto. No se informa una variación en días del Hito 4 porque esa fecha aún no ocurre. |
| Causa raíz | IMP-03 / RSK-05: carga académica y arranque tardío del Sprint 1 (aceptado el 30/09). El Hito 3 midió «integración en producción» más tarde que el merge del motor: IMP-04 permaneció abierto en el registro de impedimentos del Sprint 1 y se cerró el 20/11 según el cronograma V_1_0_6. En noviembre, un defecto del workflow de deploy (comparaba contra el commit padre) impidió actualizar la API tras un PR de frontend (incidente resuelto en PR #50). |
| Respuesta planificada | Se aceptó el desfase del Sprint 1 y se rebaselineó el 16/10. Se priorizó completar producción (20/11) y la estabilidad de CI/e2e (PRs #49–#51). De aquí al 13/12: no abrir historias nuevas en la ventana de cierre; el equipo produce UAT, video y sustentación; el PM actualiza el seguimiento real del cronograma si lo versiona. |

## 2. Variación de Costo

| Métrica / Aspecto | Detalle |
|---|---|
| Resultados planificados | Línea base de ejecución **S/ 13,000** (rebaseline académico del Acta; el techo genérico de S/ 500,000 queda solo como referencia). Desglose: RR. HH. S/ 10,000 (S/ 2,000 × 5 integrantes, monto único del horizonte), hardware/software S/ 1,000, servicios externos S/ 500, reserva de contingencia S/ 1,500 (13 % del subtotal). Objetivo SMART: variación por categoría ≤ 10 % y CPI ≥ 0.9, con control quincenal. |
| Resultados reales | **Pendiente.** No existe en el repositorio un registro de costo real (AC) por periodo, ni de horas cargadas, ni de facturas de Railway/Vercel, ni de uso de la reserva. Los soles que aparecen en el tablero y en el PDF de sostenibilidad (combustible, mantenimiento, ahorro frente al vecino más cercano) son **costos simulados de la operación DEMO**, no AC del proyecto. |
| Variación obtenida | **Pendiente** (AC − planificado del periodo, y CV = EV − AC). No se calcula un desvío en soles sin el libro de costos. |
| Causa raíz | **Pendiente** de causa cuantitativa. La causa documental de la ausencia es que el presupuesto fijó un monto académico único por integrante, no una curva de PV ni un parte de horas. El control quincenal de CPI previsto en el Acta no dejó mediciones archivadas. |
| Respuesta planificada | El PM (Carhuapoma Fano, Eilene Elizabeth) aporta, antes de la sustentación, el ejecutado acumulado y del periodo en soles (o la decisión formal de costear en horas equivalentes), el uso o no de la reserva, y con ello se completan las celdas de este cuadro y del [EVM](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md). Hasta entonces no se usa una distribución lineal inventada de los S/ 13,000. |

## 3. Variación de Calidad

| Métrica / Aspecto | Detalle |
|---|---|
| Resultados planificados (métricas/criterios) | DoD y Acta: solución válida del motor en ≤ 45 s (hasta 150 pedidos y 15 vehículos) y re-optimización en < 30 s (RNF-001); OWASP Top 10; WCAG 2.2 AA; Quality Gate con cobertura de pruebas (mínimo 80 % en CI, ENB-002); Lighthouse de cierre con CLS ≤ 0.02 en el flujo presupuestado; UAT en la ventana 11/12–13/12. Objetivo de usabilidad de referencia en el acta SUS: umbral 68. |
| Resultados reales (defectos/pruebas) | **Con fuente:** Quality Gate del Sprint 3, cobertura **97.6 %** en esa medición y New Code 90.0 % ([calidad de código V_1_0_0](../03%20Implementaci%C3%B3n/Sprint%203/03%20Calidad%20de%20c%C3%B3digo%20V_1_0_0.md)). Informes OWASP y WCAG 2.2 AA en Sprint 3 y WCAG del modo conductor en Sprint 5. Suite Playwright documentada en Sprint 4; el PR #51 (29/11) tuvo e2e, Lighthouse y CodeQL en verde. Acta SUS 20/11/2026: media **68.33**, grado C ([04 Usabilidad V_1_0_1](../03%20Implementaci%C3%B3n/Sprint%204/04%20Usabilidad%20V_1_0_1.md)). Informe Green IT: en escritorio los umbrales de la rúbrica (performance, FCP, LCP, TBT, CLS, peso) se cumplieron en la medición de cierre de `/rutas` (CLS de `/rutas` pasó a 0 con Lighthouse 13.6.0); en móvil simulado el FCP de 1,352 s no cumplió 1,0 s (mismo informe). **Pendiente:** registro de UAT; repetición del SUS con roles de operación o gerencia; medición actualizada de cobertura y de RNF-001 en producción al corte; evidencia de RNF-004 (carga 1 000×50) y de disponibilidad 99,5 % (RNF-006). |
| Variación obtenida | La calidad de código y de CI del producto está respaldada por artefactos y por pipelines en verde al fusionar el PR #51. La usabilidad quedó justo sobre el umbral 68, con limitaciones de muestra documentadas. La **aceptación formal (UAT)** no tiene acta, así que el criterio de aceptación de cierre no puede darse por cumplido. El FCP móvil de aquella medición quedó bajo el umbral de 1,0 s. |
| Causa raíz | La UAT está calendarizada expresamente en el cierre (11/12–13/12), no en los sprints de construcción. El SUS se hizo con estudiantes en el sitio público (20/11) y el propio acta señala aquiescencia en ítems pares y ausencia de perfiles operativos. El FCP móvil se midió en preset simulado y el informe declara el escritorio como condición principal de la consola de planificación. |
| Respuesta planificada | Ejecutar y archivar la UAT en la ventana de cierre (responsable: equipo, con el PM). Si hay una segunda pasada SUS, avisar la polaridad de los ítems pares e incluir operación/gerencia (recomendación del acta V_1_0_1). Mantener Lighthouse y e2e en verde; no relajar umbrales de CI. Declarar en la demo y en el [reporte final](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) los requisitos de calidad aún no medidos o eximidos. |

**Fuentes:** cronograma V_1_0_6, presupuesto V_1_0_2, Acta V_1_0_7, registro de impedimentos del Sprint 1, informes de Sprint 3–5, PRs #9, #10, #16, #32, #49, #50 y #51.
