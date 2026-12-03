export type Sesion = {
  access_token: string;
  id_usuario: string;
  email: string;
  rol: string;
  id_cliente?: string | null;
};

export type Vehiculo = {
  id_vehiculo: string;
  placa: string;
  tipo: "CAMIONETA" | "FURGON" | "MOTO";
  capacidad_kg: number;
  capacidad_m3: number;
  consumo_km_l: number;
  factor_emision_co2: number;
  anio_fabricacion: number;
  tipo_combustible?: "DIESEL" | "GNV" | "GASOLINA" | "ELECTRICO";
  estado: "ACTIVO" | "MANTENIMIENTO" | "INACTIVO";
  mensaje?: string;
};

export type NotificacionConductor = {
  id_notificacion: string;
  tipo: string;
  titulo: string;
  cuerpo: string;
  id_ruta: string | null;
  leida: boolean;
  leida_en: string | null;
  estado_envio: string;
  creado_en: string;
};

export type BandejaNotificaciones = {
  items: NotificacionConductor[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  no_leidas: number;
};

export type EstadoRestricciones = {
  centro_historico: {
    configurada: boolean;
    oficial: boolean;
    nombre: string | null;
    aviso: string;
  };
  trafico: {
    proveedor: string;
    estado: string;
    fallback: string;
    aviso: string;
  };
};

export type EventoAuditoria = {
  id_log: string;
  id_usuario: string | null;
  email: string | null;
  accion: string;
  tabla_afectada: string | null;
  registro_id: string | null;
  ip_origen: string | null;
  creado_en: string;
};

export type Usuario = {
  id_usuario: string;
  email: string;
  rol: string;
  estado: "ACTIVO" | "INACTIVO" | "BLOQUEADO";
  intentos_fallidos: number;
  bloqueado_hasta?: string | null;
  id_cliente?: string | null;
  nombre_cliente?: string | null;
  mensaje?: string;
};

export type Conductor = {
  id_conductor: string;
  nombre: string;
  dni: string | null;
  licencia_categoria: string;
  anios_experiencia: number;
  disponibilidad_inicio: string;
  disponibilidad_fin: string;
  lat_punto_partida: number | null;
  lon_punto_partida: number | null;
  estado: string;
  mensaje?: string;
};

export type Cliente = {
  id_cliente: string;
  nombre: string;
  telefono: string | null;
  email: string | null;
  consentimiento_datos: boolean;
};

export type Pedido = {
  id_pedido: string;
  id_cliente: string;
  nombre_cliente?: string | null;
  direccion?: string | null;
  punto_referencia?: string | null;
  latitud: number | null;
  longitud: number | null;
  peso_kg: number;
  volumen_m3: number;
  ventana_inicio: string;
  ventana_fin: string;
  prioridad: string;
  tipo_producto: string;
  estado: string;
  georreferencia_aproximada?: boolean;
  distrito?: string | null;
  mensaje?: string;
};

export type DescansoRuta = {
  despues_de_secuencia: number;
  duracion_min: number;
  motivo: string;
};

export type ZonaCruzada = {
  id_zona: string;
  nombre: string;
  tipo: string;
  severidad: string;
};

export type ZonaRestriccion = {
  id_zona: string;
  nombre: string;
  tipo: string;
  severidad: string;
  es_demostracion: boolean;
  geometria: { type: "Polygon"; coordinates: [number, number][][] };
};

export type ParadaRuta = {
  secuencia: number;
  id_pedido: string;
  nombre_cliente?: string | null;
  eta?: string | null;
  latitud?: number | null;
  longitud?: number | null;
  punto_referencia?: string | null;
  minutos_tramo?: number | null;
  nivel_congestion?: string | null;
  estado_entrega?: string | null;
};

export type ComparacionRuta = {
  algoritmo?: string;
  linea_base?: string;
  distancia_km?: number;
  distancia_base_km?: number;
  combustible_l?: number;
  combustible_base_l?: number;
  co2_kg?: number;
  co2_base_kg?: number;
  mejora_porcentaje?: number;
  segundos?: number;
  minutos_fuera_preferencia?: number;
  minutos_fuera_preferencia_base?: number;
};

export type Ruta = {
  id_ruta: string;
  fecha: string;
  estado: string;
  distancia_total_km: number | null;
  tiempo_total_min: number | null;
  minutos_conduccion: number | null;
  combustible_estimado_l: number | null;
  co2_estimado_kg: number | null;
  placa: string | null;
  conductor: string | null;
  origen_lat?: number | null;
  origen_lon?: number | null;
  descansos: DescansoRuta[];
  paradas: ParadaRuta[];
  comparacion?: ComparacionRuta | null;
  trazado?: [number, number][] | null;
  evita_riesgo?: boolean;
  zonas_cruzadas?: ZonaCruzada[];
  mensaje?: string;
};

export type Indicadores = {
  fecha: string;
  hay_datos: boolean;
  mensaje?: string | null;
  rutas: number;
  km: number;
  co2_kg: number;
  combustible_l: number;
  soles_combustible: number;
  soles_mantenimiento: number;
  soles_ahorrados: number;
  co2_ahorrado_kg: number;
  arboles: number | null;
  nota_arboles?: string | null;
  cumplimiento_ventanas_pct: number;
  mejora_porcentaje?: number | null;
};

export type AlertaModo = {
  codigo: "CONGESTION" | "VENTANA" | "DESCANSO" | "INCIDENCIA" | "REOPTIMIZACION";
  secuencia?: number | null;
  texto: string;
};

export type ParadaModo = {
  secuencia: number;
  id_detalle: string;
  cliente: string;
  direccion?: string | null;
  punto_referencia?: string | null;
  eta?: string | null;
  estado_entrega: string;
  motivo_fallo?: string | null;
  nivel_congestion?: string | null;
};

export type JornadaModo = {
  hay_ruta: boolean;
  fecha: string;
  mensaje?: string | null;
  id_ruta?: string | null;
  placa?: string | null;
  paradas: ParadaModo[];
  alertas: AlertaModo[];
};

export type JobOptimizacion = {
  id_job: string;
  estado: string;
  fecha: string;
  mensaje?: string | null;
  algoritmo?: string | null;
  comparacion?: ComparacionRuta | null;
  rutas: Ruta[];
};

export type MotivoReoptimizacion =
  | "NUEVO_PEDIDO"
  | "CANCELACION"
  | "PARADA_FALLIDA"
  | "ACCIDENTE_TRANSITO"
  | "CONGESTION";

export type Reoptimizacion = {
  mensaje: string;
  segundos: number;
  presupuesto_s: number;
  cortado: boolean;
  estrategia: string;
  paradas_fijas: number;
  paradas_reordenadas: number;
  agregadas: number;
  canceladas: number;
  distancia_antes_km?: number | null;
  distancia_despues_km?: number | null;
  ruta: Ruta;
};

export type PedidoDisponible = {
  id_pedido: string;
  nombre_cliente?: string | null;
  punto_referencia?: string | null;
  peso_kg: number;
  prioridad: string;
};

export type PlanCompensacion = {
  desde: string;
  hasta: string;
  calculable: boolean;
  mensaje?: string | null;
  dias_con_operacion: number;
  rutas: number;
  co2_emitido_kg: number;
  factor_captura_arbol_kg?: number | null;
  estado_factor?: "PENDIENTE" | "CONFIGURADO" | null;
  arboles_necesarios?: number | null;
  costo_por_arbol_soles?: number | null;
  estado_costo?: "PENDIENTE" | "CONFIGURADO" | null;
  costo_estimado_soles?: number | null;
  notas: string[];
  proyectos: { nombre: string }[];
};

export type EstadoValor = "PENDIENTE" | "CONFIGURADO";

export type FilaPlanAnio = {
  anio: number;
  arboles_a_plantar: number;
  arboles_acumulados: number;
  cobertura_pct: number;
  costo_soles: number | null;
};

export type EscenarioArbol = {
  nombre: string;
  clave_factor: string;
  fuente: string;
  factor_kg_arbol_anio: number | null;
  estado_factor: EstadoValor;
  arboles_anuales: number | null;
  costo_por_arbol_soles: number | null;
  estado_costo: EstadoValor;
  costo_total_soles: number | null;
  arboles_por_anio: number | null;
  plan: FilaPlanAnio[];
};

export type PlanAnual = {
  desde: string;
  hasta: string;
  calculable: boolean;
  mensaje?: string | null;
  dias_calendario: number;
  dias_con_operacion: number;
  co2_periodo_kg: number;
  co2_anual_kg: number;
  aviso?: string | null;
  anios_meta: number;
  escenarios: EscenarioArbol[];
  avance?: {
    arboles_registrados: number;
    estado_registro: EstadoValor;
    avance_pct: number | null;
    nota: string | null;
  } | null;
};

export type EscenarioGnv = {
  nombre: string;
  clave_precio: string;
  fuente: string;
  precio_gnv_m3: number | null;
  estado_precio: EstadoValor;
  costo_gnv_anual_soles: number | null;
  ahorro_anual_soles: number | null;
  recuperacion_meses: number | null;
  roi_3_anios_pct: number | null;
  ahorro_3_anios_soles: number | null;
  se_recupera: boolean | null;
};

export type ConversionGnv = {
  desde: string;
  hasta: string;
  calculable: boolean;
  mensaje?: string | null;
  vehiculos: number;
  dias_calendario: number;
  dias_con_operacion: number;
  litros_periodo: number;
  aviso_proyeccion?: string | null;
  precio_diesel_galon?: number | null;
  costo_conversion_vehiculo?: number | null;
  anios_roi: number;
  equivalencia_m3_por_galon?: number | null;
  inversion_soles?: number | null;
  costo_diesel_anual_soles?: number | null;
  precio_equilibrio_gnv_m3?: number | null;
  co2_evitado_periodo_kg?: number | null;
  co2_evitado_anual_kg?: number | null;
  reduccion_co2_pct?: number | null;
  escenarios: EscenarioGnv[];
  notas: string[];
};

export type PreferenciaCliente = {
  id_cliente: string;
  nombre_cliente: string;
  registrada: boolean;
  hora_inicio: string | null;
  hora_fin: string | null;
  punto_referencia: string | null;
  restricciones_acceso: string | null;
  mensaje: string | null;
};
