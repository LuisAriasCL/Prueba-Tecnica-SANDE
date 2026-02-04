import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactosService } from '../../services/contactos.service';
import { AuthService } from '../../services/auth.service';
import { Contacto, ContactoUpdate } from '../../models/contacto.model';

@Component({
  selector: 'app-contacto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto-form.component.html',
  styleUrl: './contacto-form.component.css'
})
export class ContactoFormComponent implements OnInit {
  contactoForm: FormGroup;
  esEdicion: boolean = false;
  idContacto: string = '';
  loading: boolean = false;
  error: string = '';
  titulo: string = 'Nuevo Contacto';

  constructor(
    private fb: FormBuilder,
    private contactosService: ContactosService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.contactoForm = this.fb.group({
      rutContacto: [''],
      nombreContacto: ['', Validators.required],
      abreviacion: [''],
      telefono: [''],
      email: ['']
    });
  }

  ngOnInit(): void {
    this.idContacto = this.route.snapshot.params['id'];
    
    if (this.idContacto) {
      this.esEdicion = true;
      this.titulo = 'Editar Contacto';
      this.cargarContacto();
    } else {
      this.contactoForm.get('rutContacto')?.setValidators(Validators.required);
      this.contactoForm.get('rutContacto')?.updateValueAndValidity();
    }
  }

  cargarContacto(): void {
    const idUsuario = this.authService.getIdUsuario();
    this.loading = true;

    this.contactosService.obtenerContacto(idUsuario, this.idContacto).subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          const contacto = data[0];
          this.contactoForm.patchValue({
            rutContacto: contacto.rutContacto,
            nombreContacto: contacto.nombreContacto,
            abreviacion: contacto.abreviacion || '',
            telefono: contacto.telefono || '',
            email: contacto.email || ''
          });
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar el contacto';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.contactoForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = '';

    const idUsuario = this.authService.getIdUsuario();

    if (this.esEdicion) {
      const contactoUpdate: ContactoUpdate = {
        idUsuario: idUsuario,
        idContacto: this.idContacto,
        nombreContacto: this.contactoForm.value.nombreContacto,
        abreviacion: this.contactoForm.value.abreviacion || '',
        telefono: this.contactoForm.value.telefono || '',
        email: this.contactoForm.value.email || ''
      };
      this.contactosService.actualizarContacto(contactoUpdate).subscribe({
        next: () => {
          this.router.navigate(['/contactos']);
        },
        error: (err) => {
          this.error = 'Error al actualizar el contacto';
          this.loading = false;
        }
      });
    } else {
      const contacto: Contacto = {
        idUsuario: idUsuario,
        idContacto: '0',
        rutContacto: this.contactoForm.value.rutContacto,
        nombreContacto: this.contactoForm.value.nombreContacto,
        abreviacion: this.contactoForm.value.abreviacion || '',
        telefono: this.contactoForm.value.telefono || '',
        email: this.contactoForm.value.email || ''
      };
      this.contactosService.crearContacto(contacto).subscribe({
        next: () => {
          this.router.navigate(['/contactos']);
        },
        error: (err) => {
          this.error = 'Error al crear el contacto';
          this.loading = false;
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/contactos']);
  }
}
