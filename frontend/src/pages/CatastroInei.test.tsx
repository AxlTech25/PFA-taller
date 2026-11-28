import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { violacionesDe } from "../test/axe";
import { cuerpoDe, instalarFetch, montar } from "../test/pagina";
import { CatastroIneiPage } from "./CatastroInei";

type Listado = {
  advertencia: string;
  total: number;
  items: {
    ubigeo: string;
    nombre: string;
    provincia: string;
    fuente: string;
    es_muestra: boolean;
    cargado_en: string;
  }[];
};

const VACIO: Listado = {
  advertencia: "Límites cargados por un administrador desde un archivo. Confirme IDE INEI.",
  total: 0,
  items: [],
};

describe("CatastroIneiPage (IMP-11)", () => {
  it("muestra el aviso, importa un GeoJSON y no tiene violaciones de axe", async () => {
    const importado = {
      advertencia: VACIO.advertencia,
      total: 1,
      items: [
        {
          ubigeo: "990001",
          nombre: "Distrito de importación",
          provincia: "Lima",
          fuente: "IDE INEI (recorte local)",
          es_muestra: false,
          cargado_en: "2026-11-28T09:00:00-05:00",
        },
      ],
    };
    let catalogo = VACIO;
    const { llamadas } = instalarFetch((_path, init) => {
      if (init?.method === "POST") {
        catalogo = importado;
        return { body: { mensaje: "Se importaron 1 límite(s) y se actualizaron 0.", ...importado } };
      }
      return { body: catalogo };
    });
    const { container } = montar(<CatastroIneiPage />, "ADMIN", "/catastro");
    expect(await screen.findByText(/IDE INEI/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Catastro INEI" })).toBeInTheDocument();
    expect(screen.getByText("No hay límites distritales cargados.")).toBeInTheDocument();
    expect(await violacionesDe(container)).toBe("");

    const archivo = new File(
      ['{"type":"FeatureCollection","features":[]}'],
      "recorte-lima.geojson",
      { type: "application/geo+json" },
    );
    const entrada = screen.getByLabelText("Archivo GeoJSON o CSV") as HTMLInputElement;
    Object.defineProperty(entrada, "files", { configurable: true, value: [archivo] });
    fireEvent.change(entrada);
    fireEvent.submit(screen.getByRole("button", { name: "Importar archivo" }).closest("form") as HTMLFormElement);
    expect(await screen.findByText("Se importaron 1 límite(s) y se actualizaron 0.")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("990001")).toBeInTheDocument());
    const alta = llamadas.find((item) => item.init?.method === "POST");
    expect(cuerpoDe(alta?.init)).toMatchObject({ formato: "geojson" });
  });

  it("exige un archivo con extensión conocida", async () => {
    instalarFetch(() => ({ body: VACIO }));
    montar(<CatastroIneiPage />, "ADMIN", "/catastro");
    expect(await screen.findByText("No hay límites distritales cargados.")).toBeInTheDocument();
    fireEvent.submit(screen.getByRole("button", { name: "Importar archivo" }).closest("form") as HTMLFormElement);
    expect(await screen.findByRole("alert")).toHaveTextContent("Seleccione un archivo GeoJSON o CSV");
  });
});
