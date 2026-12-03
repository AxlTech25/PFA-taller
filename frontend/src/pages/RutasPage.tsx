import { FormEvent, useEffect, useState } from "react";

import { ApiError } from "../api";
import { useAuth } from "../auth";
import { Alerta, Exito, TablaDesplazable } from "../avisos";
import { consultar } from "../consulta";
import { fechaHoy } from "../fechas";
import { comoPagina, rutaPagina } from "../listado";
import { etiquetaCongestion } from "../mapa";
import { Paginador } from "../Paginador";
import { etiqueta, puedeConfigurarCentroHistorico, puedeGenerarRutas, puedeReoptimizarRutas } from "../permissions";
import { ADVERTENCIA_CATASTRO, comoListadoCatastro, type DistritoCatastro } from "../catastro";
import type { ComparacionRuta, EstadoRestricciones, JobOptimizacion, Ruta, ZonaRestriccion } from "../types";
import { ADVERTENCIA_ZONAS, comoZonas } from "../zonas";
import { MapaRutas } from "./MapaRutas";
import { ESTADOS_REOPTIMIZABLES, ReoptimizarRuta } from "./ReoptimizarRuta";


const ESTADO_RESTRICCIONES_VACIO: EstadoRestricciones = {
  centro_historico: {
    configurada: false,
    oficial: false,
    nombre: null,
    aviso:
      "No hay una zona Centro Histórico configurada. La restricción de vehículos diésel queda inactiva hasta registrar un polígono configurable (no es un límite oficial).",
  },
  trafico: {
    proveedor: "ninguno",
    estado: "DESACTIVADO",
    fallback: "factor_congestion y semáforo de hora punta",
    aviso:
      "Tráfico en vivo desactivado. Se usa el factor de congestión configurado y el semáforo de hora punta como respaldo.",
  },
};

function comoEstadoRestricciones(data: unknown): EstadoRestricciones | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const cuerpo = data as EstadoRestricciones;
  if (!cuerpo.centro_historico || !cuerpo.trafico) return null;
  return cuerpo;
}

function nombreRuta(ruta: Ruta): string {
  return `${ruta.placa ?? "Vehículo"} · ${ruta.conductor ?? "Conductor"}`;
}

function esperar(ms: number): Promise<void> {
  return new Promise((resolver) => {
    globalThis.setTimeout(resolver, ms);
  });
}

// US-009: minutos de atención fuera del horario preferido del cliente (restricción suave).
function fueraDePreferencia(comparacion: ComparacionRuta): string {
  const minutos = comparacion.minutos_fuera_preferencia;
  const base = comparacion.minutos_fuera_preferencia_base ?? 0;
  if (typeof minutos !== "number" || (minutos <= 0 && base <= 0)) return "";
  return ` Atención fuera del horario preferido: ${minutos} min (base ${base} min).`;
}

export function RutasPage() {
  const { llamar, sesion } = useAuth();
  const generar = sesion ? puedeGenerarRutas(sesion.rol) : false;
  const configurarCentro = sesion ? puedeConfigurarCentroHistorico(sesion.rol) : false;
  const reoptimizar = sesion ? puedeReoptimizarRutas(sesion.rol) : false;
  const [fecha, setFecha] = useState(fechaHoy);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [rutas, setRutas] = useState<Ruta[]>([]);
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [alternativaEn, setAlternativaEn] = useState<string | null>(null);
  const [zonas, setZonas] = useState<ZonaRestriccion[]>([]);
  const [zonasPendientes, setZonasPendientes] = useState(true);
  const [advertenciaZonas, setAdvertenciaZonas] = useState(ADVERTENCIA_ZONAS);
  const [catastro, setCatastro] = useState<DistritoCatastro[]>([]);
  const [catastroPendiente, setCatastroPendiente] = useState(true);
  const [advertenciaCatastro, setAdvertenciaCatastro] = useState(ADVERTENCIA_CATASTRO);
  const [mostrarCatastro, setMostrarCatastro] = useState(false);
  const [restricciones, setRestricciones] = useState<EstadoRestricciones>(ESTADO_RESTRICCIONES_VACIO);
  const [geoCentro, setGeoCentro] = useState("");
  const [nombreCentro, setNombreCentro] = useState("");

  async function cargar(dia: string, numero = pagina, forzar = false) {
    // Al forzar también se salta la caché HTTP privada de 30 s: tras confirmar o re-optimizar
    // el navegador no debe devolver la secuencia anterior.
    const pedir = (path: string) => llamar<unknown>(path, forzar ? { cache: "no-cache" } : undefined);
    const data = await consultar(pedir, rutaPagina(`/rutas?fecha=${dia}`, numero), forzar);
    const lista = comoPagina<Ruta>(data);
    setRutas(lista.items);
    setTotalPaginas(lista.total_pages);
    setSeleccion((actual) =>
      actual && lista.items.some((ruta) => ruta.id_ruta === actual)
        ? actual
        : (lista.items[0]?.id_ruta ?? null),
    );
  }

  async function cargarZonas(forzar = false) {
    try {
      const data = await consultar(llamar, "/rutas/zonas-restriccion", forzar);
      const lista = comoZonas(data);
      setZonas(lista.zonas);
      if (lista.advertencia) setAdvertenciaZonas(lista.advertencia);
    } catch {
      setZonas([]);
    } finally {
      setZonasPendientes(false);
    }
  }

  async function cargarRestricciones(forzar = false) {
    try {
      const data = await consultar(llamar, "/rutas/estado-restricciones", forzar);
      const estado = comoEstadoRestricciones(data);
      if (estado) setRestricciones(estado);
    } catch {
      // Se conserva el aviso por defecto; no se inventan datos de tráfico.
    }
  }

  async function cargarCatastro(forzar = false) {
    try {
      const data = await consultar(llamar, "/rutas/catastro-inei", forzar);
      const lista = comoListadoCatastro(data);
      setCatastro(lista.items);
      setAdvertenciaCatastro(lista.advertencia || ADVERTENCIA_CATASTRO);
    } catch {
      setCatastro([]);
    } finally {
      setCatastroPendiente(false);
    }
  }

  useEffect(() => {
    document.title = "Rutas · EcoLogística Lima";
    cargar(fecha).catch((err: unknown) =>
      setError(err instanceof ApiError ? err.message : "No se pudo cargar las rutas."),
    );
    cargarZonas().catch(() => {
      setZonas([]);
    });
    cargarCatastro().catch(() => {
      setCatastro([]);
    });
    cargarRestricciones().catch(() => undefined);
  }, [llamar, fecha, pagina]);

  async function solicitar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setAviso("");
    setOcupado(true);
    try {
      const job = await llamar<JobOptimizacion>("/optimizaciones", {
        method: "POST",
        body: JSON.stringify({ fecha }),
      });
      setAviso(job.mensaje ?? "Trabajo en cola.");
      let ultimo = job;
      for (let intento = 0; intento < 40 && (ultimo.estado === "ENCOLADO" || ultimo.estado === "EN_PROCESO"); intento += 1) {
        await esperar(1000);
        ultimo = await llamar<JobOptimizacion>(`/optimizaciones/${job.id_job}`);
      }
      setAviso(ultimo.mensaje ?? "");
      if (ultimo.estado === "FALLIDO") {
        setError(ultimo.mensaje ?? "No se pudo generar el plan.");
      }
      if (ultimo.estado === "ENCOLADO") {
        setError(
          "El trabajo sigue en cola. Verifique que el worker de optimización esté en ejecución.",
        );
      }
      await cargar(fecha, pagina, true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo encolar la optimización.");
    } finally {
      setOcupado(false);
    }
  }

  async function alternativa(idRuta: string) {
    setError("");
    setAviso("");
    setAlternativaEn(idRuta);
    try {
      const ruta = await llamar<Ruta>(`/rutas/${idRuta}/alternativa-segura`, { method: "POST" });
      setAviso(ruta.mensaje ?? "Ruta alternativa más segura calculada.");
      await cargar(fecha, pagina, true);
      await cargarZonas(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo calcular la ruta alternativa.");
    } finally {
      setAlternativaEn(null);
    }
  }

  async function confirmar(idRuta: string) {
    setError("");
    setAviso("");
    try {
      const ruta = await llamar<Ruta>(`/rutas/${idRuta}/confirmar`, { method: "POST" });
      setAviso(ruta.mensaje ?? "Ruta confirmada.");
      await cargar(fecha, pagina, true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo confirmar la ruta.");
    }
  }

  async function registrarCentro(event: FormEvent) {
    event.preventDefault();
    setError("");
    setAviso("");
    let geometria: unknown;
    try {
      geometria = JSON.parse(geoCentro);
    } catch {
      setError("El polígono debe ser un GeoJSON válido.");
      return;
    }
    try {
      const estado = await llamar<EstadoRestricciones>("/rutas/zonas-restriccion/centro-historico", {
        method: "POST",
        body: JSON.stringify({ geometria, nombre: nombreCentro || undefined }),
      });
      const leido = comoEstadoRestricciones(estado);
      if (leido) setRestricciones(leido);
      setAviso(leido?.centro_historico.aviso ?? "Zona Centro Histórico actualizada (configurable, no oficial).");
      setGeoCentro("");
      await cargarZonas(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo registrar la zona Centro Histórico.");
    }
  }

  return (
    <>
      <header>
        <h1>Rutas</h1>
        <p id="ayuda-rutas" className="ayuda">
          El operador encola el plan del día. Un worker aparte ejecuta el algoritmo genético
          (VRPTW + Green VRP) y lo compara con el vecino más cercano. La confirmación rechaza
          jornadas de más de 8 horas e inserta un descanso de 1 hora cada 4 horas de conducción
          (Ley N.º 30224). Los vehículos con el último dígito restringido ese día no entran al plan.
          Los vehículos diésel no atraviesan la zona Centro Histórico si está configurada
          (el polígono es configurable, no es un límite oficial).
          El mapa usa OpenStreetMap y marca las zonas de restricción. La reserva ecológica es una
          restricción dura: una ruta que la atraviesa no se confirma (RN-013). La acción «ruta
          alternativa más segura» rodea las zonas de riesgo. Si cambia algo durante la jornada, una
          ruta confirmada o en ejecución se re-optimiza en 30 s como máximo sin mover las paradas
          ya entregadas. Si las teselas no cargan, queda la
          tabla de paradas.
          Al cambiar la fecha se actualiza el plan mostrado.
        </p>
      </header>
      {error ? <Alerta id="alerta-rutas">{error}</Alerta> : null}
      {aviso ? <Exito>{aviso}</Exito> : null}
      <section className="panel estado-restricciones" aria-labelledby="titulo-restricciones">
        <h2 id="titulo-restricciones">Restricciones operativas</h2>
        <p>{restricciones.centro_historico.aviso}</p>
        <p>{restricciones.trafico.aviso}</p>
        {configurarCentro ? (
          <form className="grilla" onSubmit={registrarCentro} aria-labelledby="titulo-centro-historico">
            <h3 id="titulo-centro-historico">Zona Centro Histórico (configurable)</h3>
            <label htmlFor="nombre-centro">
              Nombre{/*
              */}<input
                id="nombre-centro"
                value={nombreCentro}
                onChange={(event) => setNombreCentro(event.target.value)}
                maxLength={150}
              />
            </label>
            <label htmlFor="geo-centro">
              Polígono GeoJSON{/*
              */}<textarea
                id="geo-centro"
                rows={6}
                required
                value={geoCentro}
                onChange={(event) => setGeoCentro(event.target.value)}
                aria-describedby="ayuda-centro"
              />
            </label>
            <p id="ayuda-centro" className="ayuda">
              Pegue un Polygon o Feature. No se incluye un trazado oficial en el sistema:
              marque siempre que es configurable y no oficial. Los datos de demostración
              deben identificarse como simulados.
            </p>
            <button type="submit">Guardar zona configurable</button>
          </form>
        ) : null}
      </section>
      {generar ? (
        <section className="panel" aria-labelledby="titulo-generar">
          <h2 id="titulo-generar">Generar plan del día</h2>
          <form className="grilla" aria-labelledby="titulo-generar" onSubmit={solicitar}>
            <label htmlFor="fecha">
              Fecha de reparto{/*
              */}<input
                id="fecha"
                type="date"
                required
                aria-describedby="ayuda-rutas"
                value={fecha}
                onChange={(event) => {
                  setPagina(1);
                  setFecha(event.target.value);
                }}
              />
            </label>
            <button type="submit" disabled={ocupado}>
              {ocupado ? "En cola…" : "Generar rutas"}
            </button>
          </form>
        </section>
      ) : null}
      <section className="panel" aria-labelledby="titulo-mapa">
        <h2 id="titulo-mapa">Mapa del plan</h2>
        <p id="ayuda-mapa" className="ayuda">
          El punto blanco es la partida del conductor. Cada parada lleva el color del semáforo y
          también su nombre: verde fuera de hora punta, amarillo con factor de congestión o en hora
          punta (07:00–09:00 y 17:00–20:00) y rojo si ambos se juntan o el factor llega a 1.35. Con
          teclado, tabule hasta el mapa, use las flechas para desplazarlo y los botones Acercar y
          Alejar para el zoom. Escape suelta el mapa. La rueda del mouse solo acerca cuando el mapa
          tiene el foco, para no trabar el desplazamiento de la página. Si no puede usar el mapa,
          lea la alternativa textual y la tabla de paradas.
        </p>
        <MapaRutas
          rutas={rutas}
          seleccionada={seleccion}
          zonas={zonas}
          advertencia={advertenciaZonas}
          zonasPendientes={zonasPendientes}
          catastro={catastro}
          advertenciaCatastro={advertenciaCatastro}
          catastroPendiente={catastroPendiente}
          mostrarCatastro={mostrarCatastro}
          onMostrarCatastro={setMostrarCatastro}
        />
      </section>
      <section className="panel panel-plan" aria-labelledby="titulo-plan">
        <h2 id="titulo-plan">Plan generado</h2>
        {rutas[0]?.comparacion ? (
          <output className="exito">
            Costo verde frente al vecino más cercano: {rutas[0].comparacion.mejora_porcentaje ?? 0} %.
            Distancia {rutas[0].comparacion.distancia_km ?? 0} km (base{" "}
            {rutas[0].comparacion.distancia_base_km ?? 0} km). CO₂ {rutas[0].comparacion.co2_kg ?? 0} kg
            (base {rutas[0].comparacion.co2_base_kg ?? 0} kg).
            {fueraDePreferencia(rutas[0].comparacion)}
          </output>
        ) : null}
        {rutas.length === 0 ? (
          <p>No hay rutas para la fecha seleccionada.</p>
        ) : (
          rutas.map((ruta) => (
            <article key={ruta.id_ruta} className="panel" aria-labelledby={`titulo-${ruta.id_ruta}`}>
              <h3 id={`titulo-${ruta.id_ruta}`}>
                {nombreRuta(ruta)}{" "}
                <span className={`insignia ${ruta.estado}`}>{etiqueta(ruta.estado)}</span>
              </h3>
              <p>
                {ruta.distancia_total_km ?? 0} km · {ruta.minutos_conduccion ?? 0} min de conducción
                · {ruta.combustible_estimado_l ?? 0} L · {ruta.co2_estimado_kg ?? 0} kg CO₂
              </p>
              {ruta.descansos.length > 0 ? (
                <p>
                  Descansos:{" "}
                  {ruta.descansos
                    .map((descanso) => `${descanso.duracion_min} min (Ley N.º 30224)`)
                    .join(", ")}
                </p>
              ) : (
                <p className="muted">Sin descanso insertado: la conducción continua es menor a 4 horas.</p>
              )}
              <button
                type="button"
                className="secundario"
                aria-pressed={seleccion === ruta.id_ruta}
                aria-label={`${
                  seleccion === ruta.id_ruta ? "Visible en el mapa" : "Ver en el mapa"
                } ${nombreRuta(ruta)}`}
                onClick={() => setSeleccion(ruta.id_ruta)}
              >
                {seleccion === ruta.id_ruta ? "Visible en el mapa" : "Ver en el mapa"}
              </button>
              <TablaDesplazable
                etiqueta={`Secuencia de ${nombreRuta(ruta)}. Si no cabe, desplácela en horizontal con el teclado.`}
              >
                <table>
                  <caption className="muted">Secuencia de entregas</caption>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Cliente</th>
                      <th scope="col">Referencia</th>
                      <th scope="col">ETA</th>
                      <th scope="col">Tramo</th>
                      <th scope="col">Congestión</th>
                      <th scope="col">Entrega</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ruta.paradas.map((parada) => (
                      <tr key={`${ruta.id_ruta}-${parada.secuencia}`}>
                        <td>{parada.secuencia}</td>
                        <td>{parada.nombre_cliente ?? "Cliente"}</td>
                        <td>{parada.punto_referencia ?? "—"}</td>
                        <td>{parada.eta ? parada.eta.slice(0, 16).replace("T", " ") : "—"}</td>
                        <td>{parada.minutos_tramo == null ? "—" : `${parada.minutos_tramo} min`}</td>
                        <td>
                          <span className={`insignia semaforo ${parada.nivel_congestion ?? ""}`}>
                            {etiquetaCongestion(parada.nivel_congestion)}
                          </span>
                        </td>
                        <td>{etiqueta(parada.estado_entrega ?? "PENDIENTE")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TablaDesplazable>
              {ruta.zonas_cruzadas?.some((zona) => zona.tipo === "RESERVA_ECOLOGICA") &&
              !ruta.evita_riesgo ? (
                <p className="alerta">
                  Esta ruta atraviesa una reserva ecológica y no se puede confirmar (RN-013).
                </p>
              ) : null}
              {ruta.evita_riesgo ? (
                <p className="exito">
                  Esta ruta usa el trazado que evita zonas de riesgo y reservas ecológicas.
                </p>
              ) : null}
              {generar && ruta.estado === "BORRADOR" ? (
                <div className="fila-acciones">
                  <button
                    type="button"
                    className="secundario"
                    disabled={alternativaEn === ruta.id_ruta}
                    aria-label={`Ruta alternativa más segura de ${nombreRuta(ruta)}`}
                    onClick={() => alternativa(ruta.id_ruta)}
                  >
                    {alternativaEn === ruta.id_ruta ? "Calculando alternativa…" : "Ruta alternativa más segura"}
                  </button>
                  <button
                    type="button"
                    aria-label={`Confirmar ruta ${nombreRuta(ruta)}`}
                    onClick={() => confirmar(ruta.id_ruta)}
                  >
                    Confirmar ruta
                  </button>
                </div>
              ) : null}
              {reoptimizar && ESTADOS_REOPTIMIZABLES.includes(ruta.estado) ? (
                <ReoptimizarRuta
                  ruta={ruta}
                  nombre={nombreRuta(ruta)}
                  onListo={async () => {
                    setError("");
                    setAviso("");
                    await cargar(fecha, pagina, true);
                  }}
                />
              ) : null}
            </article>
          ))
        )}
        <Paginador
          page={pagina}
          totalPages={totalPaginas}
          onPage={(numero) => {
            setPagina(numero);
          }}
        />
      </section>
    </>
  );
}
