import React, { useState, useRef } from 'react';
import { usePuntosVenta } from '../../../context/PuntosVentaContext';

export default function StepDatosBasicos() {
  const { state, actualizarDatosBasicos, guardarPuntoVenta } = usePuntosVenta();
  const { nuevoPuntoVenta, cargando } = state;

  const [errores, setErrores] = useState<Record<string, string>>({});
  const [vistaPrevia, setVistaPrevia] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tiposTienda = [
    { value: 'minisuper', label: '🏪 Minisuper' },
    { value: 'supermercado', label: '🏬 Supermercado' },
    { value: 'farmacia', label: '💊 Farmacia' },
    { value: 'cafeteria', label: '☕ Cafetería' },
    { value: 'restaurante', label: '🍽️ Restaurante' },
    { value: 'tienda_conveniencia', label: '🏢 Tienda de conveniencia' },
    { value: 'panaderia', label: '🥖 Panadería' },
    { value: 'carniceria', label: '🥩 Carnicería' },
    { value: 'fruteria', label: '🍎 Frutería' },
    { value: 'otro', label: '📦 Otro' },
  ];

  const modalidadesVenta = [
    {
      value: 'contado',
      label: 'Contado',
      descripcion: 'Pago inmediato por productos',
      icono: '💰',
      color: 'blue'
    },
    {
      value: 'consignacion',
      label: 'Consignación',
      descripcion: 'Productos entregados, pago posterior',
      icono: '📦',
      color: 'purple'
    },
  ];

  const handleInputChange = (campo: string, valor: string) => {
    actualizarDatosBasicos({ [campo]: valor });

    // Limpiar error del campo
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: '' }));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      setErrores(prev => ({ ...prev, fotoFachada: 'Solo se permiten archivos de imagen' }));
      return;
    }

    // Validar tamaño (5MB máximo)
    if (file.size > 5 * 1024 * 1024) {
      setErrores(prev => ({ ...prev, fotoFachada: 'La imagen debe ser menor a 5MB' }));
      return;
    }

    actualizarDatosBasicos({ fotoFachada: file });

    // Crear vista previa
    const reader = new FileReader();
    reader.onload = (e) => {
      setVistaPrevia(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Limpiar error
    if (errores.fotoFachada) {
      setErrores(prev => ({ ...prev, fotoFachada: '' }));
    }
  };

  const validarFormulario = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    // Campos obligatorios
    if (!nuevoPuntoVenta.tipoTienda) {
      nuevosErrores.tipoTienda = 'Selecciona el tipo de tienda';
    }

    if (!nuevoPuntoVenta.modalidadVenta) {
      nuevosErrores.modalidadVenta = 'Selecciona la modalidad de venta';
    }

    if (!nuevoPuntoVenta.nombreTienda?.trim()) {
      nuevosErrores.nombreTienda = 'Ingresa el nombre de la tienda';
    }

    if (!nuevoPuntoVenta.direccionCompleta?.trim()) {
      nuevosErrores.direccionCompleta = 'La dirección es requerida';
    }

    // Al menos un campo de contacto debe estar lleno
    const tieneContacto = nuevoPuntoVenta.telefono?.trim() || nuevoPuntoVenta.encargado?.trim();
    if (!tieneContacto) {
      nuevosErrores.contacto = 'Ingresa al menos un teléfono o nombre del encargado';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleGuardar = async () => {
    if (!validarFormulario()) {
      return;
    }

    await guardarPuntoVenta();
  };

  const camposCompletos = validarFormulario();

  return (
    <div className="p-6 max-h-[60vh] overflow-y-auto">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Información del punto de venta
        </h3>
        <p className="text-gray-600">
          Completa los datos básicos de la tienda
        </p>
      </div>

      <div className="space-y-6">
        {/* Tipo de tienda */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Tipo de tienda *
          </label>
          <div className="grid grid-cols-2 gap-3">
            {tiposTienda.map((tipo) => (
              <button
                key={tipo.value}
                type="button"
                onClick={() => handleInputChange('tipoTienda', tipo.value)}
                className={`
                  p-3 rounded-lg border-2 text-left transition-all duration-200 hover:shadow-md
                  ${nuevoPuntoVenta.tipoTienda === tipo.value
                    ? 'border-green-500 bg-green-50 text-green-900'
                    : 'border-gray-200 hover:border-green-300 bg-white'
                  }
                  ${errores.tipoTienda ? 'border-red-500' : ''}
                `}
              >
                <span className="text-sm font-medium">{tipo.label}</span>
              </button>
            ))}
          </div>
          {errores.tipoTienda && (
            <p className="text-red-600 text-sm mt-1">❌ {errores.tipoTienda}</p>
          )}
        </div>

        {/* Modalidad de venta */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Modalidad de venta *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {modalidadesVenta.map((modalidad) => {
              const isSelected = nuevoPuntoVenta.modalidadVenta === modalidad.value;
              const colorClasses = {
                blue: isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300',
                purple: isSelected ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300',
              };

              return (
                <button
                  key={modalidad.value}
                  type="button"
                  onClick={() => handleInputChange('modalidadVenta', modalidad.value)}
                  className={`
                    p-4 rounded-lg border-2 text-left transition-all duration-200 hover:shadow-md
                    ${colorClasses[modalidad.color]}
                    ${errores.modalidadVenta ? 'border-red-500' : ''}
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{modalidad.icono}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{modalidad.label}</p>
                      <p className="text-sm text-gray-600 mt-1">{modalidad.descripcion}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          {errores.modalidadVenta && (
            <p className="text-red-600 text-sm mt-1">❌ {errores.modalidadVenta}</p>
          )}
        </div>

        {/* Nombre de la tienda */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Nombre de la tienda *
          </label>
          <input
            type="text"
            value={nuevoPuntoVenta.nombreTienda || ''}
            onChange={(e) => handleInputChange('nombreTienda', e.target.value)}
            placeholder="Ej: Minisuper Doña María"
            className={`
              w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors
              ${errores.nombreTienda ? 'border-red-500' : 'border-gray-200'}
            `}
          />
          {errores.nombreTienda && (
            <p className="text-red-600 text-sm mt-1">❌ {errores.nombreTienda}</p>
          )}
        </div>

        {/* Dirección */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Dirección completa *
          </label>
          <textarea
            value={nuevoPuntoVenta.direccionCompleta || ''}
            onChange={(e) => handleInputChange('direccionCompleta', e.target.value)}
            placeholder="Dirección completa de la tienda..."
            rows={3}
            className={`
              w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors resize-none
              ${errores.direccionCompleta ? 'border-red-500' : 'border-gray-200'}
            `}
          />
          {errores.direccionCompleta && (
            <p className="text-red-600 text-sm mt-1">❌ {errores.direccionCompleta}</p>
          )}
        </div>

        {/* Campos de contacto */}
        <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
          <h4 className="font-semibold text-amber-900 mb-3 flex items-center">
            📞 Información de contacto *
            <span className="ml-2 text-xs bg-amber-200 text-amber-800 px-2 py-1 rounded">
              Al menos uno requerido
            </span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-amber-900 mb-2">
                Teléfono
              </label>
              <input
                type="tel"
                value={nuevoPuntoVenta.telefono || ''}
                onChange={(e) => handleInputChange('telefono', e.target.value)}
                placeholder="55-1234-5678"
                className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-amber-900 mb-2">
                Nombre del encargado
              </label>
              <input
                type="text"
                value={nuevoPuntoVenta.encargado || ''}
                onChange={(e) => handleInputChange('encargado', e.target.value)}
                placeholder="Juan Pérez"
                className="w-full px-3 py-2 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>
          {errores.contacto && (
            <p className="text-red-600 text-sm mt-2">❌ {errores.contacto}</p>
          )}
        </div>

        {/* Foto de fachada */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Foto de fachada (opcional)
          </label>
          <div className="space-y-4">
            {vistaPrevia ? (
              <div className="relative">
                <img
                  src={vistaPrevia}
                  alt="Vista previa"
                  className="w-full h-48 object-cover rounded-lg border-2 border-gray-200"
                />
                <button
                  onClick={() => {
                    setVistaPrevia(null);
                    actualizarDatosBasicos({ fotoFachada: null });
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                >
                  ×
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 hover:bg-green-50 transition-colors cursor-pointer"
              >
                <div className="text-4xl mb-2">📸</div>
                <p className="text-gray-600 font-medium">Subir foto de la fachada</p>
                <p className="text-sm text-gray-500 mt-1">PNG, JPG hasta 5MB</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {errores.fotoFachada && (
              <p className="text-red-600 text-sm">❌ {errores.fotoFachada}</p>
            )}
          </div>
        </div>
      </div>

      {/* Botón de guardar */}
      <div className="flex justify-end mt-8 pt-6 border-t border-gray-200">
        <button
          onClick={handleGuardar}
          disabled={cargando}
          className={`
            px-8 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2
            ${!camposCompletos || cargando
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 text-white'
            }
          `}
        >
          {cargando ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Guardando...</span>
            </>
          ) : (
            <>
              <span>✅</span>
              <span>{camposCompletos ? 'Registrar punto de venta' : 'Completar campos'}</span>
            </>
          )}
        </button>
      </div>

      {/* Información adicional */}
      {!camposCompletos && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">
            ⚠️ <strong>Campos pendientes:</strong> Completa todos los campos obligatorios para continuar.
          </p>
        </div>
      )}
    </div>
  );
}