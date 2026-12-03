"""Combustible del vehículo y bandeja de notificaciones al conductor.

Revision ID: 011_pendientes_producto
Revises: 010_cliente_catastro_inei
Create Date: 2026-12-02

Idempotente: `alembic upgrade head` puede repetirse si la columna o la tabla
ya existen. No carga un polígono de Centro Histórico: ese límite es
configurable y no se inventa un trazado oficial (RES-N4).
"""

from collections.abc import Sequence

from alembic import op
from sqlalchemy import text as sa_text

revision: str = "011_pendientes_producto"
down_revision: str | None = "010_cliente_catastro_inei"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

COMBUSTIBLES = "('DIESEL', 'GNV', 'GASOLINA', 'ELECTRICO')"


def upgrade() -> None:
    conn = op.get_bind()
    conn.execute(
        sa_text(
            """
            ALTER TABLE vehiculo
            ADD COLUMN IF NOT EXISTS tipo_combustible VARCHAR(20) NOT NULL DEFAULT 'DIESEL'
            """
        )
    )
    conn.execute(
        sa_text(
            f"""
            DO $$
            BEGIN
              IF NOT EXISTS (
                SELECT 1 FROM pg_constraint
                WHERE conrelid = 'vehiculo'::regclass
                  AND conname = 'vehiculo_tipo_combustible_chk'
              ) THEN
                ALTER TABLE vehiculo
                  ADD CONSTRAINT vehiculo_tipo_combustible_chk
                  CHECK (tipo_combustible IN {COMBUSTIBLES});
              END IF;
            END $$;
            """
        )
    )
    conn.execute(
        sa_text(
            """
            CREATE TABLE IF NOT EXISTS notificacion (
              id_notificacion UUID PRIMARY KEY DEFAULT gen_random_uuid(),
              id_usuario UUID NOT NULL REFERENCES usuario(id_usuario),
              tipo VARCHAR(40) NOT NULL,
              titulo VARCHAR(200) NOT NULL,
              cuerpo TEXT NOT NULL,
              id_ruta UUID REFERENCES ruta(id_ruta),
              leida BOOLEAN NOT NULL DEFAULT FALSE,
              leida_en TIMESTAMPTZ,
              canal_externo VARCHAR(30) NOT NULL DEFAULT 'IN_APP',
              estado_envio VARCHAR(30) NOT NULL DEFAULT 'OMITIDO_SIN_CREDENCIAL',
              creado_en TIMESTAMPTZ NOT NULL DEFAULT (NOW() AT TIME ZONE 'utc')
            )
            """
        )
    )
    conn.execute(
        sa_text(
            """
            CREATE INDEX IF NOT EXISTS ix_notificacion_usuario_creado
            ON notificacion (id_usuario, leida, creado_en DESC)
            """
        )
    )


def downgrade() -> None:
    op.execute("DROP INDEX IF EXISTS ix_notificacion_usuario_creado")
    op.execute("DROP TABLE IF EXISTS notificacion")
    op.execute("ALTER TABLE vehiculo DROP CONSTRAINT IF EXISTS vehiculo_tipo_combustible_chk")
    op.execute("ALTER TABLE vehiculo DROP COLUMN IF EXISTS tipo_combustible")
