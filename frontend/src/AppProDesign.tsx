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

// Página de inicio con diseño profesional
const DemoPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 p-6 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%2310b981\" fill-opacity=\"0.03\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"30\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>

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

// Dashboard mejorado con mejor diseño
const DashboardPage: React.FC<{ onNavigate: (view: View) => void; puntosVenta: PuntoVenta[] }> = ({ onNavigate, puntosVenta }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
    {/* Header mejorado */}
    <header className="glass border-b border-white/20 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-medium">
              <span className="text-xl text-white">🚚</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Carreta SaaS</h1>
              <p className="text-sm text-gray-600 font-medium">Plataforma Logística</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('demo')}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white/50 border border-gray-200 rounded-xl hover:bg-white hover:shadow-soft transition-all duration-200"
          >
            ← Inicio
          </button>
        </div>
      </div>
    </header>

    {/* Navegación mejorada */}
    <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <nav className="flex space-x-1 py-6">
          <button className="px-6 py-3 text-sm font-semibold text-white bg-gradient-primary rounded-xl shadow-soft">
            <span className="flex items-center space-x-2">
              <span>📊</span>
              <span>Dashboard</span>
            </span>
          </button>
          <button
            onClick={() => onNavigate('puntos-venta')}
            className="px-6 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-xl transition-all duration-200"
          >
            <span className="flex items-center space-x-2">
              <span>🎯</span>
              <span>Puntos de Venta</span>
              {puntosVenta.length > 0 && (
                <span className="ml-2 px-2 py-1 text-xs font-bold text-white bg-green-500 rounded-full">
                  {puntosVenta.length}
                </span>
              )}
            </span>
          </button>
          <button className="px-6 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-white/60 rounded-xl transition-all duration-200">
            <span className="flex items-center space-x-2">
              <span>🏦</span>
              <span>Clientes</span>
              <span className="ml-2 text-xs text-gray-400">(Próximamente)</span>
            </span>
          </button>
        </nav>
      </div>
    </div>

    {/* Contenido mejorado */}
    <main className="max-w-7xl mx-auto py-10 px-6 lg:px-8 animate-fade-in">
      <div className="mb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
            <p className="mt-3 text-lg text-gray-600">Bienvenido al sistema de gestión logística</p>
            <div className="mt-2 flex items-center space-x-2 text-sm text-gray-500">
              <span>🕒</span>
              <span>Actualizado hace pocos minutos</span>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center space-x-3 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse-custom"></div>
                <span className="text-gray-600">Sistema operativo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats cards mejoradas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {[
          {
            title: 'Puntos Activos',
            value: puntosVenta.length.toString(),
            icon: '🏪',
            trend: '+12%',
            bgGradient: 'from-blue-500 to-blue-600'
          },
          {
            title: 'Entregas Hoy',
            value: '23',
            icon: '📦',
            trend: '+8%',
            bgGradient: 'from-green-500 to-emerald-600'
          },
          {
            title: 'Rutas Activas',
            value: '8',
            icon: '🚛',
            trend: '+5%',
            bgGradient: 'from-purple-500 to-violet-600'
          },
          {
            title: 'Ingresos',
            value: '$12,450',
            icon: '💰',
            trend: '+15%',
            bgGradient: 'from-yellow-500 to-orange-500'
          }
        ].map((stat, index) => (
          <div key={index} className="card-modern card-interactive group">
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${stat.bgGradient} flex items-center justify-center shadow-medium group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl text-white filter drop-shadow-sm">{stat.icon}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Comparado con el mes anterior
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA mejorado para Puntos de Venta */}
      <div className="card-modern bg-gradient-to-r from-green-500 to-blue-600 border-0">
        <div className="px-8 py-12 sm:px-12 sm:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto bg-white/20 rounded-3xl flex items-center justify-center text-4xl">
                🎯
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Gestión de Puntos de Venta
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Registra y administra tus puntos de venta con nuestro flujo optimizado
            </p>
            <button
              onClick={() => onNavigate('puntos-venta')}
              className="bg-white text-green-600 font-bold py-4 px-8 rounded-2xl shadow-large hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center space-x-2">
                <span>Acceder a Puntos de Venta</span>
                <span>→</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
);

// Modal mejorado con mejor diseño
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
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative glass rounded-3xl shadow-large w-full max-w-lg animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-white/20">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Nuevo Punto de Venta</h2>
              <p className="text-sm text-gray-600 mt-1">Paso {paso} de 2 - Completando registro</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress indicator */}
          <div className="px-8 py-4">
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${paso >= 1 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                {paso > 1 ? '✓' : '1'}
              </div>
              <div className={`flex-1 h-2 rounded-full transition-all ${paso > 1 ? 'bg-green-500' : 'bg-gray-200'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${paso >= 2 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                2
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {paso === 1 ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                    <span className="text-2xl">📍</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Ubicación del Punto de Venta</h3>
                </div>

                <div className="card-modern p-6 bg-green-50 border-green-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">GPS</span>
                    </div>
                    <div>
                      <p className="font-semibold text-green-900">✅ Ubicación GPS detectada</p>
                      <p className="text-green-700 text-sm">Ciudad de México, CDMX, México</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setDatos({ ...datos, direccion: 'Ciudad de México, CDMX, México' });
                    setPaso(2);
                  }}
                  className="w-full bg-gradient-primary text-white py-4 rounded-2xl font-semibold hover:shadow-medium transition-all duration-200"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>Confirmar ubicación</span>
                    <span>→</span>
                  </span>
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                    <span className="text-2xl">📝</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Datos del Establecimiento</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre de la tienda *</label>
                    <input
                      type="text"
                      value={datos.nombreTienda}
                      onChange={(e) => setDatos({ ...datos, nombreTienda: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus-ring"
                      placeholder="Ej: Abarrotes San José"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo de tienda *</label>
                    <select
                      value={datos.tipoTienda}
                      onChange={(e) => setDatos({ ...datos, tipoTienda: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus-ring"
                    >
                      <option value="">Seleccionar</option>
                      <option value="Abarrotes">Abarrotes</option>
                      <option value="Farmacia">Farmacia</option>
                      <option value="Papelería">Papelería</option>
                      <option value="Otros">Otros</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Modalidad</label>
                    <select
                      value={datos.modalidadVenta}
                      onChange={(e) => setDatos({ ...datos, modalidadVenta: e.target.value as 'contado' | 'consignacion' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus-ring"
                    >
                      <option value="contado">Contado</option>
                      <option value="consignacion">Consignación</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Encargado *</label>
                    <input
                      type="text"
                      value={datos.encargado}
                      onChange={(e) => setDatos({ ...datos, encargado: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus-ring"
                      placeholder="Ej: Juan Pérez"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
                    <input
                      type="tel"
                      value={datos.telefono}
                      onChange={(e) => setDatos({ ...datos, telefono: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus-ring"
                      placeholder="Ej: 55 1234 5678"
                    />
                  </div>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={() => setPaso(1)}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                  >
                    ← Anterior
                  </button>
                  <button
                    onClick={handleGuardar}
                    disabled={!datos.nombreTienda || !datos.tipoTienda || !datos.encargado}
                    className="flex-1 bg-gradient-primary text-white py-3 rounded-xl font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:shadow-medium transition-all duration-200"
                  >
                    Guardar Punto de Venta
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

// Página de Puntos de Venta mejorada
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">🏪 Puntos de Venta</h1>
              <p className="text-gray-600 mt-2 text-lg">Gestiona y registra los puntos de venta</p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white/50 border border-gray-200 rounded-xl hover:bg-white hover:shadow-soft transition-all duration-200"
              >
                ← Dashboard
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="bg-gradient-primary text-white px-8 py-3 rounded-xl font-semibold hover:shadow-medium transition-all duration-200 flex items-center space-x-2"
              >
                <span className="text-lg">+</span>
                <span>Nuevo punto de venta</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 animate-fade-in">
        {/* Métricas mejoradas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {[
            { title: 'Total Tiendas', value: metricas.total.toString(), icon: '🏪', bgGradient: 'from-blue-500 to-blue-600' },
            { title: 'Activas', value: metricas.activas.toString(), icon: '✅', bgGradient: 'from-green-500 to-emerald-600' },
            { title: 'Consignación', value: metricas.consignacion.toString(), icon: '🤝', bgGradient: 'from-purple-500 to-violet-600' },
            { title: 'Contado', value: metricas.contado.toString(), icon: '💵', bgGradient: 'from-yellow-500 to-orange-500' }
          ].map((metric, index) => (
            <div key={index} className="card-modern p-8">
              <div className="flex items-center justify-between">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${metric.bgGradient} flex items-center justify-center shadow-medium`}>
                  <span className="text-2xl text-white filter drop-shadow-sm">{metric.icon}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{metric.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{metric.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lista o estado vacío */}
        {puntosVenta.length === 0 ? (
          <div className="text-center py-20">
            <div className="max-w-lg mx-auto">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mb-8">
                <span className="text-6xl text-gray-400">🏪</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No hay puntos de venta</h3>
              <p className="text-gray-600 mb-10 text-lg">
                Comienza registrando tu primer punto de venta para empezar a gestionar tu territorio.
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="bg-gradient-primary text-white px-10 py-4 rounded-2xl font-semibold hover:shadow-medium transition-all duration-200 inline-flex items-center space-x-3 text-lg"
              >
                <span className="text-xl">+</span>
                <span>Registrar primer punto de venta</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="card-modern">
            <div className="px-8 py-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">
                Puntos de Venta Registrados ({puntosVenta.length})
              </h2>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {puntosVenta.map((punto) => (
                  <div key={punto.id} className="card-modern card-interactive p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{punto.nombreTienda}</h3>
                        <p className="text-sm text-gray-600 font-medium">{punto.tipoTienda}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        punto.modalidadVenta === 'contado' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {punto.modalidadVenta}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-4 flex items-center">
                      <span className="mr-2">📍</span>
                      {punto.direccion}
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <span className="mr-2">📞</span>
                        <span>{punto.telefono || 'Sin teléfono'}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">👤</span>
                        <span>{punto.encargado}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-400">
                        Creado: {new Date(punto.fechaCreacion).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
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

// Componente principal
const AppProDesign: React.FC = () => {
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

export default AppProDesign;