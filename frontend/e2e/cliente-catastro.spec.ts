import { expect, test, type Page } from "@playwright/test";

import { ADMIN, entrar, ir } from "./helpers";

const CLAVE = "clave-cliente-e2e";

async function tokenDe(page: Page): Promise<string> {
  const token = await page.evaluate(() => {
    const crudo = sessionStorage.getItem("ecologistica.sesion");
    return crudo ? ((JSON.parse(crudo) as { access_token?: string }).access_token ?? "") : "";
  });
  expect(token.length).toBeGreaterThan(10);
  return token;
}

async function cabeceras(page: Page) {
  return {
    Accept: "application/json",
    Authorization: `Bearer ${await tokenDe(page)}`,
    "Content-Type": "application/json",
  };
}

test("el cliente registra su propio horario y no ve la flota (RF-09)", async ({ page, request }) => {
  await entrar(page);
  const headers = await cabeceras(page);
  const catalogo = await request.get("/clientes?page=1&limite=50", { headers });
  expect(catalogo.ok()).toBeTruthy();
  const cliente = (
    (await catalogo.json()) as { items: { id_cliente: string; nombre: string; consentimiento_datos: boolean }[] }
  ).items.find((item) => item.consentimiento_datos && item.nombre === "Bodega El Ahorro");
  expect(cliente).toBeTruthy();

  const email = `cliente.e2e.${Date.now()}@distrirapido.example.com`;
  const alta = await request.post("/usuarios", {
    headers,
    data: {
      email,
      password: CLAVE,
      rol: "CLIENTE",
      estado: "ACTIVO",
      id_cliente: cliente?.id_cliente,
    },
  });
  expect(alta.status(), await alta.text()).toBe(201);

  await page.getByRole("button", { name: "Cerrar sesión" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.locator("#email").fill(email);
  await page.locator("#password").fill(CLAVE);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page).toHaveURL(/\/preferencias$/);
  await expect(page.getByRole("heading", { level: 1, name: "Mis preferencias" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Módulos" }).getByRole("link", { name: "Flota" })).toHaveCount(0);
  // "Ficha de entrega" aparece mientras carga. En Chromium la ficha puede estar vacía;
  // en Firefox/WebKit ya puede estar registrada (p. ej. 06:00–21:00 del finally anterior).
  await expect(page.getByRole("heading", { name: "Ficha de Bodega El Ahorro" })).toBeVisible();
  await expect(page.getByLabel("Hora preferida desde")).toBeEnabled();

  try {
    await page.getByLabel("Hora preferida desde").fill("07:00");
    await page.getByLabel("Hora preferida hasta").fill("11:00");
    await page.getByLabel("Referencia habitual").fill("puerta lateral de la bodega");
    await page.getByRole("button", { name: "Guardar preferencias" }).click();
    await expect(page.locator("#exito-preferencias")).toContainText("Preferencia guardada");

    await page.getByLabel("Hora preferida desde").fill("14:00");
    await page.getByLabel("Hora preferida hasta").fill("10:00");
    await page.getByRole("button", { name: "Guardar preferencias" }).click();
    await expect(page.locator("#alerta-preferencias")).toContainText(
      "La hora de inicio debe ser anterior a la hora de fin",
    );
  } finally {
    // Horario amplio, como en preferencias.spec: no dejar 07:00–11:00 a las pruebas siguientes.
    const restaurar = await request.put("/clientes/mio/preferencia", {
      headers: await cabeceras(page),
      data: { hora_inicio: "06:00", hora_fin: "21:00" },
    });
    expect(restaurar.status(), await restaurar.text()).toBe(200);
  }
});

test("el administrador abre el catastro INEI e importa un recorte (IMP-11)", async ({ page }) => {
  await entrar(page);
  await ir(page, "Catastro INEI");
  await expect(page).toHaveURL(/\/catastro$/);
  await expect(page.getByRole("heading", { level: 1, name: "Catastro INEI" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Importar archivo" })).toBeVisible();

  const ubigeo = `99${String(Date.now()).slice(-4)}`;
  const geojson = {
    type: "FeatureCollection",
    name: "Recorte de prueba e2e",
    features: [
      {
        type: "Feature",
        properties: {
          UBIGEO: ubigeo,
          NOMBDIST: `Distrito e2e ${ubigeo}`,
          PROVINCIA: "Lima",
          DEPARTAMENTO: "Lima",
        },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [-76.975, -12.005],
              [-76.974, -12.005],
              [-76.974, -12.004],
              [-76.975, -12.004],
              [-76.975, -12.005],
            ],
          ],
        },
      },
    ],
  };
  await page.setInputFiles("#archivo-catastro", {
    name: "recorte-lima-e2e.geojson",
    mimeType: "application/geo+json",
    buffer: Buffer.from(JSON.stringify(geojson)),
  });
  await page.getByLabel("Fuente del archivo").fill("Recorte e2e (no es un límite oficial del INEI)");
  await page.getByRole("button", { name: "Importar archivo" }).click();
  await expect(page.getByRole("row", { name: new RegExp(ubigeo) })).toBeVisible();
});
