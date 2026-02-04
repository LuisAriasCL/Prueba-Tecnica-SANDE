import { Routes } from '@angular/router';
import { authGuard, perfilGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { 
    path: 'contactos', 
    loadComponent: () => import('./components/contactos/contactos.component').then(m => m.ContactosComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'contactos/nuevo', 
    loadComponent: () => import('./components/contacto-form/contacto-form.component').then(m => m.ContactoFormComponent),
    canActivate: [authGuard, perfilGuard]
  },
  { 
    path: 'contactos/:id/editar', 
    loadComponent: () => import('./components/contacto-form/contacto-form.component').then(m => m.ContactoFormComponent),
    canActivate: [authGuard, perfilGuard]
  },
  { path: '**', redirectTo: '/login' }
];
