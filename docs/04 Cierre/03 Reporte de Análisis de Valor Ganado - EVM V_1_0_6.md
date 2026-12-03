[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_6.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_6.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_6.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_8.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_3.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_6.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 03. Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Presupuesto hasta la conclusión (BAC):** S/ 13,000.00  |  **Estado general:** se informan PV, EV, AC, SV, CV, SPI, CPI y la EAC de la fórmula BAC / CPI al corte del 03/12/2026  |  **Versión:** 1.0.6
- **Fecha de corte:** 03/12/2026 (America/Lima)
- **Acumulado de referencia anterior:** 26/11/2026 (cierre del Sprint 5)
- **Fecha objetivo de cierre:** 04/12/2026 (registrada en Jira para el Sprint 6; la línea base documental del Acta y del cronograma V_1_0_6 situaba el Hito 4 el 13/12/2026)

**Fuente del BAC:** [04 Presupuesto del proyecto V_1_0_2](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_2.md) e [Acta de constitución V_1_0_7](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_7.md). Desglose de la línea base: recursos humanos S/ 10,000 + hardware y software S/ 1,000 + servicios externos S/ 500 + contingencia S/ 1,500. Subtotal sin reserva: S/ 11,500. Moneda: PEN. El techo de S/ 500,000 de una consigna genérica **no** se usa como BAC.

**Fuente del costo y del avance:** información del equipo (sin comprobantes en el repositorio). El equipo indica un 92 % de avance o completitud al 03/12/2026 (EV = S/ 11,960.00) y un 75 % al 26/11/2026 (EV = S/ 9,750.00). El PV y el AC al 26/11 son una **estimación** (véase la nota); no una medición registrada.

**Nota sobre el valor planificado:** el PV al 03/12 se toma como el **100 % del BAC (S/ 13,000.00)**, según el cronograma del equipo. A la fecha de corte, todo el trabajo planificado debería estar hecho. Los dos ítems que siguen abiertos (tráfico en vivo real y correo al conductor) se declaran **Pendiente de credencial** y no se usan para reducir el PV.

**Nota sobre los valores al 26/11/2026:** se rotulan como **estimados**, no son una medición registrada. Método: el PV se reparte de forma lineal en el plan entre el 02/09/2026 y el 03/12/2026 (85 de 92 días ≈ 92 % del BAC = S/ 11,960). El EV es dato del equipo (75 % × S/ 13,000 = S/ 9,750). El AC se calcula con los supuestos del equipo: recursos humanos asignados de forma lineal por días (85 de 92 días = 92.39 % de S/ 10,000 = S/ 9,239.13, redondeado a S/ 9,239), más S/ 640 de dominio, Vercel y Railway, más S/ 240 de Cursor; total S/ 10,119. Dominio, Vercel y Railway (S/ 640 en total) se pagaron juntos, por un año, al inicio del Sprint 4 (30/10/2026); Cursor cuesta S/ 80 por mes, de septiembre a noviembre (S/ 240), con pago mensual. El detalle de cada componente y la vista de dinero realmente pagado están en el [tablero 04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_8.md), sección 3.1. En la última semana el equipo trabajó más, lo que explica la mejora del SPI (0.82 → 0.92) y del CPI (0.96 → 1.10).

**Nota sobre el costo de recursos humanos:** El costo de recursos humanos (S/ 10,000) es un **costo asignado (devengado), no desembolsado a la fecha de corte**. Es la compensación académica asignada al PFA; los pagos a los desarrolladores no se han hecho. El valor ganado mide costo asignado, no flujo de caja.

**Unidad:** soles de la línea base académica (costo asignado). No se mezcla con story points (26 SP por sprint son control de alcance y cronograma, no valor ganado), ni con los soles simulados de combustible de la demostración, ni con el flujo de caja.

## 1. Métricas de Desempeño EVM

Fórmulas utilizadas:

- SV = EV − PV
- CV = EV − AC
- SPI = EV / PV
- CPI = EV / AC

No hay un desglose del periodo 27/11–03/12, así que la tabla muestra solo los acumulados. La columna del 26/11 combina el EV informado por el equipo con el PV y el AC **estimados** (véase la nota).

| Métrica / Indicador | Acumulado al 03/12/2026 | Acumulado al 26/11/2026 (estimado) |
|---|---|---|
| Valor planificado (PV) | S/ 13,000.00 (100 % del BAC; véase la nota) | S/ 11,960.00 (estimado; 92 % del BAC) |
| Valor ganado (EV) | S/ 11,960.00 (92 % × S/ 13,000.00) | S/ 9,750.00 (75 % × S/ 13,000.00; dato del equipo) |
| Costo real (AC) | S/ 10,880.00 | S/ 10,119.00 (estimado; 9,239 + 640 + 240) |
| Variación del cronograma (SV = EV − PV) | − S/ 1,040.00 (11,960 − 13,000) | − S/ 2,210.00 (9,750 − 11,960; estimado) |
| Variación del costo (CV = EV − AC) | + S/ 1,080.00 (11,960 − 10,880) | − S/ 369.00 (9,750 − 10,119; estimado) |
| Índice de desempeño del cronograma (SPI = EV / PV) | 0.92 (11,960 / 13,000) | 0.82 (9,750 / 11,960 ≈ 0.8152; estimado) |
| Índice de desempeño del costo (CPI = EV / AC) | 1.10 (11,960 / 10,880 ≈ 1.0993) | 0.96 (9,750 / 10,119 ≈ 0.9635; estimado) |

El objetivo del Acta (CPI de al menos 0.9) se **cumple** en el acumulado al 03/12: 1.10 ≥ 0.9.

## 2. Costo real por categoría y diferencia frente al presupuesto

| Categoría | Presupuesto | Costo real (AC) | Diferencia (presupuesto − AC) |
|---|---:|---:|---:|
| Recursos humanos | S/ 10,000.00 | S/ 10,000.00 (asignado / devengado, no desembolsado) | S/ 0.00 |
| Hardware y software | S/ 1,000.00 | S/ 440.00 (dominio S/ 200 + herramienta de IA Cursor S/ 240) | S/ 560.00 |
| Servicios en la nube (servicios externos) | S/ 500.00 | ≈ S/ 440.00 (Railway ≈ S/ 200 + Vercel S/ 240) | ≈ S/ 60.00 |
| Reserva de contingencia | S/ 1,500.00 | S/ 0.00 (no se usó) | S/ 1,500.00 |
| **Total (BAC)** | **S/ 13,000.00** | **S/ 10,880.00** | **S/ 2,120.00** |
| Subtotal sin reserva | S/ 11,500.00 | S/ 10,880.00 | S/ 620.00 |

El costo de recursos humanos (S/ 10,000) es un **costo asignado (devengado), no desembolsado a la fecha de corte**. Es la compensación académica asignada al PFA; los pagos a los desarrolladores no se han hecho. El valor ganado mide costo asignado, no flujo de caja. En Railway y en el total de nube se usa «≈» porque la cifra de Railway es aproximada. Fuente de estos montos: información del equipo (sin comprobantes en el repositorio).

## 3. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje planificado (PV / BAC):** 100 % al 03/12 (S/ 13,000.00 / S/ 13,000.00), según el cronograma del equipo (véase la nota sobre el PV). Al 26/11: 92 % (**estimado**; S/ 11,960.00 / S/ 13,000.00).
- **Porcentaje ganado (EV / BAC):** 92 % al 03/12 (S/ 11,960.00 / S/ 13,000.00). Al 26/11: 75 % (S/ 9,750.00 / S/ 13,000.00), según el avance informado por el equipo.
- **Porcentaje gastado (AC / BAC):** 83.69 % al 03/12 (S/ 10,880.00 / S/ 13,000.00). Al 26/11: 77.84 % (**estimado**; S/ 10,119.00 / S/ 13,000.00).

## 4. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** La variación **en días** está documentada en el [reporte de variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_6.md) (Sprint 1 +15 días, Sprint 2 +2 días, producción +8 días respecto del Hito 3; fecha objetivo de cierre adelantada 9 días, de 13/12 a 04/12). En soles, al 03/12, SV = 11,960 − 13,000 = **− S/ 1,040.00** y SPI = 11,960 / 13,000 = **0.92**: el valor ganado al corte (92 %) queda por debajo del valor planificado (100 % del BAC). El desfase se explica porque el avance informado por el equipo es del 92 %, mientras que, según el cronograma, a esta fecha ya debería estar hecho todo lo planificado. Al 26/11, con PV y AC estimados, SV = **− S/ 2,210.00** y SPI = **0.82**. En la última semana el equipo trabajó más, y el SPI pasó de 0.82 a 0.92. Causas históricas ya registradas: carga académica y arranque tardío del Sprint 1, y puesta en producción el 20/11. El adelanto de la fecha de cierre corresponde a lo registrado en Jira para el Sprint 6.
- **Impacto en el cronograma:** La fecha objetivo de cierre vigente es el **04/12/2026**. El software previsto para los sprints 5 y 6 ya está en producción. Lo que queda abierto en producto (tráfico en vivo real y correo al conductor) se declara como alcance parcial, **Pendiente de credencial**, y no reduce el PV. El SPI de 0.92 al 03/12 indica que el valor ganado está por debajo de lo planificado al corte.
- **Causa raíz de la variación del costo:** En el acumulado al 03/12, el valor ganado (S/ 11,960.00) supera al costo asignado (S/ 10,880.00), con una variación de costo favorable de **+ S/ 1,080.00**. Frente al presupuesto, los recursos humanos coinciden con lo planificado en monto (S/ 10,000), aunque ese monto es asignado y no desembolsado; hardware y software gastó S/ 560 menos (dominio e herramienta de IA); la nube gastó ≈ S/ 60 menos (Railway es cifra aproximada); la reserva de S/ 1,500 no se utilizó. Frente al BAC hay una diferencia de S/ 2,120; frente al subtotal sin reserva, de S/ 620. Al 26/11, con el AC estimado, CV = **− S/ 369.00** y CPI = **0.96**. En la última semana el CPI pasó de 0.96 a 1.10, en línea con un mayor ritmo de trabajo.
- **Impacto en el presupuesto:** El techo autorizado se mantiene en S/ 13,000. El costo asignado acumulado al 03/12 (S/ 10,880.00) está por debajo de ese techo. El objetivo del Acta de un CPI de al menos 0.9 se cumple (CPI = 1.10). Esta lectura es de costo asignado, no de caja: los S/ 10,000 de recursos humanos aún no se han desembolsado.

## 5. Estimaciones a la Conclusión (EAC)

BAC = S/ 13,000.00. CPI acumulado al 03/12 = 11,960 / 10,880 ≈ 1.0993 (1.10 si se redondea a dos decimales).

- **Fórmula 1 (EAC = BAC / CPI):** S/ 11,826. Cálculo: 13,000 / 1.0993, o de forma exacta 13,000 × 10,880 / 11,960 = S/ 11,826.09, redondeado al sol. Hipótesis: el desempeño de costo actual se mantiene hasta el cierre.
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** S/ 12,854. Cálculo exacto: 13,000² × 10,880 / 11,960² = S/ 12,854.44, redondeado al sol. Hipótesis: el desempeño conjunto de costo y cronograma se mantiene.
- **Fórmula 3 (EAC = AC + [(BAC − EV) / (CPI × SPI)]):** S/ 11,908. Cálculo: 10,880 + (13,000 − 11,960) / (1.0993 × 0.92) = S/ 11,908.36, redondeado al sol. Hipótesis: el costo ya incurrido se conserva y el trabajo restante se ejecuta con el desempeño conjunto actual.
- **EAC informado:** la **fórmula 1 (EAC = BAC / CPI), S/ 11,826**, bajo la hipótesis de que el desempeño de costo actual se mantiene hasta el cierre. Las fórmulas 2 y 3 se calculan para dejar constancia (S/ 12,854 y S/ 11,908) y no se promedian.

**Comprobación aritmética de lo informado:** PV al 03/12 = 13,000 (100 % del BAC); EV al 03/12 = 0.92 × 13,000 = 11,960; EV al 26/11 = 0.75 × 13,000 = 9,750 (dato del equipo); PV al 26/11 (estimado) = 0.92 × 13,000 = 11,960 (85 de 92 días ≈ 92 %); AC al 26/11 (estimado) = 85/92 × 10,000 = 9,239.13 (redondeado a 9,239) + 640 + 240 = 10,119; AC al 03/12 = 10,000 + 440 + 440 + 0 = 10,880; SV al 03/12 = 11,960 − 13,000 = −1,040 y al 26/11 = 9,750 − 11,960 = −2,210; SPI al 03/12 = 0.92 y al 26/11 = 9,750 / 11,960 ≈ 0.8152 (0.82); CV al 03/12 = 11,960 − 10,880 = 1,080 y al 26/11 = 9,750 − 10,119 = −369; CPI al 03/12 ≈ 1.0993 (1.10) y al 26/11 = 9,750 / 10,119 ≈ 0.9635 (0.96); PV / BAC al 03/12 = 100 % y al 26/11 (estimado) = 92 %; EV / BAC al 03/12 = 92 % y al 26/11 = 75 %; AC / BAC al 03/12 = 83.69 % y al 26/11 (estimado) = 77.84 %; diferencia frente al BAC = 13,000 − 10,880 = 2,120; frente al subtotal = 11,500 − 10,880 = 620; EAC fórmula 1 = 13,000 × 10,880 / 11,960 ≈ 11,826; EAC fórmula 2 ≈ 12,854; EAC fórmula 3 ≈ 11,908.

## Historial de control de cambios

| Versión | Fecha | Autor | Descripción |
|---|---|---|---|
| 1.0.5 | 03/12/2026 | Equipo EcoLogística Lima | Se incorporan los valores **estimados** del acumulado al 26/11/2026 (PV, AC, SV, CV, SPI y CPI) y se conserva el EV de esa fecha como dato del equipo. |
| 1.0.6 | 03/12/2026 | Equipo EcoLogística Lima | El AC estimado al 26/11 pasa de S/ 10,010 a **S/ 10,119**, calculado con los supuestos del equipo: recursos humanos asignados de forma lineal por días (85 de 92 días), S/ 640 de dominio, Vercel y Railway pagados juntos el 30/10/2026 y S/ 240 de Cursor (S/ 80 por mes, de septiembre a noviembre). Se recalculan CV (− S/ 369) y CPI (≈ 0.96) al 26/11. |
