import uuid
from typing import Annotated

from fastapi import APIRouter, Depends, Query, Request, status
from sqlalchemy.orm import Session

from app.core.deps import ESCRITURA_PEDIDOS, LECTURA_PEDIDOS_O_PROPIO, ip_de, require_roles
from app.db.session import get_db
from app.models.entities import Usuario
from app.schemas.pagina import Pagina
from app.schemas.pedido import PedidoCreado, PedidoCreate, PedidoOut, PedidoUpdate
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


@router.put(
    "/{id_pedido}",
    response_model=PedidoCreado,
    summary="Editar un pedido pendiente (RF-02)",
    description=(
        "Actualiza un pedido en estado PENDIENTE que aún no forma parte de una ruta "
        "CONFIRMADA o EN_EJECUCION. La validación es la misma que en el alta "
        "(consentimiento, cobertura, ventana, peso y volumen). Si el pedido está en un "
        "plan BORRADOR, ese plan se descarta (rutas del mismo job pasan a CANCELADA) "
        "para no confirmar una secuencia obsoleta. Un pedido en ruta activa se rechaza "
        "con 409: use la re-optimización (RF-07)."
    ),
)
def actualizar(
    id_pedido: uuid.UUID,
    datos: PedidoUpdate,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    actor: Annotated[Usuario, Depends(require_roles(*ESCRITURA_PEDIDOS))],
) -> dict:
    pedido, mensaje, _descartados = servicio.actualizar_pedido(
        db, id_pedido, datos, actor, ip_de(request)
    )
    cuerpo = servicio.salida_pedido(db, pedido, actor.rol)
    cuerpo["mensaje"] = mensaje
    return cuerpo


@router.post(
    "/{id_pedido}/cancelar",
    response_model=PedidoCreado,
    summary="Cancelar un pedido pendiente (RF-02)",
    description=(
        "Pasa a CANCELADO un pedido PENDIENTE que no está en una ruta confirmada o en "
        "ejecución. Si formaba parte de un plan BORRADOR, ese plan se descarta. Si ya "
        "está en una ruta activa, responda 409 y use la re-optimización indicando una "
        "cancelación."
    ),
)
def cancelar(
    id_pedido: uuid.UUID,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    actor: Annotated[Usuario, Depends(require_roles(*ESCRITURA_PEDIDOS))],
) -> dict:
    pedido, mensaje, _descartados = servicio.cancelar_pedido(db, id_pedido, actor, ip_de(request))
    cuerpo = servicio.salida_pedido(db, pedido, actor.rol)
    cuerpo["mensaje"] = mensaje
    return cuerpo
