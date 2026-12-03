import uuid
from datetime import UTC, date, datetime, time

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.entities import LogAuditoria, Usuario
from app.services.paginacion import paginar_filas


def registrar(
    db: Session,
    *,
    id_usuario: uuid.UUID | None,
    accion: str,
    tabla: str | None,
    registro_id: uuid.UUID | None,
    ip: str | None,
    anteriores: dict | None = None,
    nuevos: dict | None = None,
) -> None:
    db.add(
        LogAuditoria(
            id_usuario=id_usuario,
            accion=accion,
            tabla_afectada=tabla,
            registro_id=registro_id,
            datos_anteriores=anteriores,
            datos_nuevos=nuevos,
            ip_origen=ip,
        )
    )


def _contiene(valor: str | None) -> str | None:
    if valor is None:
        return None
    texto = valor.strip()
    if not texto:
        return None
    # Escapa comodines de ILIKE; no los elimina (acciones como crear_vehiculo).
    return (
        texto[:80]
        .replace("\\", "")
        .replace("%", r"\%")
        .replace("_", r"\_")
    )


def listar_eventos(
    db: Session,
    *,
    usuario: str | None,
    accion: str | None,
    desde: date | datetime | None,
    hasta: date | datetime | None,
    page: int,
    limite: int,
) -> dict:
    consulta = (
        select(LogAuditoria, Usuario.email)
        .outerjoin(Usuario, Usuario.id_usuario == LogAuditoria.id_usuario)
        .order_by(LogAuditoria.creado_en.desc(), LogAuditoria.id_log.desc())
    )
    correo = _contiene(usuario)
    if correo:
        consulta = consulta.where(Usuario.email.ilike(f"%{correo}%", escape="\\"))
    verbo = _contiene(accion)
    if verbo:
        consulta = consulta.where(LogAuditoria.accion.ilike(f"%{verbo}%", escape="\\"))
    if desde is not None:
        inicio = (
            datetime.combine(desde, time.min, tzinfo=UTC)
            if isinstance(desde, date) and not isinstance(desde, datetime)
            else desde
        )
        consulta = consulta.where(LogAuditoria.creado_en >= inicio)
    if hasta is not None:
        if isinstance(hasta, date) and not isinstance(hasta, datetime):
            fin = datetime.combine(hasta, time.max, tzinfo=UTC)
        else:
            fin = hasta
        consulta = consulta.where(LogAuditoria.creado_en <= fin)
    filas, meta = paginar_filas(db, consulta, page, limite)
    items = []
    for log, email in filas:
        items.append(
            {
                "id_log": log.id_log,
                "id_usuario": log.id_usuario,
                "email": email,
                "accion": log.accion,
                "tabla_afectada": log.tabla_afectada,
                "registro_id": log.registro_id,
                "ip_origen": str(log.ip_origen) if log.ip_origen is not None else None,
                "creado_en": log.creado_en,
            }
        )
    return {"items": items, **meta}
