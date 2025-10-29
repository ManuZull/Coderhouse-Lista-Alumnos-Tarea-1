import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./featured/auth/login/login').then(m => m.Login) },
  { path: 'alumnos', loadComponent: () => import('./alumnos/alumnos-shell').then(m => m.AlumnosShell) },
  { path: '', pathMatch: 'full', redirectTo: 'login' }
];

