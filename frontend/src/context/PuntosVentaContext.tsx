import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Tipos para el punto de venta
export interface UbicacionData {
  lat: number;
  lng: number;
  nombre: string;
  direccion: string;
  source: 'search' | 'gps' | 'manual';
}

export interface PuntoVentaData {
  // Datos de ubicación (Paso 1-2)
  ubicacion?: UbicacionData;

  // Datos básicos (Paso 3)
  tipoTienda: string;
  modalidadVenta: 'contado' | 'consignacion';
  nombreTienda: string;
  direccionCompleta: string;
  telefono: string;
  encargado: string;
  fotoFachada?: File | null;
}

export interface MetricasPuntosVenta {
  totalTiendas: number;
  activas: number;
  consignacion: number;
  contado: number;
}

export interface PuntosVentaState {
  // Estado del modal
  modalAbierto: boolean;
  pasoActual: 1 | 2 | 3;

  // Datos del punto de venta en progreso
  nuevoPuntoVenta: Partial<PuntoVentaData>;

  // Lista de puntos de venta existentes
  puntosVenta: PuntoVentaData[];

  // Métricas
  metricas: MetricasPuntosVenta;

  // Estados de carga y error
  cargando: boolean;
  error: string | null;

  // Validaciones
  ubicacionValidada: boolean;
  existePuntoVentaCercano: boolean;
}

type PuntosVentaAction =
  | { type: 'ABRIR_MODAL' }
  | { type: 'CERRAR_MODAL' }
  | { type: 'SIGUIENTE_PASO' }
  | { type: 'PASO_ANTERIOR' }
  | { type: 'IR_A_PASO'; payload: 1 | 2 | 3 }
  | { type: 'ACTUALIZAR_UBICACION'; payload: UbicacionData }
  | { type: 'ACTUALIZAR_DATOS_BASICOS'; payload: Partial<PuntoVentaData> }
  | { type: 'VALIDAR_UBICACION'; payload: { valida: boolean; existeCercano: boolean } }
  | { type: 'CARGAR_PUNTOS_VENTA' }
  | { type: 'PUNTOS_VENTA_CARGADOS'; payload: PuntoVentaData[] }
  | { type: 'PUNTO_VENTA_GUARDADO'; payload: PuntoVentaData }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'LIMPIAR_ERROR' }
  | { type: 'RESET_FORMULARIO' };

const initialState: PuntosVentaState = {
  modalAbierto: false,
  pasoActual: 1,
  nuevoPuntoVenta: {
    tipoTienda: '',
    modalidadVenta: 'contado',
    nombreTienda: '',
    direccionCompleta: '',
    telefono: '',
    encargado: '',
    fotoFachada: null,
  },
  puntosVenta: [],
  metricas: {
    totalTiendas: 0,
    activas: 0,
    consignacion: 0,
    contado: 0,
  },
  cargando: false,
  error: null,
  ubicacionValidada: false,
  existePuntoVentaCercano: false,
};

function puntosVentaReducer(
  state: PuntosVentaState,
  action: PuntosVentaAction
): PuntosVentaState {
  switch (action.type) {
    case 'ABRIR_MODAL':
      return {
        ...state,
        modalAbierto: true,
        pasoActual: 1,
        error: null,
      };

    case 'CERRAR_MODAL':
      return {
        ...state,
        modalAbierto: false,
        pasoActual: 1,
        nuevoPuntoVenta: initialState.nuevoPuntoVenta,
        ubicacionValidada: false,
        existePuntoVentaCercano: false,
        error: null,
      };

    case 'SIGUIENTE_PASO':
      return {
        ...state,
        pasoActual: Math.min(3, state.pasoActual + 1) as 1 | 2 | 3,
      };

    case 'PASO_ANTERIOR':
      return {
        ...state,
        pasoActual: Math.max(1, state.pasoActual - 1) as 1 | 2 | 3,
      };

    case 'IR_A_PASO':
      return {
        ...state,
        pasoActual: action.payload,
      };

    case 'ACTUALIZAR_UBICACION':
      return {
        ...state,
        nuevoPuntoVenta: {
          ...state.nuevoPuntoVenta,
          ubicacion: action.payload,
          direccionCompleta: action.payload.direccion,
        },
        ubicacionValidada: false,
      };

    case 'ACTUALIZAR_DATOS_BASICOS':
      return {
        ...state,
        nuevoPuntoVenta: {
          ...state.nuevoPuntoVenta,
          ...action.payload,
        },
      };

    case 'VALIDAR_UBICACION':
      return {
        ...state,
        ubicacionValidada: action.payload.valida,
        existePuntoVentaCercano: action.payload.existeCercano,
      };

    case 'CARGAR_PUNTOS_VENTA':
      return {
        ...state,
        cargando: true,
        error: null,
      };

    case 'PUNTOS_VENTA_CARGADOS':
      const puntosVenta = action.payload;
      const metricas = {
        totalTiendas: puntosVenta.length,
        activas: puntosVenta.length, // Asumimos que todos están activos por ahora
        consignacion: puntosVenta.filter(p => p.modalidadVenta === 'consignacion').length,
        contado: puntosVenta.filter(p => p.modalidadVenta === 'contado').length,
      };

      return {
        ...state,
        puntosVenta,
        metricas,
        cargando: false,
        error: null,
      };

    case 'PUNTO_VENTA_GUARDADO':
      const nuevosPuntosVenta = [...state.puntosVenta, action.payload];
      const nuevasMetricas = {
        totalTiendas: nuevosPuntosVenta.length,
        activas: nuevosPuntosVenta.length,
        consignacion: nuevosPuntosVenta.filter(p => p.modalidadVenta === 'consignacion').length,
        contado: nuevosPuntosVenta.filter(p => p.modalidadVenta === 'contado').length,
      };

      return {
        ...state,
        puntosVenta: nuevosPuntosVenta,
        metricas: nuevasMetricas,
        modalAbierto: false,
        pasoActual: 1,
        nuevoPuntoVenta: initialState.nuevoPuntoVenta,
        ubicacionValidada: false,
        existePuntoVentaCercano: false,
        cargando: false,
        error: null,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        cargando: false,
      };

    case 'LIMPIAR_ERROR':
      return {
        ...state,
        error: null,
      };

    case 'RESET_FORMULARIO':
      return {
        ...state,
        nuevoPuntoVenta: initialState.nuevoPuntoVenta,
        ubicacionValidada: false,
        existePuntoVentaCercano: false,
        error: null,
      };

    default:
      return state;
  }
}

interface PuntosVentaContextType {
  state: PuntosVentaState;
  dispatch: React.Dispatch<PuntosVentaAction>;

  // Funciones de utilidad
  abrirModal: () => void;
  cerrarModal: () => void;
  siguientePaso: () => void;
  pasoAnterior: () => void;
  irAPaso: (paso: 1 | 2 | 3) => void;
  actualizarUbicacion: (ubicacion: UbicacionData) => void;
  actualizarDatosBasicos: (datos: Partial<PuntoVentaData>) => void;
  validarUbicacion: (valida: boolean, existeCercano: boolean) => void;
  cargarPuntosVenta: () => void;
  guardarPuntoVenta: () => void;
  resetFormulario: () => void;
}

const PuntosVentaContext = createContext<PuntosVentaContextType | undefined>(undefined);

export function PuntosVentaProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(puntosVentaReducer, initialState);

  // Funciones de utilidad
  const abrirModal = () => dispatch({ type: 'ABRIR_MODAL' });
  const cerrarModal = () => dispatch({ type: 'CERRAR_MODAL' });
  const siguientePaso = () => dispatch({ type: 'SIGUIENTE_PASO' });
  const pasoAnterior = () => dispatch({ type: 'PASO_ANTERIOR' });
  const irAPaso = (paso: 1 | 2 | 3) => dispatch({ type: 'IR_A_PASO', payload: paso });

  const actualizarUbicacion = (ubicacion: UbicacionData) => {
    dispatch({ type: 'ACTUALIZAR_UBICACION', payload: ubicacion });
  };

  const actualizarDatosBasicos = (datos: Partial<PuntoVentaData>) => {
    dispatch({ type: 'ACTUALIZAR_DATOS_BASICOS', payload: datos });
  };

  const validarUbicacion = (valida: boolean, existeCercano: boolean) => {
    dispatch({ type: 'VALIDAR_UBICACION', payload: { valida, existeCercano } });
  };

  const cargarPuntosVenta = async () => {
    dispatch({ type: 'CARGAR_PUNTOS_VENTA' });
    try {
      // TODO: Implementar llamada a la API
      // const puntosVenta = await api.getPuntosVenta();
      // dispatch({ type: 'PUNTOS_VENTA_CARGADOS', payload: puntosVenta });

      // Por ahora, simulamos datos
      const puntosVentaSimulados: PuntoVentaData[] = [];
      dispatch({ type: 'PUNTOS_VENTA_CARGADOS', payload: puntosVentaSimulados });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Error al cargar puntos de venta' });
    }
  };

  const guardarPuntoVenta = async () => {
    dispatch({ type: 'CARGAR_PUNTOS_VENTA' });
    try {
      // TODO: Implementar llamada a la API
      // const nuevoPunto = await api.crearPuntoVenta(state.nuevoPuntoVenta);
      // dispatch({ type: 'PUNTO_VENTA_GUARDADO', payload: nuevoPunto });

      // Por ahora, simulamos el guardado
      const nuevoPunto = state.nuevoPuntoVenta as PuntoVentaData;
      dispatch({ type: 'PUNTO_VENTA_GUARDADO', payload: nuevoPunto });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Error al guardar punto de venta' });
    }
  };

  const resetFormulario = () => dispatch({ type: 'RESET_FORMULARIO' });

  const value = {
    state,
    dispatch,
    abrirModal,
    cerrarModal,
    siguientePaso,
    pasoAnterior,
    irAPaso,
    actualizarUbicacion,
    actualizarDatosBasicos,
    validarUbicacion,
    cargarPuntosVenta,
    guardarPuntoVenta,
    resetFormulario,
  };

  return (
    <PuntosVentaContext.Provider value={value}>
      {children}
    </PuntosVentaContext.Provider>
  );
}

export function usePuntosVenta() {
  const context = useContext(PuntosVentaContext);
  if (context === undefined) {
    throw new Error('usePuntosVenta debe ser usado dentro de un PuntosVentaProvider');
  }
  return context;
}