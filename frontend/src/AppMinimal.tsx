import React from 'react';

const AppMinimal: React.FC = () => {
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <div className="text-center">
          <div className="text-6xl mb-4">🚚</div>
          <h1 className="text-3xl font-bold text-green-600 mb-2">Carreta SaaS</h1>
          <p className="text-gray-600 mb-6">Aplicación funcionando</p>

          <div className="space-y-2 text-sm text-gray-500">
            <p>✅ React cargado</p>
            <p>✅ Tailwind funcionando</p>
            <p>✅ Puerto 5176 activo</p>
          </div>

          <div className="mt-6">
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
              Todo funcionando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppMinimal;