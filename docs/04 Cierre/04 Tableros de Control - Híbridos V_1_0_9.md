[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_7.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_9.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_4.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_7.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_4.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 04. Tableros de Control Híbridos (Hybrid Dashboards)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Frecuencia de actualización:** quincenal según el Acta (CPI); este tablero refleja el corte del 03/12/2026 (America/Lima)  |  **Versión:** 1.0.9

## 1. Justificación de Métricas (Principio Less is More)

- **Necesidades de los interesados:** El PM y el docente de Taller de Proyectos 2 necesitan ver, en una sola vista, si el cierre híbrido llega a la fecha objetivo vigente (**04/12/2026**, registrada en Jira para el Sprint 6; el Acta ya registra esa fecha; antes el Hito 4 era el 13/12/2026) y si el producto en producción es demostrable. DistriRápido (patrocinador académico) necesita saber qué está operable y qué queda parcial, sin confundir los kilogramos de CO₂ **simulados** de la demostración con costos del proyecto, ni la zona SIMULADA del Centro Histórico con un límite oficial. El equipo necesita un semáforo claro del presupuesto, del avance informado y de lo que sigue pendiente de credencial.
- **Criterios de selección de KPIs:** Se muestran pocos indicadores, cada uno con dueño y fuente. **Predictivos:** hitos del Acta, fecha objetivo de cierre vigente, BAC, valor planificado, costo real, valor ganado, CPI, SPI, reserva y porcentaje gastado. **Adaptativos:** software en producción, pruebas en verde, SUS documentado, radiadores de Jira. Se excluyen de este tablero las series de combustible y CO₂ de la operación de demostración (viven en el PDF de sostenibilidad y se etiquetan siempre como simuladas).

## 2. Tabla Semáforo (RAG Chart) por Componente

Umbral de lectura: 🟢 entregable cumplido con evidencia en el repositorio o en producción; 🟡 cumplido en lo sustancial con un hueco documentado o fecha de cierre aún no vencida; 🔴 no iniciado o bloqueante para el cierre del 04/12/2026.

| Componente / Entregable | Enfoque (Predictivo/Adaptativo) | Estado | Observación / Umbral |
|---|---|---|---|
| Línea base de alcance (Acta, requisitos, backlog 156 SP; Jira suma 164 SP) | Predictivo + adaptativo | 🟢 Verde | Acta V_1_0_8, transformación a ágil V_1_0_11 y cronograma V_1_0_7. En Jira, 159 de 164 SP están en Finalizada (97 %; 100 % sin ECO-38, duplicado de ECO-39). El software previsto para los sprints 1 a 6 está en producción, con adiciones posteriores (rol de cliente, catastro, edición de pedidos, restricción diésel con zona SIMULADA, avisos en la aplicación, consulta de auditoría, uso mínimo sin conexión) ya desplegadas. |
| Hitos 1–3 | Predictivo | 🟡 Ámbar | Hitos 1 y 2 ocurrieron con desfase de trabajo en el Sprint 1 (+15 d) y en el Sprint 2 (+2 d). Hito 3 (12/11): desarrollo adelantado (18/10), producción el 20/11 (+8 d). |
| Cierre / entrega (fecha objetivo 04/12/2026) | Predictivo | 🟡 Ámbar | Fecha no vencida (un día después de este corte). La línea base anterior situaba el Hito 4 el 13/12/2026; el Acta y el cronograma ya registran el 04/12. El software está listo. El tráfico en vivo y el correo al conductor siguen **Pendiente de credencial** y ya están como tickets ECO-42 y ECO-43 en el backlog de Jira, sin sprint. |
| Presupuesto y desempeño de costo (BAC S/ 13,000, CPI ≥ 0.9) | Predictivo | 🟢 Verde | PV = S/ 13,000.00 (100 % del BAC, según el cronograma del equipo: a la fecha de corte todo lo planificado debería estar hecho; el tráfico en vivo y el correo al conductor, Pendiente de credencial, no reducen el PV). EV al 03/12 = S/ 11,960.00 (avance 92 %); al 26/11 = S/ 9,750.00 (75 %, dato del equipo). AC al 03/12 = S/ 10,880.00 (83.69 % del BAC). Al 26/11, PV y AC son **estimados** (PV = S/ 11,960, 85 de 92 días ≈ 92 % del BAC; AC = S/ 10,119, calculado con los supuestos del equipo: S/ 9,239 de recursos humanos asignados de forma lineal por días, más S/ 640 de dominio, Vercel y Railway, más S/ 240 de Cursor; detalle en 3.1), no una medición: SV = − S/ 2,210, CV = − S/ 369, SPI ≈ 0.82 y CPI ≈ 0.96. En la última semana el equipo trabajó más, y el SPI pasó de 0.82 a 0.92 y el CPI de 0.96 a 1.10. Al 03/12: SV = − S/ 1,040.00, SPI = 0.92, CV = + S/ 1,080.00, CPI = 1.10 (1.0993; mayor que 0.9; el objetivo del Acta se cumple). EAC (BAC / CPI) = S/ 11,826. Reserva usada: S/ 0.00 de S/ 1,500. Los S/ 10,000 de recursos humanos son un costo asignado (devengado), no desembolsado a la fecha de corte; el valor ganado mide costo asignado, no flujo de caja. Fuente del AC y del avance: información del equipo (sin comprobantes en el repositorio). |
| Producto en producción | Adaptativo | 🟢 Verde | Sitio y servicio públicos desde el 20/11/2026. Catastro oficial de cuatro distritos cargado el 02/12/2026 a las 18:50 (America/Lima). |
| Calidad de pruebas automáticas y Lighthouse | Adaptativo | 🟢 Verde | Las correcciones de finales de noviembre y del 02/12 y 03/12 quedaron verificadas al incorporarse. Umbral CLS del flujo: 0.02 (no se modifica en este cierre). |
| Usabilidad (SUS) | Adaptativo | 🟡 Ámbar | Media oficial 68.33 (umbral 68) el 20/11, nueve estudiantes, con salvedades del acta. No hay una pasada con roles de operación. |
| Alcance parcial (tráfico en vivo real, correo al conductor, disponibilidad 99,5 %) | Predictivo (requisitos de producto) | 🟡 Ámbar | Tráfico en vivo real y correo al conductor: **Pendiente de credencial**, alcance parcial (la interfaz y la bandeja de avisos sí están; no se inventan datos de tráfico ni se envía correo sin credencial). Disponibilidad 99,5 %: no medida. Los pendientes de producto del corte 02/12 ya resueltos (diésel en Centro Histórico con zona SIMULADA, avisos, consulta de auditoría, uso mínimo sin conexión) se detallan en el [reporte final](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_7.md). |

**Pendientes de credencial en Jira:** el tráfico en vivo real y el correo al conductor figuran como tickets ECO-42 y ECO-43 en el backlog, en «Tareas por hacer», sin sprint ni estimación. El ECO Sprint 7 está vacío.

![Backlog del tablero ECO en Jira con ECO-42 y ECO-43 y el ECO Sprint 7 vacío](./imagenes/jira-backlog-eco42-eco43.png)

*Fuente: Backlog del tablero ECO en Jira, 03/12/2026.*

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Valor ganado y costo real acumulado

**a) Situación al corte del 03/12/2026 (barras).** Compara el presupuesto total (BAC) con el valor planificado (PV), el valor ganado (EV) y el costo real asignado (AC). El PV al corte coincide con el BAC porque se toma como el 100 % de esa línea base, según el cronograma del equipo.

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#3b82f6"}}}}%%
xychart-beta
    title "EVM al 03/12/2026 (soles): BAC, PV, EV y AC"
    x-axis ["BAC", "PV", "EV", "AC"]
    y-axis "Soles (PEN)" 0 --> 14000
    bar [13000, 13000, 11960, 10880]
```

**Interpretación:** El EV (S/ 11,960) queda por debajo del PV (S/ 13,000) por S/ 1,040, y por encima del AC (S/ 10,880) por S/ 1,080. Es decir, el avance va algo por detrás del plan, pero el costo asignado es menor que el valor logrado. Fuente: información del equipo (sin comprobantes en el repositorio).

**b) Costo real acumulado (AC asignado) en cuatro cortes.** No hay un libro contable con el costo mes a mes. Por eso la serie siguiente se **calcula con los supuestos del equipo**; no es una medición contable. Solo se calculan estos cuatro cortes y no se interpolan puntos intermedios. El corte del 26/11 es **estimado**; el del 03/12 es el valor informado (S/ 10,880). No se calculan PV ni EV en los cortes del 30/09 y 31/10, porque no hay datos del equipo para esas fechas.

Supuestos del equipo:

- **Recursos humanos (S/ 10,000):** costo **asignado (devengado)**, repartido de forma lineal por días entre el 02/09/2026 y el 03/12/2026 (92 días). Se paga al final y aún no se desembolsa.
- **Dominio, Vercel y Railway (S/ 640):** dominio S/ 200, Vercel S/ 240 y Railway ≈ S/ 200 (cifra aproximada), pagados **juntos por un año** al inicio del Sprint 4 (30/10/2026). Se cuenta el pago completo, sin repartirlo en el año.
- **Cursor (S/ 80 por mes, septiembre a noviembre = S/ 240):** pago mensual; se supone que cada pago se hace al inicio de su mes. Por eso al 26/11 y al 03/12 el acumulado es S/ 240.
- **Reserva usada:** S/ 0.
- **Redondeo:** solo recursos humanos se redondea, al sol más cercano en cada corte; los demás montos son exactos. El total es la suma de los componentes ya redondeados.

| Componente | 30/09/2026 | 31/10/2026 | 26/11/2026 (estimado) | 03/12/2026 |
|---|---|---|---|---|
| Días transcurridos desde el 02/09 (de 92) | 28 | 59 | 85 | 92 |
| Recursos humanos asignados (días / 92 × S/ 10,000) | 3,043.48 → **3,043** | 6,413.04 → **6,413** | 9,239.13 → **9,239** | 10,000.00 → **10,000** |
| Dominio, Vercel y Railway (pago único del 30/10) | 0 | 640 | 640 | 640 |
| Cursor (pago mensual de S/ 80, acumulado) | 80 | 160 | 240 | 240 |
| **Costo real asignado acumulado (AC)** | **3,123** | **7,213** | **10,119** | **10,880** |
| AC / BAC (S/ 13,000) | 24.02 % | 55.48 % | 77.84 % | 83.69 % |
| **Dinero realmente pagado** (sin recursos humanos hasta el cierre) | 80 | 800 | 880 | 880 |

Comprobación: al 03/12, 10,000 + 640 + 240 = **S/ 10,880**, igual al AC informado por el equipo. Al 26/11, 9,239 + 640 + 240 = **S/ 10,119**. El dinero pagado al 03/12 es S/ 880 (640 + 240); los S/ 10,000 de recursos humanos se pagan al cierre.

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#3b82f6, #f97316"}}}}%%
xychart-beta
    title "Costo acumulado (soles): AC asignado (azul) y dinero pagado (naranja)"
    x-axis ["30/09", "31/10", "26/11 (estimado)", "03/12"]
    y-axis "Soles (PEN)" 0 --> 12000
    line [3123, 7213, 10119, 10880]
    line [80, 800, 880, 880]
```

*Línea azul: costo real asignado (AC), con recursos humanos devengados. Línea naranja: dinero realmente pagado, sin recursos humanos. Valores calculados con los supuestos del equipo; el punto del 26/11 es estimado.*

**Interpretación:** El costo asignado crece de forma pareja porque los recursos humanos se reparten por días, con un salto de S/ 640 el 30/10 por el pago anual de dominio, Vercel y Railway. El dinero realmente pagado es mucho menor (S/ 880 al 03/12), porque la compensación de recursos humanos no se ha desembolsado. El valor ganado mide costo asignado, no flujo de caja. Con el AC del 26/11 (S/ 10,119) y el EV de esa fecha (S/ 9,750), CV = − S/ 369 y CPI ≈ 0.96; al 03/12, CV = + S/ 1,080 y CPI ≈ 1.10.

### 3.2 Presupuesto y costo real por categoría

```mermaid
xychart-beta
    title "Presupuesto y costo real por categoria al 03/12/2026"
    x-axis ["RR.HH.", "Hardware/Software", "Nube", "Reserva"]
    y-axis "Soles (PEN)" 0 --> 10000
    bar "Presupuesto" [10000, 1000, 500, 1500]
    bar "Costo asignado" [10000, 440, 440, 0]
```

**Interpretación:** Los recursos humanos se registran por S/ 10,000 como costo asignado (devengado), no desembolsado. Hardware y software gastó S/ 440 de S/ 1,000 (dominio S/ 200 e herramienta de IA Cursor S/ 240). La nube se informa en ≈ S/ 440 de S/ 500 (Railway es aproximado; en la barra se usa 440). La reserva no se usó. El total asignado es S/ 10,880, un 83.69 % del BAC, con una diferencia de S/ 2,120 frente al techo y de S/ 620 frente al subtotal sin reserva. El costo de recursos humanos (S/ 10,000) es un **costo asignado (devengado), no desembolsado a la fecha de corte**. Es la compensación académica asignada al PFA; los pagos a los desarrolladores no se han hecho. El valor ganado mide costo asignado, no flujo de caja. Fuente: información del equipo (sin comprobantes en el repositorio).

### 3.3 Flujo acumulado de story points por sprint (áreas apiladas)

![Flujo acumulado de story points por sprint, áreas apiladas, con datos de Jira](./imagenes/jira-flujo-acumulado-sp-por-sprint.png)

*Fuente: informe de velocidad de Jira (SP completados por sprint) y lectura del proyecto ECO, 03/12/2026. Cada color es el aporte de un sprint; el gris es lo que falta para llegar a los 164 SP que Jira estima hoy. La línea punteada es el ritmo del plan (26 SP por sprint). Las rectas entre los cierres de sprint no son una medición diaria.*

| Corte | S1 | S2 | S3 | S4 | S5 | S6 | Hecho acumulado (SP) | Por hacer (de 164 SP) | Ritmo del plan (SP) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Inicio | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 164 | 0 |
| Fin del Sprint 1 | 26 | 0 | 0 | 0 | 0 | 0 | 26 | 138 | 26 |
| Fin del Sprint 2 | 26 | 29 | 0 | 0 | 0 | 0 | 55 | 109 | 52 |
| Fin del Sprint 3 | 26 | 29 | 26 | 0 | 0 | 0 | 81 | 83 | 78 |
| Fin del Sprint 4 | 26 | 29 | 26 | 26 | 0 | 0 | 107 | 57 | 104 |
| Fin del Sprint 5 | 26 | 29 | 26 | 26 | 26 | 0 | 133 | 31 | 130 |
| Fin del Sprint 6 | 26 | 29 | 26 | 26 | 26 | 26 | 159 | 5 | 156 |

**Interpretación:** el trabajo terminado crece sprint a sprint a un ritmo casi igual al plan: el acumulado va 3 SP por encima del plan desde el Sprint 2 (que se cargó con 29 SP en lugar de 26) y termina en 159 SP frente a 156. Quedan 5 SP sin terminar de los 164 estimados: son ECO-38, duplicado de ECO-39, cerrado por el equipo. Los cortes son los **cierres de sprint en Jira**, que son administrativos (por ejemplo, el Sprint 2 se creó y se cerró casi de inmediato porque las tareas se cargaron tarde), así que la forma de la curva refleja cuándo se cerró cada sprint y no un avance diario.

**Límites del gráfico (datos que no hay):** la banda gris usa los 164 SP de hoy como alcance en todos los cortes; **Pendiente** conocer el alcance de Jira en cada fecha pasada (el backlog creció de 156 a 164 SP). Tampoco hay datos de los estados intermedios («en curso» y «en revisión») por fecha, por lo que no se grafican; un diagrama de flujo acumulado completo con esas bandas queda **Pendiente**. La velocidad de Jira es la fuente de lo completado.

#### Entregas mayores en el repositorio (línea de tiempo)

Flujo de **entregas en el repositorio** (hechos, no story points ganados). Complementa el gráfico anterior y no sustituye un tablero de flujo de Jira.

```mermaid
timeline
    title Entregas mayores (fecha de incorporacion, America/Lima)
    30/09/2026 : Sprint 1
    01/10/2026 : Sprint 2
    17/10/2026 : Sprint 3
    18/10/2026 : Motor y mapa, trabajo del Sprint 4
    20/11/2026 : Produccion del sitio y del servicio
    21/11/2026 : Modo conductor y zonas
    26/11/2026 : Re-optimizacion, PDF, compensacion y preferencias
    28/11/2026 : Indicadores anuales de GNV, rediseno, rol de cliente y catastro
    29/11/2026 : Estabilidad de pruebas, despliegue y edicion de pedidos
    02/12/2026 : Catastro INEI oficial en produccion; docs de cierre; diesel, avisos, auditoria y uso sin conexion
    03/12/2026 : Correccion de la pestana Auditoria
```

**Interpretación:** El trabajo adaptativo se concentró, en el producto, a partir de octubre y tuvo un lote denso del 20/11 al 29/11, ya dentro o junto a las ventanas de los sprints 5 y 6, más los incrementos del 02/12 y 03/12. El cierre predictivo (fecha objetivo 04/12/2026) todavía no aparece como entrega. El flujo de Jira se lee en el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_4.md): la gráfica de trabajo pendiente del Sprint 6 baja de 26 SP a 0 el 3/12, en pocos escalones, porque los ítems se cerraron en bloque. Por eso la curva no es una evolución diaria. El tablero Kanban del Sprint 6, ya cerrado, ya no se muestra; en su lugar, el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_4.md) incluye la vista de lista del Sprint 6 al 03/12/2026, con los 8 ítems en Finalizada.

### 3.4 Relación costo-cronograma (SPI frente a CPI)

![Gráfico de burbujas de SPI frente a CPI, con el tamaño de la burbuja igual al CSI](./imagenes/evm-burbujas-spi-cpi-csi-03-12.png)

*Fuente: cálculo del [reporte 03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md). El tamaño de cada burbuja es el CSI (SPI × CPI). El punto del 26/11 es una estimación.*

| Corte | SPI | CPI | CSI = SPI × CPI | Cuadrante |
|---|---:|---:|---:|---|
| 03/12/2026 (corte) | 0.92 | 1.10 | 1.01 (0.92 × 1.0993 ≈ 1.0113) | Atrasado frente al plan y por debajo del costo previsto |
| 26/11/2026 (estimado) | 0.82 | 0.96 | 0.79 (0.8152 × 0.9635 ≈ 0.7855) | Atrasado y con sobrecosto |

**Cómo leer el gráfico:** hacia la derecha el cronograma va mejor (SPI mayor) y hacia arriba el costo va mejor (CPI mayor). Las líneas punteadas marcan 1.0 en cada eje. Una burbuja más grande es un CSI más alto. Del 26/11 al 03/12 la burbuja sube y se mueve a la derecha: el costo pasó de sobrecosto estimado (CPI 0.96) a favorable (CPI 1.10) y el cronograma mejoró (SPI de 0.82 a 0.92) sin llegar a 1.

**Interpretación:** El punto al corte del 03/12 es SPI = 0.92 y CPI = 1.10. El CSI de 1.01 queda apenas por encima de 1: el costo favorable compensa, en el producto de ambos índices, el atraso de cronograma. Aun así el atraso sigue existiendo (SPI menor que 1) y el CSI no sustituye a los dos índices por separado. El desempeño de costo cumple el umbral del Acta (al menos 0.9) y queda por encima de 1 (el costo asignado es menor que el valor ganado). El desempeño de cronograma queda por debajo de 1: el valor ganado (92 %) es inferior al valor planificado (100 % del BAC). Esta lectura es de costo asignado, no de caja.

### 3.5 Medidores de estado (conteo del semáforo y presupuesto consumido)

Barras cualitativas del cierre (conteo de componentes del semáforo anterior, no un índice de éxito del Acta):

```mermaid
xychart-beta
    title "Componentes del semaforo al 03/12/2026 (conteo, no un indice)"
    x-axis ["Verde", "Ambar", "Rojo"]
    y-axis "Componentes" 0 --> 6
    bar [4, 4, 0]
```

```mermaid
xychart-beta
    title "Presupuesto consumido al 03/12/2026 (AC frente a lo no usado del BAC)"
    x-axis ["Consumido (AC)", "No usado"]
    y-axis "Soles (PEN)" 0 --> 13000
    bar [10880, 2120]
```

**Interpretación:** Hay cuatro componentes en verde (línea de alcance, presupuesto y CPI, producción, pruebas), cuatro en ámbar (hitos 1–3, cierre 04/12 aún no vencido, SUS, requisitos parciales de tráfico, correo y disponibilidad) y ninguno en rojo. El medidor de presupuesto muestra S/ 10,880 asignados y S/ 2,120 no usados respecto del BAC (83.69 % del presupuesto). El CPI es 1.10 y el SPI es 0.92. El PV al corte es S/ 13,000 (100 % del BAC).

### 3.6 Story points por sprint en Jira

![Informe de velocidad de Jira, ECO Sprint 1 a ECO Sprint 6](./imagenes/jira-informe-velocidad-sprints-1-a-6.png)

*Fuente: Informe de velocidad de Jira (sprints 1 a 6) y lectura del proyecto ECO, 03/12/2026, solo lectura.*

| Sprint | Confirmado (SP) | Completado (SP) |
|---|---|---|
| Sprint 1 | 21 | 26 |
| Sprint 2 | 29 | 29 |
| Sprint 3 | 36 | 26 |
| Sprint 4 | 0 | 26 |
| Sprint 5 | 26 | 26 |
| Sprint 6 | 0 | 26 |
| **Promedio completado** | — | **26.5** |

**Interpretación:** Jira estima 164 SP y 159 están en Finalizada (**97 %**). Sin ECO-38, duplicado de ECO-39 y cerrado por el equipo, el avance en SP es del **100 %**. La línea base documental dice 156 SP; Jira suma 8 más porque el Sprint 2 se cargó con 29 SP y se añadieron los ítems ECO-37, ECO-39, ECO-40 y ECO-41. Los sprints 4 y 6 muestran «confirmado 0» porque sus ítems se asignaron después de iniciar el sprint. El Sprint 2 se creó y cerró casi de inmediato, porque las tareas se cargaron tarde en Jira por dificultades con la herramienta, aunque el avance del sistema ya estaba hecho. El Sprint 3 se cerró fuera de su fecha. Detalle y gráficas en el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_4.md).

**Nota: 92 % frente a 97 %.** El 92 % de avance de los reportes es **valor ganado** (EV / BAC = S/ 11,960 / S/ 13,000), una medida en soles de costo asignado. El 97 % (o 100 %) es el avance **en story points** de Jira. Son medidas distintas y no se igualan.

**Fuentes:** lectura de Jira del 03/12/2026 (informe de velocidad y proyecto ECO), presupuesto V_1_0_2, Acta V_1_0_8, cronograma V_1_0_7, acta SUS, carga del catastro del 02/12/2026, información del equipo sobre costos y avance (sin comprobantes en el repositorio), cronograma del equipo para el PV al 100 % del BAC al corte, fecha objetivo de cierre en Jira para el Sprint 6 (04/12/2026).

## Historial de control de cambios

| Versión | Fecha | Autor | Descripción |
|---|---|---|---|
| 1.0.5 | 03/12/2026 | Equipo EcoLogística Lima | Se incorporan los valores **estimados** del acumulado al 26/11/2026 (PV, AC, SV, CV, SPI y CPI) y se conserva el EV de esa fecha como dato del equipo. |
| 1.0.6 | 03/12/2026 | Equipo EcoLogística Lima | Se actualiza la mención del flujo de Jira, se añade la tabla de story points por sprint (3.6) con la captura del informe de velocidad y la nota 92 % (valor ganado) frente a 97 % (story points), y se registran ECO-42 y ECO-43 en el semáforo con la captura del backlog. |
| 1.0.7 | 03/12/2026 | Equipo EcoLogística Lima | Se reemplaza el gráfico de líneas planas de la sección 3.1 por un gráfico de barras al 03/12 y una serie del costo real acumulado en cuatro cortes (30/09, 31/10, 26/11 estimado y 03/12), con cálculo por componente y vista de dinero pagado. El AC estimado al 26/11 pasa de S/ 10,010 a S/ 10,119 (CV − S/ 369, CPI ≈ 0.96). |
| 1.0.8 | 03/12/2026 | Equipo EcoLogística Lima | Se actualiza la mención del tablero del Sprint 6: en lugar del Kanban, que ya no muestra el sprint cerrado, se apunta a la vista de lista del 03/12/2026 en el radiador 05 (8 de 8 ítems en Finalizada). |
| 1.0.9 | 03/12/2026 | Equipo EcoLogística Lima | Se añade el gráfico de burbujas de SPI frente a CPI con el tamaño igual al CSI (sección 3.4), con su tabla e interpretación. La sección 3.3 incorpora un gráfico de áreas apiladas del flujo acumulado de story points por sprint, con datos del informe de velocidad de Jira; los datos que no existen (alcance por fecha y estados intermedios) quedan Pendiente. La línea de tiempo de entregas se conserva como complemento. Se actualizan las menciones al Acta y al cronograma ya actualizados. |
