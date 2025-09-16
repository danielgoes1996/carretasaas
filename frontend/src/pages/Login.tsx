import React, { useState } from 'react';
import { Input, Button, Card, CardHeader, CardContent } from '../components/ui';
import { useBranding } from '../context/BrandingContext';
import { apiService } from '../services/backend-api';
import type { LoginCredentials } from '../types';

export interface LoginProps {
  onLoginSuccess: (authData: any) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const { branding } = useBranding();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario empiece a escribir
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await apiService.login(credentials);

      if (response.ok && response.data) {
        // Guardar token
        apiService.setToken(response.data.token);

        // Guardar datos del usuario y empresa
        localStorage.setItem('carreta-user', JSON.stringify(response.data.usuario));
        localStorage.setItem('carreta-empresa', JSON.stringify(response.data.empresa));

        // Llamar callback de éxito
        onLoginSuccess(response.data);
      } else {
        setError('Credenciales inválidas');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al iniciar sesión';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = credentials.email && credentials.password;

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: branding.background }}>
      <div className="max-w-md w-full space-y-8">
        {/* Logo y título */}
        <div className="text-center">
          {branding.logoUrl ? (
            <img
              className="mx-auto h-16 w-auto"
              src={branding.logoUrl}
              alt="Logo"
            />
          ) : (
            <div className="mx-auto h-16 flex items-center justify-center">
              <h1
                className="text-3xl font-bold"
                style={{ color: branding.primary, fontFamily: branding.font }}
              >
                Carreta SaaS
              </h1>
            </div>
          )}
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Iniciar Sesión
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Accede a tu panel de control
          </p>
        </div>

        {/* Formulario */}
        <Card className="mt-8 shadow-xl">
          <CardContent className="py-8 px-6">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="rounded-md bg-red-50 p-4">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">
                        Error de autenticación
                      </h3>
                      <div className="mt-2 text-sm text-red-700">
                        {error}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <Input
                  label="Correo electrónico"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={credentials.email}
                  onChange={handleInputChange}
                  placeholder="tu@email.com"
                  disabled={loading}
                  icon={
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  }
                />

                <Input
                  label="Contraseña"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={credentials.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  disabled={loading}
                  icon={
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  }
                />
              </div>

              <div>
                <Button
                  type="submit"
                  fullWidth
                  loading={loading}
                  disabled={!isFormValid || loading}
                  size="lg"
                >
                  {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                </Button>
              </div>

              {/* Links adicionales */}
              <div className="text-center space-y-2">
                <a
                  href="#"
                  className="text-sm hover:underline"
                  style={{ color: branding.primary }}
                >
                  ¿Olvidaste tu contraseña?
                </a>

                <div className="text-sm text-gray-500">
                  ¿No tienes cuenta?{' '}
                  <a
                    href="#"
                    className="font-medium hover:underline"
                    style={{ color: branding.primary }}
                  >
                    Contacta con nosotros
                  </a>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Demo credentials */}
        <div className="text-center">
          <details className="text-sm text-gray-500">
            <summary className="cursor-pointer hover:text-gray-700">
              Credenciales de demo
            </summary>
            <div className="mt-2 text-xs space-y-1">
              <p><strong>Email:</strong> admin@branding.com</p>
              <p><strong>Password:</strong> password123</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
};