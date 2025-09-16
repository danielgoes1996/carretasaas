export interface Branding {
  logoUrl?: string;
  primary: string;
  secondary: string;
  neutral: string;
  background: string;
  font: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'ADMIN' | 'OPERADOR';
}

export interface Empresa {
  id: string;
  nombre: string;
  email: string;
}

export interface Cliente {
  id: string;
  nombre: string;
  direccion: string;
  telefono?: string;
  tipo?: string;
  lat?: number;
  lng?: number;
  activo: boolean;
  empresaId: string;
  fechaAlta: string;
}

export interface AuthResponse {
  ok: boolean;
  data: {
    token: string;
    usuario: Usuario;
    empresa: Empresa;
    branding?: Branding;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  empresa: {
    nombre: string;
    email: string;
    rfc?: string;
    direccion?: string;
  };
  usuario: {
    nombre: string;
    email: string;
    password: string;
  };
}