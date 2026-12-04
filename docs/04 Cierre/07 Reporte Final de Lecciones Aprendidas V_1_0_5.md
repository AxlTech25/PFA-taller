[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_7.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_9.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_8.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_5.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 07. Reporte Final de Lecciones Aprendidas (Final Lessons Learned Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Fecha de reunión de cierre:** **04/12/2026** (tablero de la retrospectiva de cierre; el Acta ya registra esa fecha como Hito 4; antes el Hito 4 era el 13/12/2026)  |  **Versión:** 1.0.5
- **Fecha de corte de esta consolidación:** 03/12/2026 (America/Lima)

> La matriz de la sección 1 consolida lo ya escrito en las retrospectivas de Sprints 1–4, en los registros de impedimentos, en los radiadores de Jira del 03/12/2026 y en el historial de `main`. La sección 2 recoge las conclusiones de la retrospectiva de cierre del **04/12/2026**. No se inventan métricas de costo o velocidad. El Mood Chart se documenta en el radiador 05 con valores estimados por el equipo (reconstrucción a partir del feedback cualitativo, no una encuesta registrada en el momento).

Fuentes de retrospectiva:

- [Sprint 1](../03%20Implementaci%C3%B3n/Sprint%201/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) (02/10/2026)
- [Sprint 2](../03%20Implementaci%C3%B3n/Sprint%202/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 3](../03%20Implementaci%C3%B3n/Sprint%203/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md)
- [Sprint 4](../03%20Implementaci%C3%B3n/Sprint%204/02%20Retrospectiva%20del%20Sprint%20V_1_0_1.md) (acciones fechadas dentro del Sprint 5)
- Retrospectiva de cierre (04/12/2026): tablero en el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) y conclusiones en la sección 2.

No hay una retrospectiva versionada del Sprint 5 ni un acta aparte del Sprint 6 en `docs/03 Implementación`; el cierre del proyecto se recoge en la retrospectiva de cierre del 04/12/2026.

## 1. Matriz Consolidada de Aprendizajes

| Categoría de gestión | Prácticas efectivas (qué mantener) | Oportunidades de mejora (qué evitar/ajustar) | Recomendación para futuros equipos |
|---|---|---|---|
| Desempeño del equipo (dinámica ágil y general) | Equipo estable de cinco roles desde el Acta. CI desde el Sprint 1 como lenguaje común. Acciones de retrospectiva con dueño (A1–A6 en S1; plan de S4 con criterio de «hecho»). | El Sprint 1 se trabajó en un bloque al final, sin Daily con inspección de avance. En S2 no se revisó el plan de acción de S1 al planning, y varias acciones se cayeron. | Timebox de arranque el día 1 de cada sprint. Toda acción de retrospectiva entra al backlog del sprint siguiente con SP o no se considera comprometida. Reservar una retrospectiva también en S5 y S6, no solo al inicio. |
| Evolución y control del alcance (predictivo vs. adaptativo) | El Acta congeló el MVP (RF/RNF) y el backlog se partió en 26 SP por sprint. Las historias Could (US-009, US-016, US-017) se planearon al Sprint 6 para no romper el tope, y aun así se entregaron. Con los cambios del 02/12 se cerraron pendientes de producto (diésel con zona SIMULADA, avisos in-app, UI de auditoría, offline mínimo) sin inventar tráfico en vivo ni correo SMTP. | Se añadieron en producción (CLIENTE, catastro, edición de pedidos, indicadores anuales, restricción diésel, avisos, auditoría, offline) **sin** un change request versionado en el Acta. El seguimiento real del cronograma no se actualizó tras S5–S6 hasta el 03/12/2026, cuando se incorporaron las fechas reales de Jira. | Toda adición que llegue a producción lleva una línea en el historial del Acta o del cronograma (nueva versión). Separar con claridad el alcance Must de lo que se demuestra «además», y marcar como SIMULADO todo dato de demo que no sea oficial. |
| Desempeño e integración del cronograma híbrido | El rebaseline del 16/10/2026 (Hito 4 documental = 13/12/2026) evitó fingir que el calendario original seguía vigente. S3 y S4 cerraron en código dentro o antes de su ventana. Este corte documenta la fecha objetivo vigente (**04/12/2026**, Jira, Sprint 6) solo en `docs/04 Cierre`. | S1 +15 días (IMP-03) comprimió S2. El Hito 3 midió integración, pero la producción llegó el 20/11 (+8 días). Un hito predictivo sin ambiente en la nube se da por cerrado demasiado pronto. Adelantar la fecha de cierre (13/12 → 04/12, 9 días) comprime el tiempo para cerrar documentos y validar con usuarios. En Jira, los sprints 1 y 3 se cerraron 9 días después de su fin planificado y el Sprint 2 se abrió y se cerró casi al mismo tiempo: las fechas de la herramienta no siempre reflejan cuándo se hizo el trabajo. | Definir para cada hito el criterio «en código» vs. «en el ambiente acordado». Toda nueva fecha objetivo de entrega se registra de forma explícita (Jira y, si aplica, una versión del cronograma). Si el software llega antes, adelantar la validación con usuarios y la documentación, y no abrir alcance nuevo en los últimos días. Cerrar cada sprint en Jira en su fecha. |
| Gestión del presupuesto y costos | Línea base académica clara: S/ 13,000, con reserva de S/ 1,500 y techo de referencia S/ 500,000 separado. El monto de recursos humanos se acordó por integrante, no se improvisó una tarifa de mercado. | El Acta pidió un seguimiento quincenal del desempeño de costos y, durante la ejecución, no quedó un libro de costos en los documentos. Los soles del tablero de demostración no son costo del proyecto. Al corte del 03/12 se incorporaron el costo asignado (AC = S/ 10,880), el valor ganado (S/ 11,960; al 26/11, S/ 9,750) y el valor planificado (S/ 13,000) en el [reporte de valor ganado](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md), según información del equipo (sin comprobantes en el repositorio); la reserva no se usó. Los S/ 10,000 de recursos humanos son un costo asignado (devengado), no desembolsado a la fecha de corte; el valor ganado mide costo asignado, no flujo de caja. | Desde el Sprint 1, llevar un registro mínimo del costo real (horas o comprobantes de nube) y una curva de valor planificado, aunque sea académica. Distinguir con claridad el costo asignado del desembolso de caja. Nunca usar costos simulados de la operación como ejecutado del proyecto. |
| Técnicas de estimación (velocidad, duración, recursos) | Fibonacci y tope de 26 SP por sprint, con partición de ítems grandes (13 → 8+5). US recortables identificadas por si faltaba capacidad. | La estimación del Sprint 1 no resistió la carga académica concurrente. El informe de velocidad de Jira da un promedio de **26.5 SP** completados por sprint, casi igual al compromiso de 26 SP (véase el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) y el [tablero 04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_9.md)). Es una velocidad **administrativa**: los sprints 4 y 6 muestran «confirmado 0» porque sus ítems se asignaron después de iniciar el sprint, y el Sprint 2 se cargó tarde, con 29 SP. Por eso sirve para ver el ritmo global, no para calibrar la planificación de cada sprint. | Asignar los ítems al sprint **antes** de iniciarlo (así «confirmado» es real), cerrar el sprint en su fecha y medir la velocidad con los SP aceptados para usarla en el planning siguiente. No estimar ambientes de nube como «documentar»: estimar el deploy como historia. |
| Procesos de aseguramiento de calidad | Quality Gate, OWASP, WCAG 2.2 AA y, más adelante, Playwright, Lighthouse y CodeQL en el pipeline. Se corrigió en S3 la forma de generar y leer coberturas **antes** de SonarQube. El audit de npm se llevó a cero en S4. Los incidentes de pruebas de extremo a extremo, de despliegue y de la pestaña de Auditoría en blanco se resolvieron en `main` sin relajar umbrales. | El primer análisis de calidad de S3 salió incompleto por los reportes de cobertura. En S4, Railway, Playwright y SUS figuraban como no hechos en la retrospectiva del 20/11 y se cerraron ese mismo día o justo después: el acta quedó desfasada en horas. El SUS (68.33) se hizo solo con estudiantes y con aquiescencia en ítems pares. | Generar coberturas y Lighthouse en el mismo flujo de CI, no como un informe posterior. Hacer una prueba de usabilidad con roles de operación, no solo una pasada SUS de estudiantes. Re-versionar el acta de retrospectiva si las acciones se cierran el mismo día. Incluir en el proxy de producción (Vercel) toda ruta de API nueva que coincida con una ruta del SPA. |
| Involucramiento de interesados (stakeholders) | El README y la producción pública permiten mostrar el producto al docente y a DistriRápido sin un ambiente local. El SUS del 20/11 dejó una cifra y un acta, no solo una impresión. | No hay encuesta de satisfacción del patrocinador ni de perfiles Gerente/Operador. El Mood Chart se reconstruyó a posteriori (promedio 2.6 en el Sprint 2 y 3.0 en el Sprint 6 / cierre), no con una encuesta registrada en el momento. El backlog incompleto del S1 (IMP-05) restó visibilidad temprana a los interesados del curso. | Planear una demo corta al final de cada sprint, no solo en el cierre. Incluir al menos un perfil operativo en usabilidad. En siguientes proyectos, registrar el pulso de ánimo en cada sprint, no solo reconstruirlo al cierre ([radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md)). Declarar en la demo lo que es SIMULADO y lo que está Pendiente de credencial (tráfico en vivo, SMTP). |
| Gestión de riesgos, incidentes e impedimentos | Impedimentos numerados (IMP-01 a IMP-06) con dueño, fecha y estado. Riesgos del registro V_1_0_4 alimentaron la reserva (13 % del subtotal). Incidentes de noviembre y de Auditoría en producción se resolvieron con cambios revisados en `main`, no con soluciones temporales en silencio. | IMP-04 se mantuvo «en curso» en el registro del Sprint 1 después de haberse cerrado en producción. El riesgo de cierre (documentos de cierre y métricas de valor ganado) se visibiliza tarde, cuando el software ya está listo, y se comprime al adelantar la fecha objetivo al 04/12. | Un único registro de impedimentos vivo (no solo por carpeta de sprint) y una revisión en cada planning. Tratar el paquete de cierre (documentos y métricas de valor ganado) como riesgo de calendario con dueño desde el Sprint 5, no desde los últimos días. |

## 2. Conclusiones de la Retrospectiva de Cierre

El equipo realizó la retrospectiva de cierre el **04/12/2026**. El tablero (Mantener, Mejorar, Lecciones y Acciones) está también en el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md):

![Tablero de la retrospectiva de cierre del proyecto, 04/12/2026](./imagenes/retrospectiva-cierre-04-12-2026.png)

*Fuente: tablero de la retrospectiva de cierre del proyecto, 04/12/2026.*

**Conexión con el Mood Chart:** el promedio de ánimo del equipo baja a 3.0 en el Sprint 6 / cierre, después de 4.0 en los Sprints 4 y 5 (valores estimados; véase el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md)). Esa bajada coincide con lo que el tablero describe: acumulación de trabajo hacia el final, carga pesada en el último sprint y estrés por entregar en la fecha objetivo.

**Qué nos ayudó (Mantener):** el equipo se mantuvo comprometido hasta el final y logró sacar el producto a producción; a pesar de los momentos difíciles se cumplió la fecha de cierre; cuando la presión aumentó, el equipo respondió y avanzó bastante en poco tiempo; hubo disposición para apoyarse mutuamente cuando el trabajo se acumuló.

**Qué nos frenó (Mejorar):** al inicio (Sprints 1 y 2) costó adaptarse a Jira y a la documentación, lo que generó retrasos y frustración; el trabajo se acumuló hacia el final y, casi en los últimos días, se avanzó a un ritmo mucho más alto por falta de tiempo, con bastante estrés; en el último sprint se sintió una carga pesada y presión por entregar a tiempo; algunas acciones de las retrospectivas no se retomaron con constancia; faltó un mejor balance en la distribución del trabajo entre sprints para evitar la acumulación final.

**Lecciones:** dejar el trabajo para el final genera más estrés y presión de la necesaria; conviene mantener un ritmo constante durante todo el proyecto y no depender del esfuerzo final; hablar a tiempo de la carga de trabajo y del ánimo ayuda a prevenir la acumulación al cierre; aunque el equipo respondió bien bajo presión, no es la forma más saludable ni sostenible de trabajar.

**Acciones:** distribuir mejor el trabajo a lo largo de los sprints; revisar con más frecuencia si el avance real va acorde al tiempo restante; incluir en cada retrospectiva un momento para hablar de cómo se siente el equipo y de la carga; dejar un margen de tiempo antes de la fecha de entrega; mejorar el seguimiento de las acciones de las retrospectivas.

**También documentado en Jira y en las retrospectivas de los Sprints 1 a 4:**

**Qué funcionó (con evidencia):**

- **Ritmo estable:** Jira muestra un promedio de 26.5 SP completados por sprint frente a un compromiso de 26, y 159 de 164 SP en Finalizada (97 %; 100 % sin ECO-38, duplicado de ECO-39). Véase el [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md).
- **Producto en producción desde el 20/11/2026** y verificaciones automáticas en verde en el cierre.
- **Honestidad con lo que falta:** el tráfico en vivo y el correo al conductor quedaron como tickets ECO-42 y ECO-43 en el backlog, **Pendiente de credencial**, sin inventar datos.

**Qué mejorar (con evidencia):**

1. **Cargar y cerrar Jira a tiempo.** El Sprint 2 se creó y se cerró casi de inmediato (11 minutos) porque las tareas se cargaron tarde por dificultades con la herramienta, aunque el avance del sistema ya estaba hecho. Los sprints 1 y 3 se cerraron en Jira 9 días después de su fin planificado.
2. **Asignar los ítems antes de iniciar el sprint.** Los sprints 4 y 6 muestran «confirmado 0» porque sus ítems se asignaron después de iniciarlos.
3. **Evitar los cierres masivos.** Las curvas de trabajo pendiente y de trabajo hecho son escalonadas (en el Sprint 6, de 26 SP a 0 concentrado el 3/12): muestran cuándo se marcaron los ítems, no el avance diario, y no permiten detectar atrasos durante el sprint. Conviene mover cada tarjeta cuando se termina.
4. **Registrar a tiempo los cambios de fechas y de alcance.** El cierre del 04/12 y los 164 SP de Jira se incorporaron a los documentos de planificación el 03/12/2026, no en el momento del cambio.
5. **Llevar el costo real desde el inicio**, con comprobantes, para no depender de estimaciones en el cierre.

**Acciones propuestas para futuros equipos** (son recomendaciones; no son compromisos del equipo): cerrar cada sprint en Jira en su fecha, asignar los ítems antes del inicio, versionar el cronograma en cada cambio de fecha y llevar un registro de costos.

El EAC ya está calculado en el [reporte 03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md) (fórmula 1, S/ 11,826; las otras dos fórmulas dan S/ 12,854 y S/ 11,908). No hay una encuesta de satisfacción de DistriRápido, del docente o de perfiles de operación o gerencia; esa evidencia sigue sin fuente.

**Fuentes:** retrospectivas S1–S4, tablero de la retrospectiva de cierre del 04/12/2026, registro de impedimentos del Sprint 1, registro de riesgos V_1_0_6, cronograma V_1_0_7, presupuesto V_1_0_4, Acta V_1_0_8, historial de `main`, acta SUS V_1_0_1, lectura de Jira del 03/12/2026, Mood Chart del radiador 05 (valores estimados por el equipo) y fecha objetivo de cierre en Jira para el Sprint 6 (04/12/2026).

## Historial de control de cambios

Las versiones hasta la 1.0.3 no tenían una tabla de historial en este documento; el historial del repositorio conserva su detalle.

| Versión | Fecha | Autor | Descripción |
|---|---|---|---|
| 1.0.4 | 03/12/2026 | Equipo EcoLogística Lima | Se escribe la sección 2 solo con lo ya documentado (Sprint 2 cargado tarde en Jira, sprints 4 y 6 con confirmado 0, cierres masivos), dejando pendiente el taller con el equipo. Se corrige la velocidad de Jira (promedio 26.5 SP) y el EAC (ya calculado). Se quitan los números de PR y se reformulan las lecciones sobre el cierre sin darlas por pendientes. Se añade esta tabla de historial. |
| 1.0.5 | 03/12/2026 | Equipo EcoLogística Lima | Se retira la mención de que el Mood Chart no tiene datos: se cita el resultado del radiador 05 (valores estimados por el equipo). Se incorporan las conclusiones de la retrospectiva de cierre del 04/12/2026 y se las relaciona con la bajada del promedio de ánimo en el Sprint 6. |
