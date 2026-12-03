import type { JornadaModo } from "./types";

export const CLAVE_CACHE_JORNADA = "ecologistica.modo.jornada.cache";

export type JornadaEnCache = {
  guardado_en: string;
  jornada: JornadaModo;
};

export function guardarJornada(jornada: JornadaModo): void {
  try {
    const payload: JornadaEnCache = {
      guardado_en: new Date().toISOString(),
      jornada,
    };
    localStorage.setItem(CLAVE_CACHE_JORNADA, JSON.stringify(payload));
  } catch {
    // Cuota llena o almacenamiento bloqueado: el modo en línea sigue funcionando.
  }
}

export function leerJornada(): JornadaEnCache | null {
  try {
    const crudo = localStorage.getItem(CLAVE_CACHE_JORNADA);
    if (!crudo) return null;
    const dato = JSON.parse(crudo) as JornadaEnCache;
    if (!dato || typeof dato !== "object" || !dato.jornada || typeof dato.jornada !== "object") {
      return null;
    }
    return dato;
  } catch {
    return null;
  }
}
