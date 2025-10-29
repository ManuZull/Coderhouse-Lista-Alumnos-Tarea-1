import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Alumno {
  nombre: string;
  apellido: string;
  email: string;
}

const MOCK_ALUMNOS: Alumno[] = [
  { nombre: 'Juan', apellido: 'Pérez', email: 'juan.perez@example.com' },
  { nombre: 'María', apellido: 'González', email: 'maria.gonzalez@example.com' },
  { nombre: 'Lucía', apellido: 'Rodríguez', email: 'lucia.rodriguez@example.com' }
];

@Injectable({ providedIn: 'root' })
export class AlumnosService {
  // BehaviorSubject holds the current list and allows components to subscribe to updates
  private alumnos$ = new BehaviorSubject<Alumno[]>(MOCK_ALUMNOS.slice());

  constructor() {}

  // Return an observable stream of the alumnos (immediately with current value)
  stream(): Observable<Alumno[]> {
    return this.alumnos$.asObservable();
  }

  // Simulate a network fetch that returns mocked data after a small delay
  fetch(): Observable<Alumno[]> {
    return of(MOCK_ALUMNOS.slice()).pipe(delay(400));
  }

  // Add a new alumno and emit updated list
  add(alumno: Alumno) {
    const next = [...this.alumnos$.value, alumno];
    this.alumnos$.next(next);
  }
}
