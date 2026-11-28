"""IMP-11 · Importación del catastro distrital desde un archivo INEI.

No hay una API pública simple y estable del INEI adecuada para consultar
límites en producción. El administrador carga un recorte (GeoJSON o CSV)
obtenido del IDE INEI (GPKG o WFS en ide.inei.gob.pe). Esta tabla es
independiente de las envolventes operativas `distrito_cobertura`.
"""

from __future__ import annotations

import csv
import io
import json
from typing import Any

from fastapi import HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.models.entities import Usuario
from app.services.auditoria import registrar
from app.services.sanitizacion import exigir_textos_seguros

MAX_CARACTERES = 2_000_000
MAX_FEATURES = 200
ADVERTENCIA = (
    "Límites cargados por un administrador desde un archivo. "
    "No se descargan automáticamente del INEI. Confirme que el archivo "
    "corresponde al catastro oficial (IDE INEI, ide.inei.gob.pe: GPKG o WFS). "
    "Estos polígonos no sustituyen a las envolventes operativas de cobertura."
)
MENSAJE_MUESTRA = (
    "Este archivo está etiquetado como muestra de prueba y no se carga "
    "por la API de administración."
)
_CLAVES_UBIGEO = ("ubigeo", "iddist", "codubigeo", "ubigeo_dist", "id_ubigeo")
_CLAVES_NOMBRE = ("nombdist", "distrito", "nombre", "nom_dist", "name", "nomdist")
_CLAVES_PROVINCIA = ("nomprov", "provincia", "prov", "nom_prov")
_CLAVES_DEPARTAMENTO = ("nomdep", "departamento", "dpto", "nom_dep", "departamen")


def _props(crudo: Any) -> dict[str, Any]:
    if not isinstance(crudo, dict):
        return {}
    return {str(clave).strip().lower(): valor for clave, valor in crudo.items()}


def _dato(props: dict[str, Any], claves: tuple[str, ...]) -> str | None:
    for clave in claves:
        valor = props.get(clave)
        if valor is None or valor is False:
            continue
        texto = str(valor).strip()
        if texto:
            return texto
    return None


def _es_muestra(coleccion: dict[str, Any] | None, props: dict[str, Any]) -> bool:
    if props.get("es_muestra") is True:
        return True
    textos = [
        str(props.get("nombdist") or ""),
        str(props.get("nombre") or ""),
        str(props.get("advertencia") or ""),
        str((coleccion or {}).get("name") or ""),
    ]
    return any(
        "muestra de prueba" in texto.lower() or "muestra prueba" in texto.lower()
        for texto in textos
    )


def _ubigeo(valor: str | None) -> str:
    if not valor:
        raise HTTPException(status_code=422, detail="Falta el UBIGEO en una de las filas")
    codigo = valor.strip()
    if len(codigo) > 6 or not codigo.replace("-", "").isalnum():
        raise HTTPException(status_code=422, detail=f"UBIGEO inválido: {codigo}")
    return codigo


def _geometria_geojson(geom: Any) -> dict[str, Any]:
    if not isinstance(geom, dict) or geom.get("type") not in {"Polygon", "MultiPolygon"}:
        raise HTTPException(
            status_code=422,
            detail="Cada elemento debe tener una geometría Polygon o MultiPolygon",
        )
    if geom["type"] == "Polygon":
        return {"type": "MultiPolygon", "coordinates": [geom["coordinates"]]}
    return geom


def _filas_geojson(contenido: str) -> tuple[list[dict[str, Any]], bool]:
    try:
        data = json.loads(contenido)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=422, detail="El GeoJSON no es un JSON válido") from exc
    if data.get("type") == "Feature":
        features = [data]
        coleccion = None
    elif data.get("type") == "FeatureCollection" and isinstance(data.get("features"), list):
        features = data["features"]
        coleccion = data
    else:
        raise HTTPException(
            status_code=422,
            detail="Se espera un Feature o un FeatureCollection de GeoJSON",
        )
    if len(features) > MAX_FEATURES:
        raise HTTPException(
            status_code=422,
            detail=(
                f"El archivo supera el máximo de {MAX_FEATURES} distritos; "
                "recorte el área de interés (Lima)."
            ),
        )
    filas = []
    hay_muestra = False
    if coleccion and _es_muestra(coleccion, _props(coleccion.get("properties") or {})):
        hay_muestra = True
    for feature in features:
        if not isinstance(feature, dict):
            raise HTTPException(status_code=422, detail="Hay un elemento que no es un Feature")
        props = _props(feature.get("properties") or {})
        if _es_muestra(coleccion, props):
            hay_muestra = True
        filas.append(
            {
                "ubigeo": _ubigeo(_dato(props, _CLAVES_UBIGEO)),
                "nombre": _dato(props, _CLAVES_NOMBRE) or _ubigeo(_dato(props, _CLAVES_UBIGEO)),
                "provincia": _dato(props, _CLAVES_PROVINCIA),
                "departamento": _dato(props, _CLAVES_DEPARTAMENTO),
                "geometria": _geometria_geojson(feature.get("geometry")),
                "wkt": None,
            }
        )
    return filas, hay_muestra


def _filas_csv(contenido: str) -> tuple[list[dict[str, Any]], bool]:
    try:
        lector = csv.DictReader(io.StringIO(contenido))
    except csv.Error as exc:
        raise HTTPException(status_code=422, detail="El CSV no se pudo leer") from exc
    if lector.fieldnames is None:
        raise HTTPException(status_code=422, detail="El CSV no tiene cabecera")
    filas = []
    hay_muestra = False
    for crudo in lector:
        props = _props(crudo)
        if _es_muestra(None, props):
            hay_muestra = True
        wkt = _dato(props, ("wkt", "geometria_wkt", "geom_wkt"))
        geojson_txt = _dato(props, ("geojson", "geometria", "geometry"))
        geometria = None
        if geojson_txt and geojson_txt.lstrip().startswith("{"):
            try:
                geometria = _geometria_geojson(json.loads(geojson_txt))
            except json.JSONDecodeError as exc:
                raise HTTPException(
                    status_code=422,
                    detail="Un campo de geometría no es GeoJSON válido",
                ) from exc
        if geometria is None and not wkt:
            raise HTTPException(
                status_code=422,
                detail="Cada fila del CSV debe incluir wkt o un GeoJSON en el campo geometria",
            )
        filas.append(
            {
                "ubigeo": _ubigeo(_dato(props, _CLAVES_UBIGEO)),
                "nombre": _dato(props, _CLAVES_NOMBRE) or _ubigeo(_dato(props, _CLAVES_UBIGEO)),
                "provincia": _dato(props, _CLAVES_PROVINCIA),
                "departamento": _dato(props, _CLAVES_DEPARTAMENTO),
                "geometria": geometria,
                "wkt": wkt if geometria is None else None,
            }
        )
    if len(filas) > MAX_FEATURES:
        raise HTTPException(
            status_code=422,
            detail=(
                f"El archivo supera el máximo de {MAX_FEATURES} distritos; "
                "recorte el área de interés (Lima)."
            ),
        )
    return filas, hay_muestra


def _leer(formato: str, contenido: str) -> tuple[list[dict[str, Any]], bool]:
    if len(contenido) > MAX_CARACTERES:
        raise HTTPException(
            status_code=422,
            detail="El archivo es demasiado grande; use un recorte de Lima o Lima Este",
        )
    if formato == "geojson":
        return _filas_geojson(contenido)
    if formato == "csv":
        return _filas_csv(contenido)
    raise HTTPException(status_code=422, detail="Formato no soportado; use geojson o csv")


def _upsert(db: Session, fila: dict[str, Any], fuente: str, es_muestra: bool, id_usuario) -> str:
    if fila["geometria"] is not None:
        expresion = (
            "ST_Multi(ST_CollectionExtract(ST_MakeValid("
            "ST_SetSRID(ST_GeomFromGeoJSON(CAST(:geo AS text)), 4326)"
            "), 3))"
        )
        params = {"geo": json.dumps(fila["geometria"])}
    else:
        expresion = (
            "ST_Multi(ST_CollectionExtract(ST_MakeValid("
            "ST_SetSRID(ST_GeomFromText(CAST(:wkt AS text)), 4326)"
            "), 3))"
        )
        params = {"wkt": fila["wkt"]}
    params.update(
        {
            "ubigeo": fila["ubigeo"],
            "nombre": fila["nombre"][:120],
            "provincia": (fila["provincia"] or None),
            "departamento": (fila["departamento"] or None),
            "fuente": fuente[:255],
            "es_muestra": es_muestra,
            "cargado_por": id_usuario,
        }
    )
    existente = db.execute(
        text("SELECT 1 FROM limite_distrital WHERE ubigeo = :ubigeo"),
        {"ubigeo": fila["ubigeo"]},
    ).scalar()
    resultado = db.execute(
        text(
            f"""
            INSERT INTO limite_distrital (
              ubigeo, nombre, provincia, departamento, geometria, fuente, es_muestra, cargado_por
            )
            SELECT :ubigeo, :nombre, :provincia, :departamento, {expresion},
                   :fuente, :es_muestra, :cargado_por
            WHERE ST_IsValid({expresion})
              AND NOT ST_IsEmpty({expresion})
              AND ST_Intersects({expresion}, ST_MakeEnvelope(-84, -19, -68, 1, 4326))
            ON CONFLICT (ubigeo) DO UPDATE SET
              nombre = EXCLUDED.nombre,
              provincia = EXCLUDED.provincia,
              departamento = EXCLUDED.departamento,
              geometria = EXCLUDED.geometria,
              fuente = EXCLUDED.fuente,
              es_muestra = EXCLUDED.es_muestra,
              cargado_en = CURRENT_TIMESTAMP,
              cargado_por = EXCLUDED.cargado_por
            RETURNING ubigeo
            """
        ),
        params,
    ).scalar()
    if resultado is None:
        raise HTTPException(
            status_code=422,
            detail=(
                f"La geometría del UBIGEO {fila['ubigeo']} no es un polígono válido "
                "dentro del territorio peruano"
            ),
        )
    return "actualizado" if existente else "insertado"


def _items(db: Session, ubigeos: list[str] | None = None) -> list[dict[str, Any]]:
    sql = """
        SELECT ubigeo, nombre, provincia, departamento,
               ST_AsGeoJSON(geometria) AS geo, fuente, es_muestra, cargado_en
        FROM limite_distrital
    """
    params: dict[str, Any] = {}
    if ubigeos is not None:
        if not ubigeos:
            return []
        sql += " WHERE ubigeo = ANY(:ubigeos)"
        params["ubigeos"] = ubigeos
    sql += " ORDER BY nombre, ubigeo"
    filas = db.execute(text(sql), params).mappings().all()
    items = []
    for fila in filas:
        items.append(
            {
                "ubigeo": fila["ubigeo"],
                "nombre": fila["nombre"],
                "provincia": fila["provincia"],
                "departamento": fila["departamento"],
                "geometria": json.loads(fila["geo"]),
                "fuente": fila["fuente"],
                "es_muestra": bool(fila["es_muestra"]),
                "cargado_en": fila["cargado_en"],
            }
        )
    return items


def listar(db: Session) -> dict[str, Any]:
    items = _items(db)
    return {"advertencia": ADVERTENCIA, "total": len(items), "items": items}


def importar(
    db: Session,
    formato: str,
    contenido: str,
    fuente: str,
    actor: Usuario,
    ip: str | None,
    *,
    permitir_muestra: bool = False,
) -> dict[str, Any]:
    exigir_textos_seguros(
        db,
        id_usuario=actor.id_usuario,
        ip=ip,
        tabla="limite_distrital",
        campos=[(fuente, "fuente")],
    )
    filas, hay_muestra = _leer(formato, contenido)
    if not filas:
        raise HTTPException(status_code=422, detail="El archivo no contiene distritos")
    if hay_muestra and not permitir_muestra:
        raise HTTPException(status_code=422, detail=MENSAJE_MUESTRA)
    es_muestra = bool(hay_muestra and permitir_muestra)
    insertados = 0
    actualizados = 0
    for fila in filas:
        accion = _upsert(db, fila, fuente, es_muestra, actor.id_usuario)
        if accion == "insertado":
            insertados += 1
        else:
            actualizados += 1
    registrar(
        db,
        id_usuario=actor.id_usuario,
        accion="importar_catastro_inei",
        tabla="limite_distrital",
        registro_id=None,
        ip=ip,
        nuevos={
            "formato": formato,
            "fuente": fuente,
            "insertados": insertados,
            "actualizados": actualizados,
            "es_muestra": es_muestra,
            "ubigeos": [fila["ubigeo"] for fila in filas],
        },
    )
    db.commit()
    items = _items(db, [fila["ubigeo"] for fila in filas])
    mensaje = (
        f"Se importaron {insertados} límite(s) y se actualizaron {actualizados}."
        if not es_muestra
        else (
            "Muestra de prueba cargada solo en entorno de test: "
            f"{insertados} insertado(s), {actualizados} actualizado(s)."
        )
    )
    return {
        "mensaje": mensaje,
        "advertencia": ADVERTENCIA,
        "insertados": insertados,
        "actualizados": actualizados,
        "total": insertados + actualizados,
        "items": items,
    }
