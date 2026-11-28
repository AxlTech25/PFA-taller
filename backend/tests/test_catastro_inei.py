"""IMP-11 · Importación de catastro INEI desde archivo (sin API automática)."""

from pathlib import Path

from app.services import catastro as servicio
from tests.conftest import autenticar, crear_usuario

FIXTURES = Path(__file__).parent / "fixtures"
GEOJSON_MUESTRA = (FIXTURES / "catastro_inei_muestra.geojson").read_text()
CSV_MUESTRA = (FIXTURES / "catastro_inei_muestra.csv").read_text()

GEOJSON_IMPORTACION = """
{
  "type": "FeatureCollection",
  "name": "Recorte Lima Este para prueba de importación",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "UBIGEO": "990001",
        "NOMBDIST": "Distrito de importación",
        "PROVINCIA": "Lima",
        "DEPARTAMENTO": "Lima"
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [-76.9750, -12.0050],
          [-76.9740, -12.0050],
          [-76.9740, -12.0040],
          [-76.9750, -12.0040],
          [-76.9750, -12.0050]
        ]]
      }
    }
  ]
}
"""


def _admin(client, db, email: str):
    admin = crear_usuario(db, email=email, rol="ADMIN")
    return autenticar(client, admin.email)


def test_api_rechaza_la_muestra_y_acepta_un_recorte(client, db):
    headers = _admin(client, db, "admin.catastro@distrirapido.example.com")
    vacio = client.get("/rutas/catastro-inei", headers=headers)
    assert vacio.status_code == 200, vacio.text
    assert vacio.json()["total"] == 0
    assert "IDE INEI" in vacio.json()["advertencia"]

    rechazada = client.post(
        "/rutas/catastro-inei",
        headers=headers,
        json={"formato": "geojson", "contenido": GEOJSON_MUESTRA, "fuente": "fixture de test"},
    )
    assert rechazada.status_code == 422, rechazada.text
    assert "muestra de prueba" in rechazada.json()["detail"].lower()

    alta = client.post(
        "/rutas/catastro-inei",
        headers=headers,
        json={
            "formato": "geojson",
            "contenido": GEOJSON_IMPORTACION,
            "fuente": "Recorte de prueba (no es un límite oficial del INEI)",
        },
    )
    assert alta.status_code == 200, alta.text
    cuerpo = alta.json()
    assert cuerpo["insertados"] == 1
    assert cuerpo["actualizados"] == 0
    assert cuerpo["items"][0]["ubigeo"] == "990001"
    assert cuerpo["items"][0]["es_muestra"] is False
    assert "IDE INEI" in cuerpo["advertencia"]

    otra = client.post(
        "/rutas/catastro-inei",
        headers=headers,
        json={
            "formato": "geojson",
            "contenido": GEOJSON_IMPORTACION,
            "fuente": "Recorte de prueba actualizado",
        },
    )
    assert otra.status_code == 200, otra.text
    assert otra.json()["insertados"] == 0
    assert otra.json()["actualizados"] == 1
    listado = client.get("/rutas/catastro-inei", headers=headers)
    assert listado.json()["total"] == 1
    assert listado.json()["items"][0]["fuente"] == "Recorte de prueba actualizado"


def test_operador_no_importa_y_gerente_puede_leer(client, db):
    admin = crear_usuario(db, email="admin.catastro.roles@distrirapido.example.com", rol="ADMIN")
    servicio.importar(
        db,
        "geojson",
        GEOJSON_IMPORTACION,
        "recorte de lectura",
        admin,
        None,
    )
    operador = crear_usuario(db, email="op.catastro@distrirapido.example.com", rol="OPERADOR")
    gerente = crear_usuario(db, email="ger.catastro@distrirapido.example.com", rol="GERENTE")
    assert client.post(
        "/rutas/catastro-inei",
        headers=autenticar(client, operador.email),
        json={"formato": "geojson", "contenido": GEOJSON_IMPORTACION, "fuente": "intento operador"},
    ).status_code == 403
    lectura = client.get("/rutas/catastro-inei", headers=autenticar(client, gerente.email))
    assert lectura.status_code == 200
    assert lectura.json()["total"] >= 1


def test_servicio_carga_la_muestra_solo_con_flag(db):
    admin = crear_usuario(db, email="admin.muestra@distrirapido.example.com", rol="ADMIN")
    resultado = servicio.importar(
        db,
        "geojson",
        GEOJSON_MUESTRA,
        "fixture de test — no oficial",
        admin,
        None,
        permitir_muestra=True,
    )
    assert resultado["insertados"] == 2
    assert all(item["es_muestra"] for item in resultado["items"])
    assert {item["ubigeo"] for item in resultado["items"]} == {"159901", "159902"}

    csv_resultado = servicio.importar(
        db,
        "csv",
        CSV_MUESTRA,
        "fixture csv de test — no oficial",
        admin,
        None,
        permitir_muestra=True,
    )
    assert csv_resultado["insertados"] == 1
    assert csv_resultado["items"][0]["ubigeo"] == "159903"
    assert csv_resultado["items"][0]["es_muestra"] is True


def test_geometria_invalida_y_archivo_vacio(client, db):
    headers = _admin(client, db, "admin.catastro.err@distrirapido.example.com")
    vacio = client.post(
        "/rutas/catastro-inei",
        headers=headers,
        json={
            "formato": "geojson",
            "contenido": '{"type":"FeatureCollection","features":[]}',
            "fuente": "vacio",
        },
    )
    assert vacio.status_code == 422
    fuera = client.post(
        "/rutas/catastro-inei",
        headers=headers,
        json={
            "formato": "geojson",
            "contenido": (
                '{"type":"FeatureCollection","features":[{'
                '"type":"Feature","properties":{"UBIGEO":"990099","NOMBDIST":"Fuera"},'
                '"geometry":{"type":"Polygon","coordinates":'
                "[[[10,10],[11,10],[11,11],[10,11],[10,10]]]}}]}"
            ),
            "fuente": "fuera de peru",
        },
    )
    assert fuera.status_code == 422
