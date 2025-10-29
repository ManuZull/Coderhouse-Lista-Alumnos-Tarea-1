import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../featured/auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, MatButtonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  nombre: string = '';
  apellido: string = '';
  email: string = '';
  @Output() alumnoAgregado = new EventEmitter<{nombre: string, apellido: string, email: string}>();

  userEmail: string | null = null;

  constructor(private auth: AuthService, private router: Router) {
    this.auth.currentUser().subscribe(u => {
      this.userEmail = u?.email ?? null;
      if (!u && !this.router.url.includes('/login')) {
        this.router.navigate(['/login']);
      }
    });
  }

  agregarAlumno() {
    if (this.nombre && this.apellido && this.email) {
      this.alumnoAgregado.emit({nombre: this.nombre, apellido: this.apellido, email: this.email});
      this.nombre = '';
      this.apellido = '';
      this.email = '';
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
