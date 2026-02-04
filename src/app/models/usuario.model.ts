export interface Usuario {
  idUsuario: string;
  nombre: string;
  perfil: number;
}

export interface LoginResponse {
  idUsuario: string;
  nombre: string;
  perfil: number;
}

export interface Sesion {
  token: string;
  idUsuario: string;
  perfil: number;
  nombre: string;
}
