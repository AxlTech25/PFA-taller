import { describe, expect, it } from "vitest";

import { ADVERTENCIA_CATASTRO, anillosCatastro, comoListadoCatastro } from "./catastro";

const poligono = {
  type: "Polygon",
  coordinates: [
    [
      [-76.99, -12.03],
      [-76.97, -12.03],
      [-76.97, -12.01],
      [-76.99, -12.03],
    ],
  ],
};

describe("catastro", () => {
  it("convierte polígonos y multipolígonos a anillos [lat, lon]", () => {
    expect(anillosCatastro(poligono)[0]?.[0]).toEqual([-12.03, -76.99]);
    const multi = {
      type: "MultiPolygon",
      coordinates: [poligono.coordinates, poligono.coordinates],
    };
    expect(anillosCatastro(multi)).toHaveLength(2);
    expect(anillosCatastro({ type: "Point", coordinates: [-76, -12] })).toEqual([]);
    expect(anillosCatastro(null)).toEqual([]);
  });

  it("ignora un cuerpo que no es el listado de catastro", () => {
    expect(comoListadoCatastro([{ id_ruta: "r1" }]).total).toBe(0);
    expect(comoListadoCatastro(null).advertencia).toBe(ADVERTENCIA_CATASTRO);
    const listado = comoListadoCatastro({
      advertencia: "Aviso del API.",
      total: 1,
      items: [
        {
          ubigeo: "150103",
          nombre: "Ate",
          geometria: poligono,
          fuente: "IDE INEI",
          es_muestra: false,
          cargado_en: "2026-11-28T09:00:00-05:00",
        },
        { ubigeo: "x" },
      ],
    });
    expect(listado.total).toBe(1);
    expect(listado.items).toHaveLength(1);
    expect(listado.advertencia).toBe("Aviso del API.");
  });
});
