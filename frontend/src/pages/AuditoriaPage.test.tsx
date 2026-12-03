import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { instalarFetch, montar } from "../test/pagina";
import { AuditoriaPage, comoListaEventos, marca } from "./AuditoriaPage";

const evento = {
  id_log: "l1",
  id_usuario: "u1",
  email: "admin@distrirapido.example.com",
  accion: "crear_vehiculo",
  tabla_afectada: "vehiculo",
  registro_id: "v1",
  ip_origen: "127.0.0.1",
  creado_en: "2026-12-02T15:30:00+00:00",
};

/** Forma que llega cuando Vercel responde index.html y el cliente no puede parsear JSON ({}). */
const produccionComoVercel = {};

const eventoProduccion = {
  id_log: "a3c1e0e2-1111-4111-8111-000000000001",
  id_usuario: null,
  email: null,
  accion: "registrar_zona_centro_historico",
  tabla_afectada: "zona_restriccion",
  registro_id: "z-centro",
  detalle: { nombre: "Centro Histórico (SIMULADO – no oficial, aproximado)", fuente: "SIMULADO" },
  ip_origen: null,
  user_agent: null,
  creado_en: "2026-12-03T03:10:22.145821+00:00",
};

describe("AuditoriaPage", () => {
  it("lista eventos y aplica filtros", async () => {
    const { llamadas } = instalarFetch((path) => {
      if (path.includes("accion=crear_vehiculo")) {
        return { body: { items: [evento], total: 1, page: 1, page_size: 12, total_pages: 1 } };
      }
      return { body: { items: [evento], total: 1, page: 1, page_size: 12, total_pages: 1 } };
    });
    montar(<AuditoriaPage />);
    expect(await screen.findByText("crear_vehiculo")).toBeInTheDocument();
    expect(document.title).toBe("Auditoría · EcoLogística Lima");
    expect(screen.getByText("admin@distrirapido.example.com")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Acción"), { target: { value: "crear_vehiculo" } });
    fireEvent.click(screen.getByRole("button", { name: "Filtrar" }));
    expect(await screen.findByText("crear_vehiculo")).toBeInTheDocument();
    expect(llamadas.some((llamada) => llamada.path.includes("accion=crear_vehiculo"))).toBe(true);
  });

  it("muestra el error del API", async () => {
    instalarFetch(() => ({ status: 403, body: { detail: "No autorizado" } }));
    montar(<AuditoriaPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("No autorizado");
    expect(screen.getByRole("heading", { name: "Auditoría" })).toBeInTheDocument();
  });

  it("no deja la página en blanco si la respuesta 200 no es una página de eventos", async () => {
    instalarFetch(() => ({ status: 200, body: produccionComoVercel }));
    montar(<AuditoriaPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No se pudo leer el log de auditoría. La respuesta no tiene el formato esperado.",
    );
    expect(screen.getByRole("heading", { name: "Auditoría" })).toBeInTheDocument();
    expect(screen.getByText("No hay eventos con esos filtros.")).toBeInTheDocument();
  });

  it("renderiza eventos con campos nulos como en producción", async () => {
    instalarFetch(() => ({
      body: { items: [eventoProduccion], total: 1, page: 1, page_size: 12, total_pages: 1 },
    }));
    montar(<AuditoriaPage />);
    expect(await screen.findByText("registrar_zona_centro_historico")).toBeInTheDocument();
    expect(screen.getByText("Sistema")).toBeInTheDocument();
    expect(screen.getByText("zona_restriccion")).toBeInTheDocument();
    expect(screen.getByText("03/12/2026 03:10")).toBeInTheDocument();
    expect(screen.getAllByText("—").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("comoListaEventos y marca", () => {
  it("rechaza el cuerpo vacío que deja Vercel al servir el SPA", () => {
    expect(() => comoListaEventos({})).toThrow(/formato esperado/);
    expect(() => comoListaEventos(null)).toThrow(/formato esperado/);
    expect(comoListaEventos({ items: [evento], total: 1, page: 1, page_size: 12, total_pages: 1 }).items).toHaveLength(
      1,
    );
  });

  it("no falla con fechas nulas o inesperadas", () => {
    expect(marca(null)).toBe("Sin fecha");
    expect(marca(undefined)).toBe("Sin fecha");
    expect(marca(evento.creado_en)).toBe("02/12/2026 15:30");
  });
});
