from typing import Annotated

from fastapi import APIRouter, Depends, Query, Request, status
from sqlalchemy.orm import Session

from app.core.deps import ESCRITURA_PEDIDOS, LECTURA_PEDIDOS_O_PROPIO, ip_de, require_roles
from app.db.session import get_db
from app.models.entities import Usuario
from app.schemas.pagina import Pagina
from app.schemas.pedido import PedidoCreado, PedidoCreate, PedidoOut
from app.services import pedidos as servicio

router = APIRouter(prefix="/pedidos", tags=["Pedidos"])


@router.get("", response_model=Pagina[PedidoOut])
def listar(
    db: Annotated[Session, Depends(get_db)],
    actor: Annotated[Usuario, Depends(require_roles(*LECTURA_PEDIDOS_O_PROPIO))],
    page: Annotated[int, Query(ge=1)] = 1,
    limite: Annotated[int, Query(ge=1, le=50)] = 12,
) -> dict:
    return servicio.listar_pedidos(db, actor, page, limite)


@router.post("", response_model=PedidoCreado, status_code=status.HTTP_201_CREATED)
def crear(
    datos: PedidoCreate,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    actor: Annotated[Usuario, Depends(require_roles(*ESCRITURA_PEDIDOS))],
) -> dict:
    pedido = servicio.crear_pedido(db, datos, actor, ip_de(request))
    cuerpo = servicio.salida_pedido(db, pedido, actor.rol)
    cuerpo["mensaje"] = "Pedido registrado correctamente"
    return cuerpo
