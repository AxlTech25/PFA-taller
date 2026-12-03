import { Suspense } from "react";
import { NavLink, Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../auth";
import { Icono, type NombreIcono } from "../iconos";
import { Marca } from "../marca";
import { etiquetaRol, modulosVisibles, type Modulo } from "../permissions";

const ENLACES: { to: string; etiqueta: string; modulo: Modulo; icono: NombreIcono }[] = [
  { to: "/flota", etiqueta: "Flota", modulo: "flota", icono: "flota" },
  { to: "/conductores", etiqueta: "Conductores", modulo: "conductores", icono: "conductores" },
  { to: "/pedidos", etiqueta: "Pedidos", modulo: "pedidos", icono: "pedidos" },
  { to: "/rutas", etiqueta: "Rutas", modulo: "rutas", icono: "rutas" },
  { to: "/dashboard", etiqueta: "Tablero", modulo: "dashboard", icono: "dashboard" },
  { to: "/usuarios", etiqueta: "Usuarios", modulo: "usuarios", icono: "usuarios" },
  { to: "/auditoria", etiqueta: "Auditoría", modulo: "auditoria", icono: "auditoria" },
  { to: "/modo", etiqueta: "Modo conductor", modulo: "modo", icono: "modo" },
  { to: "/preferencias", etiqueta: "Mis preferencias", modulo: "preferencias", icono: "preferencias" },
  { to: "/catastro", etiqueta: "Catastro INEI", modulo: "catastro", icono: "catastro" },
];

export function Shell() {
  const { sesion, cerrar } = useAuth();
  if (!sesion) return <Navigate to="/login" replace />;
  const visibles = modulosVisibles(sesion.rol);
  const enlaces = ENLACES.filter((enlace) => visibles.includes(enlace.modulo));

  return (
    <div className="layout">
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <header className="barra">
        <div className="marca-nav">
          <div className="marca-bloque">
            <Marca tono="claro" tamano={36} />
            <span className="marca-texto">
              EcoLogística <span className="marca-sub">Lima</span>
            </span>
          </div>
          <nav className="nav" aria-label="Módulos">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.to} to={enlace.to}>
                <Icono nombre={enlace.icono} />
                <span>{enlace.etiqueta}</span>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="sesion">
          <span className="avatar" aria-hidden="true">
            {sesion.email.charAt(0).toUpperCase()}
          </span>
          <span className="sesion-datos">
            <span className="sesion-email" title={sesion.email}>
              {sesion.email}
            </span>
            <span className="sesion-rol">{etiquetaRol(sesion.rol)}</span>
          </span>
          <button type="button" className="secundario boton-salir" onClick={cerrar}>
            <Icono nombre="salir" tamano={18} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </header>
      <main className="contenido">
        <a id="contenido" className="ancla-contenido" href="#contenido">
          Contenido principal
        </a>
        <Suspense fallback={<p role="status">Cargando módulo…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="pie">
        <nav aria-label="Accesos directos">
          <p className="pie-titulo">Accesos directos</p>
          <div className="pie-enlaces">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.to} to={enlace.to}>
                {enlace.etiqueta}
              </NavLink>
            ))}
          </div>
        </nav>
      </footer>
    </div>
  );
}
