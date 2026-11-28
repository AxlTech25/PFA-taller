"""RF-09 rol CLIENTE, vínculo usuario-cliente e IMP-11 catastro INEI.

Revision ID: 010_cliente_catastro_inei
Revises: 009_anual_gnv_creditos
Create Date: 2026-11-28

Idempotente: puede repetirse `alembic upgrade head` si el CHECK, la columna
o la tabla ya existen. No carga polígonos de muestra (solo el esquema).
"""

from collections.abc import Sequence

from alembic import op
from sqlalchemy import text as sa_text

revision: str = "010_cliente_catastro_inei"
down_revision: str | None = "009_anual_gnv_creditos"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

ROLES = "('ADMIN', 'GERENTE', 'OPERADOR', 'CONDUCTOR', 'AUDITOR', 'CLIENTE')"
ROLES_ANTES = "('ADMIN', 'GERENTE', 'OPERADOR', 'CONDUCTOR', 'AUDITOR')"


def upgrade() -> None:
    conn = op.get_bind()
    conn.execute(
        sa_text(
            f"""
            DO $$
            DECLARE
              nombre text;
            BEGIN
              FOR nombre IN
                SELECT conname FROM pg_constraint
                WHERE conrelid = 'usuario'::regclass
                  AND contype = 'c'
                  AND pg_get_constraintdef(oid) ILIKE '%rol%'
                  AND conname <> 'usuario_cliente_rol_chk'
              LOOP
                EXECUTE format('ALTER TABLE usuario DROP CONSTRAINT %I', nombre);
              END LOOP;
              IF NOT EXISTS (
                SELECT 1 FROM pg_constraint
                WHERE conrelid = 'usuario'::regclass
                  AND conname = 'usuario_rol_check'
              ) THEN
                ALTER TABLE usuario ADD CONSTRAINT usuario_rol_check
                  CHECK (rol IN {ROLES});
              END IF;
            END$$;
            """
        )
    )
    conn.execute(
        sa_text(
            """
            ALTER TABLE usuario ADD COLUMN IF NOT EXISTS id_cliente UUID
              REFERENCES cliente(id_cliente);
            """
        )
    )
    conn.execute(
        sa_text(
            """
            CREATE INDEX IF NOT EXISTS ix_usuario_id_cliente
              ON usuario (id_cliente) WHERE id_cliente IS NOT NULL;
            """
        )
    )
    conn.execute(
        sa_text(
            """
            DO $$
            BEGIN
              IF NOT EXISTS (
                SELECT 1 FROM pg_constraint
                WHERE conrelid = 'usuario'::regclass
                  AND conname = 'usuario_cliente_rol_chk'
              ) THEN
                ALTER TABLE usuario ADD CONSTRAINT usuario_cliente_rol_chk
                  CHECK (
                    (rol = 'CLIENTE' AND id_cliente IS NOT NULL)
                    OR (rol <> 'CLIENTE' AND id_cliente IS NULL)
                  );
              END IF;
            END$$;
            """
        )
    )
    conn.execute(
        sa_text(
            """
            CREATE TABLE IF NOT EXISTS limite_distrital (
              id_limite UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
              ubigeo VARCHAR(6) NOT NULL,
              nombre VARCHAR(120) NOT NULL,
              provincia VARCHAR(120),
              departamento VARCHAR(120),
              geometria geometry(MultiPolygon, 4326) NOT NULL,
              fuente VARCHAR(255) NOT NULL,
              es_muestra BOOLEAN NOT NULL DEFAULT FALSE,
              cargado_en TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
              cargado_por UUID REFERENCES usuario(id_usuario)
            );
            """
        )
    )
    conn.execute(
        sa_text(
            """
            CREATE UNIQUE INDEX IF NOT EXISTS uq_limite_distrital_ubigeo
              ON limite_distrital (ubigeo);
            """
        )
    )
    conn.execute(
        sa_text(
            """
            CREATE INDEX IF NOT EXISTS ix_limite_distrital_geom
              ON limite_distrital USING GIST (geometria);
            """
        )
    )


def downgrade() -> None:
    conn = op.get_bind()
    conn.execute(sa_text("DROP TABLE IF EXISTS limite_distrital"))
    conn.execute(sa_text("ALTER TABLE usuario DROP CONSTRAINT IF EXISTS usuario_cliente_rol_chk"))
    conn.execute(sa_text("DROP INDEX IF EXISTS ix_usuario_id_cliente"))
    conn.execute(sa_text("DROP INDEX IF EXISTS uq_usuario_id_cliente"))
    conn.execute(sa_text("ALTER TABLE usuario DROP COLUMN IF EXISTS id_cliente"))
    conn.execute(
        sa_text(
            f"""
            DO $$
            DECLARE
              nombre text;
            BEGIN
              FOR nombre IN
                SELECT conname FROM pg_constraint
                WHERE conrelid = 'usuario'::regclass
                  AND contype = 'c'
                  AND pg_get_constraintdef(oid) ILIKE '%rol%'
              LOOP
                EXECUTE format('ALTER TABLE usuario DROP CONSTRAINT %I', nombre);
              END LOOP;
              ALTER TABLE usuario ADD CONSTRAINT usuario_rol_check
                CHECK (rol IN {ROLES_ANTES});
            END$$;
            """
        )
    )
