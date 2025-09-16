import React, { useState, useEffect } from 'react';
import { BrandingProvider, useBranding } from './context/BrandingContext';
import { Login, Clientes } from './pages';
import { apiService, apiUtils } from './services/api';
import { Branding, Usuario, Empresa } from './types';

// Componente principal de la aplicación
const AppContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<'login' | 'clientes'>('login');
  const { setBranding } = useBranding();

  // Verificar autenticación al cargar la app
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Verificar si hay token y no ha expirado
        if (apiUtils.hasToken() && !apiUtils.isTokenExpired()) {
          setIsAuthenticated(true);
          setCurrentPage('clientes');

          // Intentar cargar branding desde la API
          try {
            const brandingResponse = await apiService.getBranding();
            if (brandingResponse.ok && brandingResponse.data) {
              setBranding(brandingResponse.data);
            }
          } catch (error) {
            console.warn('No se pudo cargar el branding desde la API:', error);
            // Continuar con el branding por defecto
          }
        } else {
          // Token expirado o no existe
          apiUtils.clearSession();
          setIsAuthenticated(false);
          setCurrentPage('login');
        }
      } catch (error) {
        console.error('Error verificando autenticación:', error);
        setIsAuthenticated(false);
        setCurrentPage('login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [setBranding]);

  const handleLoginSuccess = async (authData: any) => {
    try {
      setIsAuthenticated(true);

      // Actualizar branding si viene en la respuesta
      if (authData.branding) {
        setBranding(authData.branding);
      } else {
        // Si no viene branding en el login, intentar cargarlo
        try {
          const brandingResponse = await apiService.getBranding();
          if (brandingResponse.ok && brandingResponse.data) {
            setBranding(brandingResponse.data);
          }
        } catch (error) {
          console.warn('No se pudo cargar el branding después del login:', error);
        }
      }

      setCurrentPage('clientes');
    } catch (error) {
      console.error('Error al procesar login exitoso:', error);
    }
  };

  // Navegación simple
  const navigate = (page: 'login' | 'clientes') => {
    setCurrentPage(page);
  };

  // Pantalla de carga
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando Carreta SaaS...</p>
        </div>
      </div>
    );
  }

  // Renderizar página actual
  const renderCurrentPage = () => {
    if (!isAuthenticated) {
      return <Login onLoginSuccess={handleLoginSuccess} />;
    }

    switch (currentPage) {
      case 'clientes':
        return <Clientes />;
      default:
        return <Clientes />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
};

// Componente App principal que provee el contexto de branding
const App: React.FC = () => {
  return (
    <BrandingProvider>
      <AppContent />
    </BrandingProvider>
  );
};

export default App;