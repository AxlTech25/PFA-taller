[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_0.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 03. Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Presupuesto hasta la conclusión (BAC):** S/ 13,000.00  |  **Estado general:** se incorporan el costo real (AC) y el valor ganado (EV) informados por el equipo; el valor planificado (PV) y el índice de cronograma (SPI) siguen **Pendiente**  |  **Versión:** 1.0.2
- **Fecha de corte:** 03/12/2026 (America/Lima)
- **Periodo actual:** 27/11/2026 – 03/12/2026 (inicio del Sprint 6 hasta el corte)
- **Periodo anterior (acumulado de referencia):** hasta el 26/11/2026 (cierre del Sprint 5)
- **Fecha objetivo de cierre:** 04/12/2026 (registrada en Jira para el Sprint 6; la línea base documental del Acta y del cronograma V_1_0_6 situaba el Hito 4 el 13/12/2026)

**Fuente del BAC:** [04 Presupuesto del proyecto V_1_0_2](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_2.md) e [Acta de constitución V_1_0_7](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_7.md). Desglose de la línea base: recursos humanos S/ 10,000 + hardware y software S/ 1,000 + servicios externos S/ 500 + contingencia S/ 1,500. Subtotal sin reserva: S/ 11,500. Moneda: PEN. El techo de S/ 500,000 de una consigna genérica **no** se usa como BAC.

**Fuente del costo real (AC) y del avance:** información del equipo (sin comprobantes en el repositorio). El equipo indica un 92 % de avance o completitud al corte. El valor planificado al corte no fue informado, así que PV y SPI no se calculan.

**Unidad:** soles de la línea base académica. No se mezcla con story points (26 SP por sprint son control de alcance y cronograma, no valor ganado) ni con los soles simulados de combustible de la demostración.

## 1. Métricas de Desempeño EVM

Fórmulas utilizadas:

- SV = EV − PV
- CV = EV − AC
- SPI = EV / PV  (no se calcula sin PV)
- CPI = EV / AC

| Métrica / Indicador | Periodo actual | Acumulado al 03/12/2026 | Acumulado al 26/11/2026 |
|---|---|---|---|
| Valor planificado (PV) | Pendiente (no se informó el valor planificado del 27/11–03/12) | Pendiente (falta el PV al corte) | Pendiente |
| Valor ganado (EV) | Pendiente (no se informó un desglose del periodo) | S/ 11,960.00 (92 % × S/ 13,000.00) | Pendiente (no se informó el acumulado al 26/11) |
| Costo real (AC) | Pendiente (no se informó un desglose del periodo) | S/ 10,940.00 | Pendiente (no se informó el acumulado al 26/11) |
| Variación del cronograma (SV = EV − PV) | Pendiente (requiere PV) | Pendiente (requiere PV) | Pendiente |
| Variación del costo (CV = EV − AC) | Pendiente (requiere el EV y el AC del periodo) | + S/ 1,020.00 (11,960 − 10,940) | Pendiente |
| Índice de desempeño del cronograma (SPI = EV / PV) | Pendiente | Pendiente (falta PV) | Pendiente |
| Índice de desempeño del costo (CPI = EV / AC) | Pendiente (requiere datos del periodo) | 1.09 (11,960 / 10,940 ≈ 1.0932) | Pendiente |

El objetivo del Acta (CPI de al menos 0.9) se **cumple** en el acumulado al corte: 1.09 ≥ 0.9.

## 2. Costo real por categoría y diferencia frente al presupuesto

| Categoría | Presupuesto | Costo real (AC) | Diferencia (presupuesto − AC) |
|---|---:|---:|---:|
| Recursos humanos | S/ 10,000.00 | S/ 10,000.00 | S/ 0.00 |
| Hardware y software | S/ 1,000.00 | S/ 500.00 (dominio S/ 200 + herramienta de IA Cursor S/ 300) | S/ 500.00 |
| Servicios en la nube (servicios externos) | S/ 500.00 | ≈ S/ 440.00 (Railway ≈ S/ 200 + Vercel S/ 240) | ≈ S/ 60.00 |
| Reserva de contingencia | S/ 1,500.00 | S/ 0.00 (no se usó) | S/ 1,500.00 |
| **Total (BAC)** | **S/ 13,000.00** | **S/ 10,940.00** | **S/ 2,060.00** |
| Subtotal sin reserva | S/ 11,500.00 | S/ 10,940.00 | S/ 560.00 |

Los recursos humanos se consideran pagados por completo a los cinco integrantes porque el proyecto está por finalizar. En Railway y en el total de nube se usa «≈» porque la cifra de Railway es aproximada. Fuente de estos montos: información del equipo (sin comprobantes en el repositorio).

## 3. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje planificado (PV / BAC):** Pendiente % (falta el valor planificado al 03/12; BAC = S/ 13,000.00).
- **Porcentaje ganado (EV / BAC):** 92 % (S/ 11,960.00 / S/ 13,000.00), según el avance informado por el equipo.
- **Porcentaje gastado (AC / BAC):** 84.15 % (S/ 10,940.00 / S/ 13,000.00).

## 4. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** La variación **en días** está documentada en el [reporte de variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) (Sprint 1 +15 días, Sprint 2 +2 días, producción +8 días respecto del Hito 3; fecha objetivo de cierre adelantada 9 días, de 13/12 a 04/12). La variación **SV en soles** sigue Pendiente hasta contar con el valor planificado. Causas ya registradas: carga académica y arranque tardío del Sprint 1, y puesta en producción el 20/11. El adelanto de la fecha de cierre corresponde a lo registrado en Jira para el Sprint 6.
- **Impacto en el cronograma:** La fecha objetivo de cierre vigente es el **04/12/2026**. El software previsto para los sprints 5 y 6 ya está en producción. Lo que queda abierto en producto (tráfico en vivo real y correo al conductor) se declara como alcance parcial, **Pendiente de credencial**. Sin el valor planificado al corte no se informa un SPI.
- **Causa raíz de la variación del costo:** En el acumulado, el valor ganado (S/ 11,960.00) supera al costo real (S/ 10,940.00), con una variación de costo favorable de **+ S/ 1,020.00**. Frente al presupuesto, los recursos humanos coinciden con lo planificado (S/ 10,000); hardware y software gastó S/ 500 menos (solo dominio e herramienta de IA); la nube gastó ≈ S/ 60 menos (Railway es cifra aproximada); la reserva de S/ 1,500 no se utilizó. Frente al BAC hay una diferencia de S/ 2,060; frente al subtotal sin reserva, de S/ 560.
- **Impacto en el presupuesto:** El techo autorizado se mantiene en S/ 13,000. El costo real acumulado (S/ 10,940.00) está por debajo de ese techo. El objetivo del Acta de un CPI de al menos 0.9 se cumple (CPI = 1.09).

## 5. Estimaciones a la Conclusión (EAC)

BAC = S/ 13,000.00. CPI acumulado = 11,960 / 10,940 ≈ 1.0932 (1.09 si se redondea a dos decimales).

- **Fórmula 1 (EAC = BAC / CPI):** S/ 11,891. Cálculo: 13,000 / 1.0932, o de forma exacta 13,000 × 10,940 / 11,960 = S/ 11,891.30, redondeado al sol. Hipótesis: el desempeño de costo actual se mantiene hasta el cierre.
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** Pendiente. Requiere el índice de cronograma (SPI), que no se calcula sin el valor planificado.
- **Fórmula 3 (EAC = AC + [(BAC − EV) / (CPI × SPI)]):** Pendiente. También requiere SPI.
- **EAC que puede informarse con los datos disponibles:** la fórmula 1, por **S/ 11,891**. Las fórmulas 2 y 3 no se aplican todavía porque falta el valor planificado (SPI). No se inventa un SPI ni se promedian fórmulas incompletas.

**Comprobación aritmética de lo informado:** EV = 0.92 × 13,000 = 11,960; AC = 10,000 + 500 + 440 + 0 = 10,940; CV = 11,960 − 10,940 = 1,020; CPI = 11,960 / 10,940 ≈ 1.0932; AC / BAC = 10,940 / 13,000 = 84.15 %; diferencia frente al BAC = 13,000 − 10,940 = 2,060; frente al subtotal = 11,500 − 10,940 = 560; EAC fórmula 1 = 13,000 × 10,940 / 11,960 ≈ 11,891. SV, SPI y las EAC 2 y 3 no se comprueban porque falta PV.
