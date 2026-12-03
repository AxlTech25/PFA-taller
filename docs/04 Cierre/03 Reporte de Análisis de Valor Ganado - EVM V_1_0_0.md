[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_0.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 03. Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Presupuesto hasta la conclusión (BAC):** S/ 13,000.00  |  **Estado general:** Estructura EVM completa; métricas de periodo y acumulados **Pendiente** de PV, EV y AC  |  **Versión:** 1.0.1
- **Fecha de corte:** 03/12/2026 (America/Lima)
- **Periodo actual:** 27/11/2026 – 03/12/2026 (inicio del Sprint 6 hasta el corte)
- **Periodo anterior (acumulado de referencia):** hasta el 26/11/2026 (cierre del Sprint 5)
- **Fecha objetivo de cierre:** 04/12/2026 (registrada en Jira para el Sprint 6; la línea base documental del Acta y del cronograma V_1_0_6 situaba el Hito 4 el 13/12/2026)

> **Criterio de evidencia.** Las celdas numéricas de PV, EV, AC, SV, CV, SPI, CPI, porcentajes respecto del BAC y las tres EAC permanecen en **Pendiente** mientras no exista un libro de costos o una curva de valor planificado versionada en `docs/`. El único monto de línea base que sí está en el repositorio es el BAC. No se aplica una prorrata lineal de los S/ 13,000: esa curva no fue aprobada como línea base de EVM.


**Fuente del BAC:** [04 Presupuesto del proyecto V_1_0_2](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_2.md) e [Acta de constitución V_1_0_7](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_7.md). Desglose de la línea base: RR. HH. S/ 10,000 + hardware/software S/ 1,000 + servicios externos S/ 500 + contingencia S/ 1,500. Moneda: PEN. El techo de S/ 500,000 de una consigna genérica **no** se usa como BAC.

**Unidad:** soles de la línea base académica. No se mezcla con story points (26 SP/sprint son control de alcance/cronograma, no EV) ni con los soles simulados de combustible de la demo.

**Quién aporta lo que falta:** Project Manager (Carhuapoma Fano, Eilene Elizabeth), con el desglose de PV (curva de valor planificado al corte y al cierre del periodo anterior), EV (trabajo aceptado valorizado) y AC (costo real del periodo y acumulado). Sin ese insumo no se calculan índices. Aporte **Pendiente / antes del 04/12/2026**.

## 1. Métricas de Desempeño EVM

Fórmulas (se aplicarán sin alterar cuando existan los tres insumos):

- SV = EV − PV
- CV = EV − AC
- SPI = EV / PV  (indefinido si PV = 0)
- CPI = EV / AC  (indefinido si AC = 0)

| Métrica / Indicador | Periodo actual | Acumulado periodo actual | Acumulado periodo anterior |
|---|---|---|---|
| Valor planificado (PV) | Pendiente (falta curva de PV del 27/11–03/12; la aporta el PM) | Pendiente (PV acumulado al 03/12) | Pendiente (PV acumulado al 26/11) |
| Valor ganado (EV) | Pendiente (falta valorización del trabajo aceptado en el periodo; la aporta el PM) | Pendiente (EV acumulado al 03/12) | Pendiente (EV acumulado al 26/11) |
| Costo real (AC) | Pendiente (no hay libro de horas ni facturas de nube en el repositorio; lo aporta el PM) | Pendiente (AC acumulado al 03/12) | Pendiente (AC acumulado al 26/11) |
| Variación del cronograma (SV = EV − PV) | Pendiente (requiere EV y PV del periodo) | Pendiente | Pendiente |
| Variación del costo (CV = EV − AC) | Pendiente (requiere EV y AC del periodo) | Pendiente | Pendiente |
| Índice de desempeño del cronograma (SPI = EV / PV) | Pendiente | Pendiente | Pendiente |
| Índice de desempeño del costo (CPI = EV / AC) | Pendiente | Pendiente | Pendiente |

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje planificado (PV / BAC):** Pendiente % (falta PV acumulado al 03/12; BAC = S/ 13,000.00).
- **Porcentaje ganado (EV / BAC):** Pendiente % (falta EV acumulado al 03/12).
- **Porcentaje gastado (AC / BAC):** Pendiente % (falta AC acumulado al 03/12).

El solo hecho de que el software esté en producción **no** se traduce aquí a un % ganado: eso sería asignar EV sin una regla de valorización aprobada.

## 3. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** La variación **en días** está documentada en el [reporte de variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) (Sprint 1 +15 días, Sprint 2 +2 días, producción +8 días respecto del Hito 3; fecha objetivo de cierre adelantada 9 días, de 13/12 a 04/12). La variación **SV en soles** es Pendiente hasta contar con EV y PV. Causas ya registradas: IMP-03 / RSK-05 (carga académica, arranque tardío) y cierre tardío de IMP-04 (producción el 20/11). El adelanto de la fecha de cierre corresponde a lo registrado en Jira para el Sprint 6.
- **Impacto en el cronograma:** La fecha objetivo de cierre vigente es el **04/12/2026**. El software de Sprints 5 y 6, más los PRs #52–#54, ya está en `main`; el riesgo de ruta crítica está en UAT, video y sustentación (**Pendiente / antes del 04/12/2026**), no en historias de producto abiertas (el tráfico en vivo real y el correo SMTP quedan declarados como alcance parcial, Pendiente de credencial).
- **Causa raíz de la variación del costo:** Pendiente en soles. No se imputa un sobre- o sub-costo por el desfase de calendario sin AC. No hay constancia de consumo de la reserva de S/ 1,500.
- **Impacto en el presupuesto:** Pendiente. El techo autorizado sigue en S/ 13,000. El objetivo del Acta (CPI ≥ 0.9 y desvío por categoría ≤ 10 %) no es evaluable en este corte.

## 4. Estimaciones a la Conclusión (EAC)

Las tres fórmulas exigidas, con BAC = S/ 13,000.00. Los resultados numéricos quedan en Pendiente porque dependen de CPI, SPI, EV y AC acumulados al corte.

- **Fórmula 1 (EAC = BAC / CPI):** Pendiente. Se evaluará como `13000 / CPI` cuando exista un CPI acumulado válido (AC ≠ 0). Hipótesis: el desempeño de costo actual se mantiene hasta el cierre.
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** Pendiente. Se evaluará como `13000 / (CPI × SPI)` cuando existan ambos índices. Hipótesis: el desempeño conjunto de costo y cronograma se mantiene.
- **Fórmula 3 (EAC = AC + [(BAC − EV) / (CPI × SPI)]):** Pendiente. Se evaluará como `AC + (13000 − EV) / (CPI × SPI)` cuando existan AC, EV, CPI y SPI. Hipótesis: el trabajo restante se ejecuta con el desempeño conjunto actual; el AC ya incurrido se conserva.
- **EAC seleccionado, justificación y explicación:** Pendiente de selección hasta disponer de CPI y SPI (**Pendiente / antes del 04/12/2026**). **Regla de decisión acordada para cuando existan los datos (el PM aplica una, no un promedio informal):** (a) si el cronograma está esencialmente bajo control (SPI próximo a 1) y el desvío es de costo, se elige la fórmula 1; (b) si costo y cronograma se desvían de forma conjunta y se espera que esa tendencia continúe, se elige la fórmula 2 o la 3 (la 3 es preferible cuando se quiere partir del AC ya ejecutado y reestimar solo el trabajo remanente). La elección y el número se registrarán en una revisión posterior de este archivo, sin alterar las fórmulas.

**Comprobación aritmética (se aplicará al completar las celdas):** SV y CV deben coincidir con EV − PV y EV − AC; SPI y CPI, con los cocientes; los tres EAC deben usar el mismo BAC, el mismo CPI y, en las fórmulas 2 y 3, el mismo SPI; el % planificado + la coherencia PV ≤ BAC si no hubo rebaseline de monto (el BAC no se ha movido de S/ 13,000).
