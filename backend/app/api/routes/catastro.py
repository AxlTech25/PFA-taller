from typing import Annotated

from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

from app.core.deps import ESCRITURA_CATASTRO, LECTURA_CATASTRO, ip_de, require_roles
from app.db.session import get_db
from app.models.entities import Usuario
from app.schemas.catastro import ImportacionCatastro, ListadoCatastro, ResultadoImportacion
from app.services import catastro as servicio

router = APIRouter(prefix="/rutas", tags=["Mapa"])


@router.get(
    "/catastro-inei",
    response_model=ListadoCatastro,
    summary="Límites distritales cargados (IMP-11)",
    description=(
        "Polígonos importados por un administrador desde un archivo del IDE INEI "
        "(GPKG o WFS). No se consultan en línea. Independiente de distrito_cobertura."
    ),
)
def listar(
    db: Annotated[Session, Depends(get_db)],
    _actor: Annotated[Usuario, Depends(require_roles(*LECTURA_CATASTRO))],
) -> dict:
    return servicio.listar(db)


@router.post(
    "/catastro-inei",
    response_model=ResultadoImportacion,
    summary="Importar catastro INEI desde GeoJSON o CSV (IMP-11)",
    description=(
        "Carga un recorte de límites distritales. El cuerpo es JSON (el navegador lee el "
        "archivo); no hay descarga automática. Los archivos etiquetados como muestra de "
        "prueba se rechazan. Tope: 200 distritos."
    ),
)
def importar(
    datos: ImportacionCatastro,
    request: Request,
    db: Annotated[Session, Depends(get_db)],
    actor: Annotated[Usuario, Depends(require_roles(*ESCRITURA_CATASTRO))],
) -> dict:
    return servicio.importar(
        db,
        datos.formato,
        datos.contenido,
        datos.fuente,
        actor,
        ip_de(request),
    )
