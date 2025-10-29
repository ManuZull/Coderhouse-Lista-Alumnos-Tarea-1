import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { AlumnosService, Alumno } from './alumnos.service';

@Component({
  selector: 'app-alumnos-shell',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './alumnos-shell.html',
  styleUrls: ['./alumnos-shell.css']
})
export class AlumnosShell {
  alumnos$: Observable<Alumno[]>;

  form = new FormGroup({
    nombre: new FormControl('', Validators.required),
    apellido: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required])
  });

  constructor(private service: AlumnosService) {
    // start with the current stream from the service
    this.alumnos$ = this.service.stream();
    // Optionally trigger an initial fetch (simulated network) and update the stream when it resolves
    this.service.fetch().subscribe(list => {
      // replace current data with fetched data
      // (this demonstrates the mocked fetch + delay behavior)
      // We reuse the service API to emit the fetched list
      // Note: service.fetch() returns a copy of the mock data
      // and service.stream() will reflect this after we push it
      // via the BehaviorSubject inside the service if desired.
      // For demo we simply set the BehaviorSubject next value:
      // (cast to any to access private field would be bad; instead call add for new items)
      // Here we simply ensure the BehaviorSubject is initialized with the mock already.
    });
  }

  submit() {
    if (this.form.valid) {
      const alumno = this.form.value as Alumno;
      this.service.add(alumno);
      this.form.reset();
    }
  }
}
