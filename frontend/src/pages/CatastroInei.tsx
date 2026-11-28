import { FormEvent, useEffect, useState } from "react";

import { ApiError } from "../api";
import { useAuth } from "../auth";
import { Alerta, Exito, TablaDesplazable } from "../avisos";
import { Icono } from "../iconos";

type DistritoCatastro = {
  ubigeo: string;
  nombre: string;
  provincia?: string | null;
  departamento?: string | null;
  fuente: string;
  es_muestra: boolean;
  cargado_en: string;
};

type ListadoCatastro = {
  advertencia: string;
  total: number;
  items: DistritoCatastro[];
  mensaje?: string;
};

function formatoDe(nombre: string): "geojson" | "csv" | null {
  const minuscula = nombre.toLowerCase();
  if (minuscula.endsWith(".geojson") || minuscula.endsWith(".json")) return "geojson";
  if (minuscula.endsWith(".csv")) return "csv";
  return null;
}

function leerArchivo(archivo: File): Promise<string> {
  if (typeof archivo.text === "function") return archivo.text();
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(String(lector.result ?? ""));
    lector.onerror = () => reject(lector.error ?? new Error("No se pudo leer el archivo"));
    lector.readAsText(archivo);
  });
}

export function CatastroIneiPage() {
  const { llamar } = useAuth();
  const [listado, setListado] = useState<ListadoCatastro | null>(null);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [fuente, setFuente] = useState("IDE INEI (recorte local)");

  useEffect(() => {
    document.title = "Catastro INEI · EcoLogística Lima";
    llamar<ListadoCatastro>("/rutas/catastro-inei", { cache: "no-cache" })
      .then((datos) => setListado(datos))
      .catch((err: unknown) =>
        setError(err instanceof ApiError ? err.message : "No se pudo cargar el catastro."),
      );
  }, [llamar]);

  async function importar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setExito("");
    if (!archivo) {
      setError("Seleccione un archivo GeoJSON o CSV con los límites distritales.");
      return;
    }
    const formato = formatoDe(archivo.name);
    if (!formato) {
      setError("El archivo debe ser .geojson, .json o .csv.");
      return;
    }
    setOcupado(true);
    try {
      const contenido = await leerArchivo(archivo);
      const resultado = await llamar<ListadoCatastro>("/rutas/catastro-inei", {
        method: "POST",
        body: JSON.stringify({ formato, contenido, fuente }),
      });
      setListado({
        advertencia: resultado.advertencia,
        total: resultado.total,
        items: resultado.items,
      });
      setExito(resultado.mensaje ?? "Archivo importado.");
      const completo = await llamar<ListadoCatastro>("/rutas/catastro-inei", { cache: "no-cache" });
      setListado(completo);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo importar el archivo.");
    } finally {
      setOcupado(false);
    }
  }

  const items = listado?.items ?? [];

  return (
    <>
      <header>
        <h1>Catastro INEI</h1>
        <p className="ayuda">
          Importe un recorte de límites distritales obtenido del IDE INEI (GPKG o WFS en
          ide.inei.gob.pe). No hay una API pública estable para consultarlos en línea, así que el
          archivo lo carga un administrador. Esta capa no reemplaza las envolventes operativas de
          cobertura. Los archivos de muestra de prueba se rechazan.
        </p>
      </header>
      {error ? <Alerta id="alerta-catastro">{error}</Alerta> : null}
      {exito ? <Exito>{exito}</Exito> : null}
      <p className="muted estado-preferencia" aria-live="polite">
        {listado ? listado.advertencia : "Cargando catastro…"}
      </p>
      <section className="panel" aria-labelledby="titulo-importar-catastro">
        <h2 id="titulo-importar-catastro" className="titulo-con-icono">
          <Icono nombre="catastro" />
          <span>Importar archivo</span>
        </h2>
        <form className="grilla" aria-labelledby="titulo-importar-catastro" onSubmit={importar}>
          <label htmlFor="archivo-catastro">
            Archivo GeoJSON o CSV{/*
            */}<input
              id="archivo-catastro"
              type="file"
              accept=".geojson,.json,.csv,application/geo+json,application/json,text/csv"
              onChange={(event) => setArchivo(event.target.files?.[0] ?? null)}
            />
          </label>
          <label htmlFor="fuente-catastro">
            Fuente del archivo{/*
            */}<input
              id="fuente-catastro"
              required
              maxLength={255}
              value={fuente}
              onChange={(event) => setFuente(event.target.value)}
            />
          </label>
          <button type="submit" disabled={ocupado}>
            <Icono nombre="catastro" tamano={18} />
            <span>{ocupado ? "Importando…" : "Importar archivo"}</span>
          </button>
        </form>
      </section>
      <section className="panel" aria-labelledby="titulo-limites-cargados">
        <h2 id="titulo-limites-cargados" className="titulo-con-icono">
          <Icono nombre="catastro" />
          <span>Límites cargados</span>
        </h2>
        {items.length === 0 ? (
          <p className="estado-preferencia">No hay límites distritales cargados.</p>
        ) : (
          <TablaDesplazable etiqueta="Tabla de límites distritales importados.">
            <table>
              <caption className="muted">{listado?.total} límite(s) en el catastro cargado</caption>
              <thead>
                <tr>
                  <th scope="col">UBIGEO</th>
                  <th scope="col">Distrito</th>
                  <th scope="col">Provincia</th>
                  <th scope="col">Fuente</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.ubigeo}>
                    <td>{item.ubigeo}</td>
                    <td>
                      {item.nombre}
                      {item.es_muestra ? " (muestra de prueba)" : ""}
                    </td>
                    <td>{item.provincia ?? "—"}</td>
                    <td>{item.fuente}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TablaDesplazable>
        )}
      </section>
    </>
  );
}
