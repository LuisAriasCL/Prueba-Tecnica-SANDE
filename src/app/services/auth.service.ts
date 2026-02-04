import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, map } from 'rxjs';
import { BaseService } from './base.service';
import { LoginResponse, Sesion } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService extends BaseService {
  private readonly TOKEN_KEY = 'token';
  private readonly SESION_KEY = 'sesion';
  private isBrowser: boolean;

  constructor(
    http: HttpClient, 
    private router: Router,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    super(http);
    this.isBrowser = isPlatformBrowser(platformId);
  }

  login(usuario: string, clave: string): Observable<LoginResponse> {
    const url = `${this.apiUrl}/Login`;
    const body = { usuario, clave };
    return this.post<LoginResponse[]>(url, body).pipe(
      map(response => {
        if (response && response.length > 0) {
          const user = response[0];
          if (user.idUsuario === '0' || !user.idUsuario) {
            throw new Error('Credenciales inválidas');
          }
          return user;
        }
        throw new Error('Credenciales inválidas');
      }),
      tap(user => {
        const token = this.generarToken();
        const sesion: Sesion = {
          token: token,
          idUsuario: user.idUsuario,
          perfil: Number(user.perfil),
          nombre: user.nombre
        };
        this.guardarSesion(sesion);
      })
    );
  }

  private generarToken(): string {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let token = '';
    for (let i = 0; i < 32; i++) {
      token += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return token;
  }

  private guardarSesion(sesion: Sesion): void {
    if (this.isBrowser) {
      try {
        localStorage.setItem(this.TOKEN_KEY, sesion.token);
        localStorage.setItem(this.SESION_KEY, JSON.stringify(sesion));
      } catch (e) {
        console.warn('No se pudo acceder a localStorage');
      }
    }
  }

  getSesion(): Sesion | null {
    if (!this.isBrowser) return null;
    try {
      const sesionStr = localStorage.getItem(this.SESION_KEY);
      if (sesionStr) {
        return JSON.parse(sesionStr);
      }
    } catch (e) {
    }
    return null;
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;
    try {
      return localStorage.getItem(this.TOKEN_KEY);
    } catch (e) {
      console.warn('No se pudo acceder a localStorage');
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getPerfil(): number {
    const sesion = this.getSesion();
    if (sesion) {
      return Number(sesion.perfil);
    }
    return 0;
  }

  getIdUsuario(): string {
    const sesion = this.getSesion();
    return sesion ? sesion.idUsuario : '';
  }

  logout(): void {
    if (this.isBrowser) {
      try {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.SESION_KEY);
      } catch (e) {
        console.warn('No se pudo acceder a localStorage');
      }
    }
    this.router.navigate(['/login']);
  }
}
