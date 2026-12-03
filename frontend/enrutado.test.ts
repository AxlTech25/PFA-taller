import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const raiz = dirname(fileURLToPath(import.meta.url));

function rewritesVercel() {
  const bruto = JSON.parse(readFileSync(resolve(raiz, "vercel.json"), "utf8")) as {
    rewrites: { source: string; destination: string; has?: unknown[] }[];
  };
  return bruto.rewrites;
}

describe("enrutado de /auditoria", () => {
  it("en Vercel sirve el SPA si el navegador pide HTML y proxifica el resto al API", () => {
    const rewrites = rewritesVercel();
    const html = rewrites.find((regla) => regla.source === "/auditoria" && regla.has);
    const api = rewrites.find((regla) => regla.source === "/auditoria" && !regla.has);
    expect(html?.destination).toBe("/index.html");
    expect(api?.destination).toBe("https://api-production-b8dfa3c0.up.railway.app/auditoria");
    const catchAll = rewrites.findIndex(
      (regla) => regla.destination === "/index.html" && regla.source.includes("?!assets"),
    );
    expect(rewrites.indexOf(api!)).toBeGreaterThanOrEqual(0);
    expect(rewrites.indexOf(api!)).toBeLessThan(catchAll);
  });

  it("incluye /auditoria en el proxy de desarrollo y vista previa", () => {
    const texto = readFileSync(resolve(raiz, "vite.config.ts"), "utf8");
    expect(texto).toMatch(/["']\/auditoria["']\s*:\s*api\(\)/);
  });
});
