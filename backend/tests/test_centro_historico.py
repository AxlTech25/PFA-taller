"""Restricción de diésel en zona Centro Histórico configurable (RES-N4)."""

from datetime import UTC, date, datetime, time, timedelta
from decimal import Decimal
from uuid import UUID

from app.models.entities import AsignacionRuta, Conductor, DetalleRuta, Pedido, Ruta, Vehiculo
from app.optimizacion.evaluacion import Instancia, PedidoNodo, Recurso, vecino_mas_cercano
from app.optimizacion.zonas import CENTRO, Poligono, diesel_bloquea
from sqlalchemy import select, text
from tests.conftest import autenticar, crear_usuario

DIA = date(2026, 10, 21)


def _rect() -> Poligono:
    return Poligono(
        "c1",
        "Centro Histórico (configurable, no oficial)",
        CENTRO,
        "ALTA",
        ((-12.02, -76.99), (-12.02, -76.97), (-12.00, -76.97), (-12.00, -76.99)),
    )


def test_diesel_bloquea_solo_con_zona_y_combustible_diesel():
    zona = _rect()
    # Tramo que entra al polígono (SIMULADO, no oficial).
    assert diesel_bloquea(-12.03, -77.00, -12.01, -76.98, [zona], True)
    assert not diesel_bloquea(-12.03, -77.00, -12.01, -76.98, [zona], False)
    assert not diesel_bloquea(-12.03, -77.00, -12.01, -76.98, [], True)
    # Tramo fuera de la zona.
    assert not diesel_bloquea(-12.04, -77.02, -12.035, -77.015, [zona], True)


def _nodo(indice: int, lat: float, lon: float) -> PedidoNodo:
    inicio = datetime(2026, 10, 21, 7, tzinfo=UTC)
    return PedidoNodo(
        id=UUID(int=indice),
        lat=lat,
        lon=lon,
        peso=10,
        volumen=0.2,
        ventana_inicio=inicio,
        ventana_fin=inicio + timedelta(hours=12),
        express=False,
    )


def _recurso(combustible: str) -> Recurso:
    return Recurso(
        id_vehiculo=UUID(int=1),
        id_conductor=UUID(int=2),
        placa="TST-101",
        capacidad_kg=1000,
        capacidad_m3=8,
        consumo_km_l=10,
        factor_co2=0.2,
        origen_lat=-12.03,
        origen_lon=-77.00,
        inicio=datetime(2026, 10, 21, 6, tzinfo=UTC),
        fin=datetime(2026, 10, 21, 20, tzinfo=UTC),
        tipo_combustible=combustible,
    )


def _instancia(recursos, zonas):
    import time

    return Instancia(
        fecha=DIA,
        pedidos=[_nodo(1, -12.01, -76.98)],
        recursos=recursos,
        velocidad=25,
        congestion=1,
        limite=time.perf_counter() + 5,
        precio_litro=4,
        costo_km=1,
        excluidos=0,
        semilla=1,
        zonas=zonas,
    )


def test_vecino_excluye_diesel_y_admite_gnv_en_centro():
    zonas = [_rect()]
    diesel, _, _ = vecino_mas_cercano(_instancia([_recurso("DIESEL")], zonas))
    assert diesel == []
    gnv, sin, _ = vecino_mas_cercano(_instancia([_recurso("GNV")], zonas))
    assert len(gnv) == 1
    assert sin == []


def _caja(db, nombre: str, oeste, sur, este, norte) -> None:
    db.execute(
        text(
            """
            INSERT INTO zona_restriccion (nombre, tipo, geometria, severidad, activo)
            VALUES (
                :nombre, 'CENTRO_HISTORICO',
                ST_MakeEnvelope(:oeste, :sur, :este, :norte, 4326),
                'ALTA', TRUE
            )
            """
        ),
        {"nombre": nombre, "oeste": oeste, "sur": sur, "este": este, "norte": norte},
    )
    db.commit()


def test_estado_sin_zona_y_alta_configurable(client, db):
    admin = crear_usuario(db, email="admin.centro@distrirapido.example.com", rol="ADMIN")
    headers = autenticar(client, admin.email)
    estado = client.get("/rutas/estado-restricciones", headers=headers)
    assert estado.status_code == 200
    cuerpo = estado.json()
    assert cuerpo["centro_historico"]["configurada"] is False
    assert cuerpo["centro_historico"]["oficial"] is False
    assert "configurable" in cuerpo["centro_historico"]["aviso"].lower()
    assert cuerpo["trafico"]["estado"] in {"DESACTIVADO", "PENDIENTE_DE_CREDENCIAL"}
    aviso_trafico = cuerpo["trafico"]["aviso"].lower()
    assert "pendiente" in aviso_trafico or "desactivado" in aviso_trafico
    alta = client.post(
        "/rutas/zonas-restriccion/centro-historico",
        headers=headers,
        json={
            "nombre": "Caja de prueba",
            "geometria": {
                "type": "Polygon",
                "coordinates": [[
                    [-76.99, -12.02],
                    [-76.97, -12.02],
                    [-76.97, -12.00],
                    [-76.99, -12.00],
                    [-76.99, -12.02],
                ]],
            },
        },
    )
    assert alta.status_code == 200, alta.text
    actualizado = alta.json()["centro_historico"]
    assert actualizado["configurada"] is True
    assert actualizado["oficial"] is False
    assert "configurable" in actualizado["nombre"].lower()
    operador = crear_usuario(db, email="op.centro@distrirapido.example.com")
    denegado = client.post(
        "/rutas/zonas-restriccion/centro-historico",
        headers=autenticar(client, operador.email),
        json={"geometria": {"type": "Polygon", "coordinates": []}},
    )
    # El cuerpo inválido o el rol: debe ser 403 por rol (no llega a validar).
    assert denegado.status_code == 403


def test_confirma_rechaza_diesel_que_cruza_centro(client, db):
    admin = crear_usuario(db, email="admin.conf.centro@distrirapido.example.com", rol="ADMIN")
    headers = autenticar(client, admin.email)
    _caja(
        db,
        "Centro Histórico (configurable, no oficial)",
        -76.99,
        -12.02,
        -76.97,
        -12.00,
    )
    vehiculo = db.scalar(select(Vehiculo).where(Vehiculo.placa == "DMO-101"))
    assert vehiculo.tipo_combustible == "DIESEL"
    conductor = Conductor(
        dni="88888888",
        nombre="Prueba Centro",
        licencia_categoria="A-IIIb",
        disponibilidad_inicio=time(6, 0),
        disponibilidad_fin=time(20, 0),
        lat_punto_partida=Decimal("-12.0300000"),
        lon_punto_partida=Decimal("-77.0000000"),
        estado="ACTIVO",
    )
    db.add(conductor)
    cliente = db.execute(text("SELECT id_cliente FROM cliente LIMIT 1")).scalar_one()
    pedido = Pedido(
        id_cliente=cliente,
        direccion="Dentro de zona configurable",
        punto_referencia="SIMULADO",
        latitud=Decimal("-12.0100000"),
        longitud=Decimal("-76.9800000"),
        peso_kg=Decimal("5.00"),
        volumen_m3=Decimal("0.100"),
        ventana_inicio=datetime(2026, 10, 21, 8, tzinfo=UTC),
        ventana_fin=datetime(2026, 10, 21, 18, tzinfo=UTC),
        prioridad="ESTANDAR",
        tipo_producto="NO_PERECEDERO",
        estado="PENDIENTE",
        georreferencia_aproximada=True,
    )
    db.add(pedido)
    db.flush()
    ruta = Ruta(fecha=DIA, estado="BORRADOR", minutos_conduccion=Decimal("30"))
    db.add(ruta)
    db.flush()
    db.add(
        AsignacionRuta(
            id_ruta=ruta.id_ruta,
            id_vehiculo=vehiculo.id_vehiculo,
            id_conductor=conductor.id_conductor,
        )
    )
    db.add(
        DetalleRuta(
            id_ruta=ruta.id_ruta,
            id_pedido=pedido.id_pedido,
            secuencia=1,
            estado_entrega="PENDIENTE",
        )
    )
    db.execute(
        text(
            """
            UPDATE ruta
            SET trazado_geojson = ST_AsGeoJSON(
                ST_MakeLine(ST_MakePoint(-77.00, -12.03), ST_MakePoint(-76.98, -12.01))
            )::jsonb
            WHERE id_ruta = :id
            """
        ),
        {"id": ruta.id_ruta},
    )
    db.commit()
    rechazo = client.post(f"/rutas/{ruta.id_ruta}/confirmar", headers=headers)
    assert rechazo.status_code == 422, rechazo.text
    detalle = rechazo.json()["detail"].lower()
    assert "diésel" in detalle or "diesel" in detalle
    assert "oficial" in rechazo.json()["detail"].lower()
