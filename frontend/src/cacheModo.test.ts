import { afterEach, describe, expect, it } from "vitest";

import { CLAVE_CACHE_JORNADA, guardarJornada, leerJornada } from "./cacheModo";
import type { JornadaModo } from "./types";

const jornada: JornadaModo = {
  hay_ruta: true,
  mensaje: "Ruta de prueba",
  fecha: "2026-11-02",
  placa: "DMO-101",
  paradas: [],
  alertas: [],
};

afterEach(() => {
  localStorage.removeItem(CLAVE_CACHE_JORNADA);
});

describe("cacheModo", () => {
  it("guarda y recupera la última jornada", () => {
    expect(leerJornada()).toBeNull();
    guardarJornada(jornada);
    const leida = leerJornada();
    expect(leida?.jornada).toEqual(jornada);
    expect(leida?.guardado_en).toBeTruthy();
  });

  it("ignora un valor corrupto", () => {
    localStorage.setItem(CLAVE_CACHE_JORNADA, "{no-json");
    expect(leerJornada()).toBeNull();
  });
});
