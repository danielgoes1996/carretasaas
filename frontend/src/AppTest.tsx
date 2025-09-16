import React from 'react';

const AppTest: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-green-600 mb-4">🚚 Carreta SaaS</h1>
        <p className="text-gray-600 mb-4">Aplicación funcionando correctamente</p>
        <div className="text-sm text-gray-500">
          <p>✅ React cargado</p>
          <p>✅ Tailwind CSS funcionando</p>
          <p>✅ Servidor corriendo en puerto 5176</p>
        </div>
      </div>
    </div>
  );
};

export default AppTest;