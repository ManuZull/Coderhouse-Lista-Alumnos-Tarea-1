import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface User {
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authenticated$ = new BehaviorSubject<boolean>(false);
  private user$ = new BehaviorSubject<User | null>(null);

  constructor() {
    
    try {
      if (typeof window !== 'undefined' && 'localStorage' in window) {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          this.user$.next(JSON.parse(savedUser));
          this.authenticated$.next(true);
        }
      }
    } catch (e) {
     
    }
  }

  isAuthenticated(): Observable<boolean> {
    return this.authenticated$.asObservable();
  }

  currentUser(): Observable<User | null> {
    return this.user$.asObservable();
  }

  login(email: string, password: string): Observable<boolean> {
   
    const success = Boolean(email && password);
    
    return of(success).pipe(
      delay(800), 
      tap(ok => {
        if (ok) {
          const user = { email };
          try {
            if (typeof window !== 'undefined' && 'localStorage' in window) {
              localStorage.setItem('user', JSON.stringify(user));
            }
          } catch (e) {
            // ignore
          }
          this.user$.next(user);
          this.authenticated$.next(true);
        }
      })
    );
  }

  logout() {
    try {
      if (typeof window !== 'undefined' && 'localStorage' in window) {
        localStorage.removeItem('user');
      }
    } catch (e) {
     
    }
    this.user$.next(null);
    this.authenticated$.next(false);
  }
}