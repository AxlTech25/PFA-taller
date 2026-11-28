from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, Field


class ImportacionCatastro(BaseModel):
    formato: Literal["geojson", "csv"]
    contenido: str = Field(..., min_length=1, max_length=2_000_000)
    fuente: str = Field(
        default="IDE INEI",
        min_length=3,
        max_length=255,
        description="Origen del archivo (por ejemplo, recorte del GPKG o WFS de IDE INEI).",
    )


class DistritoCatastro(BaseModel):
    ubigeo: str
    nombre: str
    provincia: str | None = None
    departamento: str | None = None
    geometria: dict[str, Any]
    fuente: str
    es_muestra: bool
    cargado_en: datetime


class ListadoCatastro(BaseModel):
    advertencia: str
    total: int
    items: list[DistritoCatastro]


class ResultadoImportacion(BaseModel):
    mensaje: str
    advertencia: str
    insertados: int
    actualizados: int
    total: int
    items: list[DistritoCatastro]
