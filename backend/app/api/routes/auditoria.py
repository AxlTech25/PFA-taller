from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.core.deps import LECTURA_AUDITORIA, require_roles
from app.db.session import get_db
from app.models.entities import Usuario
from app.schemas.auditoria import EventoAuditoriaOut
from app.schemas.pagina import Pagina
from app.services import auditoria as servicio

router = APIRouter(prefix="/auditoria", tags=["Auditoría"])


@router.get(
    "",
    response_model=Pagina[EventoAuditoriaOut],
    summary="Consultar el log de auditoría (RF-012)",
    description=(
        "Listado de eventos críticos de `log_auditoria`, solo lectura. "
        "Filtra por usuario (correo), acción y rango de fechas. "
        "Visible para Administrador y Auditor. No permite modificar ni borrar registros."
    ),
)
def listar(
    db: Annotated[Session, Depends(get_db)],
    _actor: Annotated[Usuario, Depends(require_roles(*LECTURA_AUDITORIA))],
    usuario: Annotated[str | None, Query(max_length=80)] = None,
    accion: Annotated[str | None, Query(max_length=80)] = None,
    desde: Annotated[date | None, Query()] = None,
    hasta: Annotated[date | None, Query()] = None,
    page: Annotated[int, Query(ge=1)] = 1,
    limite: Annotated[int, Query(ge=1, le=50)] = 12,
) -> dict:
    return servicio.listar_eventos(
        db,
        usuario=usuario,
        accion=accion,
        desde=desde,
        hasta=hasta,
        page=page,
        limite=limite,
    )
