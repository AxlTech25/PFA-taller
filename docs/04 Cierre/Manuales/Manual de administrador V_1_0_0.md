[← Volver al reporte de estado](../01%20Reporte%20de%20Estado%20V_1_0_7.md)

# UNIVERSIDAD CONTINENTAL
## Taller de Proyectos 2 — Escuela Profesional de Ingeniería de Sistemas e Informática

# Manual de administrador

- **Sistema:** EcoLogística Lima – Optimizador de Rutas Sostenibles para DistriRápido S.A.C.
- **Público:** roles **Administrador** y **Auditor**
- **Versión:** 1.0.0
- **Fecha:** 03/12/2026 (America/Lima)
- **Sitio de producción:** [https://ecologistica-lima-beige.vercel.app](https://ecologistica-lima-beige.vercel.app)
- **API de producción:** [https://api-production-b8dfa3c0.up.railway.app](https://api-production-b8dfa3c0.up.railway.app) (salud en `/health`, contrato en `/docs`)

> **Datos de demostración.** Pedidos, rutas, indicadores y placas `DMO-*` son **datos simulados**. No se presentan como operación real de DistriRápido. La zona de Centro Histórico en producción es **SIMULADA – no oficial, aproximado**.
>
> **Secretos.** Este manual nombra variables de entorno, nunca sus valores. No copie contraseñas, tokens ni claves de API a un documento ni a una captura.
>
> **Alcance parcial.** Tráfico en vivo real y correo SMTP: **Pendiente de credencial**.

Las capturas de este manual se tomaron en producción con una sesión de Administrador, en **solo lectura** (no se generaron, confirmaron ni re-optimizaron rutas; no se importó catastro ni se guardó la zona). El inicio de sesión deja un evento en la bitácora, como cualquier acceso auténtico.

El uso de Operador, Cliente y Conductor está en el [Manual de usuario](./Manual%20de%20usuario%20V_1_0_0.md).

## 1. Roles Administrador y Auditor

| Capacidad | Administrador | Auditor |
|---|---|---|
| Menú | Flota, Conductores, Pedidos, Rutas, Tablero, Usuarios, Auditoría, Catastro INEI | Flota, Conductores, Pedidos, Rutas, Tablero, Auditoría |
| Crear y desactivar usuarios | Sí | No (no ve Usuarios) |
| Registrar o editar flota, conductores y pedidos | Sí | No (consulta; no registra ni edita) |
| Generar y confirmar rutas | Sí | No |
| Re-optimizar una ruta confirmada o en ejecución | Sí | No |
| Configurar la zona Centro Histórico | Sí | No |
| Importar catastro INEI | Sí | No |
| Consultar la bitácora RF-012 (solo lectura) | Sí | Sí |
| Tablero, PDF y plan de compensación / GNV | Sí | Sí (consulta y cálculo del plan; no cambia la configuración de despliegue) |

No hay un usuario semilla de Auditor (`SEED_*` no incluye ese rol). Un administrador lo crea en **Usuarios**, si hace falta.

Inicio de sesión: igual que en el manual de usuario (correo, contraseña, **Entrar**). Tres fallos bloquean la cuenta 15 minutos. La sesión dura 8 horas (`JWT` de 480 minutos).

![Inicio de sesión](./imagenes/01-login.png)

*Figura 1. Inicio de sesión. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

## 2. Usuarios

Solo el **administrador** abre **Usuarios**. Crea cuentas, asigna un rol (Administrador, Gerente, Operador, Conductor, Auditor o Cliente), asocia un cliente cuando el rol es Cliente, y activa o desactiva el acceso (Activo / Inactivo). El operador no administra usuarios.

![Usuarios](./imagenes/08-usuarios.png)

*Figura 2. Administración de cuentas y roles. Fuente: producción, 03/12/2026 (America/Lima), solo lectura. No se muestran contraseñas.*

Las cuentas de demostración se crean al arrancar si `SEED_ON_STARTUP=true` y las contraseñas `SEED_*` correspondientes están definidas (mínimo 8 caracteres). Si una contraseña queda vacía, ese usuario no se siembra. Correos por defecto (configurables con `SEED_*_EMAIL`):

- `SEED_ADMIN_EMAIL` (defecto `admin@distrirapido.example.com`)
- `SEED_OPERADOR_EMAIL` (defecto `operador@distrirapido.example.com`)
- `SEED_GERENTE_EMAIL` (defecto `gerente@distrirapido.example.com`)
- `SEED_CONDUCTOR_EMAIL` (defecto `conductor@distrirapido.example.com`)
- `SEED_CLIENTE_EMAIL` (defecto `cliente@distrirapido.example.com`)

## 3. Flota y tipo de combustible

En **Flota** el administrador registra unidades y actualiza estado, factor de emisión y **tipo de combustible** (Diésel, GNV, Gasolina o Eléctrico). Ese dato alimenta la restricción de diésel descrita en la sección 4.

![Flota](./imagenes/02-flota.png)

*Figura 3. Flota con tipo de combustible. Fuente: producción, 03/12/2026 (America/Lima), solo lectura. Unidades DMO-* de demostración.*

## 4. Zona Centro Histórico y restricción diésel

En **Rutas**, sección **Restricciones operativas**, el administrador puede registrar o actualizar un polígono GeoJSON de tipo `CENTRO_HISTORICO` (**Guardar zona configurable**). El nombre y la fuente deben dejar claro si el polígono es oficial o no.

En el estado actual de producción hay una zona configurada, marcada **SIMULADA – no oficial, aproximado**. No se presente como límite oficial del Centro Histórico de Lima. Mientras esa zona exista, los vehículos con combustible **Diésel** no pueden tener paradas ni tramos en ese ámbito; el optimizador y la confirmación de la ruta lo respetan. Sin polígono, la restricción queda inactiva.

El operador y el auditor ven el aviso y el mapa; solo el administrador guarda la zona. En estas capturas **no** se pulsó «Guardar zona configurable».

El **tráfico en vivo** aparece en la misma sección. Hoy está **desactivado** (**Pendiente de credencial** de proveedor). El respaldo es el factor de congestión y el semáforo de hora punta. Sin `TRAFICO_PROVEEDOR` y `TRAFICO_API_KEY` el sistema no inventa datos ni llama a un proveedor.

![Restricciones en Rutas](./imagenes/05-rutas.png)

*Figura 4. Restricciones operativas: zona Centro Histórico SIMULADA y tráfico en vivo desactivado. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

## 5. Importación del catastro INEI

En **Catastro INEI** el administrador importa un recorte de límites distritales obtenido del IDE INEI (ide.inei.gob.pe; el origen habitual es GPKG o WFS). No hay una API pública estable para consultarlos en línea. El formulario acepta archivos **.geojson**, **.json** o **.csv**. Esta capa no reemplaza las envolventes operativas de cobertura. Los archivos de muestra de prueba se rechazan.

Al 02/12/2026 quedaron cargados en producción cuatro distritos oficiales de Lima Este (UBIGEO 150103 Ate, 150111 El Agustino, 150132 San Juan de Lurigancho y 150137 Santa Anita), con fuente IDE INEI / WFS `Interoperabilidad:ig_distrito`. En la captura **no** se importó un archivo nuevo.

![Catastro INEI](./imagenes/10-catastro.png)

*Figura 5. Límites distritales oficiales ya cargados. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

En el mapa de **Rutas** puede activarse la visualización de esos límites, junto a las zonas de restricción (las de nombre DEMO o SIMULADO son ilustrativas).

![Mapa con catastro y zona SIMULADA](./imagenes/06-rutas-mapa.png)

*Figura 6. Mapa del plan: límites INEI y zona Centro Histórico SIMULADA. Fuente: producción, 03/12/2026 (America/Lima), solo lectura.*

## 6. Optimización, confirmación y re-optimización

En **Rutas**, **Generar plan del día** encola el algoritmo en el worker (Redis). El resultado se compara con el vecino más cercano. La confirmación rechaza jornadas de más de 8 horas o sin un descanso de 1 hora cada 4 horas de conducción (Ley N.º 30264) y rechaza un plan diésel que atraviese la zona Centro Histórico, si está configurada.

**Confirmar ruta** deja la ruta asignada y crea un aviso in-app para el conductor. El correo SMTP, si se desea como canal externo, es **Pendiente de credencial** (sección 9).

Una ruta **Confirmada** o **En ejecución** se puede re-optimizar (objetivo: 30 s o menos) con un motivo: pedido nuevo, pedido cancelado, entrega fallida, vía o zona bloqueada, o congestión. En esta sesión de capturas **no** se generó, confirmó ni re-optimizó ninguna ruta.

El detalle operativo para el operador está en el [Manual de usuario](./Manual%20de%20usuario%20V_1_0_0.md) §2.4.

## 7. Auditoría RF-012

**Auditoría** es un listado de solo lectura de la bitácora `log_auditoria`. Pueden entrar el administrador y el auditor. No se puede modificar ni borrar un registro.

Filtros: correo del usuario, acción y rango de fechas (**Filtrar**). La tabla muestra fecha, usuario (o «Sistema»), acción, tabla afectada e IP. La paginación recorre el historial.

![Auditoría RF-012](./imagenes/09-auditoria.png)

*Figura 7. Bitácora de auditoría, solo lectura. Fuente: producción, 03/12/2026 (America/Lima). El evento «login» de esta sesión es el acceso usado para la captura.*

## 8. Tablero, PDF y compensación / GNV

El administrador y el auditor consultan el **Tablero** (indicadores del día, reporte PDF de sostenibilidad y plan de compensación de carbono, incluida la proyección anual y el ROI de conversión a GNV). Si un factor no está ratificado, la cifra aparece como Pendiente; no se inventa. Las cifras de la captura son del período de demostración 02/11/2026–27/11/2026 y son **simuladas**.

![Tablero](./imagenes/07-tablero.png)

*Figura 8. Tablero, PDF y plan de compensación / GNV, con datos simulados del período DEMO. Fuente: producción, 03/12/2026 (America/Lima), consulta de solo lectura.*

## 9. Configuración y variables de entorno

No se indican valores secretos. Las contraseñas, `JWT_SECRET` y las claves de API se definen en el entorno (o en el `.env` local) y no se versionan.

### 9.1 Aplicación y datos

| Variable | Uso |
|---|---|
| `APP_ENV` | Entorno de la aplicación (por ejemplo `development`, `staging` o el valor de producción). |
| `DATABASE_URL` | Cadena de conexión a PostgreSQL/PostGIS. Si no está definida, se arma con `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT` y `POSTGRES_DB`. Sin contraseña de Postgres no arranca. |
| `REDIS_URL` | Redis de la cola del worker de optimización. |
| `JWT_SECRET` | Clave de firma de los tokens. Debe cambiarse fuera del valor de desarrollo. |
| `CORS_ORIGINS` | Orígenes permitidos, separados por coma. En la topología actual de producción el front (Vercel) llama a la API en el mismo origen mediante rewrites, de modo que no hace falta abrir CORS al navegador. |
| `PORT` | Puerto de la API (en Railway suele ser el que asigna la plataforma). |
| `PROCESO` | En el worker: `worker`. La API no usa ese valor. |
| `HOST` | En algunos entornos de Railway con red privada solo IPv6 puede hacer falta `HOST=::`. |

### 9.2 Semilla de demostración (`SEED_*`)

| Variable | Uso |
|---|---|
| `SEED_ON_STARTUP` | Si es `true`, el arranque (tras Alembic) carga los usuarios de demostración cuya contraseña está definida. |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Cuenta administradora. |
| `SEED_OPERADOR_EMAIL` / `SEED_OPERADOR_PASSWORD` | Cuenta operadora. |
| `SEED_GERENTE_EMAIL` / `SEED_GERENTE_PASSWORD` | Cuenta gerente. |
| `SEED_CONDUCTOR_EMAIL` / `SEED_CONDUCTOR_PASSWORD` | Cuenta conductora. Si la contraseña está definida, la semilla puede asignar además una ruta confirmada de demostración del día. |
| `SEED_CLIENTE_EMAIL` / `SEED_CLIENTE_PASSWORD` | Cuenta cliente. |

No existe `SEED_AUDITOR_*`. Una contraseña vacía omite a ese usuario. Las contraseñas de semilla son solo para la demostración en el entorno donde se definan.

### 9.3 Correo al conductor (`SMTP_*`) — Pendiente de credencial

El aviso in-app se crea siempre que se confirma o se re-optimiza una ruta. El envío por correo solo se intenta si hay `SMTP_HOST`.

| Variable | Uso |
|---|---|
| `SMTP_HOST` | Servidor SMTP. Si está vacío, el canal externo queda desactivado. |
| `SMTP_PORT` | Puerto (si no se indica, 587). |
| `SMTP_USER` | Usuario SMTP, si el servidor lo exige. |
| `SMTP_PASSWORD` | Contraseña SMTP (no documentar el valor). |
| `SMTP_FROM` | Remitente; si falta, se usa `SMTP_USER`. |
| `SMTP_STARTTLS` | STARTTLS activo salvo que valga `0` o `false`. |

Sin esas credenciales el estado de envío queda omitido y **no se inventa** un correo enviado. Hoy el alcance de este canal se declara **Pendiente de credencial SMTP**.

### 9.4 Tráfico en vivo (`TRAFICO_*`) — Pendiente de credencial

| Variable | Uso |
|---|---|
| `TRAFICO_PROVEEDOR` | Proveedor previsto: `tomtom`, `google` o `waze`. |
| `TRAFICO_API_KEY` | Clave del proveedor (no documentar el valor). |

Si faltan el proveedor o la clave, o no hay una integración real detrás, el estado es **DESACTIVADO**. El fallback sigue siendo el factor de congestión y el semáforo de hora punta. **Pendiente de credencial.** No se inventan velocidades ni incidentes.

## 10. Despliegue (Railway y Vercel), a nivel descriptivo

La topología que responde hoy es:

- **Interfaz (producción):** Vercel, proyecto de front con raíz `frontend`, Node 22, compilación `npm ci` / `npm run build`, salida `dist`. El archivo `frontend/vercel.json` reenvía las rutas de la API (incluido `/auditoria`) al servicio Railway y, cuando el navegador pide HTML en una ruta del SPA, sirve `index.html`.
- **API y worker:** Railway, entorno de producción, imagen de `backend/Dockerfile`. El **entrypoint** espera a la base, ejecuta `alembic upgrade head`, siembra si corresponde y arranca uvicorn. El worker usa las mismas `DATABASE_URL` y `REDIS_URL` y `PROCESO=worker`.
- **Base de datos:** imagen `postgis/postgis` (el Postgres gestionado de Railway no trae PostGIS).
- **Cola:** Redis en la red privada de Railway.

Un diseño alternativo (cinco servicios, front también en Railway con `Dockerfile.prod`) está descrito en el README del repositorio; **no** es la topología que atiende el sitio público actual. Este manual no cambia variables ni configuración en Railway o Vercel.

## 11. Alembic

Las migraciones viven en `backend/alembic/versions/`. El arranque de la API aplica automáticamente:

```
alembic upgrade head
```

En un entorno local, desde `backend` y con `DATABASE_URL` (o `POSTGRES_PASSWORD`) definida, el mismo comando deja el esquema al día. La revisión más reciente al corte de este manual es `011_pendientes_producto` (tipo de combustible en el vehículo y tabla de notificaciones in-app, entre otros). No se ejecutan migraciones a mano en producción desde este documento: las aplica el entrypoint en cada despliegue de la API.

Para bajar de revisión o fabricar una migración nueva use solo un entorno de desarrollo, con el flujo habitual de Alembic (`alembic revision` / `alembic downgrade`). No se documentan aquí comandos destructivos sobre datos de producción.

## 12. Qué queda Pendiente

| Tema | Estado |
|---|---|
| Tráfico en vivo real | **Pendiente de credencial** de `TRAFICO_PROVEEDOR` / `TRAFICO_API_KEY`. |
| Correo SMTP al conductor | **Pendiente de credencial** `SMTP_*`. La bandeja in-app sí está. |
| Usuario semilla Auditor | No existe `SEED_AUDITOR_*`; se crea a mano en Usuarios si hace falta. |
| Disponibilidad 99,5 % y ensayo de carga 1 000×50 | No evidenciados en un ensayo de cierre. |

**Fuentes:** código y pantallas de `main` al 03/12/2026, `backend/app/core/config.py`, `backend/app/optimizacion/trafico.py`, `backend/app/services/notificaciones.py`, `backend/entrypoint.sh`, `frontend/vercel.json`, README del repositorio (secciones de producción y de variables), capturas de producción en solo lectura.
