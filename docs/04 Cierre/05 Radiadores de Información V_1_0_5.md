[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_7.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_9.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_8.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_5.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 05. Radiadores de Información (Information Radiators)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Marco ágil utilizado:** Scrum híbrido (sprints de 2 semanas, backlog y tablero en Jira Software, key ECO, fecha objetivo de cierre **04/12/2026** registrada en Jira para el Sprint 6; el Acta ya registra esa fecha; antes el Hito 4 era el 13/12/2026) combinado con hitos predictivos del Acta  |  **Versión:** 1.0.5
- **Fecha de corte:** 03/12/2026 (America/Lima)

> Este documento reúne los radiadores de información del proyecto. Con lectura de Jira del 03/12/2026 (solo lectura) se incorporan la gráfica de trabajo pendiente (burndown) del Sprint 6, la gráfica de trabajo hecho (burnup) del Sprint 6, el informe de velocidad de los seis sprints y el estado del backlog. El Sprint 6, ya cerrado, se documenta con la vista de lista de Jira al 03/12/2026 (el tablero Kanban ya no muestra ese sprint). El Mood Chart de la sección 4 reúne valores estimados por el equipo a partir del feedback cualitativo de cada sprint (reconstrucción, no una encuesta registrada en el momento). La sección 5 incorpora el tablero de la retrospectiva de cierre del **04/12/2026**.

## 1. Burndown Chart (Trabajo restante)

**Captura de Jira (03/12/2026):** gráfica de trabajo pendiente del ECO Sprint 6, en story points (SP).

![Gráfica de trabajo pendiente (burndown) del ECO Sprint 6 en Jira](./imagenes/jira-eco-sprint6-grafica-trabajo-pendiente-burndown.png)

*Fuente: Gráfica de trabajo pendiente de Jira, ECO Sprint 6, 03/12/2026. Las zonas rayadas son días no laborables.*

**Cómo leerla:** el Sprint 6 parte con **26 SP** pendientes y esa cifra se mantiene sin cambios hasta el 3/12. Hacia el inicio del 3/12 baja a **16 SP** y hacia el mediodía del 3/12 baja a **0 SP** (lectura aproximada de la gráfica). La gráfica no muestra una línea guía visible. La fecha de fin planificada del sprint en Jira es el **04/12/2026 a las 09:18**, y los 8 ítems del sprint están en Finalizada.

**Por qué la curva es escalonada:** los ítems se cerraron en bloque, en pocos momentos y concentrados en el 3/12. La curva no muestra una evolución diaria del trabajo, sino cuándo se marcó cada ítem como terminado en Jira. Por eso no se afirma una tasa diaria de avance.

Línea **ideal de planificación** (no es el burndown ejecutado). Compromiso del cronograma V_1_0_7: 26 SP por sprint, 156 SP en seis sprints. La fecha objetivo de cierre vigente es el **04/12/2026** (Jira, Sprint 6). La línea ideal sigue el compromiso de 26 SP por sprint del cronograma V_1_0_7; el Sprint 6 del plan anterior terminaba el 10/12 y, en el cronograma vigente y en Jira, termina el 04/12. No se redistribuye inventando un nuevo ritmo diario.

```mermaid
xychart-beta
    title "Linea ideal de trabajo restante (26 SP/sprint, cronograma V_1_0_7)"
    x-axis ["Inicio", "Fin S1", "Fin S2", "Fin S3", "Fin S4", "Fin S5", "Fin S6"]
    y-axis "SP restantes (plan)" 0 --> 156
    line "Ideal planificado" [156, 130, 104, 78, 52, 26, 0]
```

### 1.1 Velocidad real por sprint (Informe de velocidad de Jira)

![Informe de velocidad de Jira, ECO Sprint 1 a ECO Sprint 6](./imagenes/jira-informe-velocidad-sprints-1-a-6.png)

*Fuente: Informe de velocidad de Jira, sprints 1 a 6, 03/12/2026. «Confirmado» es el trabajo del sprint al comenzar; «Completado» es el trabajo realizado durante el sprint. La línea negra marca el promedio de 26.5 SP.*

| Sprint | Confirmado (SP) | Completado (SP) | Compromiso del plan (SP) |
|---|---|---|---|
| Sprint 1 | 21 | 26 | 26 |
| Sprint 2 | 29 | 29 | 26 |
| Sprint 3 | 36 | 26 | 26 |
| Sprint 4 | 0 | 26 | 26 |
| Sprint 5 | 26 | 26 | 26 |
| Sprint 6 | 0 | 26 | 26 |
| **Total / promedio** | — | **159 / promedio 26.5** | 156 / 26 |

```mermaid
xychart-beta
    title "Velocidad por sprint en Jira (SP)"
    x-axis ["S1", "S2", "S3", "S4", "S5", "S6"]
    y-axis "Story points" 0 --> 40
    bar [21, 29, 36, 0, 26, 0]
    bar [26, 29, 26, 26, 26, 26]
```

*Primera serie: confirmado. Segunda serie: completado.*

**Análisis de velocidad y tasa de finalización:** el promedio de SP completados por sprint es **26.5**, casi igual al compromiso de 26 SP por sprint. Los seis sprints cierran con 26 SP o más completados. Lo que explica cada cifra:

- **Sprint 1 (21 confirmado, 26 completado):** se terminó más de lo confirmado al inicio.
- **Sprint 2 (29 y 29):** el sprint se creó y se cerró casi de inmediato. Las tareas se cargaron tarde en Jira por dificultades con la herramienta, aunque el avance del sistema ya estaba hecho.
- **Sprint 3 (36 confirmado, 26 completado):** se confirmó más de lo que se terminó dentro del sprint, y el sprint se cerró fuera de su fecha.
- **Sprint 4 y Sprint 6 (confirmado 0):** los ítems se asignaron al sprint después de que este iniciara. Por eso Jira no los cuenta como confirmados, aunque sí como completados (26 SP cada uno).
- **Sprint 5 (26 y 26):** coincide con el compromiso.

Esta lectura es de Jira: es una velocidad **administrativa** (cuándo se cerraron los ítems), no una medición del esfuerzo diario. Las fechas de inicio, fin planificado y cierre de cada sprint en Jira (hora de Lima) están en la sección 2 del [cronograma V_1_0_7](../02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_7.md): por ejemplo, el Sprint 2 se abrió y se cerró el mismo día (09/10, con 11 minutos de diferencia) y el Sprint 6 se cerró el 03/12 a las 16:44.

### 1.2 Story points: plan, Jira y avance del proyecto

| Concepto | Valor | Fuente / nota |
|---|---|---|
| SP de la línea base documental | 156 | Cronograma V_1_0_7: 26 SP por sprint, seis sprints. |
| SP estimados en Jira (proyecto ECO) | 164 | Lectura de Jira del 03/12/2026. |
| SP en Finalizada | 159 | 97 % de 164. |
| SP restantes | 5 | Corresponden a ECO-38, duplicado de ECO-39, cerrado por el equipo. Sin ECO-38 se llega al 100 % (159 de 159). |

**Diferencia 156 frente a 164 SP:** la línea base documental dice 156 SP y Jira suma 164. Jira tiene 8 SP más porque el Sprint 2 se cargó con 29 SP (el plan decía 26) y porque se añadieron los ítems ECO-37, ECO-39, ECO-40 y ECO-41. Esta diferencia no se reparte aquí punto por punto. El detalle de los ítems añadidos está en [02 Artefactos Jira V_1_0_11](../02%20Planificaci%C3%B3n/02%20Artefactos%20Jira%20V_1_0_11.md), sección 4.1, y la comparación por sprint en el [cronograma V_1_0_7](../02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_7.md), sección 2.

**No confundir 92 % con 97 % o 100 %:** el **92 %** de avance que usan los reportes 01, 03, 04 y 06 es **valor ganado** (EV / BAC = S/ 11,960 / S/ 13,000), una medida de costo asignado informada por el equipo. El **97 %** (o 100 % sin el duplicado ECO-38) es el avance **en story points** de los ítems de Jira. Son dos medidas distintas con base distinta; no se promedian ni se igualan.

## 2. Burnup Chart (Trabajo completado y cambios de alcance)

![Gráfica de trabajo hecho (burnup) del ECO Sprint 6 en Jira](./imagenes/jira-eco-sprint6-grafica-trabajo-hecho-burnup.png)

*Fuente: Gráfica de trabajo hecho (burnup) de Jira, ECO Sprint 6, 03/12/2026. La línea roja es el alcance del trabajo, la verde es el trabajo terminado y la gris es la línea guía.*

| Elemento de la gráfica | Lectura |
|---|---|
| Alcance del trabajo | Sube a **42 SP** en los primeros momentos del sprint (28/11/2026). |
| Composición del alcance | 26 SP propios del Sprint 6 + 16 SP arrastrados del Sprint 5, que ya estaban hechos. |
| Trabajo terminado al inicio | 16 SP (los arrastrados del Sprint 5). |
| Trabajo terminado al final | 42 SP, igual al alcance. |
| Forma de la curva | El trabajo terminado se mantiene en 16 SP hasta la tarde del 2/12, sube en dos escalones pequeños y el 3/12 sube en pocos escalones más hasta 42 SP. |
| Línea guía | Parte de 0 SP el 29/11 y llega a 42 SP al final del sprint. |

**Análisis de crecimiento de alcance vs. trabajo aceptado:** el alcance del Sprint 6 sube una sola vez, al inicio, porque se suman 16 SP que venían del Sprint 5 y que ya estaban terminados. No hubo crecimiento de alcance durante el resto del sprint. Al final, el trabajo terminado (42 SP) iguala al alcance (42 SP). Igual que en el burndown, los escalones muestran cuándo se cerraron los ítems en Jira, no el avance real de cada día.

El alcance de compromiso (156 SP) y el BAC (S/ 13,000) no se incrementaron por un segundo rebaseline de monto. Sí hubo **adiciones de producto** ya en producción (rol CLIENTE, catastro INEI, edición/cancelación de pedidos PENDIENTE, indicadores anuales de GNV, restricción diésel con zona SIMULADA, notificaciones in-app, UI de auditoría RF-012, offline mínimo). Algunas se reflejan en los ítems añadidos que ya suman los 164 SP de Jira (véase 1.2). El alcance formal del Acta (RF-001 a RF-010 y RNF) no se reabrió por escrito.

## 3. Task Board / Tablero Kanban

Captura real del tablero Jira (columnas To Do, In Progress, In Review / QA, Done), recortada para las evidencias de planificación. Es una fotografía de configuración y flujo **al momento de esas evidencias**, no el tablero del 03/12/2026.

![Task Board](../02%20Planificaci%C3%B3n/evidencias/evidencia-04-tablero.png)

### 3.1 Vista de lista del Sprint 6 al 03/12/2026

Vista de lista del Sprint 6 al 03/12/2026 (el tablero Kanban ya no muestra el sprint cerrado).

![Vista de lista del ECO Sprint 6 en Jira, con 8 de 8 ítems en Finalizada](./imagenes/jira-sprint6-lista-8-items-finalizada.png)

*Fuente: Vista Lista de Jira, ECO Sprint 6, 03/12/2026.*

**Análisis:** la lista muestra **8 de 8** ítems en estado **Finalizada**. No hay ítems en curso ni en revisión. Los ocho son ECO-35 (US-018 Confirmar entrega), ECO-29 (US-015 Modo conductor), ECO-41 (US-014 B Factor de árboles), ECO-36 (US-017 Compensación de carbono), ECO-34 (US-016 Reporte PDF), ECO-30 (ENB-005 WCAG 2.2 AA), ECO-31 (ENB-008 Payload 2G/3G) y ECO-28 (US-014 A Dashboard sostenibilidad).

**Nota sobre la columna Resolución:** todos aparecen como «Sin resolver». Eso ocurre porque el flujo de Jira no rellena el campo Resolución al pasar un ítem a Finalizada. No es un error del trabajo ni significa que las historias hayan quedado abiertas: el estado de los ocho es Finalizada.

### 3.2 Backlog del tablero ECO al 03/12/2026

![Backlog del tablero ECO en Jira con ECO-42 y ECO-43 y el ECO Sprint 7 vacío](./imagenes/jira-backlog-eco42-eco43.png)

*Fuente: Backlog del tablero ECO en Jira, 03/12/2026. Es la vista de backlog, no el tablero Kanban del Sprint 6.*

| Elemento | Estado en el backlog |
|---|---|
| ECO Sprint 7 | Vacío (0 actividades). |
| Backlog (sin sprint) | 2 actividades. |
| ECO-42 «Tráfico en vivo» | Tareas por hacer, sin estimación y sin sprint. **Pendiente de credencial.** |
| ECO-43 «Correo al conductor SMTP» | Tareas por hacer, sin estimación y sin sprint. **Pendiente de credencial.** |

El tráfico en vivo real y el correo al conductor ahora existen como tickets en el backlog, fuera de todo sprint. No se envían correos ni se usan datos de tráfico sin la credencial. Los siete epics (ECO-4 a ECO-10) figuran en Finalizada en Jira, según la consulta de solo lectura del 03/12/2026; la captura de backlog no los muestra por sí sola.

### 3.3 Evidencias de planificación del mismo juego de radiadores Jira

Capturas tomadas durante la planificación (no son el estado del 03/12/2026):

| Radiador | Captura | Lectura breve |
|---|---|---|
| Roadmap de épicas | ![Roadmap](../02%20Planificaci%C3%B3n/evidencias/evidencia-01-roadmap.png) | Timeline de las 7 épicas (evidencia de planificación). |
| Backlog con SP | ![Backlog](../02%20Planificaci%C3%B3n/evidencias/evidencia-02-backlog.png) | Story points y responsables al momento de la captura. El impedimento IMP-05 (backlog incompleto en S1) se dio por resuelto el 29/09. |
| Sprint 1 + Sprint Goal | ![Sprint 1](../02%20Planificaci%C3%B3n/evidencias/evidencia-03-sprint-1.png) | Cabecera del primer sprint. |
| Release | ![Release](../02%20Planificaci%C3%B3n/evidencias/evidencia-05-release.png) | La evidencia nombra `v1.0.0-MVP` y es una fotografía de la configuración de entonces, con la fecha anterior (13/12/2026). El Acta y el cronograma V_1_0_7 ya registran el cierre vigente: **04/12/2026** (Jira, Sprint 6). |

**Análisis de flujo y cuellos de botella identificados:** El tablero de cuatro columnas cumple el diseño de la consigna de planificación. Cuellos ya documentados: (1) arranque tardío y trabajo en bloque al final del Sprint 1 (no se partió ENB-003 en subtareas visibles); (2) acciones de retrospectiva que «se caen» si no entran al sprint con SP (CodeQL/Staging en S2); (3) en noviembre, la prueba e2e y el despliegue a producción se volvieron el cuello más que el desarrollo de historias; (4) el 02/12–03/12, la pestaña de Auditoría en blanco en producción, ya corregida. Además, los cierres masivos de ítems (Sprint 2 y Sprint 6) muestran que parte del flujo se registró en Jira al final y no día a día. El tablero Kanban del Sprint 6, ya cerrado, ya no se muestra; en su lugar, la vista de lista del 03/12/2026 confirma que los 8 ítems del sprint están en Finalizada, sin trabajo en curso ni en revisión.

## 4. Mood Chart (Estado de Ánimo del Equipo)

Valores estimados por el equipo a partir del feedback cualitativo de cada sprint (reconstrucción, no una encuesta registrada en el momento). Escala de 1 a 5.

Integrantes y roles: [presupuesto V_1_0_4](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_4.md) y README.

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint 4 | Sprint 5 | Sprint 6 / cierre |
|---|---:|---:|---:|---:|---:|---:|
| Carhuapoma Fano, Eilene Elizabeth — PM / Líder | 3 | 3 | 4 | 4 | 4 | 3 |
| Cruz Salazar, Jorge Luiz — Arquitecto / Integrador | 3 | 2 | 3 | 4 | 4 | 3 |
| Estrada Flores, Axel Sebastian — Full-Stack / QA | 3 | 3 | 4 | 4 | 4 | 3 |
| Huaman Baldeon, Katheryn Elena — Frontend / UI-UX | 3 | 3 | 4 | 4 | 4 | 3 |
| Leon Taza, Brayan Angel — BD / Junior Developer | 3 | 2 | 3 | 4 | 4 | 3 |
| **Promedio del equipo** | **3.0** | **2.6** | **3.6** | **4.0** | **4.0** | **3.0** |

![Gráfico de línea del promedio de ánimo del equipo por sprint](./imagenes/mood-chart-promedio-equipo.png)

*Fuente: valores estimados por el equipo, escala 1–5. El gráfico muestra solo el promedio.*

La plantilla de la consigna muestra columnas hasta «Sprint Final»; se añadieron S4 y S5 porque el proyecto tiene seis sprints.

**Interpretación del clima laboral:** En los dos primeros sprints el equipo experimentó mayor dificultad debido a la curva de aprendizaje de Jira y a la carga de documentación y planeación del sistema, lo que se refleja en puntuaciones más bajas. A partir del Sprint 3 se observa una recuperación del estado de ánimo. En el Sprint 6 / cierre se registra un descenso moderado asociado al estrés por la entrega del producto en la fecha objetivo.

## 5. Tableros de Retrospectiva

Retrospectivas de sprint versionadas en Markdown:

- [Sprint 1](../03%20Implementaci%C3%B3n/Sprint%201/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 2](../03%20Implementaci%C3%B3n/Sprint%202/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 3](../03%20Implementaci%C3%B3n/Sprint%203/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 4](../03%20Implementaci%C3%B3n/Sprint%204/02%20Retrospectiva%20del%20Sprint%20V_1_0_1.md)

El Sprint 5 no tiene retrospectiva en su carpeta (solo mediciones de rendimiento y WCAG del modo conductor). No hay un acta aparte del Sprint 6 en `docs/03 Implementación`; el cierre del proyecto se recoge en la retrospectiva de cierre.

**Retrospectiva de cierre (04/12/2026):**

![Tablero de la retrospectiva de cierre del proyecto, 04/12/2026](./imagenes/retrospectiva-cierre-04-12-2026.png)

*Fuente: tablero de la retrospectiva de cierre del proyecto, 04/12/2026. El tablero se organiza en Mantener, Mejorar, Lecciones y Acciones.*

- **Lo que funcionó bien:** el equipo se mantuvo comprometido hasta el final y logró sacar el producto a producción; a pesar de los momentos difíciles se cumplió la fecha de cierre; cuando la presión aumentó, el equipo respondió y avanzó bastante en poco tiempo; hubo disposición para apoyarse mutuamente cuando el trabajo se acumuló.
- **Oportunidades de mejora:** al inicio (Sprints 1 y 2) costó adaptarse a Jira y a la documentación, lo que generó retrasos y frustración; el trabajo se acumuló hacia el final y, casi en los últimos días, se avanzó a un ritmo mucho más alto por falta de tiempo, con bastante estrés; en el último sprint se sintió una carga pesada y presión por entregar a tiempo; algunas acciones de las retrospectivas no se retomaron con constancia; faltó un mejor balance en la distribución del trabajo entre sprints para evitar la acumulación final.
- **Acciones:** distribuir mejor el trabajo a lo largo de los sprints; revisar con más frecuencia si el avance real va acorde al tiempo restante; incluir en cada retrospectiva un momento para hablar de cómo se siente el equipo y de la carga; dejar un margen de tiempo antes de la fecha de entrega; mejorar el seguimiento de las acciones de las retrospectivas.

Las conclusiones completas, con las lecciones del tablero y su relación con el Mood Chart, están en el [reporte 07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_5.md).

**Fuentes:** evidencias Jira de planificación, lectura de Jira del 03/12/2026 (gráfica de trabajo pendiente, gráfica de trabajo hecho, informe de velocidad, backlog del tablero ECO y vista de lista del Sprint 6; solo lectura), retrospectivas S1–S4, tablero de la retrospectiva de cierre del 04/12/2026, cronograma V_1_0_7, impedimentos S1, valores estimados del Mood Chart aportados por el equipo, fecha objetivo de cierre en Jira para el Sprint 6 (04/12/2026).

## Historial de control de cambios

| Versión | Fecha | Autor | Descripción |
|---|---|---|---|
| 1.0.2 | 03/12/2026 | Equipo EcoLogística Lima | Se incorporan las capturas de Jira con su análisis: gráfica de trabajo pendiente (burndown) y gráfica de trabajo hecho (burnup) del Sprint 6, informe de velocidad de los sprints 1 a 6 y backlog con ECO-42 y ECO-43. Se explica la diferencia entre el 92 % de valor ganado y el 97 % en story points, y entre 156 y 164 SP. |
| 1.0.3 | 03/12/2026 | Equipo EcoLogística Lima | Se incorpora la vista de lista del Sprint 6 al 03/12/2026 (8 de 8 ítems en Finalizada) en lugar del tablero Kanban, que ya no muestra el sprint cerrado, y se explica que la columna Resolución aparece «Sin resolver» por el flujo de Jira, no por un error del trabajo. |
| 1.0.4 | 03/12/2026 | Equipo EcoLogística Lima | Se retira la frase que decía que el documento de planificación no se re-versionó: el Acta, el cronograma y los artefactos de Jira ya están actualizados. Se enlazan las fechas reales de los sprints en Jira y el detalle de los ítems añadidos (164 SP). Los siete epics figuran en Finalizada según la consulta de Jira del 03/12. |
| 1.0.5 | 03/12/2026 | Equipo EcoLogística Lima | Se incorpora el Mood Chart con valores estimados por el equipo (escala 1–5; reconstrucción a partir del feedback cualitativo, no una encuesta registrada en el momento), el promedio por sprint y un gráfico de línea. Se añade el tablero de la retrospectiva de cierre del 04/12/2026, con resumen en las tres columnas de la plantilla. |
