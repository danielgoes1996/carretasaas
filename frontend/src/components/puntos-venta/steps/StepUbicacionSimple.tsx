import React, { useState } from 'react';
import { usePuntosVenta } from '../../../context/PuntosVentaContext';

export default function StepUbicacionSimple() {
  const { actualizarUbicacion, siguientePaso } = usePuntosVenta();
  const [metodoSeleccionado, setMetodoSeleccionado] = useState<'search' | 'gps' | 'manual' | null>(null);

  const metodos = [
    {
      id: 'search' as const,
      titulo: 'Buscar por nombre',
      descripcion: 'Busca el lugar usando Google Places (Deshabilitado temporalmente)',
      icono: '🔍',
      color: 'blue',
      disabled: true,
    },
    {
      id: 'gps' as const,
      titulo: 'Usar ubicación actual',
      descripcion: 'Obtiene tu ubicación GPS actual',
      icono: '📍',
      color: 'green',
      disabled: false,
    },
    {
      id: 'manual' as const,
      titulo: 'Seleccionar manualmente',
      descripcion: 'Introduce coordenadas manualmente para depuración',
      icono: '🗺️',
      color: 'purple',
      disabled: false,
    },
  ];

  const handleSeleccionarMetodo = (metodo: 'search' | 'gps' | 'manual') => {
    setMetodoSeleccionado(metodo);
  };

  const handleSimularGPS = () => {
    const ubicacion = {
      lat: 19.4326,
      lng: -99.1332,
      nombre: 'Ciudad de México (Simulado)',
      direccion: 'Ciudad de México, CDMX, México',
      source: 'gps' as const,
    };

    actualizarUbicacion(ubicacion);
    siguientePaso();
  };

  const handleCoordenadaManual = () => {
    const ubicacion = {
      lat: 19.4326,
      lng: -99.1332,
      nombre: 'Ubicación Manual',
      direccion: 'Coordenadas: 19.4326, -99.1332',
      source: 'manual' as const,
    };

    actualizarUbicacion(ubicacion);
    siguientePaso();
  };

  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Define la ubicación del punto de venta
        </h3>
        <p className="text-gray-600">
          Versión simplificada para depuración - Google Maps deshabilitado temporalmente
        </p>
      </div>

      {/* Métodos de ubicación */}
      <div className="space-y-4 mb-8">
        {metodos.map((metodo) => {
          const isSelected = metodoSeleccionado === metodo.id;
          const colorClasses = {
            blue: isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300',
            green: isSelected ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300',
            purple: isSelected ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300',
          };

          return (
            <div
              key={metodo.id}
              onClick={() => !metodo.disabled && handleSeleccionarMetodo(metodo.id)}
              className={`
                p-4 border-2 rounded-xl transition-all duration-200 hover:shadow-md
                ${metodo.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                ${colorClasses[metodo.color]}
                ${isSelected ? 'scale-105 shadow-lg' : ''}
              `}
            >
              <div className="flex items-center space-x-4">
                <div className="text-3xl">{metodo.icono}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{metodo.titulo}</h4>
                  <p className="text-sm text-gray-600 mt-1">{metodo.descripcion}</p>
                </div>
                <div className={`
                  w-6 h-6 rounded-full border-2 transition-all duration-200
                  ${isSelected
                    ? `border-${metodo.color}-500 bg-${metodo.color}-500`
                    : 'border-gray-300'
                  }
                `}>
                  {isSelected && (
                    <svg className="w-4 h-4 text-white m-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Contenido específico por método */}
      {metodoSeleccionado === 'gps' && (
        <div className="bg-green-50 rounded-lg p-6 mb-6">
          <h4 className="font-semibold text-green-900 mb-4">
            📍 Ubicación GPS (Simulada)
          </h4>
          <p className="text-green-700 mb-4">
            Por depuración, usaremos coordenadas simuladas de Ciudad de México
          </p>
          <button
            onClick={handleSimularGPS}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Usar ubicación simulada
          </button>
        </div>
      )}

      {metodoSeleccionado === 'manual' && (
        <div className="bg-purple-50 rounded-lg p-6 mb-6">
          <h4 className="font-semibold text-purple-900 mb-4">
            🗺️ Coordenadas manuales
          </h4>
          <p className="text-purple-700 mb-4">
            Usaremos coordenadas predefinidas para depuración
          </p>
          <button
            onClick={handleCoordenadaManual}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Usar coordenadas de Ciudad de México
          </button>
        </div>
      )}

      {/* Debug info */}
      <div className="bg-gray-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600">
          🔧 <strong>Modo Debug:</strong> Google Maps deshabilitado para depuración
        </p>
      </div>
    </div>
  );
}