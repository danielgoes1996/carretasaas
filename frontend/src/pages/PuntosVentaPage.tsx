import React, { useEffect } from 'react';
import { usePuntosVenta } from '../context/PuntosVentaContext';
import DashboardMetricas from '../components/puntos-venta/DashboardMetricas';
import ModalPuntoVenta from '../components/puntos-venta/ModalPuntoVenta';

export default function PuntosVentaPage() {
  const { state, cargarPuntosVenta, abrirModal } = usePuntosVenta();

  useEffect(() => {
    cargarPuntosVenta();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                🏪 Puntos de Venta
              </h1>
              <p className="text-gray-600 mt-1">
                Gestiona y registra los puntos de venta de tu territorio
              </p>
            </div>
            <button
              onClick={abrirModal}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center space-x-2"
            >
              <span className="text-lg">+</span>
              <span>Nuevo punto de venta</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardMetricas />

        {/* Lista de puntos de venta o mensaje vacío */}
        {state.puntosVenta.length === 0 ? (
          <EmptyState onNuevoPuntoVenta={abrirModal} />
        ) : (
          <ListaPuntosVenta />
        )}
      </div>

      {/* Modal */}
      <ModalPuntoVenta />
    </div>
  );
}

// Componente para estado vacío
function EmptyState({ onNuevoPuntoVenta }: { onNuevoPuntoVenta: () => void }) {
  return (
    <div className="text-center py-16">
      <div className="max-w-md mx-auto">
        {/* Icono */}
        <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl text-gray-400">🏪</span>
        </div>

        {/* Mensaje */}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No hay puntos de venta
        </h3>
        <p className="text-gray-600 mb-8">
          Comienza registrando tu primer punto de venta para empezar a gestionar tu territorio de ventas.
        </p>

        {/* Botón CTA */}
        <button
          onClick={onNuevoPuntoVenta}
          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center space-x-2"
        >
          <span className="text-lg">+</span>
          <span>Registrar primer punto de venta</span>
        </button>
      </div>
    </div>
  );
}

// Componente para lista de puntos de venta (placeholder)
function ListaPuntosVenta() {
  const { state } = usePuntosVenta();

  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Puntos de Venta ({state.puntosVenta.length})
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.puntosVenta.map((punto, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{punto.nombreTienda}</h3>
                    <p className="text-sm text-gray-600 mt-1">{punto.tipoTienda}</p>
                    <p className="text-sm text-gray-500 mt-2">{punto.direccionCompleta}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    punto.modalidadVenta === 'contado'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-purple-100 text-purple-800'
                  }`}>
                    {punto.modalidadVenta}
                  </span>
                </div>
                <div className="mt-4 flex items-center text-sm text-gray-500">
                  <span>📞 {punto.telefono}</span>
                  <span className="mx-2">•</span>
                  <span>👤 {punto.encargado}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}