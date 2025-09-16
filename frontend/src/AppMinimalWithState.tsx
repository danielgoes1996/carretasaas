import React, { useState } from 'react';

type View = 'demo' | 'dashboard' | 'puntos-venta';

interface PuntoVenta {
  id: string;
  nombreTienda: string;
  tipoTienda: string;
  modalidadVenta: 'contado' | 'consignacion';
  direccion: string;
  telefono: string;
  encargado: string;
  fechaCreacion: string;
}

// Página de inicio mejorada
const DemoPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 p-6 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%2310b981" fill-opacity="0.03"%3E%3Ccircle cx="30" cy="30" r="30"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>

    <div className="w-full max-w-lg relative z-10 animate-fade-in">
      <div className="glass rounded-3xl shadow-large p-10 border border-white/30">
        <div className="text-center">
          {/* Logo mejorado */}
          <div className="mb-10">
            <div className="w-28 h-28 mx-auto rounded-3xl bg-gradient-primary flex items-center justify-center text-5xl shadow-large transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <span className="text-white filter drop-shadow-sm">🚚</span>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mt-8 tracking-tight">
              Carreta
            </h1>
            <div className="text-xl font-semibold text-gray-700 mt-3">
              SaaS Logistics Platform
            </div>
            <div className="text-sm text-gray-500 mt-3 flex items-center justify-center space-x-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse-custom"></span>
              <span>Multi-tenant</span>
              <span className="text-gray-300">•</span>
              <span>Modern</span>
              <span className="text-gray-300">•</span>
              <span>Responsive</span>
            </div>
          </div>

          {/* Botones principales mejorados */}
          <div className="space-y-5">
            <button
              onClick={() => onNavigate('dashboard')}
              className="group w-full py-5 px-8 rounded-2xl bg-gradient-primary text-white font-semibold text-lg shadow-medium hover:shadow-large transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
              <span className="flex items-center justify-center relative z-10">
                <span className="mr-4 text-2xl filter drop-shadow-sm">📊</span>
                <span className="tracking-wide">Ir al Dashboard</span>
              </span>
            </button>

            <button
              onClick={() => onNavigate('puntos-venta')}
              className="group w-full py-5 px-8 rounded-2xl bg-gradient-secondary text-white font-semibold text-lg shadow-medium hover:shadow-large transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
              <span className="flex items-center justify-center relative z-10">
                <span className="mr-4 text-2xl filter drop-shadow-sm">🎯</span>
                <span className="tracking-wide">Puntos de Venta</span>
              </span>
            </button>
          </div>

          {/* Footer mejorado */}
          <div className="mt-10 pt-8 border-t border-gray-200/50">
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse-custom"></div>
                <span className="text-sm font-medium text-gray-600">
                  Sistema Activo
                </span>
              </div>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded">
                v2024.1
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">
              Desarrollado con React + TypeScript + Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Dashboard con estado local
const DashboardPage: React.FC<{ onNavigate: (view: View) => void; puntosVenta: PuntoVenta[] }> = ({ onNavigate, puntosVenta }) => (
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
            🎯 Puntos de Venta ({puntosVenta.length})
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

      {/* Stats cards con datos dinámicos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Puntos Activos', value: puntosVenta.length.toString(), icon: '🏪', color: 'blue' },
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

// Modal simple de registro
const ModalRegistro: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<PuntoVenta, 'id' | 'fechaCreacion'>) => void;
}> = ({ isOpen, onClose, onSave }) => {
  const [paso, setPaso] = useState(1);
  const [datos, setDatos] = useState({
    nombreTienda: '',
    tipoTienda: '',
    modalidadVenta: 'contado' as 'contado' | 'consignacion',
    direccion: '',
    telefono: '',
    encargado: '',
  });

  if (!isOpen) return null;

  const handleGuardar = () => {
    if (datos.nombreTienda && datos.tipoTienda && datos.encargado) {
      onSave(datos);
      onClose();
      setPaso(1);
      setDatos({
        nombreTienda: '',
        tipoTienda: '',
        modalidadVenta: 'contado',
        direccion: '',
        telefono: '',
        encargado: '',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Nuevo Punto de Venta</h2>
              <p className="text-sm text-gray-600">Paso {paso} de 2</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {paso === 1 ? (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">📍 Ubicación</h3>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-green-800 font-medium">✅ Ubicación GPS detectada</p>
                  <p className="text-green-700 text-sm">Ciudad de México, CDMX, México</p>
                </div>
                <button
                  onClick={() => {
                    setDatos({ ...datos, direccion: 'Ciudad de México, CDMX, México' });
                    setPaso(2);
                  }}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                >
                  Confirmar ubicación →
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">📝 Datos básicos</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la tienda *</label>
                  <input
                    type="text"
                    value={datos.nombreTienda}
                    onChange={(e) => setDatos({ ...datos, nombreTienda: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Ej: Abarrotes San José"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de tienda *</label>
                  <select
                    value={datos.tipoTienda}
                    onChange={(e) => setDatos({ ...datos, tipoTienda: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Seleccionar</option>
                    <option value="Abarrotes">Abarrotes</option>
                    <option value="Farmacia">Farmacia</option>
                    <option value="Papelería">Papelería</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Modalidad</label>
                  <select
                    value={datos.modalidadVenta}
                    onChange={(e) => setDatos({ ...datos, modalidadVenta: e.target.value as 'contado' | 'consignacion' })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="contado">Contado</option>
                    <option value="consignacion">Consignación</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Encargado *</label>
                  <input
                    type="text"
                    value={datos.encargado}
                    onChange={(e) => setDatos({ ...datos, encargado: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Ej: Juan Pérez"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input
                    type="tel"
                    value={datos.telefono}
                    onChange={(e) => setDatos({ ...datos, telefono: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Ej: 55 1234 5678"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setPaso(1)}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300"
                  >
                    ← Anterior
                  </button>
                  <button
                    onClick={handleGuardar}
                    disabled={!datos.nombreTienda || !datos.tipoTienda || !datos.encargado}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Página de Puntos de Venta con estado local
const PuntosVentaPage: React.FC<{
  onNavigate: (view: View) => void;
  puntosVenta: PuntoVenta[];
  onAddPuntoVenta: (punto: Omit<PuntoVenta, 'id' | 'fechaCreacion'>) => void;
}> = ({ onNavigate, puntosVenta, onAddPuntoVenta }) => {
  const [modalOpen, setModalOpen] = useState(false);

  const metricas = {
    total: puntosVenta.length,
    activas: puntosVenta.length,
    contado: puntosVenta.filter(p => p.modalidadVenta === 'contado').length,
    consignacion: puntosVenta.filter(p => p.modalidadVenta === 'consignacion').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">🏪 Puntos de Venta</h1>
              <p className="text-gray-600 mt-1">Gestiona y registra los puntos de venta</p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border rounded-lg hover:bg-gray-50"
              >
                ← Dashboard
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 flex items-center space-x-2"
              >
                <span>+</span>
                <span>Nuevo punto de venta</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Tiendas', value: metricas.total.toString(), icon: '🏪', color: 'bg-blue-500' },
            { title: 'Activas', value: metricas.activas.toString(), icon: '✅', color: 'bg-green-500' },
            { title: 'Consignación', value: metricas.consignacion.toString(), icon: '🤝', color: 'bg-purple-500' },
            { title: 'Contado', value: metricas.contado.toString(), icon: '💵', color: 'bg-yellow-500' }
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

        {/* Lista o estado vacío */}
        {puntosVenta.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl text-gray-400">🏪</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No hay puntos de venta</h3>
              <p className="text-gray-600 mb-8">Comienza registrando tu primer punto de venta.</p>
              <button
                onClick={() => setModalOpen(true)}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 inline-flex items-center space-x-2"
              >
                <span>+</span>
                <span>Registrar primer punto de venta</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b">
              <h2 className="text-lg font-semibold">Puntos de Venta ({puntosVenta.length})</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {puntosVenta.map((punto) => (
                  <div key={punto.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{punto.nombreTienda}</h3>
                        <p className="text-sm text-gray-600">{punto.tipoTienda}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        punto.modalidadVenta === 'contado' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {punto.modalidadVenta}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{punto.direccion}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>📞 {punto.telefono || 'Sin teléfono'}</span>
                      <span className="mx-2">•</span>
                      <span>👤 {punto.encargado}</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-400">
                      Creado: {new Date(punto.fechaCreacion).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <ModalRegistro
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={onAddPuntoVenta}
      />
    </div>
  );
};

const AppMinimalWithState: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('demo');
  const [puntosVenta, setPuntosVenta] = useState<PuntoVenta[]>([]);

  const handleAddPuntoVenta = (nuevoPunto: Omit<PuntoVenta, 'id' | 'fechaCreacion'>) => {
    const punto: PuntoVenta = {
      ...nuevoPunto,
      id: `pv_${Date.now()}`,
      fechaCreacion: new Date().toISOString(),
    };
    setPuntosVenta(prev => [...prev, punto]);
  };

  if (currentView === 'dashboard') {
    return <DashboardPage onNavigate={setCurrentView} puntosVenta={puntosVenta} />;
  }

  if (currentView === 'puntos-venta') {
    return (
      <PuntosVentaPage
        onNavigate={setCurrentView}
        puntosVenta={puntosVenta}
        onAddPuntoVenta={handleAddPuntoVenta}
      />
    );
  }

  return <DemoPage onNavigate={setCurrentView} />;
};

export default AppMinimalWithState;