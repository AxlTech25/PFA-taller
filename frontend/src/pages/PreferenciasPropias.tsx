import { FormEvent, useEffect, useState } from "react";

import { ApiError } from "../api";
import { useAuth } from "../auth";
import { Alerta, TablaDesplazable } from "../avisos";
import { Icono } from "../iconos";
import { consultar } from "../consulta";
import { fechaVisible, horaVisible } from "../fechas";
import { etiqueta } from "../permissions";
import { comoPagina, rutaPagina } from "../listado";
import type { Pedido, PreferenciaCliente } from "../types";
import { MENSAJE_HORARIO, horarioContradictorio } from "./PreferenciasCliente";

const vacio = { hora_inicio: "", hora_fin: "", punto_referencia: "", restricciones_acceso: "" };

function hora(valor: string | null): string {
  return valor ? valor.slice(0, 5) : "";
}

function comoFormulario(datos: PreferenciaCliente) {
  return {
    hora_inicio: hora(datos.hora_inicio),
    hora_fin: hora(datos.hora_fin),
    punto_referencia: datos.punto_referencia ?? "",
    restricciones_acceso: datos.restricciones_acceso ?? "",
  };
}

function estadoFicha(ficha: PreferenciaCliente | null, cargando: boolean): string {
  if (cargando) return "Cargando ficha…";
  if (!ficha) return "Ficha no disponible.";
  return ficha.registrada ? "Ficha registrada." : "Sin preferencias registradas.";
}

export function PreferenciasPropiasPage() {
  const { llamar } = useAuth();
  const [ficha, setFicha] = useState<PreferenciaCliente | null>(null);
  const [formulario, setFormulario] = useState(vacio);
  const [pedidos, setPedidos] = useState<Pedido[] | null>(null);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    document.title = "Preferencias · EcoLogística Lima";
    let vigente = true;
    setCargando(true);
    // La ficha y los pedidos se cargan por separado: si se espera a ambos, un
    // listado lento puede llegar después de que el cliente ya escribió el
    // horario y vaciar el formulario (el e2e de RF-09 fallaba por esta carrera).
    llamar<PreferenciaCliente>("/clientes/mio/preferencia", { cache: "no-cache" })
      .then((datos) => {
        if (!vigente) return;
        setFicha(datos);
        setFormulario(datos?.registrada ? comoFormulario(datos) : vacio);
        setCargando(false);
      })
      .catch((err: unknown) => {
        if (!vigente) return;
        setFicha(null);
        setCargando(false);
        setError(err instanceof ApiError ? err.message : "No se pudo cargar su ficha.");
      });
    consultar(llamar, rutaPagina("/pedidos", 1))
      .then((listado) => {
        if (!vigente) return;
        setPedidos(comoPagina<Pedido>(listado).items);
      })
      .catch((err: unknown) => {
        if (!vigente) return;
        setPedidos([]);
        setError((actual) => actual || (err instanceof ApiError ? err.message : "No se pudieron cargar los pedidos."));
      });
    return () => {
      vigente = false;
    };
  }, [llamar]);

  function actualizar(campo: keyof typeof vacio, valor: string) {
    setFormulario((actual) => ({ ...actual, [campo]: valor }));
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setExito("");
    if (!formulario.hora_inicio || !formulario.hora_fin) {
      setError("Ingrese la hora de inicio y la hora de fin del horario preferido.");
      return;
    }
    if (horarioContradictorio(formulario.hora_inicio, formulario.hora_fin)) {
      setError(MENSAJE_HORARIO);
      return;
    }
    setOcupado(true);
    try {
      const datos = await llamar<PreferenciaCliente>("/clientes/mio/preferencia", {
        method: "PUT",
        body: JSON.stringify({
          hora_inicio: formulario.hora_inicio,
          hora_fin: formulario.hora_fin,
          punto_referencia: formulario.punto_referencia || null,
          restricciones_acceso: formulario.restricciones_acceso || null,
        }),
      });
      setFicha(datos);
      setFormulario(comoFormulario(datos));
      setExito(datos.mensaje ?? "Preferencia guardada.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo guardar la preferencia.");
    } finally {
      setOcupado(false);
    }
  }

  const contradictorio = horarioContradictorio(formulario.hora_inicio, formulario.hora_fin);
  const listaPedidos = pedidos ?? [];

  return (
    <>
      <header>
        <h1>Mis preferencias</h1>
        <p className="ayuda">
          Registre el horario en el que prefiere recibir sus entregas, un punto de referencia y
          cualquier restricción de acceso. El optimizador usa el horario como restricción suave.
        </p>
      </header>
      <section className="panel" aria-labelledby="titulo-preferencias-propias">
        <h2 id="titulo-preferencias-propias" className="titulo-con-icono">
          <Icono nombre="preferencias" />
          <span>{ficha?.nombre_cliente ? `Ficha de ${ficha.nombre_cliente}` : "Ficha de entrega"}</span>
        </h2>
        {error ? <Alerta id="alerta-preferencias">{error}</Alerta> : null}
        {exito ? (
          <output id="exito-preferencias" className="exito" aria-atomic="true">
            {exito}
          </output>
        ) : null}
        <p className="muted estado-preferencia" aria-live="polite">
          {estadoFicha(ficha, cargando)}
        </p>
        <form
          className="grilla"
          aria-labelledby="titulo-preferencias-propias"
          onSubmit={guardar}
          noValidate
        >
          <label htmlFor="propia-hora-inicio">
            Hora preferida desde{/*
            */}<input
              id="propia-hora-inicio"
              type="time"
              required
              disabled={cargando}
              value={formulario.hora_inicio}
              aria-invalid={contradictorio}
              onChange={(event) => actualizar("hora_inicio", event.target.value)}
            />
          </label>
          <label htmlFor="propia-hora-fin">
            Hora preferida hasta{/*
            */}<input
              id="propia-hora-fin"
              type="time"
              required
              disabled={cargando}
              value={formulario.hora_fin}
              aria-invalid={contradictorio}
              onChange={(event) => actualizar("hora_fin", event.target.value)}
            />
          </label>
          <label htmlFor="propia-referencia">
            Referencia habitual{/*
            */}<input
              id="propia-referencia"
              maxLength={255}
              disabled={cargando}
              value={formulario.punto_referencia}
              onChange={(event) => actualizar("punto_referencia", event.target.value)}
            />
          </label>
          <label htmlFor="propia-restricciones">
            Restricción de acceso{/*
            */}<textarea
              id="propia-restricciones"
              maxLength={500}
              disabled={cargando}
              value={formulario.restricciones_acceso}
              onChange={(event) => actualizar("restricciones_acceso", event.target.value)}
            />
          </label>
          <button type="submit" disabled={ocupado || cargando}>
            <Icono nombre="preferencias" tamano={18} />
            <span>{ocupado ? "Guardando…" : "Guardar preferencias"}</span>
          </button>
        </form>
      </section>
      <section className="panel" aria-labelledby="titulo-mis-pedidos">
        <h2 id="titulo-mis-pedidos" className="titulo-con-icono">
          <Icono nombre="pedidos" />
          <span>Estado de mis pedidos</span>
        </h2>
        <p className="ayuda">Consulta el estado de los pedidos de su comercio. No puede crear ni editar pedidos.</p>
        <div className="estado-preferencia">
          {pedidos === null ? (
            <p className="muted">Cargando pedidos…</p>
          ) : listaPedidos.length === 0 ? (
            <p>No hay pedidos registrados para su comercio.</p>
          ) : (
            <TablaDesplazable etiqueta="Tabla de pedidos de su comercio. Si no cabe, desplácela en horizontal con el teclado.">
            <table>
              <caption className="muted">Pedidos de su comercio</caption>
              <thead>
                <tr>
                  <th scope="col">Dirección</th>
                  <th scope="col">Ventana</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {listaPedidos.map((pedido) => (
                  <tr key={pedido.id_pedido}>
                    <td>{pedido.direccion ?? pedido.punto_referencia ?? "—"}</td>
                    <td>
                      {fechaVisible(pedido.ventana_inicio)} {horaVisible(pedido.ventana_inicio)} –{" "}
                      {horaVisible(pedido.ventana_fin)}
                    </td>
                    <td>{etiqueta(pedido.estado)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </TablaDesplazable>
          )}
        </div>
      </section>
    </>
  );
}
