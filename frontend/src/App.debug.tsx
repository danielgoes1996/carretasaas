import React, { useState } from 'react';

function App() {
  const [step, setStep] = useState('init');
  const [message, setMessage] = useState('Aplicación iniciada');

  const testLogin = async () => {
    setStep('testing');
    setMessage('Probando conexión...');

    try {
      const response = await fetch('http://localhost:3003/api/health');
      const data = await response.json();
      setMessage(`Backend responde: ${data.message}`);
      setStep('backend-ok');
    } catch (error) {
      setMessage(`Error: ${error.message}`);
      setStep('error');
    }
  };

  const testFullLogin = async () => {
    setStep('login-test');
    setMessage('Probando login completo...');

    try {
      const response = await fetch('http://localhost:3003/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@carretasaas.com',
          password: 'demo123456'
        })
      });

      const data = await response.json();

      if (data.ok) {
        setMessage(`Login exitoso! Token: ${data.data.token.substring(0, 20)}...`);
        setStep('login-success');
      } else {
        setMessage(`Login falló: ${data.error}`);
        setStep('login-failed');
      }
    } catch (error) {
      setMessage(`Error en login: ${error.message}`);
      setStep('login-error');
    }
  };

  return (
    <div style={{
      padding: '20px',
      fontFamily: 'Arial',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h1>🚛 Carreta SaaS - Debug</h1>

      <div style={{
        padding: '20px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <p><strong>Estado:</strong> {step}</p>
        <p><strong>Mensaje:</strong> {message}</p>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={testLogin}
          style={{
            padding: '10px 20px',
            backgroundColor: '#2E7D32',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Probar Backend
        </button>

        <button
          onClick={testFullLogin}
          style={{
            padding: '10px 20px',
            backgroundColor: '#1976D2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Probar Login
        </button>

        <button
          onClick={() => {
            setStep('init');
            setMessage('Aplicación reiniciada');
          }}
          style={{
            padding: '10px 20px',
            backgroundColor: '#666',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Información del entorno:</h3>
        <ul>
          <li>Frontend: http://localhost:3002</li>
          <li>Backend: http://localhost:3003</li>
          <li>Timestamp: {new Date().toISOString()}</li>
        </ul>
      </div>
    </div>
  );
}

export default App;