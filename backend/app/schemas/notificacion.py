import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict


class NotificacionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id_notificacion: uuid.UUID
    tipo: str
    titulo: str
    cuerpo: str
    id_ruta: uuid.UUID | None
    leida: bool
    leida_en: datetime | None
    estado_envio: str
    creado_en: datetime


class BandejaNotificaciones(BaseModel):
    items: list[NotificacionOut]
    total: int
    page: int
    page_size: int
    total_pages: int
    no_leidas: int
