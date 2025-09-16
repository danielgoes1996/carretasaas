import React, { useState, useRef, useEffect } from 'react';
import { usePuntosVenta } from '../../../context/PuntosVentaContext';
import { googleMapsServiceSafe, PlaceResult } from '../../../services/googleMapsSafe';

export default function StepUbicacionSafe() {
  const { actualizarUbicacion, siguientePaso } = usePuntosVenta();
  const [metodoSeleccionado, setMetodoSeleccionado] = useState<'search' | 'gps' | 'manual' | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [cargandoGPS, setCargandoGPS] = useState(false);
  const [errorGPS, setErrorGPS] = useState('');
  const [cargandoBusqueda, setCargandoBusqueda] = useState(false);
  const [resultadosBusqueda, setResultadosBusqueda] = useState<PlaceResult[]>([]);
  const [errorBusqueda, setErrorBusqueda] = useState('');
  const [googleMapsDisponible, setGoogleMapsDisponible] = useState(true);
  const [cargandoMaps, setCargandoMaps] = useState(false);
  const [mapaManualListo, setMapaManualListo] = useState(false);
  const mapManualRef = useRef<HTMLDivElement>(null);
  const mapManualInstanceRef = useRef<google.maps.Map | null>(null);
  const markerManualRef = useRef<google.maps.Marker | null>(null);

  // Verificar disponibilidad de Google Maps al montar
  useEffect(() => {
    const verificarGoogleMaps = async () => {
      if (!googleMapsServiceSafe.isAvailable()) {
        setGoogleMapsDisponible(false);
        console.warn('⚠️ Google Maps no está disponible:', googleMapsServiceSafe.getError());
        return;
      }

      setCargandoMaps(true);
      try {
        const funciona = await googleMapsServiceSafe.testConnection();
        setGoogleMapsDisponible(funciona);
        if (!funciona) {
          console.warn('⚠️ Google Maps no responde correctamente');
        }
      } catch (error) {
        console.error('❌ Error verificando Google Maps:', error);
        setGoogleMapsDisponible(false);
      } finally {
        setCargandoMaps(false);
      }
    };

    verificarGoogleMaps();
  }, []);

  const metodos = [
    {
      id: 'search' as const,
      titulo: 'Buscar por nombre',
      descripcion: googleMapsDisponible ? 'Busca el lugar usando Google Places' : 'Google Maps no disponible',
      icono: '🔍',
      color: 'blue',
      disabled: !googleMapsDisponible,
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
      titulo: 'Seleccionar en mapa',
      descripcion: googleMapsDisponible ? 'Marca un pin manualmente en el mapa' : 'Entrada manual de coordenadas',
      icono: '🗺️',
      color: 'purple',
      disabled: false,
    },
  ];

  const handleSeleccionarMetodo = (metodo: 'search' | 'gps' | 'manual') => {
    setMetodoSeleccionado(metodo);
    setErrorGPS('');

    if (metodo === 'gps') {
      obtenerUbicacionGPS();
    } else if (metodo === 'manual' && googleMapsDisponible) {
      // Inicializar mapa manual después de un pequeño delay
      setTimeout(() => {
        inicializarMapaManual();
      }, 100);
    }
  };

  const obtenerUbicacionGPS = async () => {
    setCargandoGPS(true);
    setErrorGPS('');

    try {
      if (!navigator.geolocation) {
        throw new Error('Geolocalización no está soportada en este navegador');
      }

      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      const { latitude: lat, longitude: lng } = position.coords;

      // Intentar usar Google Geocoding API para obtener la dirección
      let direccion: string;
      if (googleMapsDisponible) {
        try {
          direccion = await googleMapsServiceSafe.reverseGeocode(lat, lng);
        } catch (geocodeError) {
          console.error('Error en reverse geocoding:', geocodeError);
          direccion = `Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
        }
      } else {
        direccion = `Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
      }

      const ubicacion = {
        lat,
        lng,
        nombre: 'Ubicación actual (GPS)',
        direccion,
        source: 'gps' as const,
      };

      actualizarUbicacion(ubicacion);
      siguientePaso();

    } catch (error: any) {
      console.error('Error al obtener ubicación GPS:', error);
      setErrorGPS(
        error.code === 1 ? 'Acceso a ubicación denegado' :
        error.code === 2 ? 'Ubicación no disponible' :
        error.code === 3 ? 'Tiempo de espera agotado' :
        'Error al obtener ubicación'
      );
    } finally {
      setCargandoGPS(false);
    }
  };

  const handleBuscarLugar = async () => {
    if (!busqueda.trim() || !googleMapsDisponible) return;

    setCargandoBusqueda(true);
    setErrorBusqueda('');
    setResultadosBusqueda([]);

    try {
      const resultados = await googleMapsServiceSafe.searchPlaces(busqueda);

      if (resultados.length > 0) {
        setResultadosBusqueda(resultados);
      } else {
        setErrorBusqueda('No se encontraron lugares con ese nombre. Intenta con otra búsqueda.');
      }
    } catch (error) {
      console.error('Error en búsqueda de lugares:', error);
      setErrorBusqueda('Error al buscar lugares. Verifica tu conexión e inténtalo de nuevo.');
    } finally {
      setCargandoBusqueda(false);
    }
  };

  const handleSeleccionarLugar = (lugar: PlaceResult) => {
    const ubicacion = {
      lat: lugar.geometry.location.lat,
      lng: lugar.geometry.location.lng,
      nombre: lugar.name,
      direccion: lugar.formattedAddress,
      source: 'search' as const,
    };

    actualizarUbicacion(ubicacion);
    siguientePaso();
  };

  const inicializarMapaManual = async () => {
    if (!mapManualRef.current || !googleMapsDisponible) return;

    try {
      // Ubicación inicial (Ciudad de México)
      const ubicacionInicial = { lat: 19.4326, lng: -99.1332 };

      const map = await googleMapsServiceSafe.createMap(
        mapManualRef.current,
        ubicacionInicial,
        12
      );

      if (!map) {
        throw new Error('No se pudo crear el mapa');
      }

      // Agregar marcador arrastrable
      const marker = googleMapsServiceSafe.addMarker(
        map,
        ubicacionInicial,
        'Arrastra para seleccionar ubicación',
        true // draggable
      );

      if (!marker) {
        throw new Error('No se pudo crear el marcador');
      }

      // Evento cuando se arrastra el marcador
      marker.addListener('dragend', async () => {
        const position = marker.getPosition();
        if (position) {
          const lat = position.lat();
          const lng = position.lng();

          // Obtener dirección usando reverse geocoding
          try {
            const direccion = await googleMapsServiceSafe.reverseGeocode(lat, lng);
            console.log(`Ubicación seleccionada: ${lat}, ${lng} - ${direccion}`);
          } catch (error) {
            console.error('Error obteniendo dirección:', error);
          }
        }
      });

      mapManualInstanceRef.current = map;
      markerManualRef.current = marker;
      setMapaManualListo(true);
    } catch (error) {
      console.error('Error inicializando mapa manual:', error);
      setMapaManualListo(false);
    }
  };

  const handleSeleccionManual = async () => {
    if (googleMapsDisponible && markerManualRef.current) {
      // Usar mapa de Google Maps
      const position = markerManualRef.current.getPosition();
      if (!position) return;

      const lat = position.lat();
      const lng = position.lng();

      // Obtener dirección usando reverse geocoding
      let direccion: string;
      try {
        direccion = await googleMapsServiceSafe.reverseGeocode(lat, lng);
      } catch (error) {
        console.error('Error obteniendo dirección:', error);
        direccion = `Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}`;
      }

      const ubicacion = {
        lat,
        lng,
        nombre: 'Ubicación seleccionada manualmente',
        direccion,
        source: 'manual' as const,
      };

      actualizarUbicacion(ubicacion);
      siguientePaso();
    } else {
      // Fallback: usar coordenadas predeterminadas
      const ubicacion = {
        lat: 19.4326,
        lng: -99.1332,
        nombre: 'Ciudad de México (Fallback)',
        direccion: 'Ciudad de México, CDMX, México',
        source: 'manual' as const,
      };

      actualizarUbicacion(ubicacion);
      siguientePaso();
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Define la ubicación del punto de venta
        </h3>
        <p className="text-gray-600">
          Selecciona cómo quieres definir la ubicación de la tienda
        </p>
        {cargandoMaps && (
          <div className="mt-2 text-sm text-blue-600">
            🔄 Verificando disponibilidad de Google Maps...
          </div>
        )}
        {!googleMapsDisponible && !cargandoMaps && (
          <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
            ⚠️ Google Maps no está disponible. Algunas funciones estarán limitadas.
          </div>
        )}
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
      {metodoSeleccionado === 'search' && googleMapsDisponible && (
        <div className="bg-blue-50 rounded-lg p-6 mb-6">
          <h4 className="font-semibold text-blue-900 mb-4">
            🔍 Buscar lugar
          </h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-blue-900 mb-2">
                Nombre del lugar o dirección
              </label>
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Ej: Walmart Polanco, Av. Insurgentes 123..."
                className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleBuscarLugar()}
              />
            </div>
            <button
              onClick={handleBuscarLugar}
              disabled={!busqueda.trim() || cargandoBusqueda}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {cargandoBusqueda ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Buscando...
                </span>
              ) : (
                'Buscar ubicación'
              )}
            </button>

            {/* Resultados de búsqueda */}
            {resultadosBusqueda.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm font-medium text-blue-900">
                  Resultados encontrados:
                </p>
                {resultadosBusqueda.map((lugar, index) => (
                  <button
                    key={lugar.placeId || index}
                    onClick={() => handleSeleccionarLugar(lugar)}
                    className="w-full p-3 text-left bg-white border border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="font-semibold text-gray-900">{lugar.name}</div>
                    <div className="text-sm text-gray-600 mt-1">{lugar.formattedAddress}</div>
                    {lugar.types && lugar.types.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {lugar.types.slice(0, 3).map((type, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
                          >
                            {type.replace(/_/g, ' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Error de búsqueda */}
            {errorBusqueda && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">❌ {errorBusqueda}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {metodoSeleccionado === 'gps' && (
        <div className="bg-green-50 rounded-lg p-6 mb-6">
          <h4 className="font-semibold text-green-900 mb-4">
            📍 Ubicación GPS
          </h4>
          {cargandoGPS ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-green-700">Obteniendo tu ubicación...</p>
            </div>
          ) : errorGPS ? (
            <div className="text-center py-4">
              <p className="text-red-600 mb-4">❌ {errorGPS}</p>
              <button
                onClick={obtenerUbicacionGPS}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
              >
                Intentar de nuevo
              </button>
            </div>
          ) : (
            <p className="text-green-700">
              Se está obteniendo tu ubicación actual...
            </p>
          )}
        </div>
      )}

      {metodoSeleccionado === 'manual' && (
        <div className="bg-purple-50 rounded-lg p-6 mb-6">
          <h4 className="font-semibold text-purple-900 mb-4">
            🗺️ Selección manual
          </h4>

          {googleMapsDisponible ? (
            <>
              {/* Instrucciones */}
              <div className="mb-4 p-3 bg-purple-100 rounded-lg">
                <p className="text-sm text-purple-800">
                  📍 <strong>Instrucciones:</strong> Arrastra el marcador rojo para seleccionar la ubicación exacta del punto de venta.
                </p>
              </div>

              {/* Mapa interactivo */}
              <div className="relative bg-gray-200 rounded-lg h-64 mb-4 overflow-hidden">
                <div
                  ref={mapManualRef}
                  className="w-full h-full"
                  style={{ minHeight: '256px' }}
                />

                {/* Loading overlay */}
                {!mapaManualListo && (
                  <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-3"></div>
                      <p>Cargando mapa...</p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleSeleccionManual}
                disabled={!mapaManualListo}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                {mapaManualListo ? 'Confirmar ubicación seleccionada' : 'Cargando mapa...'}
              </button>
            </>
          ) : (
            <>
              <div className="mb-4 p-3 bg-yellow-100 rounded-lg">
                <p className="text-sm text-yellow-800">
                  ⚠️ Google Maps no está disponible. Se usarán coordenadas predeterminadas de Ciudad de México.
                </p>
              </div>
              <button
                onClick={handleSeleccionManual}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Usar ubicación predeterminada
              </button>
            </>
          )}
        </div>
      )}

      {/* Instrucciones */}
      <div className="bg-gray-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600">
          💡 <strong>Tip:</strong> Una ubicación precisa te ayudará a gestionar mejor tu territorio de ventas
        </p>
      </div>
    </div>
  );
}