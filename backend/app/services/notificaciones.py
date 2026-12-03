"""Bandeja in-app para el conductor y canal externo opcional.

El canal externo (correo SMTP) solo se intenta si hay credenciales en el
entorno. Si faltan, el aviso queda en la bandeja y estado_envio es
OMITIDO_SIN_CREDENCIAL. No se agregan dependencias ni se imprimen secretos.
"""

from __future__ import annotations

import os
import smtplib
import uuid
from datetime import UTC, datetime
from email.message import EmailMessage

from fastapi import HTTPException
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.entities import Conductor, Notificacion, Usuario
from app.services.paginacion import paginar_entidades

TIPOS = ("RUTA_CONFIRMADA", "RUTA_REOPTIMIZADA")


def _smtp_configurado() -> bool:
    return bool((os.environ.get("SMTP_HOST") or "").strip())


def _enviar_correo(destinatario: str, titulo: str, cuerpo: str) -> str:
    host = (os.environ.get("SMTP_HOST") or "").strip()
    if not host:
        return "OMITIDO_SIN_CREDENCIAL"
    puerto = int((os.environ.get("SMTP_PORT") or "587").strip() or "587")
    usuario = (os.environ.get("SMTP_USER") or "").strip()
    remitente = (os.environ.get("SMTP_FROM") or usuario or "").strip()
    if not remitente:
        return "OMITIDO_SIN_CREDENCIAL"
    mensaje = EmailMessage()
    mensaje["Subject"] = titulo
    mensaje["From"] = remitente
    mensaje["To"] = destinatario
    mensaje.set_content(cuerpo)
    try:
        # La contraseña se lee solo para autenticar; nunca se registra ni se
        # incluye en excepciones relanzadas.
        clave = os.environ.get("SMTP_PASSWORD") or ""
        with smtplib.SMTP(host, puerto, timeout=8) as smtp:
            smtp.ehlo()
            if (os.environ.get("SMTP_STARTTLS") or "1").strip() not in {"0", "false", "False"}:
                smtp.starttls()
                smtp.ehlo()
            if usuario:
                smtp.login(usuario, clave)
            smtp.send_message(mensaje)
        return "ENVIADO"
    except (OSError, smtplib.SMTPException):
        return "FALLO_ENVIO"


def avisar_conductor(
    db: Session,
    *,
    id_conductor: uuid.UUID,
    tipo: str,
    titulo: str,
    cuerpo: str,
    id_ruta: uuid.UUID | None,
) -> Notificacion | None:
    if tipo not in TIPOS:
        tipo = "RUTA_CONFIRMADA"
    conductor = db.get(Conductor, id_conductor)
    if conductor is None or conductor.id_usuario is None:
        return None
    usuario = db.get(Usuario, conductor.id_usuario)
    estado = "OMITIDO_SIN_CREDENCIAL"
    canal = "IN_APP"
    if usuario is not None and usuario.email and _smtp_configurado():
        estado = _enviar_correo(usuario.email, titulo, cuerpo)
        canal = "EMAIL" if estado == "ENVIADO" else "IN_APP"
    fila = Notificacion(
        id_usuario=conductor.id_usuario,
        tipo=tipo,
        titulo=titulo,
        cuerpo=cuerpo,
        id_ruta=id_ruta,
        canal_externo=canal,
        estado_envio=estado,
    )
    db.add(fila)
    db.flush()
    return fila


def listar_propias(db: Session, actor: Usuario, page: int, limite: int) -> dict:
    consulta = (
        select(Notificacion)
        .where(Notificacion.id_usuario == actor.id_usuario)
        .order_by(Notificacion.creado_en.desc(), Notificacion.id_notificacion.desc())
    )
    pagina = paginar_entidades(db, consulta, page, limite)
    pagina["no_leidas"] = int(
        db.scalar(
            select(func.count()).where(
                Notificacion.id_usuario == actor.id_usuario,
                Notificacion.leida.is_(False),
            )
        )
        or 0
    )
    return pagina


def marcar_leida(db: Session, actor: Usuario, id_notificacion: uuid.UUID) -> Notificacion:
    fila = db.get(Notificacion, id_notificacion)
    if fila is None or fila.id_usuario != actor.id_usuario:
        raise HTTPException(status_code=404, detail="Notificación no encontrada")
    if not fila.leida:
        fila.leida = True
        fila.leida_en = datetime.now(UTC)
        db.commit()
        db.refresh(fila)
    return fila
