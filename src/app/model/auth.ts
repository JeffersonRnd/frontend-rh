export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  correo: string;
  rol: string;
  nombre: string;
  apellido: string;
  dni: string;
  telefono?: string;
  direccion?: string;
}