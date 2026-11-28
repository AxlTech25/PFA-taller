from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, load_only

from app.core.security import hash_password
from app.models.entities import Cliente, Usuario
from app.schemas.usuario import UsuarioCreate, UsuarioOut, UsuarioUpdate
from app.services.auditoria import registrar
from app.services.integridad import mensaje_integridad
from app.services.paginacion import paginar_entidades
from app.services.sanitizacion import exigir_textos_seguros

# El listado no necesita el hash de la contraseña ni las marcas de tiempo.
COLUMNAS_LISTADO = (
    Usuario.id_usuario,
    Usuario.email,
    Usuario.rol,
    Usuario.estado,
    Usuario.intentos_fallidos,
    Usuario.bloqueado_hasta,
    Usuario.id_cliente,
)



def _cliente_existente(db: Session, id_cliente):
    cliente = db.get(Cliente, id_cliente)
    if cliente is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return cliente


def _resolver_vinculo(db: Session, rol: str, id_cliente):
    if rol == "CLIENTE":
        if id_cliente is None:
            raise HTTPException(
                status_code=422,
                detail="Un usuario CLIENTE debe estar vinculado a un cliente",
            )
        _cliente_existente(db, id_cliente)
        return id_cliente
    if id_cliente is not None:
        raise HTTPException(
            status_code=422,
            detail="Solo el rol CLIENTE puede vincularse a un cliente",
        )
    return None


def consulta_listado():
    return select(Usuario).options(load_only(*COLUMNAS_LISTADO)).order_by(Usuario.email)


def listar_usuarios(db: Session, page: int, limite: int) -> dict:
    pagina = paginar_entidades(db, consulta_listado(), page, limite)
    ids = [usuario.id_cliente for usuario in pagina["items"] if usuario.id_cliente]
    nombres: dict = {}
    if ids:
        nombres = dict(
            db.execute(
                select(Cliente.id_cliente, Cliente.nombre).where(Cliente.id_cliente.in_(ids))
            ).all()
        )
    pagina["items"] = [
        UsuarioOut.model_validate(usuario).model_copy(
            update={"nombre_cliente": nombres.get(usuario.id_cliente)}
        )
        for usuario in pagina["items"]
    ]
    return pagina


def crear_usuario(db: Session, datos: UsuarioCreate, actor: Usuario, ip: str | None) -> Usuario:
    exigir_textos_seguros(
        db,
        id_usuario=actor.id_usuario,
        ip=ip,
        tabla="usuario",
        campos=[(datos.email, "email"), (datos.rol, "rol")],
    )
    id_cliente = _resolver_vinculo(db, datos.rol, datos.id_cliente)
    usuario = Usuario(
        email=datos.email,
        password_hash=hash_password(datos.password),
        rol=datos.rol,
        estado=datos.estado,
        intentos_fallidos=0,
        id_cliente=id_cliente,
    )
    db.add(usuario)
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        mensaje = mensaje_integridad(exc) or "No se pudo registrar el usuario"
        raise HTTPException(status_code=409, detail=mensaje) from exc
    db.refresh(usuario)
    registrar(
        db,
        id_usuario=actor.id_usuario,
        accion="crear_usuario",
        tabla="usuario",
        registro_id=usuario.id_usuario,
        ip=ip,
        nuevos={
            "email": usuario.email,
            "rol": usuario.rol,
            "estado": usuario.estado,
            "id_cliente": str(usuario.id_cliente) if usuario.id_cliente else None,
        },
    )
    db.commit()
    return usuario


def actualizar_usuario(
    db: Session, id_usuario, datos: UsuarioUpdate, actor: Usuario, ip: str | None
) -> Usuario:
    if not datos.hay_cambios():
        raise HTTPException(
            status_code=422,
            detail="Debe indicar el rol, el estado o el cliente vinculado",
        )
    usuario = db.get(Usuario, id_usuario)
    if usuario is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    if actor.id_usuario == usuario.id_usuario and datos.estado in {"INACTIVO", "BLOQUEADO"}:
        raise HTTPException(
            status_code=409, detail="No puede bloquear ni desactivar su propia cuenta"
        )
    anteriores = {
        "rol": usuario.rol,
        "estado": usuario.estado,
        "id_cliente": str(usuario.id_cliente) if usuario.id_cliente else None,
    }
    rol_final = datos.rol if datos.rol is not None else usuario.rol
    if "id_cliente" in datos.model_fields_set:
        id_final = datos.id_cliente
    elif datos.rol is not None and datos.rol != "CLIENTE":
        id_final = None
    else:
        id_final = usuario.id_cliente
    usuario.rol = rol_final
    usuario.id_cliente = _resolver_vinculo(db, rol_final, id_final)
    if datos.estado is not None:
        usuario.estado = datos.estado
        if datos.estado == "ACTIVO":
            usuario.intentos_fallidos = 0
            usuario.bloqueado_hasta = None
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        mensaje = mensaje_integridad(exc) or "No se pudo actualizar el usuario"
        raise HTTPException(status_code=409, detail=mensaje) from exc
    db.refresh(usuario)
    registrar(
        db,
        id_usuario=actor.id_usuario,
        accion="actualizar_usuario",
        tabla="usuario",
        registro_id=usuario.id_usuario,
        ip=ip,
        anteriores=anteriores,
        nuevos={
            "rol": usuario.rol,
            "estado": usuario.estado,
            "id_cliente": str(usuario.id_cliente) if usuario.id_cliente else None,
        },
    )
    db.commit()
    return usuario
