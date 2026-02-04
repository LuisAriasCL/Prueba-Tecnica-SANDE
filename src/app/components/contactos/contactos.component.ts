import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ContactosService } from '../../services/contactos.service';
import { AuthService } from '../../services/auth.service';
import { Contacto } from '../../models/contacto.model';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contactos.component.html',
  styleUrl: './contactos.component.css'
})
export class ContactosComponent implements OnInit {
  contactos: Contacto[] = [];
  perfil: number = 0;
  loading: boolean = true;
  error: string = '';

  constructor(
    private contactosService: ContactosService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.perfil = this.authService.getPerfil();
    this.cargarContactos();
  }

  cargarContactos(): void {
    const idUsuario = this.authService.getIdUsuario();
    this.loading = true;
    
    this.contactosService.listarContactos(idUsuario).subscribe({
      next: (data) => {
        this.contactos = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los contactos';
        this.loading = false;
      }
    });
  }

  nuevo(): void {
    this.router.navigate(['/contactos/nuevo']);
  }

  editar(idContacto: string): void {
    this.router.navigate(['/contactos', idContacto, 'editar']);
  }

  eliminar(idContacto: string): void {
    if (confirm('¿Está seguro de eliminar este contacto?')) {
      const idUsuario = this.authService.getIdUsuario();
      this.contactosService.eliminarContacto(idUsuario, idContacto).subscribe({
        next: () => {
          this.cargarContactos();
        },
        error: (err) => {
          this.error = 'Error al eliminar el contacto';
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
  }

  puedeCrear(): boolean {
    return this.perfil === 1 || this.perfil === 2;
  }

  puedeEditar(): boolean {
    return this.perfil === 1 || this.perfil === 2;
  }

  puedeEliminar(): boolean {
    return this.perfil === 1;
  }
}
