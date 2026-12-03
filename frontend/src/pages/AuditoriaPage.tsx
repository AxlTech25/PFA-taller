import { FormEvent, useEffect, useState } from "react";

import { ApiError } from "../api";
import { useAuth } from "../auth";
import { Alerta, TablaDesplazable } from "../avisos";
import { consultar } from "../consulta";
import { fechaVisible, horaVisible } from "../fechas";
import { comoPagina, rutaPagina } from "../listado";
import { Paginador } from "../Paginador";
import type { EventoAuditoria } from "../types";

function marca(iso: string): string {
  return `${fechaVisible(iso)} ${horaVisible(iso)}`;
}

export function AuditoriaPage() {
  const { llamar } = useAuth();
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [eventos, setEventos] = useState<EventoAuditoria[]>([]);
  const [usuario, setUsuario] = useState("");
  const [accion, setAccion] = useState("");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [aplicado, setAplicado] = useState({ usuario: "", accion: "", desde: "", hasta: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Auditoría · EcoLogística Lima";
    const params = new URLSearchParams();
    if (aplicado.usuario) params.set("usuario", aplicado.usuario);
    if (aplicado.accion) params.set("accion", aplicado.accion);
    if (aplicado.desde) params.set("desde", aplicado.desde);
    if (aplicado.hasta) params.set("hasta", aplicado.hasta);
    const base = `/auditoria${params.size ? `?${params.toString()}` : ""}`;
    consultar(llamar, rutaPagina(base, pagina))
      .then((data) => {
        const lista = comoPagina<EventoAuditoria>(data);
        setEventos(lista.items);
        setTotalPaginas(lista.total_pages);
        setError("");
      })
      .catch((err: unknown) =>
        setError(err instanceof ApiError ? err.message : "No se pudo cargar el log de auditoría."),
      );
  }, [llamar, pagina, aplicado]);

  function aplicar(evento: FormEvent) {
    evento.preventDefault();
    setPagina(1);
    setAplicado({ usuario: usuario.trim(), accion: accion.trim(), desde, hasta });
  }

  return (
    <>
      <header>
        <h1>Auditoría</h1>
        <p className="ayuda">
          Consulta de la bitácora de eventos críticos (RF-012). Solo lectura: no se puede
          modificar ni borrar un registro. Filtre por correo del usuario, acción o fecha.
        </p>
      </header>
      {error ? <Alerta id="alerta-auditoria">{error}</Alerta> : null}
      <section className="panel" aria-labelledby="titulo-filtros-auditoria">
        <h2 id="titulo-filtros-auditoria">Filtros</h2>
        <form className="grilla filtros-auditoria" onSubmit={aplicar}>
          <label htmlFor="filtro-usuario">
            Usuario (correo){/*
            */}<input
              id="filtro-usuario"
              value={usuario}
              onChange={(event) => setUsuario(event.target.value)}
              autoComplete="off"
            />
          </label>
          <label htmlFor="filtro-accion">
            Acción{/*
            */}<input
              id="filtro-accion"
              value={accion}
              onChange={(event) => setAccion(event.target.value)}
              autoComplete="off"
            />
          </label>
          <label htmlFor="filtro-desde">
            Desde{/*
            */}<input
              id="filtro-desde"
              type="date"
              value={desde}
              onChange={(event) => setDesde(event.target.value)}
            />
          </label>
          <label htmlFor="filtro-hasta">
            Hasta{/*
            */}<input
              id="filtro-hasta"
              type="date"
              value={hasta}
              onChange={(event) => setHasta(event.target.value)}
            />
          </label>
          <button type="submit">Filtrar</button>
        </form>
      </section>
      <section className="panel" aria-labelledby="titulo-eventos-auditoria">
        <h2 id="titulo-eventos-auditoria">Eventos registrados</h2>
        {eventos.length === 0 ? (
          <p>No hay eventos con esos filtros.</p>
        ) : (
          <TablaDesplazable etiqueta="Tabla del log de auditoría. Si no cabe, desplácela en horizontal con el teclado.">
            <table>
              <caption className="muted">Bitácora del sistema, solo lectura</caption>
              <thead>
                <tr>
                  <th scope="col">Fecha</th>
                  <th scope="col">Usuario</th>
                  <th scope="col">Acción</th>
                  <th scope="col">Tabla</th>
                  <th scope="col">IP</th>
                </tr>
              </thead>
              <tbody>
                {eventos.map((evento) => (
                  <tr key={evento.id_log}>
                    <td>{marca(evento.creado_en)}</td>
                    <td>{evento.email ?? "Sistema"}</td>
                    <td>{evento.accion}</td>
                    <td>{evento.tabla_afectada ?? "—"}</td>
                    <td>{evento.ip_origen ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TablaDesplazable>
        )}
        <Paginador page={pagina} totalPages={totalPaginas} onPage={setPagina} />
      </section>
    </>
  );
}
