# EcoLogística Lima

[![CI](https://github.com/AxlTech25/PFA-taller/actions/workflows/ci.yml/badge.svg)](https://github.com/AxlTech25/PFA-taller/actions/workflows/ci.yml)
[![Tests](https://github.com/AxlTech25/PFA-taller/actions/workflows/tests.yml/badge.svg)](https://github.com/AxlTech25/PFA-taller/actions/workflows/tests.yml)
[![CodeQL](https://github.com/AxlTech25/PFA-taller/actions/workflows/codeql.yml/badge.svg)](https://github.com/AxlTech25/PFA-taller/actions/workflows/codeql.yml)
[![Green IT](https://github.com/AxlTech25/PFA-taller/actions/workflows/green-audit.yml/badge.svg)](https://github.com/AxlTech25/PFA-taller/actions/workflows/green-audit.yml)
[![Deploy](https://github.com/AxlTech25/PFA-taller/actions/workflows/deploy-production.yml/badge.svg)](https://github.com/AxlTech25/PFA-taller/actions/workflows/deploy-production.yml)

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![PostgreSQL + PostGIS](https://img.shields.io/badge/PostgreSQL%2016%20%2B%20PostGIS-4169E1?logo=postgresql&logoColor=white)](https://postgis.net/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)

Plataforma web de optimización de rutas sostenibles (VRPTW + Green VRP) para DistriRápido S.A.C., desarrollada como Proyecto Final de Carrera en el curso **Taller de Proyectos 2** de la Universidad Continental.

**Repositorio:** [AxlTech25/PFA-taller](https://github.com/AxlTech25/PFA-taller)  
**Enfoque de gestión:** Híbrido (predictivo + ágil)  
**Duración del MVP:** 6 sprints + cierre (02/09/2026 – 04/12/2026; el plan anterior llegaba al 13/12/2026)  
**Versión objetivo:** `v1.0.0-MVP`

### Cronograma de sprints

Calendario vigente: [`05 Cronograma de sprints V_1_0_7.md`](./docs/02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_7.md). El Sprint 3 arranca el **16/10/2026**.

| Sprint | Inicio | Fin | Hito |
|---|---|---|---|
| 1 | 02/09/2026 | 15/09/2026 | Hito 1 (02/09) |
| 2 | 16/09/2026 | 29/09/2026 | Hito 2 (29/09) |
| 3 | 16/10/2026 | 29/10/2026 | — |
| 4 | 30/10/2026 | 12/11/2026 | Hito 3 (12/11) |
| 5 | 13/11/2026 | 26/11/2026 | — |
| 6 | 28/11/2026 | 04/12/2026 | — |
| Cierre | 04/12/2026 | 04/12/2026 | Hito 4 (04/12) |

Las fechas del Sprint 6 y del cierre se actualizaron el 03/12/2026 según Jira (antes: Sprint 6 del 27/11 al 10/12 y cierre del 11/12 al 13/12). El Acta y el cronograma conservan las fechas anteriores en su historial de cambios.

#### Actividades por sprint

| Sprint | Actividades |
|---|---|
| 1 | Desplegar esquema PostGIS; pipeline CI/CD; login JWT; registrar vehículo; OpenAPI vivo |
| 2 | Usuarios y roles; bloqueo y consentimiento; menú de flota; registrar conductor; alta de pedido (demo); hardening OWASP |
| 3 | Cobertura Lima Este (migración 004); jornada 8 h; worker Redis 202; vecino más cercano; CodeQL |
| 4 | AG DEAP (150×15 factible); inicio mapa Leaflet; inicio dashboard km/CO₂/soles |
| 5 | Zonas y ruta alternativa; factor árboles RN-018; modo conductor; WCAG; payload 2G/3G |
| 6 | Re-optimización; PDF; confirmar entrega; compensación de carbono; preferencias de cliente (US-009, Could) |
| Cierre | UAT, documentación y presentación (sin historias nuevas) |

Cierre en código: Sprint 1 el 30/09/2026; Sprint 2 el 01/10/2026; Sprint 3 el 17/10/2026 (dentro de la ventana 16/10–29/10); Sprint 4 el 18/10/2026 (antes de la ventana 30/10–12/11; el Hito 3 sigue el 12/11). Actividades, ID y SP: [cronograma de sprints](./docs/02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_7.md) §3. Responsables: misma fuente, §4.

---

## Equipo

| # | Nombre | Rol |
|---|---|---|
| 1 | Carhuapoma Fano, Eilene Elizabeth | Project Manager / Líder del Equipo |
| 2 | Cruz Salazar, Jorge Luiz | Software Architect / Integrador IA y ML |
| 3 | Estrada Flores, Axel Sebastian | Senior Full-Stack / QA |
| 4 | Huaman Baldeon, Katheryn Elena | Frontend / UI-UX / Optimización |
| 5 | Leon Taza, Brayan Angel | Analista de Base de Datos / Junior Developer |

---

## Fase 01: Inicio del Proyecto

Documentos de constitución, visión, requisitos, arquitectura y restricciones. Carpeta: [`docs/01 Inicio/`](./docs/01%20Inicio/).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Selección del enfoque | [01. Selección del enfoque del proyecto V_1_0_2.md](./docs/01%20Inicio/01.%20Selecci%C3%B3n%20del%20enfoque%20del%20proyecto%20V_1_0_2.md) |
| 02 | Acta de constitución | [02. Acta de constitución V_1_0_8.md](./docs/01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_8.md) |
| 03 | Declaración de la visión | [03. Declaración de la visión V_1_0_1.md](./docs/01%20Inicio/03.%20Declaraci%C3%B3n%20de%20la%20visi%C3%B3n%20V_1_0_1.md) |
| 04 | Supuestos y restricciones | [04. Registro de supuestos y restricciones V_1_0_3.md](./docs/01%20Inicio/04.%20Registro%20de%20supuestos%20y%20restricciones%20V_1_0_3.md) |
| 05 | Registro de interesados | [05. Registro de interesados V_1_0_1.md](./docs/01%20Inicio/05.%20Registro%20de%20interesados%20V_1_0_1.md) |
| 06 | Requisitos funcionales | [06. Requisitos funcionales V_1_0_2.md](./docs/01%20Inicio/06.%20Requisitos%20funcionales%20V_1_0_2.md) |
| 07 | Requisitos no funcionales | [07. Requisitos no funcionales V_1_0_2.md](./docs/01%20Inicio/07.%20Requisitos%20no%20funcionales%20V_1_0_2.md) |
| 08 | Usuarios | [08. Usuarios V_1_0_1.md](./docs/01%20Inicio/08.%20Usuarios%20V_1_0_1.md) |
| 09 | Reglas de negocio | [09. Reglas de negocio V_1_0_1.md](./docs/01%20Inicio/09.%20Reglas%20de%20negocio%20V_1_0_1.md) |
| 10 | Stack tecnológico | [10. Stack tecnológico V_1_0_4.md](./docs/01%20Inicio/10.%20Stack%20tecnol%C3%B3gico%20V_1_0_4.md) |
| 11 | Base de datos | [11. Base de datos V_1_0_1.md](./docs/01%20Inicio/11.%20Base%20de%20datos%20V_1_0_1.md) |
| 12 | Modelo C4 | [12. Modelo C4 V_1_0_2.md](./docs/01%20Inicio/12.%20Modelo%20C4%20V_1_0_2.md) |
| 13 | Restricciones | [13. Restricciones V_1_0_2.md](./docs/01%20Inicio/13.%20Restricciones%20V_1_0_2.md) |

---

## Fase 02: Planificación del Proyecto

Transformación de la línea base de requisitos a backlog ágil, configuración de Jira Software, gestión cuantitativa de riesgos y presupuesto del PFA. Carpeta: [`docs/02 Planificación/`](./docs/02%20Planificaci%C3%B3n/).

| # | Artefacto | Archivo | Puntaje |
|---|---|---|---|
| 01 | Transformación a ágil (Épicas, US, Enablers, DoD) | [01 Transformando a ágil V_1_0_11.md](./docs/02%20Planificaci%C3%B3n/01%20Transformando%20a%20%C3%A1gil%20V_1_0_11.md) | 5.0 |
| 02 | Configuración y evidencias de Jira Software | [02 Artefactos Jira V_1_0_11.md](./docs/02%20Planificaci%C3%B3n/02%20Artefactos%20Jira%20V_1_0_11.md) | 5.0 |
| 03 | Registro de riesgos (PMBOK / CMMI) | [03 Registro de riesgos V_1_0_6.md](./docs/02%20Planificaci%C3%B3n/03%20Registro%20de%20riesgos%20V_1_0_6.md) | 3.0 |
| 04 | Presupuesto del proyecto | [04 Presupuesto del proyecto V_1_0_4.md](./docs/02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_4.md) | 3.0 |
| 05 | Cronograma de sprints | [05 Cronograma de sprints V_1_0_7.md](./docs/02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_7.md) | — |
| — | Evidencias Jira (capturas recortadas) | [evidencias/](./docs/02%20Planificaci%C3%B3n/evidencias/) | — |

---

## Fase 03: Implementación

Documentos de gestión **separados por sprint**. Carpeta: [`docs/03 Implementación/`](./docs/03%20Implementaci%C3%B3n/).

Los sprints 1 y 2 tienen los cuatro informes de seguimiento (`V_1_0_0.md`). El Sprint 4 reúne la revisión, la retrospectiva, el análisis de Playwright y la evaluación SUS. El Sprint 3 reúne los entregables de la consigna del curso. El Sprint 5 guarda la medición de datos y la auditoría WCAG del modo conductor. Fechas: [cronograma de sprints](./docs/02%20Planificaci%C3%B3n/05%20Cronograma%20de%20sprints%20V_1_0_7.md).

### Sprint 5

Carpeta: [`docs/03 Implementación/Sprint 5/`](./docs/03%20Implementaci%C3%B3n/Sprint%205/).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Presupuesto de datos del modo conductor (ENB-008) | [01 Rendimiento modo conductor V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%205/01%20Rendimiento%20modo%20conductor%20V_1_0_0.md) |
| 02 | Accesibilidad WCAG 2.2 AA del modo conductor (ENB-005) | [02 WCAG modo conductor V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%205/02%20WCAG%20modo%20conductor%20V_1_0_0.md) |

### Sprint 4

Carpeta: [`docs/03 Implementación/Sprint 4/`](./docs/03%20Implementaci%C3%B3n/Sprint%204/). Cierre del compromiso de 26 SP: ENB-001 B, US-010 B, US-012 A y US-014 A. Quedan para el Sprint 5 IMP-11 (catastro INEI), US-013 y US-014 B. IMP-04 quedó en producción el 20/11/2026: [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app) y la API [https://api-production-b8dfa3c0.up.railway.app](https://api-production-b8dfa3c0.up.railway.app).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Revisión del Sprint | [01 Revisión del Sprint V_1_0_2.md](./docs/03%20Implementaci%C3%B3n/Sprint%204/01%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_2.md) |
| 02 | Retrospectiva del Sprint | [02 Retrospectiva del Sprint V_1_0_1.md](./docs/03%20Implementaci%C3%B3n/Sprint%204/02%20Retrospectiva%20del%20Sprint%20V_1_0_1.md) |
| 03 | Análisis Playwright | [03 Analisis PlayWrigth V_1_0_1.md](./docs/03%20Implementaci%C3%B3n/Sprint%204/03%20Analisis%20PlayWrigth%20V_1_0_1.md) |
| 04 | Usabilidad (SUS) | [04 Usabilidad V_1_0_1.md](./docs/03%20Implementaci%C3%B3n/Sprint%204/04%20Usabilidad%20V_1_0_1.md) |

### Sprint 3

Carpeta: [`docs/03 Implementación/Sprint 3/`](./docs/03%20Implementaci%C3%B3n/Sprint%203/).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Revisión del Sprint | [01 Revisión del Sprint V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%203/01%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md) |
| 02 | Retrospectiva del Sprint | [02 Retrospectiva del Sprint V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%203/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) |
| 03 | Evaluación de calidad de código (SonarQube) | [03 Calidad de código V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%203/03%20Calidad%20de%20c%C3%B3digo%20V_1_0_0.md) |
| 04 | Evaluación OWASP Top 10 2025 | [04 OWASP V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%203/04%20OWASP%20V_1_0_0.md) |
| 05 | Evaluación de accesibilidad WCAG 2.2 AA | [05 WCAG V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%203/05%20WCAG%20V_1_0_0.md) |

### Reducción del impacto ambiental

Actividad de Green IT, versión 1.0.0, noviembre de 2026. Carpeta: [`docs/03 Implementación/reduccion del impacto ambiental/`](./docs/03%20Implementaci%C3%B3n/reduccion%20del%20impacto%20ambiental/).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Informe de reducción del impacto ambiental | [01 Informe de reduccion del impacto ambiental V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/reduccion%20del%20impacto%20ambiental/01%20Informe%20de%20reduccion%20del%20impacto%20ambiental%20V_1_0_0.md) |
| 02 | Estándares de ingeniería de software | [02 Estandares Ingeniería de software V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/reduccion%20del%20impacto%20ambiental/02%20Estandares%20Ingenier%C3%ADa%20de%20software%20V_1_0_0.md) |

### Sprint 2

Carpeta: [`docs/03 Implementación/Sprint 2/`](./docs/03%20Implementaci%C3%B3n/Sprint%202/).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Informe de estado del proyecto | [01 Informe de estado del proyecto V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%202/01%20Informe%20de%20estado%20del%20proyecto%20V_1_0_0.md) |
| 02 | Registro de impedimentos | [02 Registro de Impedimentos V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%202/02%20Registro%20de%20Impedimentos%20V_1_0_0.md) |
| 03 | Revisión del Sprint | [03 Revisión del Sprint V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%202/03%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md) |
| 04 | Retrospectiva del Sprint | [04 Retrospectiva del Sprint V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%202/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) |

### Sprint 1

Carpeta: [`docs/03 Implementación/Sprint 1/`](./docs/03%20Implementaci%C3%B3n/Sprint%201/).

| # | Artefacto | Archivo |
|---|---|---|
| 01 | Informe de estado del proyecto | [01 Informe de estado del proyecto V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%201/01%20Informe%20de%20estado%20del%20proyecto%20V_1_0_0.md) |
| 02 | Registro de impedimentos | [02 Registro de Impedimentos V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%201/02%20Registro%20de%20Impedimentos%20V_1_0_0.md) |
| 03 | Revisión del Sprint | [03 Revisión del Sprint V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%201/03%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md) |
| 04 | Retrospectiva del Sprint | [04 Retrospectiva del Sprint V_1_0_0.md](./docs/03%20Implementaci%C3%B3n/Sprint%201/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) |

---

## Fase 04: Cierre del Proyecto

Reportes de estado, variación, valor ganado, tableros híbridos, radiadores ágiles, reporte final y lecciones aprendidas, según la consigna final de Taller de Proyectos 2. Carpeta: [`docs/04 Cierre/`](./docs/04%20Cierre/). Corte de esta versión: 03/12/2026. El Hito 4 vigente es el **04/12/2026**.

**Video del proyecto** (~5 minutos: Elevator Pitch y demostración técnica): carpeta [`docs/05 Video proyecto/`](./docs/05%20Video%20proyecto/), archivo [EcoLogistica_Lima_Video.mp4](./docs/05%20Video%20proyecto/EcoLogistica_Lima_Video.mp4) (también en [Google Drive](https://drive.google.com/drive/folders/1bgQbtrF9ymDJb4DDZFEc6c5LLhsJs1_W?usp=sharing)).

| # | Artefacto | Qué contiene | Archivo |
|---|---|---|---|
| 01 | Reporte de estado | Alcance, cronograma, costos y proyección al corte del 03/12/2026. | [01 Reporte de Estado V_1_0_7.md](./docs/04%20Cierre/01%20Reporte%20de%20Estado%20V_1_0_7.md) |
| 02 | Reporte de variación | Variación de cronograma, costo y calidad frente a la línea base, con causa raíz y respuesta. | [02 Reporte de Variación V_1_0_7.md](./docs/04%20Cierre/02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_7.md) |
| 03 | Análisis de valor ganado (EVM) | PV, EV, AC, SV, CV, SPI y CPI del periodo y acumulados, porcentajes de avance y tres fórmulas de EAC con la elegida justificada. | [03 Reporte de Análisis de Valor Ganado - EVM V_1_0_8.md](./docs/04%20Cierre/03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_8.md) |
| 04 | Tableros de control híbridos | Semáforo por componente, EVM en barras y costo acumulado, flujo acumulado de story points, burbujas SPI frente a CPI y medidores. | [04 Tableros de Control - Híbridos V_1_0_9.md](./docs/04%20Cierre/04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_9.md) |
| 05 | Radiadores de información | Capturas reales de Jira (burndown, burnup, velocidad, vista de lista del Sprint 6 y backlog), Mood Chart y retrospectivas. | [05 Radiadores de Información V_1_0_5.md](./docs/04%20Cierre/05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_5.md) |
| 06 | Reporte final del proyecto | Descripción del proyecto, desempeño (alcance, calidad, cronograma y costo), riesgos e impedimentos y evaluación del éxito. | [06 Reporte Final del Proyecto V_1_0_9.md](./docs/04%20Cierre/06%20Reporte%20Final%20del%20Proyecto%20V_1_0_9.md) |
| 07 | Lecciones aprendidas | Matriz de aprendizajes por categoría y conclusiones de la retrospectiva de cierre. | [07 Reporte Final de Lecciones Aprendidas V_1_0_5.md](./docs/04%20Cierre/07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_5.md) |

---

## Stack del MVP

| Capa | Tecnología |
|---|---|
| Backend | Python 3.11+ / FastAPI |
| Frontend | React 18 + TypeScript + Vite |
| Base de datos | PostgreSQL 16 + PostGIS |
| Optimización | Worker Python aparte de la API. Sprint 4: algoritmo genético con DEAP, comparado con el vecino más cercano |
| Cola | Redis 7 |
| Mapas | Leaflet + OpenStreetMap |
| ALM | Jira Software + GitHub |

---

## Producción

El sitio público es [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app). La API está en [https://api-production-b8dfa3c0.up.railway.app](https://api-production-b8dfa3c0.up.railway.app) (salud en `/health`, contrato en `/docs`). El dominio `ecologistica-lima.vercel.app` es otro sitio y no es esta aplicación.

La interfaz vive en Vercel (equipo `eco-pfa`, proyecto `ecologistica-lima`, raíz `frontend`, Node 22, `npm ci` / `npm run build`, salida `dist`). `frontend/vercel.json` reenvía las rutas de la API al servicio Railway y, si el navegador pide HTML en `/usuarios`, `/conductores`, `/pedidos`, `/rutas` o `/modo`, sirve la SPA. El backend está en el proyecto Railway `81c6f2b1-cac0-4061-bc96-6d8bd46754be`, entorno `production`: `api` y `worker` salen de `backend/Dockerfile` (`railway up`, sin enlace a GitHub). El entrypoint aplica Alembic, siembra y arranca uvicorn; el worker usa `PROCESO=worker`. `db` es la imagen `postgis/postgis:16-3.4` y `Redis` queda en la red privada.

El workflow [`.github/workflows/deploy-production.yml`](./.github/workflows/deploy-production.yml) despliega después de que `Tests` termine en verde en un push a `main`, o al publicar una etiqueta `v*`, o con `workflow_dispatch` sobre `main` o esa etiqueta. En un pull request el job se omite y no falla. Usa el entorno de GitHub `production`.

```mermaid
flowchart LR
  push["push a main o etiqueta v*"] --> tests["workflow Tests"]
  tests -->|éxito| deploy["deploy-production.yml"]
  dispatch["workflow_dispatch"] --> deploy
  deploy --> railway["railway up"]
  deploy --> vercel["vercel pull, build, deploy"]
  railway --> api["api"]
  railway --> worker["worker"]
  api --> db[("PostGIS")]
  api --> redis[("Redis")]
  worker --> db
  worker --> redis
  vercel --> web["Vercel SPA"]
  web -->|"rewrites, mismo origen"| api
  persona["Navegador"] --> web
```

Secretos del repositorio, solo los nombres. Ninguno va escrito en el workflow.

| Secreto | Para qué | Cómo obtenerlo |
|---|---|---|
| `RAILWAY_TOKEN` | `railway up` de `api` y `worker`. El workflow lo expone como `RAILWAY_API_TOKEN`. | Token de API del workspace en [railway.com/account/tokens](https://railway.com/account/tokens), con alcance al workspace que contiene el proyecto `81c6f2b1-cac0-4061-bc96-6d8bd46754be`. |
| `VERCEL_TOKEN` | CLI de Vercel | Token de cuenta en Vercel, equipo `eco-pfa`. |
| `VERCEL_ORG_ID` | Alcance del equipo | `team_Sw5bWg7fktluEGmYE84y39R3`. |
| `VERCEL_PROJECT_ID` | Proyecto `ecologistica-lima` | `prj_lnO9MxEO2sLa0MoB3xHey3vFdvXp`. |

---

## Alcance implementado (detalle hasta el Sprint 4)

Esta tabla detalla el alcance hasta el Sprint 4 y se conserva como referencia. Los Sprints 5 y 6 (zonas de riesgo, modo conductor, re-optimización, reporte PDF, compensación de carbono y preferencias del cliente, entre otros) también están en producción: su estado y lo que sigue pendiente de credencial se resumen en el [Reporte Final del Proyecto](./docs/04%20Cierre/06%20Reporte%20Final%20del%20Proyecto%20V_1_0_9.md). El sitio público está en [Producción](#producción).

| ID | Entrega |
|---|---|
| ENB-003 | Migraciones Alembic del modelo PostgreSQL 16 + PostGIS, cuatro vehículos de demostración y dos clientes de demostración (con y sin consentimiento) |
| ENB-002 | GitHub Actions con Ruff, Pytest (cobertura mínima 80 %) y la compilación del frontend |
| US-001 | `POST /auth/login` con JWT y evento `login` en `log_auditoria` |
| US-002 | Alta, desactivación y cambio de rol. Solo el Administrador escribe; el Gerente consulta; el Operador recibe 403 |
| US-003 | Al tercer intento fallido la cuenta pasa a `BLOQUEADO` por 15 minutos y el login responde 423. Un pedido sin `consentimiento_datos` se rechaza |
| US-004 | Alta de vehículo para Administrador u Operador |
| US-005 | Listado y actualización de estado o factor de CO₂, con menú Flota, Conductores, Pedidos y Usuarios |
| US-006 | Alta de conductor con DNI único, licencia, horario y punto de partida |
| US-008 A | Alta de pedido en estado `PENDIENTE` usando el cliente de demostración. Sin módulo de clientes |
| US-008 B | Cobertura de San Juan de Lurigancho, El Agustino, Santa Anita y Ate; punto de referencia y `georreferencia_aproximada` |
| US-007 | Confirmación de ruta: rechazo si la conducción del día supera 8 h (Ley N.º 30224) y descanso de 1 h cada 4 h |
| ENB-006 | `POST /optimizaciones` responde 202. El worker (`python -m app.worker`) calcula fuera del request. Redis caído → 503, sin job huérfano |
| ENB-001 / US-010 | Algoritmo genético (DEAP) en el worker, rutas en borrador, pico y placa, congestión y comparación con el vecino más cercano. Bench 150×15 en CI. La producción está en [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app) |
| US-012 | Inicio: mapa Leaflet/OSM con trazado, paradas, ETA por tramo y semáforo. Si las teselas fallan, queda la tabla |
| US-014 | Inicio del tablero (km, CO₂, combustible, soles, % de ventanas). El factor de árboles (RN-018) no está ratificado |
| ENB-004 | 403 por rol, rechazo de inyección obvia en formularios y auditoría de login, vehículo, conductor y pedido |
| ENB-007 | OpenAPI en vivo en `/docs`. `GET /clientes` es catálogo de demostración, sin altas |
| IMP-04 | Producción en línea: [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app) y API [https://api-production-b8dfa3c0.up.railway.app](https://api-production-b8dfa3c0.up.railway.app). CodeQL y `deploy-production.yml` en GitHub Actions. Cerrado el 20/11/2026 |

## Cómo ejecutarlo

### 1. Variables de entorno

```bash
cp .env.example .env
```

Edite `.env` y defina `JWT_SECRET` y las contraseñas `SEED_*` (mínimo 8 caracteres). Esas contraseñas solo sirven para la demostración en su máquina. Si una contraseña queda vacía, la carga inicial omite ese usuario. Use caracteres seguros para una URL en `POSTGRES_PASSWORD` si va a levantar Docker Compose.

Los vehículos de demostración no dependen de esas contraseñas: la migración `002` los inserta al aplicar Alembic. La migración `003` inserta los clientes `Bodega El Ahorro` (con consentimiento) y `Bodega Los Pinos` (sin consentimiento). La migración `004` agrega la cobertura de Lima Este, la cola de optimización y los parámetros de velocidad y congestión.

`REDIS_URL` apunta al Redis de la cola. Compose lo reescribe a `redis://redis:6379/0`.

### 2. Con Docker Compose

Requiere Docker con el complemento Compose.

```bash
docker compose up --build
```

- Interfaz: http://localhost:5173
- API y Swagger: http://localhost:8000/docs
- PostgreSQL 16 + PostGIS en el host: puerto **5433** (el contenedor sigue escuchando 5432 por dentro). Así no choca con otro Postgres local en 5432.
- Redis en el host: puerto 6379. El worker es otro contenedor y no corre dentro del request de la API.

Compose aplica las migraciones y, si `SEED_ON_STARTUP=true`, carga los usuarios cuyas contraseñas estén definidas.

### 3. Sin Docker

Requiere Python 3.11+, Node.js 20+ y PostgreSQL 16 con PostGIS. El usuario de la base debe poder crear las extensiones `postgis` y `uuid-ossp`.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt -r requirements-dev.txt
alembic upgrade head
SEED_ON_STARTUP=true python -m app.seed
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

En otra terminal, el worker (hace falta Redis en `localhost:6379`):

```bash
cd backend
python -m app.worker
```

Y el frontend:

```bash
cd frontend
npm install
npm run dev
```

El servidor de Vite reenvía las llamadas de la interfaz hacia `http://localhost:8000`.

`backend/entrypoint.sh` está versionado con saltos de línea LF (`.gitattributes`). En Windows, conserve ese formato: un CRLF rompe el arranque del contenedor.

### 4. Recorrido de punta a punta

1. Abra http://localhost:5173 e inicie sesión con `SEED_ADMIN_EMAIL`. En **Usuarios** cree una cuenta con rol Conductor. Si definió `SEED_CONDUCTOR_PASSWORD` (8 caracteres o más), la carga inicial ya crea `SEED_CONDUCTOR_EMAIL` y le asigna la ruta confirmada de hoy sobre `DMO-101` y Bodega El Ahorro.
2. Cierre sesión e ingrese con `SEED_OPERADOR_EMAIL`. El menú muestra Flota, Conductores, Pedidos, Rutas y Tablero.
3. En **Flota** pase `DMO-101` a Mantenimiento o cambie su factor de CO₂ y pulse Guardar.
4. En **Conductores** registre DNI, licencia, horario y coordenadas de partida.
5. En **Pedidos** elija Bodega El Ahorro, escriba el punto de referencia `frente a la bodega El Ahorro` y registre. Queda en Pendiente, en San Juan de Lurigancho, con georreferencia aproximada. Bodega Los Pinos se rechaza por falta de consentimiento. Una coordenada fuera de Lima Este (por ejemplo latitud `-12.1219`, longitud `-77.0300`) no crea el pedido.
6. En **Rutas** elija la fecha del pedido y pulse **Generar rutas**. La API responde enseguida; el worker, en otro proceso, corre el algoritmo genético y compara el costo verde con el vecino más cercano. El plan queda en Borrador. El mapa dibuja la partida y las paradas, y traza el recorrido por las calles con OSRM (servidor público por defecto; otro servidor con `VITE_OSRM_URL`). Si OSRM no responde en 8 segundos, el trazado vuelve a la línea recta entre paradas; si OpenStreetMap no carga, queda la tabla. **Confirmar ruta** asigna los pedidos si la conducción no pasa de 8 horas.
7. En **Tablero**, la misma fecha muestra km, CO₂, combustible, soles y el porcentaje de ventanas. Un día sin rutas dice «Sin datos de operación para el período seleccionado». Los árboles equivalentes quedan en blanco hasta ratificar el factor de RN-018.
8. Tres contraseñas incorrectas bloquean la cuenta: la API responde 423 durante 15 minutos.
9. El usuario Conductor ve Flota (solo consulta) y Modo conductor. En **Modo conductor** aparece la ruta confirmada del día (secuencia, hora estimada y alertas) o el aviso de que no tiene una. **Confirmar entrega** se alcanza con teclado y no guarda el resultado: el registro de entregado o fallido es la historia US-018. No entra a Usuarios, ni a Rutas, ni al Tablero, ni puede editar la flota (HTTP 403). `GET /modo/jornada` responde 403 a cualquier otro rol.
10. Abra http://localhost:8000/docs para el contrato OpenAPI. `GET /clientes` es solo el catálogo de demostración.

No hay una segunda URL de Staging distinta de producción. El sitio público y la API están en [Producción](#producción). El análisis CodeQL corre en GitHub Actions (`.github/workflows/codeql.yml`).

Una cuenta inactiva responde HTTP 403. El Administrador no puede desactivar su propia cuenta.

### Pruebas

```bash
cd backend && pytest --cov=app --cov-fail-under=80
cd frontend && npm test && npm run build
```

`TEST_DATABASE_URL` apunta a una base de pruebas. El conftest la crea si el usuario de PostgreSQL puede hacerlo y luego aplica Alembic. No use la base de desarrollo como base de pruebas: los tests revierten sus datos, pero la migración sí permanece.

### 5. Staging en Railway (IMP-04)

El sitio que está en línea es el de [Producción](#producción): Vercel para la interfaz y Railway para `api` y `worker`, sin el servicio `web`. Lo que sigue es el diseño de cinco servicios del PR #23, con el frontend en `Dockerfile.prod`. No es la topología que responde hoy.

Un proyecto de Railway con cinco servicios. Los tres de código salen de este repositorio; Railway los vuelve a desplegar en cada push a la rama elegida.

| Servicio | Origen | Dominio público |
|---|---|---|
| `db` | Imagen Docker `postgis/postgis:16-3.4` (el Postgres de Railway no trae PostGIS) | No |
| `Redis` | Base de datos Redis de Railway | No |
| `api` | Repo, Root Directory `backend` | No |
| `worker` | Repo, Root Directory `backend` (misma imagen que la API) | No |
| `web` | Repo, Root Directory `frontend`, `Dockerfile.prod` | **Sí**: es la URL de Staging |

1. **New Project → Deploy from GitHub repo** y elija `AxlTech25/PFA-taller`. Renombre ese primer servicio a `api`.
2. **db:** *+ Create → Docker Image* → `postgis/postgis:16-3.4`. Agregue un volumen montado en `/var/lib/postgresql/data` y estas variables:
   ```
   POSTGRES_USER=ecologistica
   POSTGRES_PASSWORD=<clave larga generada>
   POSTGRES_DB=ecologistica
   PGDATA=/var/lib/postgresql/data/pgdata
   ```
3. **Redis:** *+ Create → Database → Redis*.
4. **api:** *Settings → Root Directory* `backend`, *Healthcheck Path* `/health`. Variables:
   ```
   DATABASE_URL=postgresql://${{db.POSTGRES_USER}}:${{db.POSTGRES_PASSWORD}}@${{db.RAILWAY_PRIVATE_DOMAIN}}:5432/${{db.POSTGRES_DB}}
   REDIS_URL=${{Redis.REDIS_URL}}
   PORT=8000
   APP_ENV=staging
   JWT_SECRET=<clave aleatoria de 32 caracteres o más>
   SEED_ON_STARTUP=true
   SEED_ADMIN_PASSWORD=<clave>
   SEED_OPERADOR_PASSWORD=<clave>
   SEED_GERENTE_PASSWORD=<clave>
   ```
   Al arrancar espera a la base, aplica Alembic y carga los usuarios de demostración.
5. **worker:** *+ Create → GitHub Repo* (el mismo), Root Directory `backend`, sin healthcheck. Variables: las mismas `DATABASE_URL` y `REDIS_URL` de la API, más `PROCESO=worker`. Espera a que la API termine las migraciones.
6. **web:** *+ Create → GitHub Repo* (el mismo), Root Directory `frontend`. Variables:
   ```
   RAILWAY_DOCKERFILE_PATH=Dockerfile.prod
   API_URL=http://${{api.RAILWAY_PRIVATE_DOMAIN}}:8000
   ```
   Luego *Settings → Networking → Generate Domain*. Caddy sirve la SPA compilada y reenvía la API por la red privada, en el mismo origen: no hace falta configurar CORS.
7. Opcional: en *Settings → Watch Paths* ponga `backend/**` en `api` y `worker`, y `frontend/**` en `web`, para que un cambio de un lado no redespliegue el otro.

Si `web` responde 502 al iniciar sesión, el entorno de Railway es de los antiguos con red privada solo IPv6: agregue `HOST=::` a la API.

## Convención de versionado

Los artefactos documentales usan versionado semántico en el encabezado y el historial (`Versión: X.Y.Z`). En la Fase 03 los informes de seguimiento viven en la carpeta del sprint (`Sprint 1/`, `Sprint 2/`, `Sprint 3/`, `Sprint 4/`, `Sprint 5/`) con el nombre `V_1_0_0.md`. La consigna del Sprint 3 usa además la carpeta `Sprint 3/`.
