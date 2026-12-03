export type Rol = "ADMIN" | "GERENTE" | "OPERADOR" | "CONDUCTOR" | "AUDITOR" | "CLIENTE";

export type Modulo = "flota" | "conductores" | "pedidos" | "rutas" | "dashboard" | "usuarios" | "modo" | "preferencias" | "catastro" | "auditoria";

const ETIQUETAS: Record<string, string> = {
  ADMIN: "Administrador",
  GERENTE: "Gerente",
  OPERADOR: "Operador",
  CONDUCTOR: "Conductor",
  AUDITOR: "Auditor",
  CLIENTE: "Cliente",
  CAMIONETA: "Camioneta",
  FURGON: "Furgón",
  MOTO: "Moto",
  DIESEL: "Diésel",
  GNV: "GNV",
  GASOLINA: "Gasolina",
  ELECTRICO: "Eléctrico",
  ACTIVO: "Activo",
  INACTIVO: "Inactivo",
  BLOQUEADO: "Bloqueado",
  MANTENIMIENTO: "Mantenimiento",
  VACACIONES: "Vacaciones",
  PENDIENTE: "Pendiente",
  EXPRESS: "Exprés",
  ESTANDAR: "Estándar",
  ECONOMICO: "Económico",
  PERECEDERO: "Perecedero",
  NO_PERECEDERO: "No perecedero",
  BORRADOR: "Borrador",
  CONFIRMADA: "Confirmada",
  EN_EJECUCION: "En ejecución",
  FINALIZADA: "Finalizada",
  CANCELADA: "Cancelada",
  CANCELADO: "Cancelado",
  ASIGNADO: "Asignado",
  EN_TRANSITO: "En tránsito",
  ENTREGADO: "Entregado",
  ENCOLADO: "En cola",
  EN_PROCESO: "En proceso",
  COMPLETADO: "Completado",
  FALLIDO: "Fallido",
  REPROGRAMADO: "Reprogramado",
  VERDE: "Verde",
  AMARILLO: "Amarillo",
  ROJO: "Rojo",
};

export function etiquetaRol(rol: string): string {
  return ETIQUETAS[rol] ?? rol;
}

export function etiqueta(valor: string): string {
  return ETIQUETAS[valor] ?? valor;
}

export function puedeRegistrarFlota(rol: string): boolean {
  return rol === "ADMIN" || rol === "OPERADOR";
}

export function puedeEditarFlota(rol: string): boolean {
  return rol === "ADMIN" || rol === "GERENTE" || rol === "OPERADOR";
}

export function puedeRegistrarConductor(rol: string): boolean {
  return rol === "ADMIN" || rol === "OPERADOR";
}

export function puedeRegistrarPedido(rol: string): boolean {
  return rol === "ADMIN" || rol === "OPERADOR";
}

// US-009 / RF-009: Admin y Operador registran; Gerente solo lee; Auditor y Conductor sin acceso.
export function puedeVerPreferencias(rol: string): boolean {
  return rol === "ADMIN" || rol === "GERENTE" || rol === "OPERADOR" || rol === "CLIENTE";
}

export function puedeEditarPreferencias(rol: string): boolean {
  return rol === "ADMIN" || rol === "OPERADOR" || rol === "CLIENTE";
}

export function puedeImportarCatastro(rol: string): boolean {
  return rol === "ADMIN";
}

export function puedeVerAuditoria(rol: string): boolean {
  return rol === "ADMIN" || rol === "AUDITOR";
}

export function puedeConfigurarCentroHistorico(rol: string): boolean {
  return rol === "ADMIN";
}

export function puedeGestionarUsuarios(rol: string): boolean {
  return rol === "ADMIN";
}

export function puedeGenerarRutas(rol: string): boolean {
  return rol === "ADMIN" || rol === "OPERADOR";
}

// US-011: gerencia también re-optimiza una ruta activa (matriz de permisos).
export function puedeReoptimizarRutas(rol: string): boolean {
  return puedeGenerarRutas(rol) || rol === "GERENTE";
}

export function modulosVisibles(rol: string): Modulo[] {
  if (rol === "ADMIN") return ["flota", "conductores", "pedidos", "rutas", "dashboard", "usuarios", "auditoria", "catastro"];
  if (rol === "GERENTE") return ["flota", "conductores", "pedidos", "rutas", "dashboard", "usuarios"];
  if (rol === "OPERADOR") {
    return ["flota", "conductores", "pedidos", "rutas", "dashboard"];
  }
  if (rol === "AUDITOR") {
    return ["flota", "conductores", "pedidos", "rutas", "dashboard", "auditoria"];
  }
  if (rol === "CONDUCTOR") return ["flota", "modo"];
  if (rol === "CLIENTE") return ["preferencias"];
  return ["flota"];
}
