import uuid
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, field_validator, model_validator

RolUsuario = Literal["ADMIN", "GERENTE", "OPERADOR", "CONDUCTOR", "AUDITOR", "CLIENTE"]
EstadoAlta = Literal["ACTIVO", "INACTIVO"]
EstadoUsuario = Literal["ACTIVO", "INACTIVO", "BLOQUEADO"]


class UsuarioCreate(BaseModel):
    email: EmailStr
    password: str
    rol: RolUsuario
    estado: EstadoAlta = "ACTIVO"
    id_cliente: uuid.UUID | None = None

    @field_validator("email")
    @classmethod
    def normalizar_email(cls, valor: str) -> str:
        return valor.strip().lower()

    @field_validator("password")
    @classmethod
    def clave_valida(cls, valor: str) -> str:
        if len(valor) < 8:
            raise ValueError("La contraseña debe tener al menos 8 caracteres")
        if len(valor) > 128:
            raise ValueError("La contraseña es demasiado larga")
        return valor

    @model_validator(mode="after")
    def vincular_cliente(self) -> "UsuarioCreate":
        if self.rol == "CLIENTE" and self.id_cliente is None:
            raise ValueError("Un usuario CLIENTE debe estar vinculado a un cliente")
        if self.rol != "CLIENTE" and self.id_cliente is not None:
            raise ValueError("Solo el rol CLIENTE puede vincularse a un cliente")
        return self


class UsuarioUpdate(BaseModel):
    rol: RolUsuario | None = None
    estado: EstadoUsuario | None = None
    id_cliente: uuid.UUID | None = None

    def hay_cambios(self) -> bool:
        return (
            self.rol is not None
            or self.estado is not None
            or "id_cliente" in self.model_fields_set
        )


class UsuarioOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id_usuario: uuid.UUID
    email: str
    rol: str
    estado: str
    intentos_fallidos: int
    bloqueado_hasta: datetime | None = None
    id_cliente: uuid.UUID | None = None
    nombre_cliente: str | None = None


class UsuarioCreado(UsuarioOut):
    mensaje: str
