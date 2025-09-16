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

// Página de inicio simple
const DemoPage: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-6">
    <div className="w-full max-w-lg">
      <div className="bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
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
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              v1.0.0 • Powered by React + Tailwind
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Dashboard con modal con validaciones
const Dashboard: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => {
  const [showModal, setShowModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    nombreTienda: '',
    tipoTienda: '',
    modalidadVenta: 'contado' as 'contado' | 'consignacion',
    direccion: '',
    telefono: '',
    encargado: ''
  });

  // Validaciones por campo
  const validateField = (field: string, value: string): string => {
    switch (field) {
      case 'direccion':
        if (!value.trim()) return 'La dirección es requerida';
        if (value.length < 10) return 'La dirección debe tener al menos 10 caracteres';
        return '';
      case 'nombreTienda':
        if (!value.trim()) return 'El nombre de la tienda es requerido';
        if (value.length < 3) return 'El nombre debe tener al menos 3 caracteres';
        return '';
      case 'tipoTienda':
        if (!value) return 'Debe seleccionar un tipo de tienda';
        return '';
      case 'telefono':
        if (!value.trim()) return 'El teléfono es requerido';
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        if (!phoneRegex.test(value)) return 'Formato de teléfono inválido';
        return '';
      case 'encargado':
        if (!value.trim()) return 'El nombre del encargado es requerido';
        if (value.length < 2) return 'El nombre debe tener al menos 2 caracteres';
        return '';
      default:
        return '';
    }
  };

  // Validar paso actual
  const validateCurrentStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      const direccionError = validateField('direccion', formData.direccion);
      if (direccionError) newErrors.direccion = direccionError;
    } else if (currentStep === 2) {
      const nombreError = validateField('nombreTienda', formData.nombreTienda);
      const tipoError = validateField('tipoTienda', formData.tipoTienda);
      if (nombreError) newErrors.nombreTienda = nombreError;
      if (tipoError) newErrors.tipoTienda = tipoError;
    } else if (currentStep === 3) {
      const telefonoError = validateField('telefono', formData.telefono);
      const encargadoError = validateField('encargado', formData.encargado);
      if (telefonoError) newErrors.telefono = telefonoError;
      if (encargadoError) newErrors.encargado = encargadoError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar cambio de campo
  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Limpiar error del campo si existe
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Avanzar al siguiente paso
  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Retroceder paso
  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
    setErrors({});
  };

  // Enviar formulario
  const handleSubmit = async () => {
    if (!validateCurrentStep()) return;

    setIsLoading(true);
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 2000));

      console.log('Punto de venta registrado:', formData);

      // Mostrar mensaje de éxito
      alert('¡Punto de venta registrado exitosamente!');

      // Reset form
      setShowModal(false);
      setCurrentStep(1);
      setFormData({
        nombreTienda: '',
        tipoTienda: '',
        modalidadVenta: 'contado',
        direccion: '',
        telefono: '',
        encargado: ''
      });
      setErrors({});
    } catch (error) {
      alert('Error al registrar el punto de venta. Intente nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <button
                onClick={() => onNavigate('demo')}
                className="mr-4 p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                ←
              </button>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard - Puntos de Venta</h1>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              + Registrar Nuevo Punto
            </button>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-green-100 text-green-600 text-2xl mr-4">🏪</div>
              <div>
                <p className="text-gray-500 text-sm">Total Puntos</p>
                <p className="text-3xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-600 text-2xl mr-4">📈</div>
              <div>
                <p className="text-gray-500 text-sm">Activos</p>
                <p className="text-3xl font-bold text-gray-900">10</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-orange-100 text-orange-600 text-2xl mr-4">💰</div>
              <div>
                <p className="text-gray-500 text-sm">Ventas Mes</p>
                <p className="text-3xl font-bold text-gray-900">$45,280</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de puntos de venta */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Puntos de Venta Registrados</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-green-600 text-xl">🏪</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Tienda Demo {item}</h3>
                      <p className="text-gray-500 text-sm">Abarrotes • Contado</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">$15,420</p>
                    <p className="text-gray-500 text-sm">Este mes</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowModal(false)}></div>
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg">
              {/* Header del modal */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Registrar Punto de Venta</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <div className="mt-4 flex space-x-2">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`flex-1 h-2 rounded-full ${
                        step <= currentStep ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Contenido del modal */}
              <div className="p-6">
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Paso 1: Ubicación</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dirección *
                      </label>
                      <input
                        type="text"
                        value={formData.direccion}
                        onChange={(e) => handleFieldChange('direccion', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                          errors.direccion ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Ingresa la dirección completa del punto de venta"
                      />
                      {errors.direccion && (
                        <p className="mt-1 text-sm text-red-600">{errors.direccion}</p>
                      )}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Paso 2: Información de la Tienda</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre de la Tienda *
                      </label>
                      <input
                        type="text"
                        value={formData.nombreTienda}
                        onChange={(e) => handleFieldChange('nombreTienda', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                          errors.nombreTienda ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Ejemplo: Tienda San Juan"
                      />
                      {errors.nombreTienda && (
                        <p className="mt-1 text-sm text-red-600">{errors.nombreTienda}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo de Tienda *
                      </label>
                      <select
                        value={formData.tipoTienda}
                        onChange={(e) => handleFieldChange('tipoTienda', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                          errors.tipoTienda ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Selecciona el tipo</option>
                        <option value="abarrotes">Abarrotes</option>
                        <option value="farmacia">Farmacia</option>
                        <option value="supermercado">Supermercado</option>
                        <option value="otro">Otro</option>
                      </select>
                      {errors.tipoTienda && (
                        <p className="mt-1 text-sm text-red-600">{errors.tipoTienda}</p>
                      )}
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Paso 3: Datos de Contacto</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        value={formData.telefono}
                        onChange={(e) => handleFieldChange('telefono', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                          errors.telefono ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Ejemplo: +52 55 1234 5678"
                      />
                      {errors.telefono && (
                        <p className="mt-1 text-sm text-red-600">{errors.telefono}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Encargado *
                      </label>
                      <input
                        type="text"
                        value={formData.encargado}
                        onChange={(e) => handleFieldChange('encargado', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                          errors.encargado ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Ejemplo: Juan Pérez"
                      />
                      {errors.encargado && (
                        <p className="mt-1 text-sm text-red-600">{errors.encargado}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Modalidad de Venta
                      </label>
                      <select
                        value={formData.modalidadVenta}
                        onChange={(e) => handleFieldChange('modalidadVenta', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="contado">Contado</option>
                        <option value="consignacion">Consignación</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer del modal */}
              <div className="p-6 border-t border-gray-100 flex justify-between">
                <button
                  onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : setShowModal(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {currentStep > 1 ? 'Anterior' : 'Cancelar'}
                </button>
                <button
                  onClick={() => currentStep < 3 ? setCurrentStep(currentStep + 1) : handleSubmit()}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  {currentStep < 3 ? 'Siguiente' : 'Registrar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// App principal
const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('demo');

  const renderView = () => {
    switch (currentView) {
      case 'demo':
        return <DemoPage onNavigate={setCurrentView} />;
      case 'dashboard':
      case 'puntos-venta':
        return <Dashboard onNavigate={setCurrentView} />;
      default:
        return <DemoPage onNavigate={setCurrentView} />;
    }
  };

  return renderView();
};

export default App;