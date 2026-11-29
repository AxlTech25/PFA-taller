import { FormEvent, useEffect, useState } from "react";

import { ApiError } from "../api";
import { useAuth } from "../auth";
import { Alerta, Exito, TablaDesplazable } from "../avisos";
import { consultar } from "../consulta";
import { fechaHoraLocal } from "../fechas";
import { comoPagina, rutaPagina } from "../listado";
import { Paginador } from "../Paginador";
import {
  etiqueta,
  puedeEditarPreferencias,
  puedeRegistrarPedido,
  puedeVerPreferencias,
} from "../permissions";
import type { Cliente, Pedido } from "../types";
import { PreferenciasCliente } from "./PreferenciasCliente";

function horaLocal(hora: string): string {
  return fechaHoraLocal(hora);
}

const vacio = {
  id_cliente: "",
  direccion: "",
  punto_referencia: "",
  peso_kg: "",
  volumen_m3: "",
  ventana_inicio: horaLocal("08:00"),
  ventana_fin: horaLocal("12:00"),
  latitud: "-12.0025",
  longitud: "-76.9901",
  prioridad: "ESTANDAR",
  tipo_producto: "NO_PERECEDERO",
};

function ventanaCampo(iso: string): string {
  if (!iso || iso.length < 16) return "";
  return iso.slice(0, 16);
}

function cuerpoPedido(formulario: typeof vacio) {
  return {
    id_cliente: formulario.id_cliente,
    direccion: formulario.direccion || null,
    punto_referencia: formulario.punto_referencia || null,
    latitud: Number(formulario.latitud),
    longitud: Number(formulario.longitud),
    peso_kg: Number(formulario.peso_kg),
    volumen_m3: Number(formulario.volumen_m3),
    ventana_inicio: formulario.ventana_inicio,
    ventana_fin: formulario.ventana_fin,
    prioridad: formulario.prioridad,
    tipo_producto: formulario.tipo_producto,
  };
}

function formularioDesde(pedido: Pedido) {
  return {
    id_cliente: pedido.id_cliente,
    direccion: pedido.direccion ?? "",
    punto_referencia: pedido.punto_referencia ?? "",
    peso_kg: String(pedido.peso_kg),
    volumen_m3: String(pedido.volumen_m3),
    ventana_inicio: ventanaCampo(pedido.ventana_inicio),
    ventana_fin: ventanaCampo(pedido.ventana_fin),
    latitud: pedido.latitud == null ? "" : String(pedido.latitud),
    longitud: pedido.longitud == null ? "" : String(pedido.longitud),
    prioridad: pedido.prioridad,
    tipo_producto: pedido.tipo_producto,
  };
}

export function PedidosPage() {
  const { llamar, sesion } = useAuth();
  const registrar = sesion ? puedeRegistrarPedido(sesion.rol) : false;
  const verPreferencias = sesion ? puedeVerPreferencias(sesion.rol) : false;
  const editarPreferencias = sesion ? puedeEditarPreferencias(sesion.rol) : false;
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [formulario, setFormulario] = useState(vacio);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [editando, setEditando] = useState<Pedido | null>(null);
  const [cancelando, setCancelando] = useState<Pedido | null>(null);

  useEffect(() => {
    document.title = "Pedidos · EcoLogística Lima";
    Promise.all([
      consultar(llamar, rutaPagina("/clientes", 1)),
      consultar(llamar, rutaPagina("/pedidos", pagina)),
    ])
      .then(([datosClientes, datosPedidos]) => {
        const listaClientes = comoPagina<Cliente>(datosClientes);
        const listaPedidos = comoPagina<Pedido>(datosPedidos);
        setClientes(listaClientes.items);
        setPedidos(listaPedidos.items);
        setTotalPaginas(listaPedidos.total_pages);
        setFormulario((actual) => ({
          ...actual,
          id_cliente: actual.id_cliente || listaClientes.items[0]?.id_cliente || "",
        }));
      })
      .catch((err: unknown) =>
        setError(err instanceof ApiError ? err.message : "No se pudo cargar los pedidos."),
      );
  }, [llamar, pagina]);

  function actualizarCampo(campo: string, valor: string) {
    setFormulario((actual) => ({ ...actual, [campo]: valor }));
  }

  const clienteSeleccionado = clientes.find((cliente) => cliente.id_cliente === formulario.id_cliente);

  function empezarEdicion(pedido: Pedido) {
    setError("");
    setExito("");
    setCancelando(null);
    setEditando(pedido);
    setFormulario(formularioDesde(pedido));
    document.getElementById("titulo-registrar-pedido")?.scrollIntoView?.({ block: "start" });
  }

  function cancelarEdicion() {
    setEditando(null);
    setFormulario((actual) => ({ ...vacio, id_cliente: actual.id_cliente || clientes[0]?.id_cliente || "" }));
  }

  async function enviar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setExito("");
    if (formulario.ventana_inicio >= formulario.ventana_fin) {
      setError("La ventana de inicio debe ser anterior a la ventana de fin.");
      return;
    }
    try {
      if (editando) {
        const actualizado = await llamar<Pedido>(`/pedidos/${editando.id_pedido}`, {
          method: "PUT",
          body: JSON.stringify(cuerpoPedido(formulario)),
        });
        setPedidos((actual) =>
          actual.map((item) => (item.id_pedido === actualizado.id_pedido ? actualizado : item)),
        );
        setEditando(null);
        setFormulario((actual) => ({ ...vacio, id_cliente: actual.id_cliente }));
        setExito(actualizado.mensaje ?? "Pedido actualizado correctamente");
        return;
      }
      const creado = await llamar<Pedido>("/pedidos", {
        method: "POST",
        body: JSON.stringify(cuerpoPedido(formulario)),
      });
      setPedidos((actual) => [creado, ...actual]);
      setFormulario((actual) => ({ ...vacio, id_cliente: actual.id_cliente }));
      setExito(creado.mensaje ?? "Pedido registrado correctamente");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : editando
            ? "No se pudo actualizar el pedido."
            : "No se pudo registrar el pedido.",
      );
    }
  }

  async function confirmarCancelacion() {
    if (!cancelando) return;
    setError("");
    setExito("");
    try {
      const cancelado = await llamar<Pedido>(`/pedidos/${cancelando.id_pedido}/cancelar`, {
        method: "POST",
      });
      setPedidos((actual) =>
        actual.map((item) => (item.id_pedido === cancelado.id_pedido ? cancelado : item)),
      );
      if (editando?.id_pedido === cancelando.id_pedido) cancelarEdicion();
      setCancelando(null);
      setExito(cancelado.mensaje ?? "Pedido cancelado correctamente");
    } catch (err) {
      setCancelando(null);
      setError(err instanceof ApiError ? err.message : "No se pudo cancelar el pedido.");
    }
  }

  return (
    <>
      <header>
        <h1>Pedidos</h1>
        <p className="ayuda">
          Registre entregas en San Juan de Lurigancho, El Agustino, Santa Anita o Ate. Si la
          dirección no es estándar, escriba el punto de referencia: el pedido queda con
          georreferencia aproximada. El cliente de demostración debe tener consentimiento.
        </p>
      </header>
      {error ? <Alerta id="alerta-pedidos">{error}</Alerta> : null}
      {exito ? <Exito>{exito}</Exito> : null}
      {registrar ? (
        <section className="panel" aria-labelledby="titulo-registrar-pedido">
          <h2 id="titulo-registrar-pedido">{editando ? "Editar pedido pendiente" : "Registrar pedido"}</h2>
          <form className="grilla" aria-labelledby="titulo-registrar-pedido" onSubmit={enviar}>
            <label htmlFor="id_cliente">
              Cliente{/*
              */}<select
                id="id_cliente"
                required
                value={formulario.id_cliente}
                onChange={(event) => actualizarCampo("id_cliente", event.target.value)}
              >
                {clientes.map((cliente) => (
                  <option key={cliente.id_cliente} value={cliente.id_cliente}>
                    {cliente.nombre}
                    {cliente.consentimiento_datos ? " — con consentimiento" : " — sin consentimiento"}
                  </option>
                ))}
              </select>
            </label>
            <label htmlFor="peso_kg">
              Peso (kg){/*
              */}<input
                id="peso_kg"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={formulario.peso_kg}
                onChange={(event) => actualizarCampo("peso_kg", event.target.value)}
              />
            </label>
            <label htmlFor="volumen_m3">
              Volumen (m³){/*
              */}<input
                id="volumen_m3"
                type="number"
                min="0.001"
                step="0.001"
                required
                value={formulario.volumen_m3}
                onChange={(event) => actualizarCampo("volumen_m3", event.target.value)}
              />
            </label>
            <label htmlFor="ventana_inicio">
              Ventana desde{/*
              */}<input
                id="ventana_inicio"
                type="datetime-local"
                required
                value={formulario.ventana_inicio}
                onChange={(event) => actualizarCampo("ventana_inicio", event.target.value)}
              />
            </label>
            <label htmlFor="ventana_fin">
              Ventana hasta{/*
              */}<input
                id="ventana_fin"
                type="datetime-local"
                required
                value={formulario.ventana_fin}
                onChange={(event) => actualizarCampo("ventana_fin", event.target.value)}
              />
            </label>
            <label htmlFor="latitud">
              Latitud{/*
              */}<input
                id="latitud"
                type="number"
                step="0.0000001"
                required
                value={formulario.latitud}
                onChange={(event) => actualizarCampo("latitud", event.target.value)}
              />
            </label>
            <label htmlFor="longitud">
              Longitud{/*
              */}<input
                id="longitud"
                type="number"
                step="0.0000001"
                required
                value={formulario.longitud}
                onChange={(event) => actualizarCampo("longitud", event.target.value)}
              />
            </label>
            <label htmlFor="prioridad">
              Prioridad{/*
              */}<select
                id="prioridad"
                value={formulario.prioridad}
                onChange={(event) => actualizarCampo("prioridad", event.target.value)}
              >
                <option value="EXPRESS">Exprés</option>
                <option value="ESTANDAR">Estándar</option>
                <option value="ECONOMICO">Económico</option>
              </select>
            </label>
            <label htmlFor="tipo_producto">
              Tipo de producto{/*
              */}<select
                id="tipo_producto"
                value={formulario.tipo_producto}
                onChange={(event) => actualizarCampo("tipo_producto", event.target.value)}
              >
                <option value="NO_PERECEDERO">No perecedero</option>
                <option value="PERECEDERO">Perecedero</option>
              </select>
            </label>
            <label htmlFor="direccion">
              Dirección{/*
              */}<input
                id="direccion"
                maxLength={255}
                value={formulario.direccion}
                onChange={(event) => actualizarCampo("direccion", event.target.value)}
              />
            </label>
            <label htmlFor="punto_referencia">
              Punto de referencia{/*
              */}<input
                id="punto_referencia"
                maxLength={255}
                placeholder="frente a la bodega El Ahorro"
                value={formulario.punto_referencia}
                onChange={(event) => actualizarCampo("punto_referencia", event.target.value)}
              />
            </label>
            <button type="submit">{editando ? "Guardar cambios" : "Registrar pedido"}</button>
            {editando ? (
              <button type="button" className="secundario" onClick={cancelarEdicion}>
                Cancelar edición
              </button>
            ) : null}
          </form>
          {clienteSeleccionado && !clienteSeleccionado.consentimiento_datos ? (
            <output className="aviso">
              Este cliente no tiene consentimiento. El sistema rechazará el pedido.
            </output>
          ) : null}
        </section>
      ) : null}
      {/* Se pinta desde el inicio con alto fijo: al llegar los datos no empuja el pie (CLS). */}
      {verPreferencias ? (
        <PreferenciasCliente clientes={clientes} editable={editarPreferencias} />
      ) : null}
      <section className="panel" aria-labelledby="titulo-pedidos">
        <h2 id="titulo-pedidos">Pedidos registrados</h2>
        {pedidos.length === 0 ? (
          <p>No hay pedidos registrados.</p>
        ) : (
          <TablaDesplazable etiqueta="Tabla de pedidos registrados. Si no cabe, desplácela en horizontal con el teclado.">
            <table>
              <caption className="muted">Entregas en estado operativo</caption>
              <thead>
                <tr>
                  <th scope="col">Cliente</th>
                  <th scope="col">Distrito</th>
                  <th scope="col">Referencia</th>
                  <th scope="col">Peso</th>
                  <th scope="col">Ventana</th>
                  <th scope="col">Prioridad</th>
                  <th scope="col">Estado</th>
                  {registrar ? <th scope="col">Acciones</th> : null}
                </tr>
              </thead>
              <tbody>
                {pedidos.map((pedido) => (
                  <tr key={pedido.id_pedido}>
                    <td>{pedido.nombre_cliente ?? "Cliente"}</td>
                    <td>{pedido.distrito ?? "—"}</td>
                    <td>
                      {pedido.punto_referencia ?? "—"}
                      {pedido.georreferencia_aproximada ? " (aproximada)" : ""}
                    </td>
                    <td>{pedido.peso_kg} kg</td>
                    <td>
                      {pedido.ventana_inicio.slice(0, 16).replace("T", " ")} –{" "}
                      {pedido.ventana_fin.slice(11, 16)}
                    </td>
                    <td>
                      <span className={`insignia ${pedido.prioridad}`}>{etiqueta(pedido.prioridad)}</span>
                    </td>
                    <td>
                      <span className={`insignia ${pedido.estado}`}>{etiqueta(pedido.estado)}</span>
                    </td>
                    {registrar ? (
                      <td>
                        {pedido.estado === "PENDIENTE" ? (
                          <div className="fila-acciones">
                            <button
                              type="button"
                              className="secundario"
                              onClick={() => empezarEdicion(pedido)}
                            >
                              Editar
                            </button>
                            <button type="button" className="secundario" onClick={() => setCancelando(pedido)}>
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          "—"
                        )}
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </TablaDesplazable>
        )}
        <Paginador page={pagina} totalPages={totalPaginas} onPage={setPagina} />
        {cancelando ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-cancelar-pedido"
            className="panel"
          >
            <h3 id="titulo-cancelar-pedido">Cancelar pedido</h3>
            <p>
              ¿Cancelar el pedido pendiente de {cancelando.nombre_cliente ?? "este cliente"}? El
              pedido pasará a Cancelado. Si formaba parte de un plan en borrador, ese plan se
              descartará.
            </p>
            <div className="fila-acciones">
              <button type="button" className="secundario" onClick={() => setCancelando(null)}>
                Volver
              </button>
              <button type="button" onClick={() => void confirmarCancelacion()}>
                Sí, cancelar pedido
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
