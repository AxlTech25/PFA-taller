"""Listado filtrable de log_auditoria (RF-012), solo lectura."""

from tests.conftest import autenticar, crear_usuario, vehiculo_valido


def test_admin_filtra_auditoria_y_operador_no_entra(client, db):
    admin = crear_usuario(db, email="admin.audit@distrirapido.example.com", rol="ADMIN")
    operador = crear_usuario(db, email="op.audit@distrirapido.example.com")
    auditor = crear_usuario(db, email="auditor.audit@distrirapido.example.com", rol="AUDITOR")
    admin_h = autenticar(client, admin.email)
    alta = client.post("/vehiculos", headers=admin_h, json=vehiculo_valido(placa="AUD-01"))
    assert alta.status_code == 201

    listado = client.get("/auditoria", headers=admin_h)
    assert listado.status_code == 200
    cuerpo = listado.json()
    assert cuerpo["page_size"] == 12
    acciones = {item["accion"] for item in cuerpo["items"]}
    assert "crear_vehiculo" in acciones
    evento = next(item for item in cuerpo["items"] if item["accion"] == "crear_vehiculo")
    assert evento["email"] == admin.email
    assert "datos_nuevos" not in evento

    filtrado = client.get(
        "/auditoria",
        headers=admin_h,
        params={"accion": "crear_vehiculo", "usuario": "admin.audit"},
    )
    assert filtrado.status_code == 200
    assert filtrado.json()["total"] >= 1
    assert all(item["accion"] == "crear_vehiculo" for item in filtrado.json()["items"])

    vacio = client.get("/auditoria", headers=admin_h, params={"accion": "no-existe-xyz"})
    assert vacio.status_code == 200
    assert vacio.json()["total"] == 0

    assert client.get("/auditoria", headers=autenticar(client, auditor.email)).status_code == 200
    assert client.get("/auditoria", headers=autenticar(client, operador.email)).status_code == 403
    assert client.post("/auditoria", headers=admin_h).status_code == 405
