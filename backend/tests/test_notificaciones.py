"""Bandeja in-app del conductor al confirmar o re-optimizar una ruta."""

from datetime import UTC, date, datetime, time
from decimal import Decimal

from app.models.entities import AsignacionRuta, Conductor, DetalleRuta, Pedido, Ruta, Vehiculo
from sqlalchemy import select, text
from tests.conftest import autenticar, crear_usuario


def test_confirmar_deja_aviso_no_leido_y_se_puede_marcar(client, db):
    operador = crear_usuario(db, email="op.aviso@distrirapido.example.com")
    conductor_user = crear_usuario(
        db, email="cond.aviso@distrirapido.example.com", rol="CONDUCTOR"
    )
    op_headers = autenticar(client, operador.email)
    cond_headers = autenticar(client, conductor_user.email)
    vehiculo = db.scalar(select(Vehiculo).where(Vehiculo.placa == "DMO-102"))
    conductor = Conductor(
        id_usuario=conductor_user.id_usuario,
        dni="77777777",
        nombre="Conductor Aviso",
        licencia_categoria="A-IIb",
        disponibilidad_inicio=time(6, 0),
        disponibilidad_fin=time(20, 0),
        lat_punto_partida=Decimal("-12.0100000"),
        lon_punto_partida=Decimal("-76.9800000"),
        estado="ACTIVO",
    )
    db.add(conductor)
    cliente = db.execute(text("SELECT id_cliente FROM cliente LIMIT 1")).scalar_one()
    pedido = Pedido(
        id_cliente=cliente,
        direccion="Aviso",
        punto_referencia="SIMULADO",
        latitud=Decimal("-12.0100000"),
        longitud=Decimal("-76.9800000"),
        peso_kg=Decimal("5.00"),
        volumen_m3=Decimal("0.100"),
        ventana_inicio=datetime(2026, 10, 22, 8, tzinfo=UTC),
        ventana_fin=datetime(2026, 10, 22, 18, tzinfo=UTC),
        prioridad="ESTANDAR",
        tipo_producto="NO_PERECEDERO",
        estado="PENDIENTE",
        georreferencia_aproximada=True,
    )
    db.add(pedido)
    db.flush()
    ruta = Ruta(fecha=date(2026, 10, 22), estado="BORRADOR", minutos_conduccion=Decimal("20"))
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
    db.commit()

    vacia = client.get("/modo/notificaciones", headers=cond_headers)
    assert vacia.status_code == 200
    assert vacia.json()["no_leidas"] == 0
    assert vacia.json()["items"] == []

    confirmada = client.post(f"/rutas/{ruta.id_ruta}/confirmar", headers=op_headers)
    assert confirmada.status_code == 200, confirmada.text

    bandeja = client.get("/modo/notificaciones", headers=cond_headers)
    assert bandeja.status_code == 200
    cuerpo = bandeja.json()
    assert cuerpo["no_leidas"] == 1
    aviso = cuerpo["items"][0]
    assert aviso["tipo"] == "RUTA_CONFIRMADA"
    assert aviso["leida"] is False
    assert aviso["estado_envio"] == "OMITIDO_SIN_CREDENCIAL"
    assert "confirmó" in aviso["cuerpo"].lower() or "confirmo" in aviso["cuerpo"].lower()

    denegado = client.get("/modo/notificaciones", headers=op_headers)
    assert denegado.status_code == 403

    leida = client.post(
        f"/modo/notificaciones/{aviso['id_notificacion']}/leer",
        headers=cond_headers,
    )
    assert leida.status_code == 200
    assert leida.json()["leida"] is True
    otra = client.get("/modo/notificaciones", headers=cond_headers)
    assert otra.json()["no_leidas"] == 0
