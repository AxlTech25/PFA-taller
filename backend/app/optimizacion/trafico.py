"""Proveedor de tráfico en vivo (RF-003 / RF-007).

Sin credencial de un proveedor real (Waze, Google, TomTom) no se inventan
tiempos de viaje: el proveedor queda desactivado y el motor sigue usando
`factor_congestion` de `configuracion_sistema`. El semáforo del mapa sigue
usando la hora punta de Lima (07:00–09:00 y 17:00–20:00) como respaldo.

No se fuerza una fuente pública sin clave: no hay un API de tráfico de Lima
razonablemente estable, gratuito y sin autenticación que pueda usarse en
producción sin acordar un contrato. Estado expuesto: PENDIENTE_DE_CREDENCIAL
o DESACTIVADO.

Variables opcionales (no obligatorias; si faltan, no se cambia nada en
Railway ni Vercel): TRAFICO_PROVEEDOR (tomtom|google|waze) y TRAFICO_API_KEY.
Este módulo no imprime esas variables.
"""

from __future__ import annotations

import os
from dataclasses import dataclass

ESTADO_DESACTIVADO = "DESACTIVADO"
ESTADO_PENDIENTE = "PENDIENTE_DE_CREDENCIAL"
ESTADO_ACTIVO = "ACTIVO"
FALLBACK = "factor_congestion y semáforo de hora punta"


@dataclass(frozen=True)
class EstadoTrafico:
    proveedor: str
    estado: str
    fallback: str
    aviso: str

    def factor_vivo(self) -> float | None:
        """None: no hay dato en vivo; el llamador usa el factor configurado."""
        return None


def _aviso(proveedor: str, estado: str) -> str:
    if estado == ESTADO_PENDIENTE:
        return (
            f"Tráfico en vivo ({proveedor}): pendiente de credencial. "
            "No se inventan datos de un proveedor externo. "
            "Se usa el factor de congestión configurado y el semáforo de hora punta."
        )
    if estado == ESTADO_ACTIVO:
        return f"Tráfico en vivo ({proveedor}) activo."
    return (
        "Tráfico en vivo desactivado. No hay una fuente pública gratuita y sin "
        "clave razonable para Lima. Se usa el factor de congestión configurado "
        "y el semáforo de hora punta como respaldo."
    )


def estado_trafico() -> EstadoTrafico:
    proveedor = (os.environ.get("TRAFICO_PROVEEDOR") or "").strip().lower()
    # No se lee el valor de la clave; solo si está presente y no vacía.
    hay_clave = bool((os.environ.get("TRAFICO_API_KEY") or "").strip())
    if proveedor in {"tomtom", "google", "waze"}:
        estado = ESTADO_ACTIVO if hay_clave else ESTADO_PENDIENTE
        # Aunque hubiera clave, este recorte no llama al proveedor: no hay
        # cliente implementado ni dependencia nueva. Se informa PENDIENTE
        # de integración si no hay implementación, y nunca se fabrica un
        # feed. Con clave presente se deja constancia pero factor_vivo es None
        # hasta que exista un cliente acordado (sin dependencias nuevas).
        if hay_clave:
            estado = ESTADO_PENDIENTE
            aviso = (
                f"Tráfico en vivo ({proveedor}): hay credencial, pero el cliente "
                "del proveedor no está integrado (sin dependencias nuevas). "
                "No se inventan datos. Se usa el factor de congestión y el "
                "semáforo de hora punta."
            )
            return EstadoTrafico(proveedor, estado, FALLBACK, aviso)
        return EstadoTrafico(proveedor, estado, FALLBACK, _aviso(proveedor, estado))
    nombre = proveedor or "ninguno"
    return EstadoTrafico(nombre, ESTADO_DESACTIVADO, FALLBACK, _aviso(nombre, ESTADO_DESACTIVADO))
