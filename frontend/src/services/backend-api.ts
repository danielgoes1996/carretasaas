import type { AuthResponse, LoginCredentials, RegisterData, Cliente, Branding } from '../types';

// Configuración base de la API
const API_BASE_URL = 'http://localhost:3001/api';

class ApiService {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem('carreta-token');
  }

  // Establecer token de autenticación
  setToken(token: string) {
    this.token = token;
    localStorage.setItem('carreta-token', token);
  }

  // Limpiar token
  clearToken() {
    this.token = null;
    localStorage.removeItem('carreta-token');
  }

  // Método privado para hacer peticiones HTTP
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      // Manejar errores HTTP
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Verificar si la respuesta tiene el formato esperado
      if (data.ok === false) {
        throw new Error(data.error || 'Error en la respuesta del servidor');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Métodos de autenticación
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Métodos de branding
  async getBranding(): Promise<{ ok: boolean; data: Branding }> {
    return this.request<{ ok: boolean; data: Branding }>('/empresa/branding');
  }

  // Métodos de clientes
  async getClientes(params?: {
    page?: number;
    limit?: number;
    search?: string;
    activo?: boolean;
  }): Promise<{
    ok: boolean;
    data: {
      clientes: Cliente[];
      pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
      };
    };
  }> {
    const searchParams = new URLSearchParams();

    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.activo !== undefined) searchParams.append('activo', params.activo.toString());

    const queryString = searchParams.toString();
    const endpoint = `/clientes${queryString ? `?${queryString}` : ''}`;

    return this.request(endpoint);
  }

  async getCliente(id: string): Promise<{ ok: boolean; data: Cliente }> {
    return this.request<{ ok: boolean; data: Cliente }>(`/clientes/${id}`);
  }

  async createCliente(cliente: Omit<Cliente, 'id' | 'empresaId' | 'fechaAlta'>): Promise<{ ok: boolean; data: Cliente }> {
    return this.request<{ ok: boolean; data: Cliente }>('/clientes', {
      method: 'POST',
      body: JSON.stringify(cliente),
    });
  }

  async updateCliente(id: string, updates: Partial<Cliente>): Promise<{ ok: boolean; data: Cliente }> {
    return this.request<{ ok: boolean; data: Cliente }>(`/clientes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteCliente(id: string): Promise<{ ok: boolean; data: { message: string } }> {
    return this.request<{ ok: boolean; data: { message: string } }>(`/clientes/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck(): Promise<{ ok: boolean; message: string; timestamp: string }> {
    return this.request<{ ok: boolean; message: string; timestamp: string }>('/health');
  }
}

// Instancia singleton del servicio API
export const apiService = new ApiService();

// Hooks personalizados para usar con React Query u otros gestores de estado
export const apiUtils = {
  // Verificar si hay un token guardado
  hasToken: (): boolean => {
    return !!localStorage.getItem('carreta-token');
  },

  // Obtener datos del usuario desde el token (simple parsing)
  getUserFromToken: () => {
    const token = localStorage.getItem('carreta-token');
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        id: payload.id,
        empresaId: payload.empresaId,
        rol: payload.rol,
        exp: payload.exp
      };
    } catch (error) {
      console.error('Error parsing token:', error);
      return null;
    }
  },

  // Verificar si el token ha expirado
  isTokenExpired: (): boolean => {
    const userData = apiUtils.getUserFromToken();
    if (!userData) return true;

    return Date.now() >= userData.exp * 1000;
  },

  // Limpiar datos de sesión
  clearSession: () => {
    apiService.clearToken();
    localStorage.removeItem('carreta-branding');
    localStorage.removeItem('carreta-user');
    localStorage.removeItem('carreta-empresa');
  }
};