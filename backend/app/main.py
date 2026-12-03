from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import (
    auditoria,
    auth,
    catastro,
    clientes,
    conductores,
    health,
    indicadores,
    modo,
    optimizaciones,
    pedidos,
    rutas,
    usuarios,
    vehiculos,
    zonas,
)
from app.core.config import settings
from app.core.errores import traducir_validacion
from app.core.middleware import RespuestaEficienteMiddleware, SecurityHeadersMiddleware

app = FastAPI(
    title="EcoLogística Lima",
    version="1.0.0-MVP",
    description=(
        "API del MVP: rutas VRPTW, tablero iniciado, modo conductor "
        "(secuencia, hora estimada y alertas de la ruta confirmada del día) "
        "y zonas de restricción en el mapa. La ruta alternativa más segura "
        "evita zonas de riesgo y la reserva ecológica es restricción dura (RN-013)."
    ),
)

# CORSMiddleware va al final: en Starlette el último agregado es el más externo
# y así las cabeceras CORS cubren también la respuesta del middleware de seguridad.
app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(RespuestaEficienteMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(auth.router)
app.include_router(auditoria.router)
app.include_router(usuarios.router)
app.include_router(vehiculos.router)
app.include_router(conductores.router)
app.include_router(clientes.router)
app.include_router(pedidos.router)
app.include_router(optimizaciones.router)
app.include_router(zonas.router)
app.include_router(catastro.router)
app.include_router(rutas.router)
app.include_router(modo.router)
app.include_router(indicadores.router)


@app.exception_handler(RequestValidationError)
async def errores_de_validacion(request: Request, exc: RequestValidationError) -> JSONResponse:
    return JSONResponse(status_code=422, content={"detail": traducir_validacion(exc)})


@app.get("/", tags=["Salud"])
def raiz() -> dict:
    return {
        "nombre": "EcoLogística Lima",
        "version": "1.0.0-MVP",
        "docs": "/docs",
    }
