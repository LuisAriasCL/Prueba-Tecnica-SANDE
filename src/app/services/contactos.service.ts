import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseService } from './base.service';
import { Contacto, ContactoUpdate } from '../models/contacto.model';

@Injectable({
  providedIn: 'root'
})
export class ContactosService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  listarContactos(idUsuario: string): Observable<Contacto[]> {
    const url = `${this.apiUrl}/ListarContactos/${idUsuario}`;
    return this.get<Contacto[]>(url);
  }

  obtenerContacto(idUsuario: string, idContacto: string): Observable<Contacto[]> {
    const url = `${this.apiUrl}/ListaContacto/${idUsuario}/${idContacto}`;
    return this.get<Contacto[]>(url);
  }

  crearContacto(contacto: Contacto): Observable<any> {
    const url = `${this.apiUrl}/CreaContacto`;
    return this.post<any>(url, contacto);
  }

  actualizarContacto(contacto: ContactoUpdate): Observable<any> {
    const url = `${this.apiUrl}/UpdateContacto`;
    return this.post<any>(url, contacto);
  }

  eliminarContacto(idUsuario: string, idContacto: string): Observable<any> {
    const url = `${this.apiUrl}/DeleteContacto`;
    const body = { idUsuario, idContacto };
    return this.post<any>(url, body);
  }
}
