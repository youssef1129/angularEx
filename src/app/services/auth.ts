import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, catchError, delay, Observable, of, tap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

export interface TokenResponse {
  access: string;
  refresh: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = '/api/auth/token/';

  private readonly _token$ = new BehaviorSubject<TokenResponse | null>(null);
  readonly token$ = this._token$.asObservable();

  // Reactive signal that automatically updates UI
  readonly isAuthenticated = signal<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this.loadTokenFromStorage();
  }

  login(username: string, password: string): Observable<TokenResponse> {
    if (username === 'admin@gmail.com' && password === 'Admin123') {
      const mockResponse: TokenResponse = {
        access: 'fake-jwt-token',
        refresh: 'fake-refresh-token',
      };

      return of(mockResponse).pipe(
        delay(500),
        tap((tokens) => {
          this._token$.next(tokens);
          localStorage.setItem('authTokens', JSON.stringify(tokens));
          this.isAuthenticated.set(true);
          this.router.navigate(['/products']);
        }),
      );
    } else {
      return throwError(() => new Error('Identifiants invalides')).pipe(delay(500));
    }
  }

  loadTokenFromStorage() {
    const saved = localStorage.getItem('authTokens');
    if (saved) {
      this._token$.next(JSON.parse(saved));
      this.isAuthenticated.set(true);
    } else {
      this.isAuthenticated.set(false);
    }
  }

  logout() {
    localStorage.removeItem('authTokens');
    this._token$.next(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/auth']);
  }

  get tokenValue(): TokenResponse | null {
    return this._token$.value;
  }
}
