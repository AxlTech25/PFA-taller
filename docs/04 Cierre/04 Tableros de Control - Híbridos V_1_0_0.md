[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_0.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 04. Tableros de Control Híbridos (Hybrid Dashboards)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Frecuencia de actualización:** quincenal según el Acta (CPI); este tablero refleja el corte del 02/12/2026 (America/Lima)  |  **Versión:** 1.0.0

> **Criterio de evidencia.** Las celdas numéricas de PV, EV, AC, SV, CV, SPI, CPI, porcentajes respecto del BAC y las tres EAC permanecen en **Pendiente** mientras no exista un libro de costos o una curva de valor planificado versionada en `docs/`. El único monto de línea base que sí está en el repositorio es el BAC. No se aplica una prorrata lineal de los S/ 13,000: esa curva no fue aprobada como línea base de EVM.


## 1. Justificación de Métricas (Principio Less is More)

- **Necesidades de los interesados:** El PM y el docente de Taller de Proyectos 2 necesitan ver, en una sola vista, si el cierre híbrido llega al Hito 4 (13/12/2026) y si el producto en producción es demostrable. DistriRápido (patrocinador académico) necesita saber qué está operable y qué queda parcial, sin confundir kg de CO₂ **simulados** de la demo con costos del proyecto. El equipo necesita un semáforo de pendientes de cierre (UAT, video, EVM, manuales).
- **Criterios de selección de KPIs:** Se muestran pocos indicadores, cada uno con dueño y fuente. **Predictivos:** hitos del Acta, BAC, estado de PV/EV/AC (o su ausencia), reserva. **Adaptativos:** software en `main`/producción, CI en verde, SUS documentado, radiadores de Jira. Se excluyen de este tablero las series de combustible y CO₂ de la operación DEMO (viven en el PDF de sostenibilidad y se etiquetan siempre como simuladas). No se grafican SPI/CPI con valores inventados.

## 2. Tabla Semáforo (RAG Chart) por Componente

Umbral de lectura: 🟢 entregable cumplido con evidencia en repo o en producción; 🟡 cumplido en lo sustancial con hueco documentado o fecha de cierre aún no vencida; 🔴 no iniciado o bloqueante para el Hito 4.

| Componente / Entregable | Enfoque (Predictivo/Adaptativo) | Estado | Observación / Umbral |
|---|---|---|---|
| Línea base de alcance (Acta, RF/RNF, backlog 156 SP) | Predictivo + adaptativo | 🟢 Verde | Acta V_1_0_7, transformación a ágil V_1_0_10 y cronograma V_1_0_6. El software Must/Should de S1–S6 está en producción, con adiciones posteriores (CLIENTE, catastro, edición de pedidos) ya desplegadas. |
| Hitos 1–3 | Predictivo | 🟡 Ámbar | Hitos 1 y 2 ocurrieron con desfase de código en S1 (+15 d) y S2 (+2 d). Hito 3 (12/11): código adelantado (18/10), producción el 20/11 (+8 d). |
| Hito 4 (13/12/2026) | Predictivo | 🟡 Ámbar | Fecha no vencida. Software listo; faltan UAT, video, sustentación y manuales (equipo / PM). |
| Presupuesto y EVM (BAC S/ 13,000, CPI ≥ 0.9) | Predictivo | 🟡 Ámbar | BAC y desglose existen. PV, EV, AC, CPI y SPI: Pendiente (PM). No se pinta un gauge numérico de CPI. |
| Producto en producción (IMP-04) | Adaptativo | 🟢 Verde | Front y API públicos desde el 20/11/2026. Catastro oficial de 4 distritos cargado el 02/12/2026 a las 18:50 (America/Lima). |
| Calidad de CI / e2e / Lighthouse | Adaptativo | 🟢 Verde | PR #51 (29/11) con Tests, CI, Lighthouse, CodeQL y e2e en verde. Umbral CLS del flujo: 0.02 (no se modifica en este cierre). |
| Usabilidad (SUS) | Adaptativo | 🟡 Ámbar | Media oficial 68.33 (umbral 68) el 20/11, n = 9 estudiantes, con salvedades del acta. No hay pasada con roles de operación. |
| UAT formal | Predictivo (cierre) | 🔴 Rojo | Calendarizada 11/12–13/12; no hay acta en el repositorio. |
| Video (docs/05 Video proyecto) y sustentación | Predictivo (cierre) | 🔴 Rojo | Pendiente del equipo; no se inventa fecha distinta del Hito 4. |
| Alcance parcial (tráfico en vivo, diésel Centro Histórico, push al conductor, UI RF-012, offline, SLA 99,5 %) | Predictivo (requisitos de producto) | 🟡 Ámbar | Declarados parciales o no medidos en el [reporte final](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_0.md); no bloquean por sí solos el merge del software actual, sí pueden salir en la demo. |

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Tendencias de Variación y Valor Ganado (Líneas)

No hay serie histórica de PV, EV ni AC en `docs/`. El gráfico de tendencias **no se fabrica**. Queda el esquema y la línea de BAC, que sí existe.

```mermaid
xychart-beta
    title "EVM al 02/12/2026: solo BAC documentado (PV, EV y AC Pendiente)"
    x-axis ["Hito 1 02/09", "Hito 2 29/09", "Hito 3 12/11", "Corte 02/12", "Hito 4 13/12"]
    y-axis "Soles (PEN)" 0 --> 13000
    line "BAC (linea base)" [13000, 13000, 13000, 13000, 13000]
```

**Interpretación:** La línea horizontal es el BAC de S/ 13,000, constante porque no hubo un segundo rebaseline de monto. Las series PV, EV y AC se añadirán cuando el PM entregue el libro de costos; hasta entonces un gráfico con tres curvas sería ficticio. Las fechas del eje X sí son las de la línea base y de este corte.

### 3.2 Flujo acumulado / áreas apiladas

Flujo de **entregas en GitHub** (hechos, no story points ganados). No sustituye un CFD de Jira.

```mermaid
timeline
    title Entregas mayores en main (fecha de fusión, America/Lima)
    30/09/2026 : Sprint 1 (PR 9)
    01/10/2026 : Sprint 2 (PR 10)
    17/10/2026 : Sprint 3 (PR 15)
    18/10/2026 : Motor y mapa, código del Sprint 4 (PR 16)
    20/11/2026 : Producción Vercel y Railway (PR 32, IMP-04)
    21/11/2026 : Modo conductor y zonas (PR 36-37)
    26/11/2026 : Re-opt, PDF, compensación, preferencias (PR 39-44)
    28/11/2026 : GNV anual, rediseño, CLIENTE y catastro (PR 46-48)
    29/11/2026 : e2e, deploy y overlay o edición de pedidos (PR 49-51)
    02/12/2026 : Carga oficial del catastro INEI en producción (dato, no PR)
```

**Interpretación:** El trabajo adaptativo se concentró, en código, a partir de octubre y tuvo un lote denso del 20/11 al 29/11, ya dentro o junto a las ventanas de Sprints 5 y 6. El cierre predictivo (Hito 4) todavía no aparece como entrega. Un CFD de Jira con To Do / In Progress / Done es **Pendiente** (exportación del PM); la captura estática del tablero está en el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md).

### 3.3 Relación costo-cronograma (SPI vs. CPI, tamaño CSI)

**Imagen:** no se genera un gráfico de burbujas con coordenadas inventadas. CSI = SPI × CPI tampoco se calcula.

**Interpretación:** El punto (SPI, CPI) y el tamaño CSI son **Pendiente**. Cuando existan los índices acumulados al corte, se colocará una burbuja en el cuadrante correspondiente (ideal: ambos ≥ 1; el Acta pide CPI ≥ 0.9). Hasta entonces, afirmar un cuadrante sería una métrica fabricada.

### 3.4 Medidores de estado (gauges) / gráficos de barras

Barras cualitativas del cierre (conteo de componentes del semáforo anterior, no porcentajes de EVM):

```mermaid
xychart-beta
    title "Componentes del semáforo al 02/12/2026 (conteo, no EVM)"
    x-axis ["Verde", "Ambar", "Rojo"]
    y-axis "Componentes" 0 --> 6
    bar [3, 5, 2]
```

**Interpretación:** Hay tres componentes en verde (línea de alcance, producción, CI), cinco en ámbar (hitos 1–3, Hito 4 aún no vencido, EVM sin AC, SUS, requisitos parciales) y dos en rojo (UAT y video/sustentación). El medidor de CPI y el de % gastado (AC/BAC) son **Pendiente**. Este conteo no es un índice de éxito del Acta; solo resume el tablero de esta sección.

**Fuentes:** presupuesto V_1_0_2, Acta V_1_0_7, cronograma V_1_0_6, historial de PRs #9–#51, acta SUS, GET de catastro del 02/12/2026.
