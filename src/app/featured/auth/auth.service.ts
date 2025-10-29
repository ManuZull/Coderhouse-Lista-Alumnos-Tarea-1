import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface User {
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authenticated$ = new BehaviorSubject<boolean>(false);
  private user$ = new BehaviorSubject<User | null>(null);

  isAuthenticated(): Observable<boolean> {
    return this.authenticated$.asObservable();
  }

  currentUser(): Observable<User | null> {
    return this.user$.asObservable();
  }

  // Mock login: accept any non-empty credentials and simulate a short delay
  login(email: string, password: string): Observable<boolean> {
    const success = !!email && !!password;
    return of(success).pipe(
      delay(400),
      tap((ok) => {
        if (ok) {
          this.user$.next({ email });
          this.authenticated$.next(true);
        }
      })
    );
  }

  logout() {
    this.user$.next(null);
    this.authenticated$.next(false);
  }
}
