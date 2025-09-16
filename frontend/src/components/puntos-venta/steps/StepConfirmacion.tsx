import React, { useEffect, useState, useRef } from 'react';
import { usePuntosVenta } from '../../../context/PuntosVentaContext';
import { googleMapsService } from '../../../services/googleMaps';

export default function StepConfirmacion() {
  const { state, siguientePaso, validarUbicacion } = usePuntosVenta();
  const { nuevoPuntoVenta, existePuntoVentaCercano } = state;
  const ubicacion = nuevoPuntoVenta.ubicacion;

  const [validandoUbicacion, setValidandoUbicacion] = useState(true);
  const [puntoCercanoInfo, setPuntoCercanoInfo] = useState<{
    nombre: string;
    distancia: number;
    direccion: string;
  } | null>(null);
  const [mapaListo, setMapaListo] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    // Simular validación de ubicación
    const validarUbicacionAsync = async () => {
      setValidandoUbicacion(true);

      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simular que hay un 30% de probabilidad de encontrar un punto cercano
      const hayPuntoCercano = Math.random() < 0.3;

      if (hayPuntoCercano) {
        setPuntoCercanoInfo({
          nombre: 'Tienda La Esquina',
          distancia: Math.floor(Math.random() * 40) + 10, // 10-50 metros
          direccion: 'Av. Insurgentes 456, Col. Roma Norte',
        });
        validarUbicacion(true, true);
      } else {
        validarUbicacion(true, false);
      }

      setValidandoUbicacion(false);
    };

    validarUbicacionAsync();
  }, [ubicacion, validarUbicacion]);

  // Efecto para inicializar el mapa
  useEffect(() => {
    const inicializarMapa = async () => {
      if (!ubicacion || !mapRef.current) return;

      try {
        const map = await googleMapsService.createMap(
          mapRef.current,
          { lat: ubicacion.lat, lng: ubicacion.lng },
          16
        );

        // Agregar marcador en la ubicación
        googleMapsService.addMarker(
          map,
          { lat: ubicacion.lat, lng: ubicacion.lng },
          ubicacion.nombre
        );

        mapInstanceRef.current = map;
        setMapaListo(true);
      } catch (error) {
        console.error('Error al inicializar el mapa:', error);
        setMapaListo(false);
      }
    };

    inicializarMapa();
  }, [ubicacion]);

  const handleContinuar = () => {
    siguientePaso();
  };

  const handleVerPuntoExistente = () => {
    // TODO: Implementar navegación al punto existente
    alert('Funcionalidad para ver punto existente - próximamente');
  };

  if (!ubicacion) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-600">❌ Error: No se encontró información de ubicación</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Confirma la ubicación seleccionada
        </h3>
        <p className="text-gray-600">
          Revisa que la ubicación sea correcta antes de continuar
        </p>
      </div>

      {/* Mapa de confirmación */}
      <div className="bg-white rounded-lg border-2 border-gray-200 mb-6">
        <div className="bg-gray-100 rounded-t-lg p-4 border-b border-gray-200">
          <h4 className="font-semibold text-gray-900 flex items-center">
            🗺️ Vista de ubicación
          </h4>
        </div>
        <div className="relative h-64 rounded-lg overflow-hidden">
          {/* Mapa de Google */}
          <div
            ref={mapRef}
            className="w-full h-full"
            style={{ minHeight: '256px' }}
          />

          {/* Loading overlay */}
          {!mapaListo && (
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-3"></div>
                <p className="text-gray-700 font-semibold">Cargando mapa...</p>
              </div>
            </div>
          )}

          {/* Indicador de método utilizado */}
          <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 text-xs font-semibold text-gray-600 shadow-md z-10">
            {ubicacion.source === 'search' && '🔍 Búsqueda'}
            {ubicacion.source === 'gps' && '📍 GPS'}
            {ubicacion.source === 'manual' && '🗺️ Manual'}
          </div>

          {/* Fallback si no carga el mapa */}
          {!mapaListo && !mapRef.current && (
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📍</div>
                <p className="text-gray-700 font-semibold">{ubicacion.nombre}</p>
                <p className="text-sm text-gray-600">
                  Lat: {ubicacion.lat.toFixed(6)}, Lng: {ubicacion.lng.toFixed(6)}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detalles de ubicación */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          📋 Detalles de ubicación
        </h4>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Nombre:</span>
            <span className="font-semibold text-gray-900">{ubicacion.nombre}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Dirección:</span>
            <span className="font-semibold text-gray-900 text-right max-w-xs">
              {ubicacion.direccion}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Coordenadas:</span>
            <span className="font-mono text-sm text-gray-700">
              {ubicacion.lat.toFixed(6)}, {ubicacion.lng.toFixed(6)}
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-600">Método:</span>
            <span className="font-semibold text-gray-900">
              {ubicacion.source === 'search' && 'Búsqueda por nombre'}
              {ubicacion.source === 'gps' && 'GPS del dispositivo'}
              {ubicacion.source === 'manual' && 'Selección manual'}
            </span>
          </div>
        </div>
      </div>

      {/* Validación de ubicación */}
      <div className="mb-6">
        {validandoUbicacion ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <div>
                <h4 className="font-semibold text-blue-900">
                  Validando ubicación...
                </h4>
                <p className="text-sm text-blue-700">
                  Verificando si existen puntos de venta cercanos
                </p>
              </div>
            </div>
          </div>
        ) : existePuntoVentaCercano && puntoCercanoInfo ? (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <div className="text-2xl">⚠️</div>
              <div className="flex-1">
                <h4 className="font-semibold text-red-900 mb-2">
                  Ya existe un punto cercano a menos de 50 metros
                </h4>
                <div className="bg-white rounded-lg p-4 border border-red-200 mb-4">
                  <p className="font-semibold text-gray-900">{puntoCercanoInfo.nombre}</p>
                  <p className="text-sm text-gray-600">{puntoCercanoInfo.direccion}</p>
                  <p className="text-sm text-red-600 font-semibold mt-1">
                    📏 A {puntoCercanoInfo.distancia} metros de distancia
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleVerPuntoExistente}
                    className="bg-red-100 hover:bg-red-200 text-red-800 font-semibold py-2 px-4 rounded-lg text-sm transition-colors"
                  >
                    Ver existente
                  </button>
                  <button
                    onClick={handleContinuar}
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors"
                  >
                    Continuar de todos modos
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">✅</div>
              <div>
                <h4 className="font-semibold text-green-900">
                  Ubicación validada correctamente
                </h4>
                <p className="text-sm text-green-700">
                  No se encontraron puntos de venta cercanos. Puedes continuar.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Botón continuar */}
      {!validandoUbicacion && (
        <div className="flex justify-end">
          <button
            onClick={handleContinuar}
            className={`
              px-8 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5
              ${existePuntoVentaCercano
                ? 'bg-orange-600 hover:bg-orange-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
              }
            `}
          >
            {existePuntoVentaCercano ? 'Continuar de todos modos →' : 'Continuar →'}
          </button>
        </div>
      )}

      {/* Información adicional */}
      <div className="mt-6 bg-blue-50 rounded-lg p-4">
        <p className="text-sm text-blue-700">
          💡 <strong>Nota:</strong> Una ubicación precisa te ayudará a optimizar rutas y gestionar mejor tu territorio de ventas.
        </p>
      </div>
    </div>
  );
}