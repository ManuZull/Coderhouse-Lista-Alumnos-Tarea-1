import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });

  loading = false;
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {
    // Si ya está autenticado, redirigir a la página principal
    this.auth.isAuthenticated().subscribe((isAuth: boolean) => {
      if (isAuth) {
        this.router.navigate(['/alumnos']);
      }
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = null;
    const { email, password } = this.form.value as { email: string; password: string };
    this.auth.login(email, password).subscribe({
      next: (ok: boolean) => {
        this.loading = false;
        if (ok) {
          this.router.navigate(['/alumnos']);
        } else {
          this.error = 'Credenciales inválidas';
        }
      },
      error: (err: any) => {
        this.loading = false;
        this.error = String(err || 'Error');
      }
    });
  }
}
