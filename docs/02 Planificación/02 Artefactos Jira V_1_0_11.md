[← Volver al README Principal](../../README.md)

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# 02. Artefactos Jira Software

**Nombre del Proyecto:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.  
**Fecha:** 03/12/2026  
**Versión:** 1.0.11  
**Project Manager:** Carhuapoma Fano, Eilene Elizabeth  
**Producto ALM:** Atlassian Jira Software Cloud  
**Clave de proyecto:** `ECO`  
**Tipo:** Company-managed Scrum  
**Release oficial:** `v1.0.3-MVP`

---

## 1. Propósito

Este documento es el informe de **parametrización** de Jira Software para el PFA: jerarquía de trabajo, backlog estimado, hoja de ruta, Sprints 1 a 6 con *Sprint Goal*, tablero Scrum y versión de entrega. El backlog fuente es [01 Transformando a ágil V_1_0_11.md](./01%20Transformando%20a%20%C3%A1gil%20V_1_0_11.md).

Las cinco evidencias fotográficas exigidas por la consigna se recortan **exclusivamente** al panel de Jira (sin escritorio, barra de tareas, pestañas del navegador ni espacio sobrante). Las capturas viven en [`evidencias/`](./evidencias/). Este informe deja lista la parametrización (claves, SP, Sprint Goal, columnas y release) para cargarla en el sitio Jira del equipo; las PNG recortadas se añaden tras crear el proyecto `ECO` con el guion de la sección 8.

---

## 2. Parametrización del proyecto

| Parámetro | Valor configurado |
|---|---|
| Nombre | EcoLogística Lima |
| Key | ECO |
| Plantilla | Scrum (company-managed) |
| Tablero | `ECO Board` — Scrum |
| Columnas | `To Do` → `In Progress` → `In Review / QA` → `Done` |
| Estimación | Story Points (secuencia 1, 2, 3, 5, 8, 13) |
| Sprint duration | 2 semanas |
| Working days | Lun–Sáb (carga académica) |
| Release | `v1.0.3-MVP` (fecha objetivo documental anterior 13/12/2026; el Hito 4 vigente del Acta es el 04/12/2026) |
| Idioma de issues | Español peruano |
| Componentes | Backend, Frontend, Optimizer, DB, DevOps |

### 2.1 Jerarquía del trabajo

| Tipo Jira | Uso en el PFA |
|---|---|
| **Épica (Epic)** | Módulos EP-01 a EP-07. |
| **Historia de Usuario (Story)** | US-001 a US-018. Funcionalidad de usuario final. |
| **Historia Técnica (Task / Enabler)** | ENB-001 a ENB-008. Arquitectura, datos, seguridad, rendimiento. |
| **Subtarea (Sub-task)** | Unidades ≤ 8 h (migración, test, mock UI, spike). |
| **Error (Bug)** | Incidencias de Sprint Review o QA. |

### 2.2 Flujo de trabajo del tablero

```mermaid
flowchart LR
    A["To Do"] --> B["In Progress"]
    B --> C["In Review / QA"]
    C --> D["Done"]
    C --> B
    B --> A
```

Regla de columna **Done**: solo si se cumple el [DoD global](./01%20Transformando%20a%20%C3%A1gil%20V_1_0_11.md#5-definition-of-done-dod-global-del-proyecto) (cobertura ≥ 80 %, Quality Gate, PR aprobado, Staging, OpenAPI).

---

## 3. Evidencia 1 — Roadmap del proyecto

Épicas alineadas a 6 sprints de 2 semanas. El Sprint 3 arranca el **16/10/2026**; el cierre vigente es el **04/12/2026** (antes 13/12/2026). Fechas: [05 Cronograma de sprints V_1_0_7.md](./05%20Cronograma%20de%20sprints%20V_1_0_7.md).

| Sprint Jira | Inicio | Fin |
|---|---|---|
| `ECO Sprint 1` | 02/09/2026 | 15/09/2026 |
| `ECO Sprint 2` | 16/09/2026 | 29/09/2026 |
| `ECO Sprint 3` | 16/10/2026 | 29/10/2026 |
| `ECO Sprint 4` | 30/10/2026 | 12/11/2026 |
| `ECO Sprint 5` | 13/11/2026 | 26/11/2026 |
| `ECO Sprint 6` | 28/11/2026 | 04/12/2026 |
| Cierre / Release | 04/12/2026 | 04/12/2026 |

| Épica | S1 | S2 | S3 | S4 | S5 | S6 |
|---|---|---|---|---|---|---|
| EP-01 Identidad y cumplimiento | ■ | ■ | | | | |
| EP-02 Gestión de flota | ■ | ■ | | | | |
| EP-03 Conductores y jornadas | | ■ | ■ | | | |
| EP-04 Pedidos y clientes | | ■ | ■ | | ■ | |
| EP-05 Optimización de rutas | | | ■ | ■ | | ■ |
| EP-06 Visualización geoespacial | | | | ■ | ■ | |
| EP-07 Sostenibilidad y reportes | | | | | ■ | ■ |
| Enablers de plataforma | ■ | ■ | ■ | ■ | ■ | ■ UAT |

```mermaid
gantt
    title Roadmap EcoLogística Lima — v1.0.3-MVP
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    section Sprints 1–2
    EP-01 Identidad          :epic1, 2026-09-02, 28d
    EP-02 Flota              :epic2, 2026-09-02, 28d
    ENB Plataforma / CI / BD :plat, 2026-09-02, 14d
    section Sprints 2–3
    EP-03 Conductores        :epic3, 2026-09-16, 28d
    EP-04 Pedidos            :epic4, 2026-09-16, 42d
    section Sprints 3–4
    EP-05 Optimización       :epic5, 2026-10-16, 28d
    section Sprints 4–5
    EP-06 Mapa               :epic6, 2026-10-30, 28d
    section Sprints 5–6
    EP-07 Dashboard          :epic7, 2026-11-13, 28d
    Re-opt + PDF + UAT       :cierre, 2026-11-28, 7d
    Release v1.0.0-MVP       :milestone, 2026-12-04, 1d
```

**Captura requerida:** Timeline / Roadmap de Jira Cloud con las 7 épicas en el eje de tiempo, recorte al panel Timeline (sin chrome del SO). ![Evidencia 1: Roadmap del proyecto](./evidencias/evidencia-01-roadmap.png)Archivo destino: `evidencias/evidencia-01-roadmap.png`.

---

## 4. Evidencia 2 — Backlog priorizado

Vista general con Story Points, épica, componente y responsable. El orden es el de valor + riesgo técnico.

| Key sugerido | Tipo | Resumen | Épica | SP | Assignee | Componente |
|---|---|---|---|---|---|---|
| ECO-1 | Epic | EP-01 Identidad, acceso y cumplimiento | — | — | Eilene Carhuapoma | Backend |
| ECO-2 | Epic | EP-02 Gestión de flota | — | — | Axel Estrada | Backend |
| ECO-3 | Epic | EP-03 Gestión de conductores y jornadas | — | — | Axel Estrada | Backend |
| ECO-4 | Epic | EP-04 Pedidos y preferencias de clientes | — | — | Katheryn Huaman | Frontend |
| ECO-5 | Epic | EP-05 Optimización y re-optimización de rutas | — | — | Jorge Cruz | Optimizer |
| ECO-6 | Epic | EP-06 Visualización geoespacial | — | — | Katheryn Huaman | Frontend |
| ECO-7 | Epic | EP-07 Sostenibilidad, dashboard y reportes | — | — | Katheryn Huaman | Frontend |
| ECO-10 | Task | ENB-003 Esquema PostgreSQL + PostGIS | Plataforma | 8 | Brayan Leon | DB |
| ECO-11 | Task | ENB-002 Pipeline CI/CD y Quality Gate | Plataforma | 5 | Axel Estrada | DevOps |
| ECO-12 | Story | US-001 Autenticación JWT | EP-01 | 5 | Axel Estrada | Backend |
| ECO-13 | Story | US-004 Registrar vehículo | EP-02 | 5 | Katheryn Huaman | Frontend |
| ECO-14 | Task | ENB-007 OpenAPI vivo | Plataforma | 3 | Jorge Cruz | Backend |
| ECO-15 | Story | US-002 Usuarios y roles RBAC | EP-01 | 5 | Axel Estrada | Backend |
| ECO-16 | Story | US-003 Consentimiento y bloqueo | EP-01 | 3 | Axel Estrada | Backend |
| ECO-17 | Story | US-005 Consultar / actualizar flota | EP-02 | 3 | Katheryn Huaman | Frontend |
| ECO-18 | Story | US-006 Registrar conductor | EP-03 | 5 | Brayan Leon | DB |
| ECO-19 | Story | US-008 Registrar pedido | EP-04 | 8 | Katheryn Huaman | Frontend |
| ECO-20 | Task | ENB-004 Hardening OWASP y logs | Plataforma | 5 | Axel Estrada | Backend |
| ECO-21 | Story | US-007 Jornada y descansos | EP-03 | 5 | Jorge Cruz | Backend |
| ECO-22 | Task | ENB-006 Worker y cola Redis | Plataforma | 5 | Jorge Cruz | Optimizer |
| ECO-23 | Task | ENB-001 Motor metaheurístico SLA | EP-05 | 13 | Jorge Cruz | Optimizer |
| ECO-24 | Story | US-010 Generar rutas VRPTW | EP-05 | 13 | Jorge Cruz | Optimizer |
| ECO-25 | Story | US-012 Mapa Leaflet/OSM | EP-06 | 8 | Katheryn Huaman | Frontend |
| ECO-26 | Story | US-013 Zonas de riesgo | EP-06 | 5 | Brayan Leon | DB |
| ECO-27 | Story | US-014 Dashboard sostenibilidad | EP-07 | 8 | Katheryn Huaman | Frontend |
| ECO-28 | Story | US-015 Modo conductor | EP-07 | 8 | Katheryn Huaman | Frontend |
| ECO-29 | Task | ENB-005 WCAG 2.2 AA | EP-07 | 5 | Katheryn Huaman | Frontend |
| ECO-30 | Task | ENB-008 Payload 2G/3G | EP-07 | 5 | Axel Estrada | Frontend |
| ECO-31 | Story | US-009 Preferencias de cliente | EP-04 | 5 | Katheryn Huaman | Frontend |
| ECO-32 | Story | US-011 Re-optimización dinámica | EP-05 | 8 | Jorge Cruz | Optimizer |
| ECO-33 | Story | US-016 Reporte PDF | EP-07 | 5 | Axel Estrada | Backend |
| ECO-34 | Story | US-018 Confirmar entrega | EP-07 | 3 | Katheryn Huaman | Frontend |
| ECO-35 | Story | US-017 Compensación de carbono | EP-07 | 5 | Jorge Cruz | Backend |

**Σ Story Points del backlog:** 156 (línea base documental). En Jira, al 03/12/2026, el proyecto estima 164 SP; véase la sección 4.1.

**Captura requerida:** Backlog de Scrum con SP visibles y épicas/componentes a la izquierda; recorte al listado (sin navegador). ![Evidencia 2: Backlog priorizado](./evidencias/evidencia-02-backlog.png) Archivo destino: `evidencias/evidencia-02-backlog.png`.

### 4.1 Backlog real en Jira al 03/12/2026

Lectura de Jira (proyecto ECO) del 03/12/2026, solo lectura. Las claves de la tabla anterior son **sugeridas**; en Jira los ítems reales llevan otras claves (por ejemplo, las épicas son ECO-4 a ECO-10 y las historias, ECO-11 a ECO-36).

| Concepto | Valor |
|---|---|
| SP estimados en Jira | **164** |
| SP en Finalizada | **159** (97 %) |
| SP restantes | 5 (ECO-38, duplicado de ECO-39, cerrado por el equipo; sin él, 159 de 159 = 100 %) |
| Línea base documental | 156 SP (diferencia: 8 SP) |
| Sprint 2 | Cargado con **29 SP** (el plan decía 26) |
| Épicas | Las 7 épicas (ECO-4 a ECO-10) están en Finalizada en Jira |

Ítems añadidos al backlog después de la línea base:

| Clave Jira | Resumen | Estado al 03/12/2026 | Nota |
|---|---|---|---|
| ECO-37 | US-008 Registrar pedido | Finalizada | Añadido |
| ECO-38 | ENB-001 B: algoritmo genético DEAP | Finalizada | Duplicado de ECO-39, cerrado por el equipo |
| ECO-39 | ENB-001 B: algoritmo genético DEAP | Finalizada | Añadido |
| ECO-40 | US-010 B: escenario 150×15 | Finalizada | Añadido |
| ECO-41 | US-014 B Factor de árboles | Finalizada | Añadido |
| ECO-42 | Tráfico en vivo | Tareas por hacer | **Pendiente de credencial.** Backlog, sin sprint ni estimación |
| ECO-43 | Correo al conductor SMTP | Tareas por hacer | **Pendiente de credencial.** Backlog, sin sprint ni estimación |

La estimación en SP de cada ítem añadido no se reparte aquí porque la lectura de Jira no la entrega; la suma total (164) sí es la que muestra el proyecto. El ECO Sprint 7 existe sin ítems. Las gráficas y el análisis de velocidad están en [05 Radiadores de Información](../04%20Cierre/05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md).

---

## 5. Evidencia 3 — Sprint Planning y Sprint Goal

**Sprint:** `ECO Sprint 1`  
**Fechas:** 02/09/2026 – 15/09/2026 (2 semanas)  
**Capacidad:** 172 h académicas · compromiso **26 SP**

### Sprint Goal (texto a pegar en la cabecera de Jira)

> Dejar operativa en Staging la plataforma base de EcoLogística Lima: esquema de datos desplegado por pipeline, autenticación JWT y registro de vehículos de la flota de DistriRápido.

| Key | Ítem | SP | Estado inicial |
|---|---|---|---|
| ECO-10 | ENB-003 Esquema PostgreSQL + PostGIS | 8 | To Do |
| ECO-11 | ENB-002 Pipeline CI/CD y Quality Gate | 5 | To Do |
| ECO-12 | US-001 Autenticación JWT | 5 | To Do |
| ECO-13 | US-004 Registrar vehículo | 5 | To Do |
| ECO-14 | ENB-007 OpenAPI vivo | 3 | To Do |
| | **Compromiso** | **26** | |

Subtareas de ejemplo (≤ 8 h) para ECO-10: (1) extensión PostGIS, (2) tablas de seguridad, (3) tablas de flota, (4) seed de vehículos de demo.

**Captura requerida:** vista Sprint 1 con el *Sprint Goal* en la cabecera y los 5 ítems comprometidos; recorte al contenedor del sprint. ![Evidencia 3: Sprint Planning y Sprint Goal](./evidencias/evidencia-03-sprint-1.png) Archivo destino: `evidencias/evidencia-03-sprint-1.png`.

### 5.1 Sprint 2 — planificación (revisión de avance)

Las cinco PNG de la consigna siguen siendo las del Sprint 1. Este bloque sirve para **crear `ECO Sprint 2` en Jira** y demostrar el Hito 2; no sustituye esas evidencias.

**Sprint:** `ECO Sprint 2`  
**Fechas:** 16/09/2026 – 29/09/2026 (2 semanas)  
**Capacidad:** 172 h académicas · compromiso **26 SP**  
**Fuente:** [01 Transformando a ágil V_1_0_11.md](./01%20Transformando%20a%20%C3%A1gil%20V_1_0_11.md) §10.

#### Sprint Goal (texto a pegar en la cabecera de Jira)

> Un Administrador gestiona usuarios y roles, y un Operador ya autenticado registra conductores y pedidos sobre la flota del Sprint 1, con bloqueo de cuenta y menú de navegación.

| Ítem | Incremento | SP | Assignee |
|---|---|---|---|
| US-002 Usuarios y roles RBAC | Completo | 5 | Axel Estrada |
| US-003 Consentimiento y bloqueo | Completo (bloqueo + check al pedido) | 3 | Axel Estrada |
| US-005 Consultar / actualizar flota | Completo + menú de navegación | 3 | Katheryn Huaman |
| US-006 Registrar conductor | Completo | 5 | Brayan Leon |
| US-008 Registrar pedido | **Incremento A** (alta con cliente demo) | 5 | Katheryn Huaman |
| ENB-004 Hardening OWASP y logs | 403, sanitización, `log_auditoria` | 5 | Jorge Cruz |
| | **Compromiso** | **26** | |

**Cómo cargarlo en Jira (10 min):**

1. Backlog → **Crear sprint** → nombre `ECO Sprint 2`, fechas 16/09/2026 – 29/09/2026.
2. Pegar el Sprint Goal en la cabecera **antes** de iniciar el sprint.
3. Mover al sprint las tarjetas US-002, US-003, US-005, US-006, US-008 y ENB-004 (crear las que aún no existan).
4. En US-008 dejar estimación **8** (tamaño de la historia) y anotar en la descripción: *Sprint 2 = incremento A (5 SP); Sprint 3 = incremento B (3 SP)*. El compromiso del sprint suma 26 porque solo se cuenta el incremento A.
5. No meter US-007, US-009 ni el dashboard (US-014).
6. Iniciar el sprint cuando el 1 esté cerrado o el docente pida tablero activo del 2.

Subtareas sugeridas (≤ 8 h): (1) seed de dos clientes demo, (2) menú Flota/Conductores/Pedidos/Usuarios, (3) formulario conductor, (4) formulario pedido, (5) bloqueo 423, (6) prueba 403 de rol.

**Cierre en código (01/10/2026):** las seis tarjetas del compromiso están en `main` ([PR #10](https://github.com/AxlTech25/PFA-taller/pull/10)). En Jira deben pasar a **Done** el mismo día del merge (acción A5 de la retrospectiva; aún pendiente de evidencia). US-008 permanece estimada en 8 SP: solo el incremento A (5 SP) se da por cerrado; el B (3 SP) queda en el backlog del Sprint 3. Informe: [01 Informe de estado del proyecto V_1_0_0.md](../03%20Implementaci%C3%B3n/Sprint%202/01%20Informe%20de%20estado%20del%20proyecto%20V_1_0_0.md).

### 5.2 Sprint 3 — planificación

**Sprint:** `ECO Sprint 3`  
**Fechas:** 16/10/2026 – 29/10/2026 · compromiso **26 SP**  
**Fuente:** artefacto 01 §11. Cerrado en código el 17/10/2026 ([PR #15](https://github.com/AxlTech25/PFA-taller/pull/15)).

#### Sprint Goal (texto a pegar en Jira)

> Un Operador registra pedidos con cobertura de Lima Este y punto de referencia; el sistema rechaza jornadas de más de 8 h; queda un worker con heurística del vecino más cercano.

| Key | Ítem | Incremento | SP | Assignee |
|---|---|---|---|---|
| ECO-19 | US-008 Registrar pedido | **B** cobertura Lima Este (migración 004) | 3 | Katheryn Huaman |
| ECO-21 | US-007 Jornada y descansos | Completo | 5 | Jorge Cruz |
| ECO-22 | ENB-006 Worker y cola Redis | Completo (`POST /optimizaciones` 202) | 5 | Jorge Cruz |
| ECO-23 | ENB-001 Motor metaheurístico | **A** vecino más cercano | 8 | Jorge Cruz |
| ECO-24 | US-010 Generar rutas VRPTW | **A** job asíncrono + BORRADOR | 5 | Jorge Cruz |
| | **Compromiso** | | **26** | |

En US-008 y ENB-001 / US-010 anotar el incremento en la descripción. No meter US-012 ni US-014.

### 5.3 Sprint 4 — planificación (Hito 3)

**Sprint:** `ECO Sprint 4`  
**Fechas:** 30/10/2026 – 12/11/2026 · compromiso **26 SP**  
**Fuente:** artefacto 01 §12. Código el 18/10/2026 ([PR #16](https://github.com/AxlTech25/PFA-taller/pull/16)), antes de la ventana. Hito 3 el 12/11.

#### Sprint Goal (texto a pegar en Jira)

> El Operador genera rutas VRPTW/Green VRP con AG DEAP (150×15 factible), las ve en Leaflet/OSM y consulta km/CO₂ de esa ruta.

| Key | Ítem | Incremento | SP | Assignee |
|---|---|---|---|---|
| ECO-23 | ENB-001 Motor metaheurístico | **B** AG DEAP | 5 | Jorge Cruz |
| ECO-24 | US-010 Generar rutas VRPTW | **B** cierre 150×15 | 8 | Jorge Cruz |
| ECO-25 | US-012 Mapa Leaflet/OSM | **A** inicio (trazado, ETA, semáforo) | 8 | Katheryn Huaman |
| ECO-27 | US-014 Dashboard sostenibilidad | **A** km / CO₂ / soles / % ventanas | 5 | Katheryn Huaman |
| | **Compromiso** | | **26** | |

### 5.4 Sprint 5 — planificación

**Sprint:** `ECO Sprint 5`  
**Fechas:** 13/11/2026 – 26/11/2026 · compromiso **26 SP**  
**Fuente:** artefacto 01 §13.

#### Sprint Goal (texto a pegar en Jira)

> El Gerente ve equivalentes económicos y ambientales; el mapa marca zonas de riesgo; el Conductor opera en modo simplificado accesible y liviano.

| Key | Ítem | Incremento | SP | Assignee |
|---|---|---|---|---|
| ECO-26 | US-013 Zonas de riesgo | Completo (cierre del mapa) | 5 | Brayan Leon |
| ECO-27 | US-014 Dashboard sostenibilidad | **B** factor árboles RN-018 | 3 | Katheryn Huaman |
| ECO-28 | US-015 Modo conductor | Completo | 8 | Katheryn Huaman |
| ECO-29 | ENB-005 WCAG 2.2 AA | Completo | 5 | Katheryn Huaman |
| ECO-30 | ENB-008 Payload 2G/3G | Completo | 5 | Axel Estrada |
| | **Compromiso** | | **26** | |

No meter US-009 (queda para el Sprint 6: el Sprint 5 ya suma 26 SP). Staging IMP-04 e IMP-11 van en paralelo, sin SP.

### 5.5 Sprint 6 — planificación

**Sprint:** `ECO Sprint 6`  
**Fechas del plan original:** 27/11/2026 – 10/12/2026 (en Jira: 28/11/2026 – 04/12/2026) · compromiso **26 SP**  
**Fuente:** artefacto 01 §14.

#### Sprint Goal (texto a pegar en Jira)

> Ante un incidente se re-optimizan solo las rutas afectadas; el Conductor confirma la entrega; el Gerente descarga PDF y ve un plan de compensación.

| Key | Ítem | Incremento | SP | Assignee |
|---|---|---|---|---|
| ECO-32 | US-011 Re-optimización dinámica | Completo | 8 | Jorge Cruz |
| ECO-33 | US-016 Reporte PDF | Completo | 5 | Axel Estrada |
| ECO-34 | US-018 Confirmar entrega | Completo | 3 | Katheryn Huaman |
| ECO-35 | US-017 Compensación de carbono | Completo (Could) | 5 | Jorge Cruz |
| ECO-31 | US-009 Preferencias de cliente | Completo (Could, recortable) | 5 | Katheryn Huaman |
| | **Compromiso** | | **26** | |

Recorte MoSCoW: US-009 → US-017 → US-016.

Al crear cada sprint: Backlog → **Crear sprint** → nombre `ECO Sprint n` → pegar el Goal **antes** de iniciarlo → fechas del [cronograma](./05%20Cronograma%20de%20sprints%20V_1_0_7.md).

---

## 6. Evidencia 4 — Tablero Scrum activo

Distribución inicial del Sprint 1 (el Daily moverá tarjetas; la foto de entrega debe mostrar **las cuatro columnas pobladas**, no un tablero vacío).

| Columna | Tarjetas (estado de demo) |
|---|---|
| **To Do** | ECO-14 ENB-007 OpenAPI (3 SP) |
| **In Progress** | ECO-10 ENB-003 PostgreSQL (8 SP) · ECO-13 US-004 Vehículo (5 SP) |
| **In Review / QA** | ECO-12 US-001 JWT (5 SP) |
| **Done** | ECO-11 ENB-002 CI/CD (5 SP) — primer ítem que cierra el DoD de pipeline |

```mermaid
flowchart TB
    subgraph board["ECO Board — Sprint 1"]
        direction LR
        subgraph todo["To Do"]
            t1["ECO-14 ENB-007 · 3 SP"]
        end
        subgraph prog["In Progress"]
            p1["ECO-10 ENB-003 · 8 SP"]
            p2["ECO-13 US-004 · 5 SP"]
        end
        subgraph qa["In Review / QA"]
            q1["ECO-12 US-001 · 5 SP"]
        end
        subgraph done["Done"]
            d1["ECO-11 ENB-002 · 5 SP"]
        end
    end
```

WIP sugerido: máximo 3 issues en *In Progress* (mitiga RSK-05).

**Captura requerida:** tablero con columnas `To Do`, `In Progress`, `In Review / QA`, `Done` y tarjetas en más de una columna; recorte al board. ![Evidencia 4: Tablero Scrum activo](./evidencias/evidencia-04-tablero.png) Archivo destino: `evidencias/evidencia-04-tablero.png`.

---

## 7. Evidencia 5 — Gestión de versiones / Release

| Campo | Valor |
|---|---|
| Nombre | `v1.0.3-MVP` |
| Fecha de lanzamiento | Fecha documental anterior: 13/12/2026. Cierre vigente: 04/12/2026 (la fecha de la versión en Jira no se verificó en este corte) |
| Descripción | MVP EcoLogística Lima: flota, pedidos, ruteo VRPTW/Green VRP, mapa, dashboard y re-optimización. Umbral de aceptación: ≥ 70 % de RF de prioridad Alta. |
| Issues asociados | ECO-1 a ECO-7 (épicas) y todas las Stories/Tasks Must + Should del backlog |
| Estado | Unreleased hasta el Hito 4 |

Historias **Must** de la release: US-001 a US-008, US-010, US-012 y ENB-001 a ENB-007. Las Could (US-009, US-016, US-017) permanecen en la misma versión pero son las primeras en recortarse si se materializa RSK-05.

**Captura requerida:** módulo Releases de Jira mostrando `v1.0.3-MVP` y la asociación de issues/épicas; recorte al panel de la versión. ![Evidencia 5: Release v1.0.0-MVP](./evidencias/evidencia-05-release.png) Archivo destino: `evidencias/evidencia-05-release.png`.

---

## 8. Protocolo de captura (obligatorio)

Incumplir este protocolo resta el 50 % del puntaje de la sección, según la consigna.

1. Abrir Jira en ventana maximizada, zoom 100 %.
2. Recortar **solo** el widget: Timeline, listado de backlog, cabecera+lista del Sprint, tablero de columnas o ficha de Release.
3. Prohibido: barra de tareas, reloj, fondos de escritorio, pestaña del navegador, bookmarks, URL completa, espacio blanco masivo.
4. Exportar PNG (no JPEG) a `docs/02 Planificación/evidencias/` con los nombres de las secciones 3 a 7.
5. Verificar que se lea: nombre de épicas/issues, SP, columnas y `v1.0.2-MVP`.

Guion operativo (30–40 min) en [`evidencias/README.md`](./evidencias/README.md).

---

## 9. Trazabilidad Scrum ↔ documentación

| Artefacto Jira | Documento origen |
|---|---|
| Épicas y Stories | 01 Transformando a ágil |
| DoD para pasar a Done | 01, sección 5 |
| Riesgos que explican el orden del backlog | 03 Registro de riesgos (RSK-03, RSK-05) |
| Fecha de release | Acta de Constitución, Hito 4 |
| Componentes Backend/Frontend/Optimizer/DB | Documentos 10, 11 y 12 |

---

## 10. Historial de Control de Cambios

| Versión | Fecha | Autor | Descripción |
|---|---|---|---|
| 1.0.0 | 11/09/2026 | Equipo EcoLogística Lima | Parametrización ECO Scrum, backlog 156 SP, Sprint 1 (26 SP), release v1.0.3-MVP y protocolo de evidencias. |
| 1.0.2 | 11/09/2026 | Equipo EcoLogística Lima | Roadmap y Release recalculados a 6 sprints (02/09–24/11/2026), release 27/11/2026 en vez de 14/12/2026. |
| 1.0.5 | 29/09/2026 | Equipo EcoLogística Lima | Planificación de `ECO Sprint 2` (26 SP, Goal, assignees e incremento A de US-008). Enlace al artefacto 01 V_1_0_3. |
| 1.0.6 | 02/10/2026 | Equipo EcoLogística Lima | Cierre del Sprint 2 en código (PR #10). Enlaces al artefacto 01 V_1_0_5 y al informe de implementación vigente. Recuerda mover las tarjetas a Done (A5). |
| 1.0.7 | 16/10/2026 | Equipo EcoLogística Lima | Fechas vigentes: Sprint 3 = 16/10–29/10; Hito 3 = 12/11; Hito 4 / release = 13/12. |
| 1.0.8 | 18/10/2026 | Equipo EcoLogística Lima | El código del Sprint 4 entra el 18/10, antes de abrir `ECO Sprint 4`. En Jira las tarjetas del motor pasan a Done el día del merge (A5). Staging sigue fuera. |
| 1.0.9 | 21/10/2026 | Equipo EcoLogística Lima | Compromiso de 26 SP alineado a S3 (PR #15) y S4 (PR #16). US-009 en `ECO Sprint 6`. |
| 1.0.10 | 28/10/2026 | Equipo EcoLogística Lima | ECO-29 / ENB-005 queda en WCAG 2.2 AA, el nivel evaluado en el Sprint 3. El archivo queda en V_1_0_10, alineado al encabezado. |
| 1.0.11 | 03/12/2026 | Equipo EcoLogística Lima | Backlog real en Jira al 03/12/2026 (sección 4.1): 164 SP estimados y 159 en Finalizada; Sprint 2 con 29 SP; ítems añadidos ECO-37, ECO-39, ECO-40 y ECO-41; ECO-38 duplicado cerrado; ECO-42 y ECO-43 en backlog, pendientes de credencial. Cierre vigente 04/12/2026 y Sprint 6 = 28/11–04/12/2026. Enlace al cronograma V_1_0_7. |

[← Volver al README Principal](../../README.md)
