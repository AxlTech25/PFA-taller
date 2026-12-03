from pydantic import BaseModel, Field


class EstadoCentroHistorico(BaseModel):
    configurada: bool
    oficial: bool = False
    nombre: str | None = None
    aviso: str


class EstadoTrafico(BaseModel):
    proveedor: str
    estado: str
    fallback: str
    aviso: str


class EstadoRestricciones(BaseModel):
    centro_historico: EstadoCentroHistorico
    trafico: EstadoTrafico


class CentroHistoricoIn(BaseModel):
    geometria: dict
    nombre: str | None = Field(None, max_length=150)
