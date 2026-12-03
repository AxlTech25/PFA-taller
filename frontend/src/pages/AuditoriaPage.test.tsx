import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { instalarFetch, montar } from "../test/pagina";
import { AuditoriaPage } from "./AuditoriaPage";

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
  });
});
