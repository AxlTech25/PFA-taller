[← Volver al README Principal](../../README.md)

| 01 Estado | 02 Variación | 03 EVM | 04 Tableros | 05 Radiadores | 06 Reporte final | 07 Lecciones |
|---|---|---|---|---|---|---|
| [01](./01%20Reporte%20de%20Estado%20V_1_0_7.md) | [02](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) | [03](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md) | [04](./04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_9.md) | [05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) | [06](./06%20Reporte%20Final%20del%20Proyecto%20V_1_0_8.md) | [07](./07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_5.md) |

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 06. Reporte Final del Proyecto (Final Project Report)

- **Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  |  **Fecha de cierre:** la fecha objetivo vigente es el **04/12/2026** (registrada en Jira para el Sprint 6; el Acta V_1_0_8 ya registra esa fecha; antes el Hito 4 era el 13/12/2026). Este informe se corta el 03/12/2026, America/Lima, y no anticipa esa reunión  |  **Versión:** 1.0.8

> Este es un **reporte final anticipado al cierre**, alineado al [Acta de constitución V_1_0_7](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_8.md) y a la fecha objetivo vigente (04/12/2026). Las cifras de operación (pedidos de demostración, rutas, kilogramos de CO₂, soles de combustible) son **simuladas**: corresponden al conjunto de prueba 02/11/2026–27/11/2026 cargado en el entorno de demostración, no a tráfico real de DistriRápido. El polígono de Centro Histórico en producción es **SIMULADO – no oficial, aproximado**; no se presenta como límite oficial. El costo real y el valor ganado se incorporan según información del equipo (sin comprobantes en el repositorio). El valor planificado al corte se toma como el 100 % del BAC (S/ 13,000), según el cronograma del equipo.

## 1. Descripción General del Proyecto

EcoLogística Lima es el Proyecto Final de Carrera del curso Taller de Proyectos 2 (Universidad Continental). El producto es una plataforma web de optimización de rutas de reparto urbano para DistriRápido S.A.C. en Lima Este (San Juan de Lurigancho, Ate, El Agustino y Santa Anita). La gestión es **híbrida**: hitos y presupuesto predictivos del Acta, y ejecución en seis sprints de dos semanas. La línea base anterior (Acta y cronograma) cubría 02/09/2026 – 10/12/2026 más tres días de cierre (11/12–13/12/2026). La fecha objetivo de cierre/entrega **vigente** es el **04/12/2026**, registrada en Jira para el Sprint 6; el Acta (V_1_0_7) y el cronograma (V_1_0_6) ya la incorporan junto con las fechas reales de cada sprint en Jira, y su historial conserva las fechas anteriores.

El producto mínimo en producción (desde el 20/11/2026) cubre el acceso según el rol de cada usuario, la flota (incluido el tipo de combustible), los conductores, los pedidos (alta, edición y cancelación de un pedido pendiente), las preferencias del cliente, la optimización de rutas, el mapa con zonas de demostración, la capa opcional de catastro INEI oficial y la zona de Centro Histórico **SIMULADA** (restricción de diésel), la re-optimización de rutas activas, el modo conductor (entrega o fallo, bandeja de avisos y copia local mínima para usar sin conexión), la consulta de la bitácora de auditoría (solo lectura), el tablero, el PDF de sostenibilidad y el plan de compensación (incluido el horizonte anual y el ejercicio de GNV). Sitio: [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app). Servicio: [https://api-production-b8dfa3c0.up.railway.app](https://api-production-b8dfa3c0.up.railway.app). Repositorio: [AxlTech25/PFA-taller](https://github.com/AxlTech25/PFA-taller).

Equipo (5 personas): Carhuapoma Fano, Eilene Elizabeth (PM); Cruz Salazar, Jorge Luiz (arquitecto); Estrada Flores, Axel Sebastian (full-stack / QA); Huaman Baldeon, Katheryn Elena (frontend / UI-UX); Leon Taza, Brayan Angel (base de datos).

## 2. Resumen de Desempeño

### 2.1 Alcance (Predictivo y Adaptativo)

- **Objetivos y criterios de éxito:** El Acta fija el producto mínimo en los requisitos acordados, con hitos 1–4 y un presupuesto de S/ 13,000. El enfoque adaptativo descompuso ese alcance en 156 SP (26 por sprint; en Jira, al 03/12, el proyecto estima 164 SP y 159 están en Finalizada, un 97 %, o 100 % sin el duplicado ECO-38) y una definición de hecho de calidad (pruebas automáticas, cobertura mínima 80 %, accesibilidad, seguridad y un entorno de producción).
- **Evidencia de cumplimiento:** El software comprometido para los sprints 1 a 6 está en producción (puesta en marcha el 20/11/2026, con incrementos posteriores hasta el 03/12). El 02/12 se cargó el recorte oficial INEI de los cuatro distritos y un polígono de Centro Histórico **SIMULADO – no oficial, aproximado**. La demostración puede recorrer flota, pedidos, rutas (con la restricción diésel y la zona SIMULADA), tablero, PDF, compensación, modo conductor (avisos y uso mínimo sin conexión), auditoría y catastro con datos de demostración. El detalle de lo que sigue abierto está en el [reporte de estado](./01%20Reporte%20de%20Estado%20V_1_0_7.md).
- **Variaciones, causas y su impacto:** Se añadieron en producción, sin un cambio formal al Acta, el rol de cliente, el catastro INEI, la edición y cancelación autónoma de pedidos pendientes, los indicadores anuales de compensación y GNV, la restricción diésel (zona SIMULADA), los avisos en la aplicación, la consulta de auditoría y el uso mínimo sin conexión. Quedan **parciales** el tráfico en vivo real y el correo al conductor (véase §2.2). El impacto es positivo para la demostración (más flujos enseñables) y exige honestidad sobre lo que no está: no se debe presentar el factor de hora punta como tráfico en vivo de un proveedor, ni la zona SIMULADA como límite oficial, ni los kilogramos de CO₂ de la demostración como operación real.

### 2.2 Calidad

- **Requisitos y criterios de aceptación:** Motor en no más de 45 s (150 pedidos y 15 vehículos) y re-optimización en menos de 30 s; prácticas de seguridad y de accesibilidad acordadas; control de calidad y pruebas automáticas; Lighthouse con CLS de no más de 0.02 en el flujo presupuestado; umbral SUS de referencia 68. Detalle en el [reporte de variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) §3.
- **Resultados de verificación y validación:** Con fuente: control de calidad del Sprint 3 (cobertura 97.6 % en esa medición); informes de seguridad y de accesibilidad; pruebas automáticas documentadas en el Sprint 4; cambios de finales de noviembre y del 02/12 y 03/12 verificados al incorporarse; SUS del 20/11 con media oficial 68.33 (grado C, nueve estudiantes, salvedades en el acta). Informe Green IT: umbrales de escritorio cumplidos en la medición de cierre; FCP móvil simulado 1,352 s no cumplió 1,0 s.
- **Requisitos eximidos o variaciones (declaración honesta, no un cierre implícito):**
  - Tráfico en tiempo real: **Pendiente de credencial de proveedor**, alcance parcial. El sistema deja una interfaz y el factor de hora punta como respaldo; sin credencial no se inventan datos de tráfico.
  - Restricción de diésel en el Centro Histórico: **implementada**. El polígono en producción es **SIMULADO – no oficial, aproximado**; no se presenta como límite oficial. El optimizador respeta la zona para vehículos diésel.
  - Avisos en la aplicación al conductor (leído o no leído): **implementados**. Correo al conductor (canal externo): **Pendiente de credencial**, alcance parcial; el envío queda desactivado si no hay credenciales.
  - Consulta de la bitácora de auditoría (listado filtrable, solo lectura): **implementada**. La pestaña en blanco en producción ya fue corregida.
  - Uso mínimo sin conexión (copia local de la jornada del conductor): **implementado**.
  - Ensayo de carga extrema y disponibilidad 99,5 % medida: **no evidenciados** en un ensayo de cierre.
  - Cifrado en reposo: **no se afirma** como cumplido en este reporte (no hay un acta de cifrado en reposo citada aquí).

### 2.3 Cronograma

| Hito / Entrega | Enfoque | Fecha planificada | Fecha real | Variación / Impacto |
|---|---|---|---|---|
| Hito 1 — Inicio formal (Acta, Sprint 1) | Predictivo | 02/09/2026 | 02/09/2026 (arranque formal). Cierre del trabajo del Sprint 1: 30/09/2026 | El primer incremento llegó +15 días. Comprimió el Sprint 2. |
| Hito 2 — Identidad, flota, conductores y pedidos base | Predictivo + adaptativo | 29/09/2026 | Cierre del trabajo: 01/10/2026 | +2 días. Ritmo recuperado respecto del Sprint 1. |
| Reajuste de calendario | Predictivo | — | 16/10/2026 | Los sprints 3 al cierre se recorrieron 16 días. Hito 3 = 12/11; Hito 4 = 13/12 en ese momento (hoy 04/12). |
| Sprint 3 en el producto | Adaptativo | 16/10–29/10/2026 | 17/10/2026 | Dentro de ventana. |
| Hito 3 — Motor, mapa y tablero integrados | Predictivo + adaptativo | 12/11/2026 | Trabajo del Sprint 4: 18/10/2026. Producción: 20/11/2026 | Desarrollo adelantado; producción +8 días frente a la fecha del hito. |
| Sprints 5 y 6 (historias de producto) | Adaptativo | 13/11–04/12/2026 (cronograma V_1_0_7 vigente; antes hasta el 10/12) | En producción al 03/12/2026. Según Jira, el Sprint 5 se cerró el 28/11 y el Sprint 6 el 03/12 a las 16:44 | Sprint 5: +2 días frente al 26/11. Sprint 6: unas 16 horas antes del fin planificado en Jira (04/12, 09:18). La tabla de seguimiento real del cronograma ya incluye estos datos. |
| Cierre / entrega final | Predictivo | Línea base anterior: 13/12/2026. Fecha vigente: **04/12/2026** (Acta y cronograma actualizados; Jira, Sprint 6) | Aún no llega el 04/12/2026 | La fecha objetivo se adelantó 9 días respecto de la línea base anterior. Al corte resta un día. |

### 2.4 Costo

- **Presupuesto aprobado (y rango de tolerancia):** S/ 13,000 (línea base de ejecución). Tolerancia del Acta: variación acumulada de no más del 10 % por categoría de gasto; meta de un índice de desempeño de costos (CPI) de al menos 0.9. Reserva de contingencia: S/ 1,500, uso solo con autorización del PM. Subtotal sin reserva: S/ 11,500.
- **Costo del proyecto al corte:** **S/ 10,880.00**, según información del equipo (sin comprobantes en el repositorio). Desglose: recursos humanos S/ 10,000.00; hardware y software S/ 440.00 (dominio S/ 200 + herramienta de IA Cursor S/ 240); servicios en la nube ≈ S/ 440.00 (Railway ≈ S/ 200, cifra aproximada, + Vercel S/ 240); reserva usada S/ 0.00 de S/ 1,500. El costo de recursos humanos (S/ 10,000) es un **costo asignado (devengado), no desembolsado a la fecha de corte**. Es la compensación académica asignada al PFA; los pagos a los desarrolladores no se han hecho. El valor ganado mide costo asignado, no flujo de caja. No se usa como «costo del proyecto» el combustible ni el mantenimiento del reporte de demostración 02/11–27/11: son costos **simulados** de la operación de prueba.
- **Valor ganado, índices y variación:** El equipo informa un 92 % de avance al 03/12, de modo que el valor ganado es S/ 11,960.00, y un 75 % al 26/11 (EV = S/ 9,750.00). El PV y el AC al 26/11 son **estimados** (PV = S/ 11,960, 85 de 92 días ≈ 92 % del BAC; AC = S/ 10,119 (S/ 9,239 de recursos humanos asignados de forma lineal por días, 85 de 92; más S/ 640 de dominio, Vercel y Railway pagados juntos el 30/10; más S/ 240 de Cursor, pagado mes a mes de septiembre a noviembre)), no una medición: SV = − S/ 2,210, CV = − S/ 369, SPI ≈ 0.82 y CPI ≈ 0.96. En la última semana el equipo trabajó más, y el SPI pasó de 0.82 a 0.92 y el CPI de 0.96 a 1.10. La variación de costo al 03/12 es CV = 11,960 − 10,880 = **+ S/ 1,080.00**. El CPI = 11,960 / 10,880 ≈ **1.10** (1.0993), por encima de 0.9, así que el objetivo del Acta se **cumple**. El porcentaje planificado al 03/12 es **100 %** (PV = S/ 13,000, según el cronograma del equipo: a la fecha de corte todo lo planificado debería estar hecho; el tráfico en vivo y el correo al conductor, Pendiente de credencial, no reducen el PV). El porcentaje del presupuesto asignado es 10,880 / 13,000 = **83.69 %**. SV = 11,960 − 13,000 = **− S/ 1,040.00**. SPI = 11,960 / 13,000 = **0.92**. Frente al BAC la diferencia de costo es S/ 2,120; frente al subtotal sin reserva, S/ 620. Por categoría, recursos humanos quedó en el monto presupuestado (asignado, no desembolsado); hardware y software gastó S/ 560 menos; la nube gastó ≈ S/ 60 menos. La estimación a la conclusión con la fórmula 1 (EAC = BAC / CPI) es **S/ 11,826** (13,000 × 10,880 / 11,960, redondeado al sol), bajo la hipótesis de que el desempeño de costo actual se mantiene. Las fórmulas 2 y 3, ya calculables, dan S/ 12,854 y S/ 11,908; no se promedian. Esta lectura es de costo asignado, no de caja. Detalle en el [reporte de valor ganado](./03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_7.md) y en el [reporte de variación](./02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) §2. El BAC no se ha reabierto.

## 3. Resumen de Riesgos, Incidentes e Impedimentos

| ID / Descripción | Tipo | Impacto real | Respuesta aplicada |
|---|---|---|---|
| Puerto de base de datos ocupado en el equipo local | Impedimento | Bloqueo local del Sprint 1 | Resuelto (30/09): el servicio de mapas se atendió en el puerto 5433. |
| Saltos de línea incompatibles en el arranque del servicio | Impedimento | El entorno local no arrancaba en Windows | Resuelto (30/09), con un acuerdo de formato de archivos. |
| Sprint 1 +15 días | Impedimento / cronograma | Compresión del Sprint 2 | Aceptado (30/09); se cuidó el arranque en los sprints siguientes. |
| Entorno de producción y revisión automática de código pendientes de la definición de hecho | Impedimento | Calidad percibida y Hito 3 incompleto en la nube hasta noviembre | El cronograma V_1_0_7 y el README lo dan por **cerrado el 20/11/2026**. El registro antiguo del Sprint 1 no se volvió a versionar. |
| Backlog de Jira incompleto en el Sprint 1 | Impedimento | Trazabilidad débil al inicio | Resuelto (29/09). |
| Contraseña de demostración vacía | Impedimento | Falsa falla de acceso en la demostración | Resuelto (30/09), documentado en el README. |
| Incidentes de pruebas automáticas en noviembre (preferencias y re-optimización) | Incidente | Pruebas en rojo | Corregidos el 29/11. |
| Incidente de despliegue: el servicio no se actualizaba tras un cambio solo de interfaz | Incidente | Servicio de producción desfasado respecto del sitio | Corregido el 29/11. |
| Pestaña de Auditoría en blanco en producción | Incidente | La consulta de auditoría no se veía en el sitio desplegado | Corregida el 03/12. |
| Riesgos de algoritmo y de nube (registro de riesgos V_1_0_6) | Riesgo | Reserva dimensionada a S/ 1,500 | Mitigación: motor en el servidor, pruebas automáticas y producción el 20/11. Uso efectivo de la reserva: **S/ 0.00**. |
| Fecha objetivo de cierre adelantada al 04/12 y SPI de 0.92 | Riesgo | Al corte queda un día; el valor ganado (92 %) está por debajo del valor planificado (100 % del BAC) | Respuesta: esta carpeta de cierre documenta PV, EV, AC, SV, SPI, CV, CPI y la EAC de la fórmula BAC / CPI. El tráfico en vivo y el correo al conductor siguen **Pendiente de credencial** y no reducen el PV. |

## 4. Satisfacción, Transición y Cierre

- **Satisfacción de los interesados:** Evidencia cuantitativa disponible: SUS del 20/11/2026, media oficial **68.33**, grado C, cinco de nueve participantes en o sobre 68, muestra de estudiantes en el sitio público, con salvedades de aquiescencia ([04 Usabilidad V_1_0_1](../03%20Implementaci%C3%B3n/Sprint%204/04%20Usabilidad%20V_1_0_1.md)). No hay una encuesta o acta de satisfacción de DistriRápido, del docente o de perfiles de operación o gerencia. No se afirma un porcentaje de satisfacción de patrocinio sin esa fuente.
- **Satisfacción y reconocimiento del equipo:** El Mood Chart del [radiador 05](./05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) reúne valores estimados por el equipo (escala 1–5) a partir del feedback cualitativo de cada sprint, no una encuesta registrada en el momento. El promedio del equipo es 3.0, 2.6, 3.6, 4.0, 4.0 y 3.0 del Sprint 1 al Sprint 6 / cierre. Las retrospectivas de los sprints 1 a 4 no registran un conflicto de clima; sí registran carga de calendario. El reconocimiento formal de cierre lo define el equipo en su reunión de cierre.
- **Transición operativa y cierre administrativo:** El sistema ya opera en un entorno de producción académico, con usuarios de demostración y datos de prueba, el catastro oficial de cuatro distritos y una zona de Centro Histórico marcada como SIMULADA. Los costos reales, el valor ganado y el valor planificado al corte (este último igual al 100 % del BAC, según el cronograma del equipo) quedan registrados en esta carpeta. Fuente del AC y del avance: información del equipo (sin comprobantes en el repositorio). No se declara el proyecto «cerrado administrativamente» en esta fecha de corte.

**Fuentes:** Acta V_1_0_8, presupuesto V_1_0_4, cronograma V_1_0_7, registro de riesgos V_1_0_6, impedimentos del Sprint 1, README (producción), acta SUS, conjunto de demostración 02/11–27/11 (simulados), importación de catastro del 02/12/2026, información del equipo sobre costos y avance (sin comprobantes en el repositorio), cronograma del equipo para el PV al 100 % del BAC al corte, Mood Chart del radiador 05 (valores estimados por el equipo), fecha objetivo de cierre en Jira para el Sprint 6 (04/12/2026).

## Historial de control de cambios

| Versión | Fecha | Autor | Descripción |
|---|---|---|---|
| 1.0.5 | 03/12/2026 | Equipo EcoLogística Lima | Se incorporan los valores **estimados** del acumulado al 26/11/2026 (PV, AC, SV, CV, SPI y CPI) y se conserva el EV de esa fecha como dato del equipo. |
| 1.0.6 | 03/12/2026 | Equipo EcoLogística Lima | El AC estimado al 26/11 pasa de S/ 10,010 a **S/ 10,119**, calculado con los supuestos del equipo: recursos humanos asignados de forma lineal por días (85 de 92 días), S/ 640 de dominio, Vercel y Railway pagados juntos el 30/10/2026 y S/ 240 de Cursor (S/ 80 por mes, de septiembre a noviembre). Se recalculan CV (− S/ 369) y CPI (≈ 0.96) al 26/11. |
| 1.0.7 | 03/12/2026 | Equipo EcoLogística Lima | Acta y cronograma actualizados con el cierre vigente del 04/12/2026 y con las fechas reales de Jira; se retiran las frases que decían que no se modificaban. Se añade el avance en story points de Jira (159 de 164) y el cierre real de los Sprints 5 y 6 en la tabla del cronograma. |
| 1.0.8 | 03/12/2026 | Equipo EcoLogística Lima | Se cita el Mood Chart del radiador 05 (valores estimados por el equipo; promedio 3.0, 2.6, 3.6, 4.0, 4.0 y 3.0) en la satisfacción del equipo. |
