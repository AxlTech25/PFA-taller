"""Proveedor de tráfico en vivo: sin credencial no se inventan datos."""

from app.optimizacion.trafico import ESTADO_DESACTIVADO, ESTADO_PENDIENTE, estado_trafico


def test_sin_proveedor_queda_desactivado_y_sin_factor_vivo(monkeypatch):
    monkeypatch.delenv("TRAFICO_PROVEEDOR", raising=False)
    monkeypatch.delenv("TRAFICO_API_KEY", raising=False)
    estado = estado_trafico()
    assert estado.estado == ESTADO_DESACTIVADO
    assert estado.factor_vivo() is None
    assert "pendiente" in estado.aviso.lower() or "desactivado" in estado.aviso.lower()
    assert "no se inventan" in estado.aviso.lower() or "fuente pública" in estado.aviso.lower()


def test_proveedor_sin_clave_queda_pendiente_de_credencial(monkeypatch):
    monkeypatch.setenv("TRAFICO_PROVEEDOR", "tomtom")
    monkeypatch.delenv("TRAFICO_API_KEY", raising=False)
    estado = estado_trafico()
    assert estado.proveedor == "tomtom"
    assert estado.estado == ESTADO_PENDIENTE
    assert estado.factor_vivo() is None
    assert "pendiente de credencial" in estado.aviso.lower()
