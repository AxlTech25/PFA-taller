[← Volver al reporte de estado](../01%20Reporte%20de%20Estado%20V_1_0_7.md)

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# Manual de usuario

- **Sistema:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.
- **Público:** roles **Operador**, **Cliente** y **Conductor**
- **Versión:** 1.0.0
- **Fecha:** 03/12/2026 (America/Lima)
- **Sitio de producción:** [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app)

> **Datos de demostración.** Los pedidos, rutas, indicadores (kilómetros, CO₂, combustible, soles) y nombres como «Bodega El Ahorro» o placas `DMO-*` son **datos simulados** de la operación de prueba. No se presentan como operación real de DistriRápido. La zona de Centro Histórico que aparece en el mapa es **SIMULADA – no oficial, aproximado**; no es un límite oficial.
>
> **Alcance parcial.** El tráfico en vivo real y el correo SMTP al conductor están **Pendiente de credencial**. El sistema no inventa datos de tráfico ni envía correo si no hay credenciales. La bandeja de avisos in-app del conductor sí funciona.

Las capturas 01 a 10 se tomaron en producción, en solo lectura (sin generar, confirmar ni re-optimizar rutas, ni importar ni guardar zonas). Las capturas 11 y 12 se tomaron en un entorno local con datos de demostración simulados, porque en producción no se usaron sesiones de Conductor ni de Cliente.

## 1. Acceso al sistema

1. Abra el sitio de producción (u otra URL que le entregue el administrador).
2. En **Correo** y **Contraseña** escriba las credenciales que le asignó el administrador. Este manual no publica contraseñas.
3. Pulse **Entrar**.

![Pantalla de inicio de sesión](./imagenes/01-login.png)

*Figura 1. Inicio de sesión. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

Según el rol, el sistema abre una pantalla distinta:

| Rol | Destino al entrar | Menú que ve |
|---|---|---|
| Operador | Flota | Flota, Conductores, Pedidos, Rutas, Tablero |
| Cliente | Mis preferencias | Solo Mis preferencias |
| Conductor | Modo conductor | Flota (consulta) y Modo conductor |

Tres intentos fallidos bloquean la cuenta durante 15 minutos. Pulse **Cerrar sesión** en la esquina inferior del menú cuando termine. La sesión usa un token de acceso con vigencia de 8 horas.

En este documento no se describe el rol Gerente (existe en el sistema, pero no forma parte de este manual). El administrador y el auditor se documentan en el [Manual de administrador](./Manual%20de%20administrador%20V_1_0_0.md).

## 2. Operador

El operador gestiona la operación diaria: flota, conductores, pedidos (alta, edición y cancelación de pedidos en estado Pendiente), preferencias de entrega de los clientes, generación y consulta de rutas, y el tablero de sostenibilidad. No administra usuarios, no importa el catastro INEI, no configura la zona Centro Histórico y no abre la bitácora de auditoría.

### 2.1 Flota

En **Flota** consulta las unidades, registra un vehículo nuevo y actualiza el estado (por ejemplo, pasarlo a mantenimiento), el factor de emisión de CO₂ y el **tipo de combustible** (Diésel, GNV, Gasolina o Eléctrico). El combustible alimenta la restricción de diésel en la zona Centro Histórico, si esa zona está configurada.

![Flota](./imagenes/02-flota.png)

*Figura 2. Consulta y actualización de la flota, con tipo de combustible. Fuente: producción, 03/12/2026 (America/Lima), solo lectura. Las unidades DMO-* son de demostración.*

### 2.2 Conductores

En **Conductores** registra DNI, licencia, horario de disponibilidad y el punto de partida real, y consulta la lista de conductores.

![Conductores](./imagenes/03-conductores.png)

*Figura 3. Módulo de conductores. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

### 2.3 Pedidos: registrar, editar y cancelar

En **Pedidos** registra entregas en San Juan de Lurigancho, El Agustino, Santa Anita o Ate. Si la dirección no es estándar, escriba el **punto de referencia**; el pedido queda con georreferencia aproximada. El cliente de demostración debe tener consentimiento.

- Solo un pedido en estado **Pendiente** admite **Editar** o **Cancelar**.
- **Editar** abre el formulario «Editar pedido pendiente». **Guardar cambios** actualiza el pedido; **Cancelar edición** descarta los cambios del formulario (no cancela el pedido).
- **Cancelar** pide confirmación («Sí, cancelar pedido»). Un pedido ya asignado o cancelado no muestra esas acciones.

En la misma pantalla, la sección **Preferencias de entrega del cliente** permite al operador (y al administrador) registrar el horario preferido, la referencia habitual y una restricción de acceso. El optimizador usa el horario como **restricción suave**. El sistema no guarda preferencias de un cliente sin consentimiento (Ley N.º 29733, según el aviso de la pantalla).

![Pedidos](./imagenes/04-pedidos.png)

*Figura 4. Pedidos de demostración, con edición y cancelación en estado Pendiente, y ficha de preferencias del cliente. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

El **cliente** no crea ni edita pedidos desde esta pantalla (no la ve). Consulte la sección 3.

### 2.4 Rutas y mapa

En **Rutas**:

1. Revise **Restricciones operativas**. Si hay una zona Centro Histórico configurada, los vehículos diésel no pueden tener paradas ni tramos en ese ámbito. El polígono en producción es **configurable y, en el estado actual, SIMULADO: no es un límite oficial**. El operador **no** guarda esa zona (solo el administrador).
2. El aviso de **tráfico en vivo** indica el estado del proveedor. Hoy está **desactivado** (**Pendiente de credencial**). No hay una fuente pública gratuita y sin clave razonable para Lima. Se usa el factor de congestión configurado y el semáforo de hora punta como respaldo. El sistema no inventa datos de tráfico.
3. En **Generar plan del día** elija la fecha y pulse **Generar rutas**. Un worker ejecuta el algoritmo (VRPTW + Green VRP) y lo compara con el vecino más cercano. La confirmación rechaza jornadas de más de 8 horas o sin un descanso de 1 hora cada 4 horas de conducción (Ley N.º 30264).
4. El **mapa del plan** muestra la partida, las paradas (con el color del semáforo de hora punta), las zonas de restricción y, si está activada, la capa de límites distritales INEI. Las zonas cuyo nombre empieza por DEMO o SIMULADO son ilustrativas.
5. En **Plan generado**, si el plan es aceptable, pulse **Confirmar ruta**. Eso asigna la ruta al conductor y genera un aviso in-app. Una ruta confirmada o en ejecución se puede **re-optimizar** (hasta 30 s) con un motivo: pedido nuevo, pedido cancelado, entrega fallida, vía o zona bloqueada, o congestión. Las paradas ya entregadas no se mueven.

![Rutas y restricciones](./imagenes/05-rutas.png)

*Figura 5. Rutas: restricciones operativas (Centro Histórico SIMULADO y tráfico en vivo desactivado), generación del plan y mapa. Fuente: producción, 03/12/2026 (America/Lima), solo lectura. No se pulsó «Generar rutas» ni «Guardar zona».*

![Mapa del plan](./imagenes/06-rutas-mapa.png)

*Figura 6. Mapa del plan, con límites distritales INEI y zona Centro Histórico marcada como SIMULADA. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

### 2.5 Tablero de sostenibilidad, PDF, GNV y compensación

En **Tablero** consulte los indicadores de un día (kilómetros, CO₂, combustible, soles, cumplimiento de ventanas y, si el factor de captura RN-018 está ratificado, el equivalente en árboles). Si un dato no está ratificado, se muestra como Pendiente; no se inventa la cifra.

En la misma pantalla:

- **Reporte PDF de sostenibilidad** descarga un PDF del período (hasta 31 días) con emisiones, combustible, costos locales (RN-017), ahorro frente al vecino más cercano y cumplimiento de ventanas.
- **Plan de compensación de carbono** estima los árboles necesarios, sugiere proyectos locales, proyecta el año, propone un plan para ser carbono neutral en 3 años y evalúa el ROI de convertir la flota a GNV (hasta 31 días).

![Tablero](./imagenes/07-tablero.png)

*Figura 7. Tablero, reporte PDF y plan de compensación / GNV. Las cifras corresponden al período de demostración 02/11/2026–27/11/2026 y son **simuladas**. Fuente: producción, 03/12/2026 (America/Lima), consulta de solo lectura.*

## 3. Cliente

El cliente solo ve **Mis preferencias**. No tiene acceso a Flota, Pedidos (como operador), Rutas ni Tablero.

En esa pantalla:

- Registra el horario en el que prefiere recibir las entregas, un punto de referencia y cualquier restricción de acceso. Pulse **Guardar preferencias**. El optimizador usa el horario como restricción suave.
- En **Estado de mis pedidos** consulta el estado de los pedidos de su comercio. **No puede crear ni editar pedidos.** Si necesita un cambio, debe pedirlo al operador o al administrador.

![Mis preferencias del cliente](./imagenes/12-preferencias-cliente.png)

*Figura 8. Mis preferencias y consulta de pedidos del comercio. Fuente: entorno local con datos de demostración simulados, 03/12/2026 (America/Lima). No es una sesión de producción.*

## 4. Conductor

El conductor entra a **Modo conductor**. También puede abrir **Flota** en consulta (no registra ni edita unidades).

### 4.1 Bandeja de avisos

Cuando un operador o un administrador **confirma** o **re-optimiza** una ruta, aparece un aviso en **Avisos** (tipos `RUTA_CONFIRMADA` y `RUTA_REOPTIMIZADA`), con estado leído o no leído. Pulse **Marcar como leído** cuando lo haya revisado.

El canal externo de **correo SMTP** está **Pendiente de credencial**. Si no hay servidor de correo configurado, el aviso in-app se crea igual y el envío externo queda omitido (no se inventa un envío).

### 4.2 Jornada, entrega y mapa

En **Su jornada** ve la ruta confirmada del día: unidad, secuencia de paradas, hora estimada de llegada, referencia, semáforo de congestión y estado de la parada. En cada parada pendiente puede **Confirmar entrega** (marcarla como entregada o fallida, con motivo si falla) y **Guardar resultado**. **Ver mapa** es opcional: la lista de paradas no lo espera y no se descarga hasta abrirlo.

### 4.3 Caché offline

Si no hay red al abrir la jornada, el sistema muestra la **última ruta conocida** guardada en el navegador (`localStorage`) y el aviso «Modo sin conexión: se muestra la última ruta conocida (puede estar desactualizada)». Esa caché es un respaldo mínimo; no sustituye una operación offline completa ni sincroniza entregas hechas sin conexión.

![Modo conductor](./imagenes/11-modo-conductor.png)

*Figura 9. Modo conductor: bandeja de avisos (uno sin leer) y jornada de demostración. Fuente: entorno local con datos simulados, 03/12/2026 (America/Lima). No es una sesión de producción.*

## 5. Qué queda Pendiente

| Tema | Estado |
|---|---|
| Tráfico en vivo real (proveedor Waze, Google o TomTom) | **Pendiente de credencial.** Interfaz y fallback de hora punta existen; sin clave no se inventan datos. |
| Correo SMTP al conductor | **Pendiente de credencial SMTP.** La bandeja in-app sí está. |
| Disponibilidad medida 99,5 % y carga 1 000×50 | No evidenciados en un ensayo de cierre. |
| Manuales de este paquete | Este documento y el [Manual de administrador](./Manual%20de%20administrador%20V_1_0_0.md) cubren el uso del sistema al 03/12/2026. |

**Fuentes:** pantallas y código de `main` al 03/12/2026 (PRs #53 y #54 incluidos), capturas de producción en solo lectura y capturas locales de demostración para Conductor y Cliente.
