import React, { useState } from 'react';
import { PuntosVentaProvider } from './context/PuntosVentaContext';
import PuntosVentaPage from './pages/PuntosVentaPage';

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
const DashboardPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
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
            🎯 Puntos de Venta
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

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Puntos Activos', value: '47', icon: '🏪', color: 'blue' },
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

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('demo');

  if (currentView === 'dashboard') {
    return <DashboardPage onNavigate={setCurrentView} />;
  }

  if (currentView === 'puntos-venta') {
    return (
      <PuntosVentaProvider>
        <PuntosVentaPage />
      </PuntosVentaProvider>
    );
  }

  return <DemoPage onNavigate={setCurrentView} />;
};

export default App;