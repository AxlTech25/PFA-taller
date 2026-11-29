from datetime import date

from app.models.entities import Cliente, DetalleRuta, JobOptimizacion, LogAuditoria, Pedido, Ruta
from sqlalchemy import func, select
from tests.conftest import autenticar, crear_usuario

CORREO_OK = "demo.consentido@distrirapido.example.com"
CORREO_NO = "demo.sin.consentimiento@distrirapido.example.com"


def _cliente(db, correo: str) -> Cliente:
    cliente = db.scalar(select(Cliente).where(Cliente.email == correo))
    assert cliente is not None
    return cliente


def _alta(id_cliente: str, **cambios: object) -> dict:
    datos: dict = {
        "id_cliente": id_cliente,
        "direccion": "Av. Próceres de la Independencia 1200",
        "latitud": -12.0025,
        "longitud": -76.9901,
        "peso_kg": 25,
        "volumen_m3": 0.4,
        "ventana_inicio": "2026-09-16T08:00:00Z",
        "ventana_fin": "2026-09-16T12:00:00Z",
        "prioridad": "ESTANDAR",
        "tipo_producto": "NO_PERECEDERO",
    }
    datos.update(cambios)
    return datos


def test_operador_registra_pedido_pendiente_con_consentimiento(client, db):
    operador = crear_usuario(db, email="op.pedido@distrirapido.example.com")
    headers = autenticar(client, operador.email)
    cliente = _cliente(db, CORREO_OK)
    clientes = client.get("/clientes", headers=headers)
    assert clientes.status_code == 200
    assert any(
        item["email"] == CORREO_OK and item["consentimiento_datos"]
        for item in clientes.json()["items"]
    )
    alta = client.post("/pedidos", headers=headers, json=_alta(str(cliente.id_cliente)))
    assert alta.status_code == 201
    cuerpo = alta.json()
    assert cuerpo["mensaje"] == "Pedido registrado correctamente"
    assert cuerpo["estado"] == "PENDIENTE"
    assert cuerpo["nombre_cliente"] == "Bodega El Ahorro"
    listado = client.get("/pedidos", headers=headers)
    assert any(item["id_pedido"] == cuerpo["id_pedido"] for item in listado.json()["items"])
    db.expire_all()
    evento = db.scalar(select(LogAuditoria).where(LogAuditoria.accion == "crear_pedido"))
    assert evento is not None
    assert evento.datos_nuevos["estado"] == "PENDIENTE"


def test_pedido_sin_consentimiento_se_rechaza(client, db):
    operador = crear_usuario(db, email="op.ley@distrirapido.example.com")
    cliente = _cliente(db, CORREO_NO)
    antes = db.scalar(select(func.count()).select_from(Pedido))
    respuesta = client.post(
        "/pedidos",
        headers=autenticar(client, operador.email),
        json=_alta(str(cliente.id_cliente)),
    )
    assert respuesta.status_code == 422
    assert "consentimiento" in respuesta.json()["detail"].lower()
    db.expire_all()
    assert db.scalar(select(func.count()).select_from(Pedido)) == antes
    evento = db.scalar(
        select(LogAuditoria).where(LogAuditoria.accion == "pedido_sin_consentimiento")
    )
    assert evento is not None


def test_inyeccion_en_pedido_no_persiste(client, db):
    operador = crear_usuario(db, email="op.xss@distrirapido.example.com")
    cliente = _cliente(db, CORREO_OK)
    antes = db.scalar(select(func.count()).select_from(Pedido))
    respuesta = client.post(
        "/pedidos",
        headers=autenticar(client, operador.email),
        json=_alta(str(cliente.id_cliente), direccion="' OR '1'='1"),
    )
    assert respuesta.status_code == 422
    assert respuesta.json()["detail"] == "La entrada contiene un patrón no permitido"
    db.expire_all()
    assert db.scalar(select(func.count()).select_from(Pedido)) == antes
    evento = db.scalar(select(LogAuditoria).where(LogAuditoria.accion == "entrada_rechazada"))
    assert evento.tabla_afectada == "pedido"


def test_ventana_invalida_peso_y_roles(client, db):
    operador = crear_usuario(db, email="op.valida@distrirapido.example.com")
    conductor = crear_usuario(
        db, email="conductor.pedido@distrirapido.example.com", rol="CONDUCTOR"
    )
    auditor = crear_usuario(db, email="auditor.pedido@distrirapido.example.com", rol="AUDITOR")
    cliente = _cliente(db, CORREO_OK)
    headers = autenticar(client, operador.email)
    ventana = client.post(
        "/pedidos",
        headers=headers,
        json=_alta(
            str(cliente.id_cliente),
            ventana_inicio="2026-09-16T18:00:00Z",
            ventana_fin="2026-09-16T08:00:00Z",
        ),
    )
    assert ventana.status_code == 422
    peso = client.post(
        "/pedidos",
        headers=headers,
        json=_alta(str(cliente.id_cliente), peso_kg=0),
    )
    assert peso.status_code == 422
    assert (
        client.post(
            "/pedidos",
            headers=autenticar(client, conductor.email),
            json=_alta(str(cliente.id_cliente)),
        ).status_code
        == 403
    )
    creado = client.post(
        "/pedidos",
        headers=headers,
        json=_alta(str(cliente.id_cliente), direccion="Mz K lote 4"),
    )
    assert creado.status_code == 201
    anonimo = client.get("/pedidos", headers=autenticar(client, auditor.email))
    assert anonimo.status_code == 200
    fila = next(
        item for item in anonimo.json()["items"] if item["id_pedido"] == creado.json()["id_pedido"]
    )
    assert fila["direccion"] is None
    assert fila["latitud"] is None
    assert client.get("/pedidos", headers=autenticar(client, conductor.email)).json()["items"] == []
    clientes = client.get("/clientes", headers=autenticar(client, auditor.email))
    assert all(
        item["email"] is None and item["telefono"] is None for item in clientes.json()["items"]
    )
    assert client.get("/clientes", headers=autenticar(client, conductor.email)).status_code == 403
    assert (
        client.post(
            "/pedidos",
            headers=headers,
            json=_alta("00000000-0000-0000-0000-000000000000"),
        ).status_code
        == 404
    )


def _pedido_creado(client, db, headers, **cambios) -> dict:
    cliente = _cliente(db, CORREO_OK)
    alta = client.post("/pedidos", headers=headers, json=_alta(str(cliente.id_cliente), **cambios))
    assert alta.status_code == 201, alta.text
    return alta.json()


def _ruta_con_pedido(db, id_pedido, estado="BORRADOR", id_job=None) -> Ruta:
    ruta = Ruta(fecha=date(2026, 10, 20), estado=estado, id_job=id_job)
    db.add(ruta)
    db.flush()
    db.add(DetalleRuta(id_ruta=ruta.id_ruta, id_pedido=id_pedido, secuencia=1))
    db.commit()
    db.refresh(ruta)
    return ruta


def test_operador_edita_y_cancela_pedido_pendiente(client, db):
    operador = crear_usuario(db, email="op.edita@distrirapido.example.com")
    headers = autenticar(client, operador.email)
    creado = _pedido_creado(client, db, headers, direccion="Mz K lote 4")
    ident = creado["id_pedido"]
    cuerpo = {**_alta(creado["id_cliente"], direccion="Av. Los Álamos 120", peso_kg=30)}
    editado = client.put(f"/pedidos/{ident}", headers=headers, json=cuerpo)
    assert editado.status_code == 200, editado.text
    assert editado.json()["mensaje"] == "Pedido actualizado correctamente"
    assert editado.json()["direccion"] == "Av. Los Álamos 120"
    assert editado.json()["peso_kg"] == 30
    assert editado.json()["estado"] == "PENDIENTE"
    db.expire_all()
    evento = db.scalar(select(LogAuditoria).where(LogAuditoria.accion == "actualizar_pedido"))
    assert evento is not None
    assert evento.datos_anteriores["direccion"] == "Mz K lote 4"
    assert evento.datos_nuevos["direccion"] == "Av. Los Álamos 120"

    cancelado = client.post(f"/pedidos/{ident}/cancelar", headers=headers)
    assert cancelado.status_code == 200, cancelado.text
    assert cancelado.json()["estado"] == "CANCELADO"
    assert cancelado.json()["mensaje"] == "Pedido cancelado correctamente"
    db.expire_all()
    baja = db.scalar(select(LogAuditoria).where(LogAuditoria.accion == "cancelar_pedido"))
    assert baja is not None
    assert baja.datos_anteriores["estado"] == "PENDIENTE"
    assert baja.datos_nuevos["estado"] == "CANCELADO"
    repetir = client.post(f"/pedidos/{ident}/cancelar", headers=headers)
    assert repetir.status_code == 409
    assert "Pendiente" in repetir.json()["detail"]


def test_editar_descarta_plan_borrador_del_mismo_job(client, db):
    operador = crear_usuario(db, email="op.borrador@distrirapido.example.com")
    headers = autenticar(client, operador.email)
    primero = _pedido_creado(client, db, headers, punto_referencia="parada A")
    segundo = _pedido_creado(client, db, headers, punto_referencia="parada B")
    job = JobOptimizacion(
        estado="COMPLETADO", fecha=date(2026, 10, 20), id_usuario=operador.id_usuario
    )
    db.add(job)
    db.flush()
    incluida = _ruta_con_pedido(db, primero["id_pedido"], id_job=job.id_job)
    hermana = _ruta_con_pedido(db, segundo["id_pedido"], id_job=job.id_job)
    ajena = _ruta_con_pedido(db, segundo["id_pedido"], estado="BORRADOR")

    cuerpo = {**_alta(primero["id_cliente"], peso_kg=40, punto_referencia="parada A actualizada")}
    respuesta = client.put(f"/pedidos/{primero['id_pedido']}", headers=headers, json=cuerpo)
    assert respuesta.status_code == 200, respuesta.text
    assert "plan en borrador" in respuesta.json()["mensaje"]
    db.expire_all()
    assert db.get(Ruta, incluida.id_ruta).estado == "CANCELADA"
    assert db.get(Ruta, hermana.id_ruta).estado == "CANCELADA"
    assert db.get(Ruta, ajena.id_ruta).estado == "BORRADOR"
    assert db.get(Pedido, primero["id_pedido"]).estado == "PENDIENTE"
    assert db.get(Pedido, primero["id_pedido"]).punto_referencia == "parada A actualizada"


def test_cancelar_bloquea_si_la_ruta_esta_confirmada(client, db):
    operador = crear_usuario(db, email="op.activa@distrirapido.example.com")
    headers = autenticar(client, operador.email)
    creado = _pedido_creado(client, db, headers)
    _ruta_con_pedido(db, creado["id_pedido"], estado="CONFIRMADA")
    db.expire_all()
    pedido = db.get(Pedido, creado["id_pedido"])
    pedido.estado = "PENDIENTE"
    db.commit()

    respuesta = client.post(f"/pedidos/{creado['id_pedido']}/cancelar", headers=headers)
    assert respuesta.status_code == 409
    assert "re-optimización" in respuesta.json()["detail"]
    db.expire_all()
    assert db.get(Pedido, creado["id_pedido"]).estado == "PENDIENTE"

    cuerpo = {**_alta(creado["id_cliente"], peso_kg=11)}
    edicion = client.put(f"/pedidos/{creado['id_pedido']}", headers=headers, json=cuerpo)
    assert edicion.status_code == 409


def test_editar_valida_igual_que_el_alta_y_respeta_roles(client, db):
    operador = crear_usuario(db, email="op.valida.edicion@distrirapido.example.com")
    gerente = crear_usuario(db, email="ger.pedido@distrirapido.example.com", rol="GERENTE")
    auditor = crear_usuario(db, email="auditor.edita@distrirapido.example.com", rol="AUDITOR")
    headers = autenticar(client, operador.email)
    creado = _pedido_creado(client, db, headers)
    ident = creado["id_pedido"]
    cuerpo = _alta(creado["id_cliente"], peso_kg=0)
    peso = client.put(f"/pedidos/{ident}", headers=headers, json=cuerpo)
    assert peso.status_code == 422
    xss = client.put(
        f"/pedidos/{ident}",
        headers=headers,
        json=_alta(creado["id_cliente"], direccion="' OR '1'='1"),
    )
    assert xss.status_code == 422
    sin_consentimiento = _cliente(db, CORREO_NO)
    rechazo = client.put(
        f"/pedidos/{ident}",
        headers=headers,
        json=_alta(str(sin_consentimiento.id_cliente)),
    )
    assert rechazo.status_code == 422
    assert "consentimiento" in rechazo.json()["detail"].lower()
    assert (
        client.put(
            f"/pedidos/{ident}",
            headers=autenticar(client, gerente.email),
            json=_alta(creado["id_cliente"]),
        ).status_code
        == 403
    )
    assert (
        client.post(
            f"/pedidos/{ident}/cancelar",
            headers=autenticar(client, auditor.email),
        ).status_code
        == 403
    )
    assert (
        client.put(
            "/pedidos/00000000-0000-0000-0000-000000000000",
            headers=headers,
            json=_alta(creado["id_cliente"]),
        ).status_code
        == 404
    )
