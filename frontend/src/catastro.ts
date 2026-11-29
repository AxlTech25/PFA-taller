/** Límites distritales importados (GET /rutas/catastro-inei). Independientes de la cobertura operativa. */

export type DistritoCatastro = {
  ubigeo: string;
  nombre: string;
  provincia?: string | null;
  departamento?: string | null;
  geometria: { type: string; coordinates: unknown };
  fuente: string;
  es_muestra: boolean;
  cargado_en: string;
};

export type ListadoCatastro = {
  advertencia: string;
  total: number;
  items: DistritoCatastro[];
};

export const ADVERTENCIA_CATASTRO =
  "Estos polígonos son el catastro INEI cargado por un administrador. No sustituyen las envolventes operativas de cobertura ni las zonas DEMO de restricción.";

function esPar(valor: unknown): valor is [number, number] {
  return Array.isArray(valor) && valor.length >= 2 && typeof valor[0] === "number" && typeof valor[1] === "number";
}

function anillo(ring: unknown): [number, number][] {
  if (!Array.isArray(ring)) return [];
  const puntos: [number, number][] = [];
  for (const par of ring) {
    if (esPar(par)) puntos.push([par[1], par[0]]);
  }
  return puntos.length >= 3 ? puntos : [];
}

/** Anillos exteriores en [lat, lon] para Leaflet, desde Polygon o MultiPolygon. */
export function anillosCatastro(geometria: { type: string; coordinates: unknown } | null | undefined): [number, number][][] {
  if (!geometria || !Array.isArray(geometria.coordinates)) return [];
  if (geometria.type === "Polygon") {
    const exterior = anillo(geometria.coordinates[0]);
    return exterior.length ? [exterior] : [];
  }
  if (geometria.type === "MultiPolygon") {
    const anillos: [number, number][][] = [];
    for (const poligono of geometria.coordinates) {
      if (!Array.isArray(poligono)) continue;
      const exterior = anillo(poligono[0]);
      if (exterior.length) anillos.push(exterior);
    }
    return anillos;
  }
  return [];
}

function esDistrito(valor: unknown): valor is DistritoCatastro {
  if (!valor || typeof valor !== "object") return false;
  const fila = valor as DistritoCatastro;
  return (
    typeof fila.ubigeo === "string" &&
    typeof fila.nombre === "string" &&
    fila.geometria != null &&
    typeof fila.geometria === "object" &&
    typeof fila.geometria.type === "string"
  );
}

export function comoListadoCatastro(data: unknown): ListadoCatastro {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { advertencia: ADVERTENCIA_CATASTRO, total: 0, items: [] };
  }
  const cuerpo = data as { advertencia?: unknown; total?: unknown; items?: unknown };
  const items = Array.isArray(cuerpo.items) ? cuerpo.items.filter(esDistrito) : [];
  const advertencia = typeof cuerpo.advertencia === "string" && cuerpo.advertencia ? cuerpo.advertencia : ADVERTENCIA_CATASTRO;
  const total = typeof cuerpo.total === "number" ? cuerpo.total : items.length;
  return { advertencia, total, items };
}
