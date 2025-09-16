import React from 'react';
import { usePuntosVenta } from '../../context/PuntosVentaContext';
import StepUbicacionSafe from './steps/StepUbicacionSafe';
import StepConfirmacion from './steps/StepConfirmacion';
import StepDatosBasicos from './steps/StepDatosBasicos';

export default function ModalPuntoVenta() {
  const { state, cerrarModal, pasoAnterior } = usePuntosVenta();
  const { modalAbierto, pasoActual } = state;

  if (!modalAbierto) return null;

  const pasos = [
    { numero: 1, titulo: 'Ubicación', descripcion: 'Define la ubicación' },
    { numero: 2, titulo: 'Confirmación', descripcion: 'Confirma la ubicación' },
    { numero: 3, titulo: 'Datos básicos', descripcion: 'Información del punto de venta' },
  ];

  const renderPaso = () => {
    switch (pasoActual) {
      case 1:
        return <StepUbicacionSafe />;
      case 2:
        return <StepConfirmacion />;
      case 3:
        return <StepDatosBasicos />;
      default:
        return <StepUbicacionSafe />;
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
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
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

            {/* El botón "Siguiente" se manejará dentro de cada step */}
          </div>
        </div>
      </div>
    </div>
  );
}