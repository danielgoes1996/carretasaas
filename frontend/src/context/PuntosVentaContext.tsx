import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';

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

  // Metadatos
  id?: string;
  fechaCreacion?: string;
  activo?: boolean;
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

function calcularMetricas(puntosVenta: PuntoVentaData[]): MetricasPuntosVenta {
  const activos = puntosVenta.filter(p => p.activo !== false);

  return {
    totalTiendas: puntosVenta.length,
    activas: activos.length,
    consignacion: puntosVenta.filter(p => p.modalidadVenta === 'consignacion').length,
    contado: puntosVenta.filter(p => p.modalidadVenta === 'contado').length,
  };
}

function puntosVentaReducer(
  state: PuntosVentaState,
  action: PuntosVentaAction
): PuntosVentaState {
  try {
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
        const metricas = calcularMetricas(puntosVenta);

        return {
          ...state,
          puntosVenta,
          metricas,
          cargando: false,
          error: null,
        };

      case 'PUNTO_VENTA_GUARDADO':
        const nuevoPuntoConId = {
          ...action.payload,
          id: action.payload.id || `pv_${Date.now()}`,
          fechaCreacion: action.payload.fechaCreacion || new Date().toISOString(),
          activo: action.payload.activo !== false,
        };

        const nuevosPuntosVenta = [...state.puntosVenta, nuevoPuntoConId];
        const nuevasMetricas = calcularMetricas(nuevosPuntosVenta);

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
        console.warn('Acción no reconocida en puntosVentaReducer:', action);
        return state;
    }
  } catch (error) {
    console.error('Error en puntosVentaReducer:', error);
    return {
      ...state,
      error: 'Error interno del sistema',
      cargando: false,
    };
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
  cargarPuntosVenta: () => Promise<void>;
  guardarPuntoVenta: () => Promise<void>;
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
      // Simular carga desde localStorage o API
      const puntosSaved = localStorage.getItem('carreta_puntos_venta');
      let puntosVenta: PuntoVentaData[] = [];

      if (puntosSaved) {
        puntosVenta = JSON.parse(puntosSaved);
      }

      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 500));

      dispatch({ type: 'PUNTOS_VENTA_CARGADOS', payload: puntosVenta });
    } catch (error) {
      console.error('Error cargando puntos de venta:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Error al cargar puntos de venta' });
    }
  };

  const guardarPuntoVenta = async () => {
    dispatch({ type: 'CARGAR_PUNTOS_VENTA' });
    try {
      // Validar datos mínimos
      if (!state.nuevoPuntoVenta.nombreTienda || !state.nuevoPuntoVenta.ubicacion) {
        throw new Error('Faltan datos obligatorios');
      }

      const nuevoPunto: PuntoVentaData = {
        ...state.nuevoPuntoVenta,
        id: `pv_${Date.now()}`,
        fechaCreacion: new Date().toISOString(),
        activo: true,
      } as PuntoVentaData;

      // Simular delay de guardado
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Guardar en localStorage
      const puntosActuales = [...state.puntosVenta, nuevoPunto];
      localStorage.setItem('carreta_puntos_venta', JSON.stringify(puntosActuales));

      dispatch({ type: 'PUNTO_VENTA_GUARDADO', payload: nuevoPunto });
    } catch (error: any) {
      console.error('Error guardando punto de venta:', error);
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Error al guardar punto de venta' });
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