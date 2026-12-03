import uuid
from datetime import datetime

from pydantic import BaseModel, ConfigDict


class EventoAuditoriaOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id_log: uuid.UUID
    id_usuario: uuid.UUID | None
    email: str | None = None
    accion: str
    tabla_afectada: str | None
    registro_id: uuid.UUID | None
    ip_origen: str | None
    creado_en: datetime
