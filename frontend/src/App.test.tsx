import React from 'react';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#2E7D32' }}>🚛 Carreta SaaS</h1>
      <p>Frontend está funcionando correctamente!</p>
      <div style={{ marginTop: '20px' }}>
        <h2>Estado de la aplicación:</h2>
        <ul>
          <li>✅ React cargado</li>
          <li>✅ Vite funcionando</li>
          <li>✅ Puerto 3002 activo</li>
        </ul>
      </div>
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f8f0', border: '1px solid #2E7D32', borderRadius: '8px' }}>
        <strong>Backend API:</strong> http://localhost:3003/api/docs
      </div>
    </div>
  );
}

export default App;