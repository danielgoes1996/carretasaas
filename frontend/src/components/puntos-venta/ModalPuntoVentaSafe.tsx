import React, { useState } from 'react';
import { usePuntosVentaSafe } from '../../context/PuntosVentaContextSafe';

export default function ModalPuntoVentaSafe() {
  const { state, cerrarModal, siguientePaso, pasoAnterior, actualizarUbicacion, actualizarDatosBasicos, guardarPuntoVenta } = usePuntosVentaSafe();
  const { modalAbierto, pasoActual, nuevoPuntoVenta, cargando, error } = state;

  // Estado local para el formulario
  const [ubicacionTemporal, setUbicacionTemporal] = useState({
    metodo: '' as 'gps' | 'manual' | '',
    coordenadas: { lat: 19.4326, lng: -99.1332 },
    direccion: ''
  });

  const [datosBasicos, setDatosBasicos] = useState({
    tipoTienda: nuevoPuntoVenta.tipoTienda || '',
    modalidadVenta: nuevoPuntoVenta.modalidadVenta || 'contado',
    nombreTienda: nuevoPuntoVenta.nombreTienda || '',
    telefono: nuevoPuntoVenta.telefono || '',
    encargado: nuevoPuntoVenta.encargado || '',
  });

  if (!modalAbierto) return null;

  const pasos = [
    { numero: 1, titulo: 'Ubicación', descripcion: 'Define la ubicación' },
    { numero: 2, titulo: 'Confirmación', descripcion: 'Confirma la ubicación' },
    { numero: 3, titulo: 'Datos básicos', descripcion: 'Información del punto de venta' },
  ];

  const handleSiguientePaso = () => {
    if (pasoActual === 1 && ubicacionTemporal.metodo) {
      // Actualizar ubicación en el contexto
      actualizarUbicacion({
        lat: ubicacionTemporal.coordenadas.lat,
        lng: ubicacionTemporal.coordenadas.lng,
        nombre: ubicacionTemporal.metodo === 'gps' ? 'Ubicación GPS' : 'Ubicación Manual',
        direccion: ubicacionTemporal.direccion || `${ubicacionTemporal.coordenadas.lat}, ${ubicacionTemporal.coordenadas.lng}`,
        source: ubicacionTemporal.metodo === 'gps' ? 'gps' : 'manual'
      });
      siguientePaso();
    } else if (pasoActual === 2) {
      siguientePaso();
    } else if (pasoActual === 3) {
      // Actualizar datos básicos y guardar
      actualizarDatosBasicos(datosBasicos);
      handleGuardar();
    }
  };

  const handleGuardar = async () => {
    await guardarPuntoVenta();
  };

  const handleSeleccionarMetodo = (metodo: 'gps' | 'manual') => {
    if (metodo === 'gps') {
      // Simular GPS
      setUbicacionTemporal({
        metodo: 'gps',
        coordenadas: { lat: 19.4326, lng: -99.1332 },
        direccion: 'Ciudad de México, CDMX, México (GPS)'
      });
    } else {
      // Manual
      setUbicacionTemporal({
        metodo: 'manual',
        coordenadas: { lat: 19.4326, lng: -99.1332 },
        direccion: 'Ciudad de México, CDMX, México (Manual)'
      });
    }
  };

  const puedeAvanzar = () => {
    if (pasoActual === 1) return ubicacionTemporal.metodo !== '';
    if (pasoActual === 2) return true;
    if (pasoActual === 3) return datosBasicos.nombreTienda && datosBasicos.tipoTienda && datosBasicos.encargado;
    return false;
  };

  const renderPaso = () => {
    switch (pasoActual) {
      case 1:
        return (
          <div className="p-6">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Define la ubicación del punto de venta
              </h3>
              <p className="text-gray-600">
                Selecciona cómo quieres definir la ubicación de la tienda
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  id: 'gps' as const,
                  titulo: 'Usar ubicación actual (GPS)',
                  descripcion: 'Obtiene tu ubicación GPS actual',
                  icono: '📍',
                  color: 'green',
                },
                {
                  id: 'manual' as const,
                  titulo: 'Ubicación manual',
                  descripcion: 'Usar coordenadas predeterminadas',
                  icono: '🗺️',
                  color: 'purple',
                },
              ].map((metodo) => {
                const isSelected = ubicacionTemporal.metodo === metodo.id;
                const colorClasses = {
                  green: isSelected ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300',
                  purple: isSelected ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300',
                };

                return (
                  <div
                    key={metodo.id}
                    onClick={() => handleSeleccionarMetodo(metodo.id)}
                    className={`
                      p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md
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

            {ubicacionTemporal.metodo && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  ✅ Método seleccionado: <strong>{ubicacionTemporal.metodo === 'gps' ? 'GPS' : 'Manual'}</strong>
                </p>
                <p className="text-sm text-blue-600 mt-1">
                  📍 {ubicacionTemporal.direccion}
                </p>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="p-6">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Confirma la ubicación
              </h3>
              <p className="text-gray-600">
                Verifica que la ubicación seleccionada sea correcta
              </p>
            </div>

            <div className="bg-gray-100 rounded-lg p-6 mb-6">
              <div className="text-center">
                <div className="text-6xl mb-4">📍</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {ubicacionTemporal.metodo === 'gps' ? 'Ubicación GPS' : 'Ubicación Manual'}
                </h4>
                <p className="text-gray-600 mb-4">{ubicacionTemporal.direccion}</p>
                <div className="text-sm text-gray-500">
                  Coordenadas: {ubicacionTemporal.coordenadas.lat.toFixed(6)}, {ubicacionTemporal.coordenadas.lng.toFixed(6)}
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex">
                <div className="text-green-500 mr-3 text-lg">✅</div>
                <div>
                  <p className="text-green-800 font-medium">Ubicación confirmada</p>
                  <p className="text-green-700 text-sm mt-1">
                    Esta ubicación será asociada al punto de venta.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="p-6">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Datos básicos del punto de venta
              </h3>
              <p className="text-gray-600">
                Completa la información básica de la tienda
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de tienda *
                  </label>
                  <select
                    value={datosBasicos.tipoTienda}
                    onChange={(e) => setDatosBasicos({ ...datosBasicos, tipoTienda: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar tipo</option>
                    <option value="Abarrotes">Abarrotes</option>
                    <option value="Farmacia">Farmacia</option>
                    <option value="Papelería">Papelería</option>
                    <option value="Carnicería">Carnicería</option>
                    <option value="Ferretería">Ferretería</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Modalidad de venta *
                  </label>
                  <select
                    value={datosBasicos.modalidadVenta}
                    onChange={(e) => setDatosBasicos({ ...datosBasicos, modalidadVenta: e.target.value as 'contado' | 'consignacion' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="contado">Contado</option>
                    <option value="consignacion">Consignación</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la tienda *
                </label>
                <input
                  type="text"
                  value={datosBasicos.nombreTienda}
                  onChange={(e) => setDatosBasicos({ ...datosBasicos, nombreTienda: e.target.value })}
                  placeholder="Ej: Abarrotes San José"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={datosBasicos.telefono}
                  onChange={(e) => setDatosBasicos({ ...datosBasicos, telefono: e.target.value })}
                  placeholder="Ej: 55 1234 5678"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del encargado *
                </label>
                <input
                  type="text"
                  value={datosBasicos.encargado}
                  onChange={(e) => setDatosBasicos({ ...datosBasicos, encargado: e.target.value })}
                  placeholder="Ej: Juan Pérez"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">❌ {error}</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
        onClick={cerrarModal}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Registrar nuevo punto de venta
              </h2>
              <p className="text-gray-600 mt-1">
                Paso {pasoActual} de 3 - {pasos[pasoActual - 1].descripcion}
              </p>
            </div>
            <button
              onClick={cerrarModal}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center justify-between">
              {pasos.map((paso, index) => (
                <React.Fragment key={paso.numero}>
                  <div className="flex items-center">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-200
                      ${pasoActual >= paso.numero
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-gray-200 text-gray-600'
                      }
                      ${pasoActual === paso.numero ? 'ring-4 ring-green-200 scale-110' : ''}
                    `}>
                      {pasoActual > paso.numero ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        paso.numero
                      )}
                    </div>
                    <div className="ml-3 hidden sm:block">
                      <p className={`text-sm font-semibold ${
                        pasoActual >= paso.numero ? 'text-green-700' : 'text-gray-600'
                      }`}>
                        {paso.titulo}
                      </p>
                    </div>
                  </div>
                  {index < pasos.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 rounded transition-all duration-200 ${
                      pasoActual > paso.numero ? 'bg-green-600' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {renderPaso()}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
            <button
              onClick={pasoAnterior}
              disabled={pasoActual === 1}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                pasoActual === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:shadow-md'
              }`}
            >
              ← Anterior
            </button>

            <div className="text-sm text-gray-500">
              Paso {pasoActual} de {pasos.length}
            </div>

            <button
              onClick={handleSiguientePaso}
              disabled={!puedeAvanzar() || cargando}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                !puedeAvanzar() || cargando
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-md'
              }`}
            >
              {cargando ? (
                <span className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Guardando...
                </span>
              ) : pasoActual === 3 ? (
                'Guardar punto de venta'
              ) : (
                'Siguiente →'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}