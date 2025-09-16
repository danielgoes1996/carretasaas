import React, { useState, useEffect } from 'react';

// Tipos simples
interface Cliente {
  id: string;
  nombre: string;
  telefono: string;
  direccion: string;
  tipo: string;
  activo: boolean;
}

interface AuthData {
  token: string;
  usuario: {
    id: string;
    nombre: string;
    email: string;
    rol: string;
  };
  empresa: {
    id: string;
    nombre: string;
  };
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<'login' | 'dashboard'>('login');
  const [authData, setAuthData] = useState<AuthData | null>(null);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(false);

  // API Base URL desde variables de entorno
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3003/api';

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    try {
      console.log('Iniciando login...');
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      console.log('Respuesta recibida:', response.status);
      const data = await response.json();
      console.log('Datos de respuesta:', data);

      if (data.ok) {
        console.log('Login exitoso');
        setAuthData(data.data);
        setIsAuthenticated(true);
        setCurrentView('dashboard');
        localStorage.setItem('token', data.data.token);
        console.log('Login completado - NO cargando clientes automáticamente');
        // await loadClientes(data.data.token); // Comentado temporalmente
      } else {
        console.error('Error en login:', data.error);
        alert('Error: ' + data.error);
      }
    } catch (error) {
      console.error('Error de conexión en login:', error);
      alert('Error de conexión');
    } finally {
      console.log('Finalizando login, setting loading to false');
      setLoading(false);
    }
  };

  const loadClientes = async (token?: string) => {
    console.log('=== INICIO loadClientes ===');
    console.log('loadClientes llamado con token:', token ? 'presente' : 'no presente');
    console.log('localStorage token:', localStorage.getItem('token') ? 'presente' : 'no presente');

    const authToken = token || localStorage.getItem('token');
    if (!authToken) {
      console.log('No hay token disponible');
      return;
    }

    try {
      console.log('Haciendo fetch a clientes...');
      console.log('URL:', `${API_URL}/clientes`);

      const response = await fetch(`${API_URL}/clientes`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      console.log('Respuesta de clientes:', response.status);

      if (!response.ok) {
        console.error('Error HTTP:', response.status, response.statusText);
        return;
      }

      const data = await response.json();
      console.log('Datos de clientes recibidos:', data);

      if (data.ok) {
        // La API devuelve { data: { clientes: [...], pagination: {...} } }
        const clientesArray = data.data?.clientes || data.data || [];
        console.log('Estableciendo clientes - cantidad:', clientesArray.length);
        console.log('Clientes a establecer:', clientesArray);
        setClientes(clientesArray);
        console.log('Clientes establecidos exitosamente');
      } else {
        console.error('Error en respuesta de clientes:', data.error || 'Respuesta inválida');
        setClientes([]); // Establecer array vacío en caso de error
      }
    } catch (error: any) {
      console.error('=== ERROR CRÍTICO en loadClientes ===');
      console.error('Error:', error);
      console.error('Stack:', error?.stack);
      alert(`Error cargando clientes: ${error?.message || error}`);
      setClientes([]); // Establecer array vacío en caso de error crítico
    }

    console.log('=== FIN loadClientes ===');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('login');
    setAuthData(null);
    setClientes([]);
    localStorage.removeItem('token');
  };

  // Verificar token al cargar - COMENTADO TEMPORALMENTE
  /*
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      console.log('Token encontrado en localStorage, auto-login');
      setIsAuthenticated(true);
      setCurrentView('dashboard');
      // Cargar clientes después de un pequeño delay para evitar conflictos
      setTimeout(() => {
        loadClientes(token);
      }, 100);
    }
  }, []);
  */

  // Componente Login
  const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #2E7D32 0%, #43A047 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '400px',
          margin: '0 1rem'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>🚛</h1>
            <h2 style={{ margin: '0 0 0.5rem 0', color: '#2E7D32' }}>Carreta SaaS</h2>
            <p style={{ margin: '0', color: '#666' }}>Accede a tu dashboard</p>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            if (email && password) handleLogin(email, password);
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: '#2E7D32',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', fontWeight: '500' }}>Demo:</p>
            <p style={{ margin: '0', fontSize: '0.75rem', color: '#666' }}>
              Primero registra una empresa en: <br/>
              <a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer" style={{color: '#2E7D32'}}>
                {API_URL}/docs
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Componente Dashboard
  const Dashboard = () => (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Header */}
      <header style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '1rem 2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <h1 style={{ margin: '0', fontSize: '1.5rem', color: '#2E7D32' }}>
              🚛 Carreta SaaS
            </h1>
            {authData && (
              <span style={{ color: '#666', fontSize: '0.875rem' }}>
                {authData.empresa.nombre}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {authData && (
              <span style={{ fontSize: '0.875rem' }}>
                👋 {authData.usuario.nombre}
              </span>
            )}
            <button
              onClick={() => loadClientes()}
              style={{
                padding: '0.5rem 1rem',
                background: '#2E7D32',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                marginRight: '0.5rem'
              }}
            >
              Cargar Clientes
            </button>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1rem',
                background: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{ padding: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ margin: '0 0 1rem 0' }}>Clientes</h2>

          <div style={{
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            {!Array.isArray(clientes) || clientes.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center' }}>
                <p style={{ margin: '0 0 1rem 0', color: '#666' }}>
                  No hay clientes registrados
                </p>
                <p style={{ margin: '0', fontSize: '0.875rem', color: '#999' }}>
                  Crea clientes usando la API en:{' '}
                  <a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer" style={{color: '#2E7D32'}}>
                    {API_URL}/docs
                  </a>
                </p>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#2E7D32', color: 'white' }}>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Nombre</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Tipo</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Teléfono</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Dirección</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(clientes) && clientes.map((cliente, index) => (
                    <tr key={cliente.id} style={{
                      borderBottom: '1px solid #eee',
                      background: index % 2 === 0 ? 'white' : '#f8f9fa'
                    }}>
                      <td style={{ padding: '1rem' }}>{cliente.nombre}</td>
                      <td style={{ padding: '1rem' }}>{cliente.tipo || 'N/A'}</td>
                      <td style={{ padding: '1rem' }}>{cliente.telefono || 'N/A'}</td>
                      <td style={{ padding: '1rem' }}>{cliente.direccion}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{
                          padding: '0.25rem 0.5rem',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          background: cliente.activo ? '#d4edda' : '#f8d7da',
                          color: cliente.activo ? '#155724' : '#721c24'
                        }}>
                          {cliente.activo ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                    </tr>
                  )) || []}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );

  // Renderizado seguro
  if (currentView === 'login') {
    return <LoginForm />;
  }

  if (currentView === 'dashboard' && isAuthenticated) {
    return <Dashboard />;
  }

  // Estado de carga o error
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>Cargando...</p>
    </div>
  );
}

export default App;