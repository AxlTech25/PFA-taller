import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { violacionesDe } from "../test/axe";
import { cuerpoDe, instalarFetch, montar, sesion, CLAVE } from "../test/pagina";
import type { Pedido, PreferenciaCliente as Ficha } from "../types";
import { PreferenciasPropiasPage } from "./PreferenciasPropias";

function ficha(parcial: Partial<Ficha> = {}): Ficha {
  return {
    id_cliente: "cli-1",
    nombre_cliente: "Bodega El Ahorro",
    registrada: false,
    hora_inicio: null,
    hora_fin: null,
    punto_referencia: null,
    restricciones_acceso: null,
    mensaje: null,
    ...parcial,
  };
}

const PEDIDOS: { items: Pedido[]; total: number; page: number; page_size: number; total_pages: number } = {
  items: [
    {
      id_pedido: "ped-1",
      id_cliente: "cli-1",
      direccion: "Jr. Los Olivos 123",
      ventana_inicio: "2026-11-28T13:00:00-05:00",
      ventana_fin: "2026-11-28T16:00:00-05:00",
      latitud: -12.0,
      longitud: -76.9,
      peso_kg: 2,
      volumen_m3: 0.1,
      prioridad: "ESTANDAR",
      tipo_producto: "NO_PERECEDERO",
      estado: "ASIGNADO",
    },
  ],
  total: 1,
  page: 1,
  page_size: 12,
  total_pages: 1,
};

function montarCliente() {
  sessionStorage.setItem(CLAVE, JSON.stringify(sesion("CLIENTE", { id_cliente: "cli-1" })));
  return montar(<PreferenciasPropiasPage />, "CLIENTE", "/preferencias");
}

describe("PreferenciasPropiasPage (RF-09)", () => {
  it("carga la ficha propia, guarda el horario y muestra el estado de pedidos sin violaciones", async () => {
    const { llamadas } = instalarFetch((_path, init) => {
      if (String(_path).startsWith("/pedidos")) return { body: PEDIDOS };
      if (init?.method === "PUT") {
        return {
          body: ficha({
            registrada: true,
            hora_inicio: "07:00:00",
            hora_fin: "11:00:00",
            mensaje: "Preferencia guardada.",
          }),
        };
      }
      return { body: ficha() };
    });
    const { container } = montarCliente();
    expect(await screen.findByText("Sin preferencias registradas.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Mis preferencias" })).toBeInTheDocument();
    expect(screen.getByText("Jr. Los Olivos 123")).toBeInTheDocument();
    expect(screen.getByText("Asignado")).toBeInTheDocument();
    expect(llamadas.some((item) => item.path === "/clientes/mio/preferencia")).toBe(true);
    expect(await violacionesDe(container)).toBe("");

    fireEvent.change(screen.getByLabelText("Hora preferida desde"), { target: { value: "07:00" } });
    fireEvent.change(screen.getByLabelText("Hora preferida hasta"), { target: { value: "11:00" } });
    const boton = screen.getByRole("button", { name: "Guardar preferencias" });
    fireEvent.submit(boton.closest("form") as HTMLFormElement);
    expect(await screen.findByText("Preferencia guardada.")).toBeInTheDocument();
    const alta = llamadas.find((item) => item.init?.method === "PUT");
    expect(cuerpoDe(alta?.init)).toMatchObject({ hora_inicio: "07:00", hora_fin: "11:00" });
  });

  it("rechaza un horario contradictorio sin llamar al API", async () => {
    const { llamadas } = instalarFetch((_path) => {
      if (String(_path).startsWith("/pedidos")) return { body: { items: [], total: 0, page: 1, page_size: 12, total_pages: 0 } };
      return { body: ficha() };
    });
    montarCliente();
    expect(await screen.findByText("Sin preferencias registradas.")).toBeInTheDocument();
    const antes = llamadas.length;
    fireEvent.change(screen.getByLabelText("Hora preferida desde"), { target: { value: "12:00" } });
    fireEvent.change(screen.getByLabelText("Hora preferida hasta"), { target: { value: "09:00" } });
    fireEvent.submit(screen.getByRole("button", { name: "Guardar preferencias" }).closest("form") as HTMLFormElement);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "La hora de inicio debe ser anterior a la hora de fin",
    );
    expect(llamadas.filter((item) => item.init?.method === "PUT")).toHaveLength(0);
    expect(llamadas.length).toBe(antes);
  });

  it("no borra el horario escrito si el listado de pedidos llega después (RF-09)", async () => {
    let liberarPedidos: (valor: { body: typeof PEDIDOS }) => void = () => {};
    const demora = new Promise<{ body: typeof PEDIDOS }>((resolve) => {
      liberarPedidos = resolve;
    });
    const { llamadas } = instalarFetch((_path, init) => {
      if (String(_path).startsWith("/pedidos")) return demora;
      if (init?.method === "PUT") {
        return {
          body: ficha({
            registrada: true,
            hora_inicio: "07:00:00",
            hora_fin: "11:00:00",
            mensaje: "Preferencia guardada.",
          }),
        };
      }
      return { body: ficha() };
    });
    montarCliente();
    expect(await screen.findByText("Sin preferencias registradas.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Hora preferida desde"), { target: { value: "07:00" } });
    fireEvent.change(screen.getByLabelText("Hora preferida hasta"), { target: { value: "11:00" } });
    liberarPedidos({ body: PEDIDOS });
    expect(await screen.findByText("Jr. Los Olivos 123")).toBeInTheDocument();
    expect(screen.getByLabelText("Hora preferida desde")).toHaveValue("07:00");
    expect(screen.getByLabelText("Hora preferida hasta")).toHaveValue("11:00");
    fireEvent.submit(screen.getByRole("button", { name: "Guardar preferencias" }).closest("form") as HTMLFormElement);
    expect(await screen.findByText("Preferencia guardada.")).toBeInTheDocument();
    const alta = llamadas.find((item) => item.init?.method === "PUT");
    expect(cuerpoDe(alta?.init)).toMatchObject({ hora_inicio: "07:00", hora_fin: "11:00" });
  });
});
