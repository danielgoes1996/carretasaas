import React, { useState, useEffect } from 'react';
import { PuntosVentaProvider, usePuntosVenta } from './context/PuntosVentaContext';
import type { PuntoVentaData } from './context/PuntosVentaContext';
import ModalPuntoVenta from './components/puntos-venta/ModalPuntoVenta';
import { MetricCard, EmptyState, LoadingSpinner, Breadcrumbs } from './components/shared';
import { Button } from './components/ui/button';

type View = 'demo' | 'dashboard' | 'puntos-venta';

// Página de inicio simple
const DemoPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-xl p-2xl border border-gray-200">
        <div className="text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto rounded-2xl bg-brand-primary flex items-center justify-center text-4xl shadow-md">
              <span className="text-white">🚚</span>
            </div>
            <h1 className="text-display-md text-brand-primary mt-6 tracking-tight">
              Carreta
            </h1>
            <div className="text-heading-md text-gray-800 mt-1">
              SaaS Logistics Platform
            </div>
            <div className="text-body-md text-gray-500 mt-2">
              Multi-tenant • Modern • Responsive
            </div>
          </div>

          {/* Botones principales */}
          <div className="space-y-4">
            <Button
              onClick={() => onNavigate('dashboard')}
              variant="primary"
              size="xl"
              className="w-full"
            >
              <span className="mr-3 text-xl">📊</span>
              Ir al Dashboard
            </Button>

            <Button
              onClick={() => onNavigate('puntos-venta')}
              variant="secondary"
              size="xl"
              className="w-full"
            >
              <span className="mr-3 text-xl">🎯</span>
              Puntos de Venta
            </Button>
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
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-green-700 shadow-sm">
                <span className="text-lg">🚚</span>
              </div>
              <div className="ml-3">
                <h1 className="text-heading-md tracking-tight">Carreta SaaS</h1>
                <p className="text-body-sm text-gray-500">Logistics Platform</p>
              </div>
            </div>
            <Button
              onClick={() => onNavigate('demo')}
              variant="outline"
              size="sm"
            >
              ← Volver
            </Button>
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
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: 'Inicio', onClick: () => onNavigate('demo'), icon: '🏠' },
              { label: 'Dashboard' }
            ]}
          />
        </div>
        <div className="mb-8">
          <h1 className="text-heading-xl text-gray-900">Dashboard</h1>
          <p className="mt-2 text-body-lg text-gray-600">Bienvenido al sistema de gestión logística</p>
        </div>

        {/* Stats cards con datos reales del Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Puntos Activos"
            value={state.metricas.activas}
            icon="🏪"
            color="blue"
          />
          <MetricCard
            title="Entregas Hoy"
            value="23"
            icon="📦"
            color="green"
            trend={{ value: 12, direction: 'up' }}
          />
          <MetricCard
            title="Rutas Activas"
            value="8"
            icon="🚛"
            color="purple"
          />
          <MetricCard
            title="Ingresos"
            value="$12,450"
            icon="💰"
            color="yellow"
            description="Últimas 24 horas"
          />
        </div>

        {/* CTA para Puntos de Venta */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl shadow-lg">
          <div className="px-6 py-8 sm:px-10 sm:py-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-heading-xl text-white">
                🎯 Gestión de Puntos de Venta
              </h2>
              <p className="mt-4 text-heading-sm text-green-100">
                Registra y administra tus puntos de venta con nuestro flujo optimizado
              </p>
              <div className="mt-8">
                <Button
                  onClick={() => onNavigate('puntos-venta')}
                  variant="outline"
                  size="lg"
                  className="bg-white text-green-600 hover:bg-white hover:text-green-700 font-bold shadow-lg hover:shadow-xl"
                >
                  Acceder a Puntos de Venta →
                </Button>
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
              <h1 className="text-heading-xl text-gray-900">
                🏪 Puntos de Venta
              </h1>
              <p className="text-body-lg text-gray-600 mt-1">
                Gestiona y registra los puntos de venta de tu territorio
              </p>
            </div>
            <div className="flex space-x-4">
              <Button
                onClick={() => onNavigate('dashboard')}
                variant="outline"
                size="sm"
              >
                ← Dashboard
              </Button>
              <Button
                onClick={abrirModal}
                variant="primary"
                size="lg"
                className="transform hover:-translate-y-0.5"
              >
                <span className="text-lg">+</span>
                <span>Nuevo punto de venta</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: 'Inicio', onClick: () => onNavigate('demo'), icon: '🏠' },
              { label: 'Dashboard', onClick: () => onNavigate('dashboard') },
              { label: 'Puntos de Venta' }
            ]}
          />
        </div>
        {/* Métricas con datos reales del Context */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Tiendas"
            value={state.metricas.totalTiendas}
            icon="🏪"
            color="blue"
          />
          <MetricCard
            title="Activas"
            value={state.metricas.activas}
            icon="✅"
            color="green"
          />
          <MetricCard
            title="Consignación"
            value={state.metricas.consignacion}
            icon="🤝"
            color="purple"
          />
          <MetricCard
            title="Contado"
            value={state.metricas.contado}
            icon="💵"
            color="yellow"
          />
        </div>

        {/* Loading state */}
        {state.cargando && (
          <div className="text-center py-16">
            <div className="mx-auto mb-4">
              <LoadingSpinner size="xl" text="Cargando puntos de venta..." />
            </div>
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
              <EmptyState
                icon="🏪"
                title="No hay puntos de venta"
                description="Comienza registrando tu primer punto de venta para empezar a gestionar tu territorio de ventas."
                action={{
                  text: "Registrar primer punto de venta",
                  onClick: abrirModal
                }}
              />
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

// Note: EmptyState component has been replaced with shared component

// Componente para lista de puntos de venta
function ListaPuntosVenta({ puntosVenta }: { puntosVenta: PuntoVentaData[] }) {
  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-heading-md text-gray-900">
            Puntos de Venta ({puntosVenta.length})
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {puntosVenta.map((punto, index) => (
              <div key={punto.id || index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-heading-sm text-gray-900">{punto.nombreTienda}</h3>
                    <p className="text-body-md text-gray-600 mt-1">{punto.tipoTienda}</p>
                    <p className="text-body-md text-gray-500 mt-2">{punto.direccionCompleta}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-body-sm font-semibold ${
                    punto.modalidadVenta === 'contado'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-purple-100 text-purple-800'
                  }`}>
                    {punto.modalidadVenta}
                  </span>
                </div>
                <div className="mt-4 flex items-center text-body-md text-gray-500">
                  <span>📞 {punto.telefono}</span>
                  <span className="mx-2">•</span>
                  <span>👤 {punto.encargado}</span>
                </div>
                {punto.fechaCreacion && (
                  <div className="mt-2 text-body-sm text-gray-400">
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