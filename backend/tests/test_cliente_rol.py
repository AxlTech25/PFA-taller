"""RF-09 · Rol CLIENTE: preferencias propias y alta de usuarios vinculados."""

from app.core.config import settings
from app.models.entities import Cliente, Usuario
from app.seed import _asegurar_usuario_cliente
from sqlalchemy import select
from tests.conftest import autenticar, crear_usuario

CORREO_OK = "demo.consentido@distrirapido.example.com"
CORREO_NO = "demo.sin.consentimiento@distrirapido.example.com"
VALIDA = {
    "hora_inicio": "07:00",
    "hora_fin": "11:00",
    "punto_referencia": "puerta lateral de la bodega",
    "restricciones_acceso": "calle angosta",
}


def _cliente(db, correo: str) -> Cliente:
    cliente = db.scalar(select(Cliente).where(Cliente.email == correo))
    assert cliente is not None
    return cliente


def test_admin_crea_usuario_cliente_y_este_edita_solo_su_ficha(client, db):
    admin = crear_usuario(db, email="admin.rf09@distrirapido.example.com", rol="ADMIN")
    headers_admin = autenticar(client, admin.email)
    propio = _cliente(db, CORREO_OK)
    ajeno = _cliente(db, CORREO_NO)

    alta = client.post(
        "/usuarios",
        headers=headers_admin,
        json={
            "email": "cliente.ahorro@distrirapido.example.com",
            "password": "clave-cliente",
            "rol": "CLIENTE",
            "estado": "ACTIVO",
            "id_cliente": str(propio.id_cliente),
        },
    )
    assert alta.status_code == 201, alta.text
    cuerpo = alta.json()
    assert cuerpo["rol"] == "CLIENTE"
    assert cuerpo["id_cliente"] == str(propio.id_cliente)
    assert cuerpo["nombre_cliente"] is None or "Ahorro" in (cuerpo.get("nombre_cliente") or "")

    sesion = client.post(
        "/auth/login",
        json={"email": "cliente.ahorro@distrirapido.example.com", "password": "clave-cliente"},
    )
    assert sesion.status_code == 200, sesion.text
    token = sesion.json()
    assert token["rol"] == "CLIENTE"
    assert token["id_cliente"] == str(propio.id_cliente)
    headers = {"Authorization": f"Bearer {token['access_token']}"}

    mia = client.get("/clientes/mio/preferencia", headers=headers)
    assert mia.status_code == 200, mia.text
    assert mia.json()["id_cliente"] == str(propio.id_cliente)
    assert mia.json()["nombre_cliente"] == "Bodega El Ahorro"

    guardada = client.put("/clientes/mio/preferencia", headers=headers, json=VALIDA)
    assert guardada.status_code == 200, guardada.text
    assert guardada.json()["hora_inicio"][:5] == "07:00"
    assert guardada.json()["registrada"] is True

    misma = client.get(f"/clientes/{propio.id_cliente}/preferencia", headers=headers)
    assert misma.status_code == 200
    ajena = client.get(f"/clientes/{ajeno.id_cliente}/preferencia", headers=headers)
    assert ajena.status_code == 403
    prohibida = client.put(
        f"/clientes/{ajeno.id_cliente}/preferencia", headers=headers, json=VALIDA
    )
    assert prohibida.status_code == 403

    assert client.get("/clientes", headers=headers).status_code == 403
    assert client.get("/vehiculos", headers=headers).status_code == 403
    assert client.post(
        "/pedidos",
        headers=headers,
        json={
            "id_cliente": str(propio.id_cliente),
            "direccion": "Av. prueba 1",
            "punto_referencia": "esquina",
            "peso_kg": 2,
            "volumen_m3": 0.1,
            "ventana_inicio": "2026-11-28T13:00:00-05:00",
            "ventana_fin": "2026-11-28T16:00:00-05:00",
            "latitud": -12.0025,
            "longitud": -76.9901,
            "prioridad": "ESTANDAR",
            "tipo_producto": "NO_PERECEDERO",
        },
    ).status_code == 403


def test_cliente_solo_ve_sus_pedidos(client, db):
    propio = _cliente(db, CORREO_OK)
    ajeno = _cliente(db, CORREO_NO)
    crear_usuario(
        db,
        email="cliente.pedidos@distrirapido.example.com",
        rol="CLIENTE",
        id_cliente=propio.id_cliente,
    )
    headers = autenticar(client, "cliente.pedidos@distrirapido.example.com")
    listado = client.get("/pedidos", headers=headers)
    assert listado.status_code == 200, listado.text
    ids = {item["id_cliente"] for item in listado.json()["items"]}
    assert str(ajeno.id_cliente) not in ids
    assert ids <= {str(propio.id_cliente)}


def test_alta_cliente_valida_vinculo_y_unicidad(client, db):
    admin = crear_usuario(db, email="admin.vinculo@distrirapido.example.com", rol="ADMIN")
    headers = autenticar(client, admin.email)
    propio = _cliente(db, CORREO_OK)

    sin_vinculo = client.post(
        "/usuarios",
        headers=headers,
        json={
            "email": "cliente.sin@distrirapido.example.com",
            "password": "clave-cliente",
            "rol": "CLIENTE",
            "estado": "ACTIVO",
        },
    )
    assert sin_vinculo.status_code == 422

    staff_con_cliente = client.post(
        "/usuarios",
        headers=headers,
        json={
            "email": "op.vinculo@distrirapido.example.com",
            "password": "clave-segura",
            "rol": "OPERADOR",
            "estado": "ACTIVO",
            "id_cliente": str(propio.id_cliente),
        },
    )
    assert staff_con_cliente.status_code == 422

    inexistente = client.post(
        "/usuarios",
        headers=headers,
        json={
            "email": "cliente.fantasma@distrirapido.example.com",
            "password": "clave-cliente",
            "rol": "CLIENTE",
            "estado": "ACTIVO",
            "id_cliente": "00000000-0000-4000-8000-000000000000",
        },
    )
    assert inexistente.status_code == 404

    primero = client.post(
        "/usuarios",
        headers=headers,
        json={
            "email": "cliente.unico@distrirapido.example.com",
            "password": "clave-cliente",
            "rol": "CLIENTE",
            "estado": "ACTIVO",
            "id_cliente": str(propio.id_cliente),
        },
    )
    assert primero.status_code == 201, primero.text
    segundo = client.post(
        "/usuarios",
        headers=headers,
        json={
            "email": "cliente.otro@distrirapido.example.com",
            "password": "clave-cliente",
            "rol": "CLIENTE",
            "estado": "ACTIVO",
            "id_cliente": str(propio.id_cliente),
        },
    )
    assert segundo.status_code == 201, segundo.text

    listado = client.get("/usuarios", headers=headers)
    assert listado.status_code == 200
    fila = next(
        u for u in listado.json()["items"]
        if u["email"] == "cliente.unico@distrirapido.example.com"
    )
    assert fila["id_cliente"] == str(propio.id_cliente)
    assert fila["nombre_cliente"] == "Bodega El Ahorro"


def test_staff_sigue_editando_preferencias_y_gerente_solo_lee(client, db):
    propio = _cliente(db, CORREO_OK)
    operador = crear_usuario(db, email="op.rf09@distrirapido.example.com", rol="OPERADOR")
    gerente = crear_usuario(db, email="ger.rf09@distrirapido.example.com", rol="GERENTE")
    url = f"/clientes/{propio.id_cliente}/preferencia"
    guardada = client.put(url, headers=autenticar(client, operador.email), json=VALIDA)
    assert guardada.status_code == 200
    lectura = client.get(url, headers=autenticar(client, gerente.email))
    assert lectura.status_code == 200
    escritura = client.put(url, headers=autenticar(client, gerente.email), json=VALIDA)
    assert escritura.status_code == 403
    mio = client.get("/clientes/mio/preferencia", headers=autenticar(client, operador.email))
    assert mio.status_code == 403


def test_seed_cliente_solo_con_password_de_entorno(db, monkeypatch):
    propio = _cliente(db, CORREO_OK)
    monkeypatch.setattr(settings, "seed_cliente_email", "seed.cliente@distrirapido.example.com")
    monkeypatch.setattr(settings, "seed_cliente_password", "")
    _asegurar_usuario_cliente(db)
    db.flush()
    correo_seed = "seed.cliente@distrirapido.example.com"
    assert db.scalar(select(Usuario).where(Usuario.email == correo_seed)) is None

    monkeypatch.setattr(settings, "seed_cliente_password", "clave-seed-cliente")
    _asegurar_usuario_cliente(db)
    db.flush()
    usuario = db.scalar(select(Usuario).where(Usuario.email == correo_seed))
    assert usuario is not None
    assert usuario.rol == "CLIENTE"
    assert usuario.id_cliente == propio.id_cliente
    # La segunda pasada no pisa ni duplica.
    _asegurar_usuario_cliente(db)
    db.flush()
    assert (
        db.scalars(
            select(Usuario).where(Usuario.email == "seed.cliente@distrirapido.example.com")
        ).all()
        .__len__()
        == 1
    )
