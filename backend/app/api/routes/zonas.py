from typing import Annotated

from fastapi import APIRouter, Depends, Request, status
from sqlalchemy.orm import Session

from app.core.deps import ESCRITURA_ZONA_CENTRO, LECTURA_RUTAS, ip_de, require_roles
from app.db.session import get_db
from app.models.entities import Usuario
from app.schemas.restricciones import CentroHistoricoIn, EstadoRestricciones
from app.schemas.zona import ListadoZonas
from app.services import zonas as servicio

router = APIRouter(prefix="/rutas", tags=["Mapa"])


@router.get(
    "/zonas-restriccion",
    response_model=ListadoZonas,
    summary="Zonas de restricción activas",
    description=(
        "Polígonos para el overlay del mapa (US-013). "
        "Las filas cuyo nombre empieza por DEMO son ilustrativas: "
        "no son el catastro del INEI ni el límite oficial de una reserva o de una zona de riesgo."
    ),
)
def listar(
    db: Annotated[Session, Depends(get_db)],
    _actor: Annotated[Usuario, Depends(require_roles(*LECTURA_RUTAS))],
) -> dict:
    return servicio.listar(db)


@router.get(
    "/estado-restricciones",
    response_model=EstadoRestricciones,
    summary="Estado de la zona Centro Histórico y del tráfico en vivo",
    description=(
        "Indica si hay un polígono configurable de Centro Histórico (RES-N4) y "
        "el estado del proveedor de tráfico en vivo. Sin credencial de un "
        "proveedor externo el tráfico queda desactivado o pendiente de credencial; "
        "no se inventan datos. El factor de congestión y el semáforo de hora punta "
        "siguen como respaldo."
    ),
)
def consultar_estado(
    db: Annotated[Session, Depends(get_db)],
    _actor: Annotated[Usuario, Depends(require_roles(*LECTURA_RUTAS))],
) -> dict:
    return servicio.estado_restricciones(db)


@router.post(
    "/zonas-restriccion/centro-historico",
    response_model=EstadoRestricciones,
    status_code=status.HTTP_200_OK,
    summary="Registrar o actualizar la zona Centro Histórico (configurable)",
    description=(
        "Carga un polígono GeoJSON de tipo CENTRO_HISTORICO. Solo Administrador. "
        "El polígono es configurable y no se presenta como un límite oficial. "
        "No se incluye un trazado oficial en el sistema: debe aportarlo quien configure."
    ),
)
def registrar_centro(
    datos: CentroHistoricoIn,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    actor: Annotated[Usuario, Depends(require_roles(*ESCRITURA_ZONA_CENTRO))],
) -> dict:
    return servicio.registrar_centro_historico(
        db, datos.geometria, datos.nombre, actor, ip_de(request)
    )
