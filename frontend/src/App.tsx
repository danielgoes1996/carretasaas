import React, { useState, useEffect } from 'react';
import { PuntosVentaProvider, usePuntosVenta } from './context/PuntosVentaContext';
import type { PuntoVentaData } from './context/PuntosVentaContext';
import ModalPuntoVenta from './components/puntos-venta/ModalPuntoVenta';

type View = 'demo' | 'dashboard' | 'puntos-venta';

// Página de inicio simple
const DemoPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
    <div className="w-full max-w-md">
      <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
        <div className="text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-green-600 flex items-center justify-center text-4xl shadow-lg">
              <span className="text-white">🚚</span>
            </div>
            <h1 className="text-4xl font-bold text-green-600 mt-6 tracking-tight">
              Carreta
            </h1>
            <div className="text-lg font-semibold text-gray-800 mt-1">
              SaaS Logistics Platform
            </div>
            <div className="text-sm text-gray-500 mt-2">
              Multi-tenant • Modern • Responsive
            </div>
          </div>

          {/* Botones principales */}
          <div className="space-y-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full py-4 px-6 rounded-2xl bg-green-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:bg-green-700 transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center justify-center">
                <span className="mr-3 text-xl">📊</span>
                Ir al Dashboard
              </span>
            </button>

            <button
              onClick={() => onNavigate('puntos-venta')}
              className="w-full py-4 px-6 rounded-2xl bg-blue-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:bg-blue-700 transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center justify-center">
                <span className="mr-3 text-xl">🎯</span>
                Puntos de Venta
              </span>
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium text-gray-600">
                System Active
              </span>
              <span className="text-xs text-gray-400 font-mono">
                v2024.1
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Dashboard simplificado
const DashboardPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
  const { state } = usePuntosVenta();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-green-700 shadow-lg">
                <span className="text-lg">🚚</span>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold tracking-tight">Carreta SaaS</h1>
                <p className="text-xs text-gray-500">Logistics Platform</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('demo')}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border rounded-lg hover:bg-gray-50"
            >
              ← Volver
            </button>
          </div>
        </div>
      </header>

      {/* Navegación */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 py-4">
            <button className="px-4 py-2 text-sm font-medium text-gray-900 border-b-2 border-green-500">
              📊 Dashboard
            </button>
            <button
              onClick={() => onNavigate('puntos-venta')}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-300"
            >
              🎯 Puntos de Venta ({state.metricas.totalTiendas})
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:border-b-2 hover:border-gray-300">
              🏪 Clientes
            </button>
          </nav>
        </div>
      </div>

      {/* Contenido */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Bienvenido al sistema de gestión logística</p>
        </div>

        {/* Stats cards con datos reales del Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Puntos Activos', value: state.metricas.activas.toString(), icon: '🏪', color: 'blue' },
            { title: 'Entregas Hoy', value: '23', icon: '📦', color: 'green' },
            { title: 'Rutas Activas', value: '8', icon: '🚛', color: 'purple' },
            { title: 'Ingresos', value: '$12,450', icon: '💰', color: 'yellow' }
          ].map((stat, index) => (
            <div key={index} className="bg-white overflow-hidden shadow rounded-lg border">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="text-2xl">{stat.icon}</div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.title}
                      </dt>
                      <dd className="text-3xl font-bold text-gray-900">
                        {stat.value}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA para Puntos de Venta */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl shadow-xl">
          <div className="px-6 py-8 sm:px-10 sm:py-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-white">
                🎯 Gestión de Puntos de Venta
              </h2>
              <p className="mt-4 text-xl text-green-100">
                Registra y administra tus puntos de venta con nuestro flujo optimizado
              </p>
              <div className="mt-8">
                <button
                  onClick={() => onNavigate('puntos-venta')}
                  className="bg-white text-green-600 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Acceder a Puntos de Venta →
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Página de Puntos de Venta con Context API
const PuntosVentaPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
  const { state, abrirModal, cargarPuntosVenta } = usePuntosVenta();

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
            <div className="flex space-x-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border rounded-lg hover:bg-gray-50"
              >
                ← Dashboard
              </button>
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
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Métricas con datos reales del Context */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Tiendas', value: state.metricas.totalTiendas.toString(), icon: '🏪', color: 'bg-blue-500' },
            { title: 'Activas', value: state.metricas.activas.toString(), icon: '✅', color: 'bg-green-500' },
            { title: 'Consignación', value: state.metricas.consignacion.toString(), icon: '🤝', color: 'bg-purple-500' },
            { title: 'Contado', value: state.metricas.contado.toString(), icon: '💵', color: 'bg-yellow-500' }
          ].map((metric, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`${metric.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl mr-4`}>
                  {metric.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading state */}
        {state.cargando && (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Cargando puntos de venta...</p>
          </div>
        )}

        {/* Error state */}
        {state.error && (
          <div className="text-center py-16">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-700">❌ {state.error}</p>
              <button
                onClick={cargarPuntosVenta}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Reintentar
              </button>
            </div>
          </div>
        )}

        {/* Lista de puntos de venta o estado vacío */}
        {!state.cargando && !state.error && (
          <>
            {state.puntosVenta.length === 0 ? (
              <EmptyState onNuevoPuntoVenta={abrirModal} />
            ) : (
              <ListaPuntosVenta puntosVenta={state.puntosVenta} />
            )}
          </>
        )}

        {/* Modal de registro completo */}
        <ModalPuntoVenta />
      </div>
    </div>
  );
};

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

        {/* Info adicional */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            🎯 <strong>Context API integrado:</strong> Estado global, persistencia local, métricas en tiempo real y manejo de errores.
          </p>
        </div>
      </div>
    </div>
  );
}

// Componente para lista de puntos de venta
function ListaPuntosVenta({ puntosVenta }: { puntosVenta: PuntoVentaData[] }) {
  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Puntos de Venta ({puntosVenta.length})
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {puntosVenta.map((punto, index) => (
              <div key={punto.id || index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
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
                {punto.fechaCreacion && (
                  <div className="mt-2 text-xs text-gray-400">
                    Creado: {new Date(punto.fechaCreacion).toLocaleDateString()}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Componente principal con Context Provider
const AppWithContext: React.FC = () => {
  return (
    <PuntosVentaProvider>
      <AppContent />
    </PuntosVentaProvider>
  );
};

// Contenido de la app separado para usar el Context
const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('demo');

  if (currentView === 'dashboard') {
    return <DashboardPage onNavigate={setCurrentView} />;
  }

  if (currentView === 'puntos-venta') {
    return <PuntosVentaPage onNavigate={setCurrentView} />;
  }

  return <DemoPage onNavigate={setCurrentView} />;
};

export default AppWithContext;