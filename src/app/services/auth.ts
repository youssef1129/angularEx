import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';

export interface TokenResponse {
  access: string;
  refresh: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = '/api/auth/token/';

  private readonly _token$ = new BehaviorSubject<TokenResponse | null>(null);
  readonly token$ = this._token$.asObservable();
  private router = inject(Router);

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<TokenResponse> {
    return this.http.post<TokenResponse>(this.apiUrl, { username, password }).pipe(
      tap((tokens) => {
        this._token$.next(tokens);
        localStorage.setItem('authTokens', JSON.stringify(tokens));
        this.router.navigate(['/app']);
      }),
      catchError((err) => {
        console.error('Login error', err);
        return throwError(() => new Error('Login failed'));
      }),
    );
  }

  loadTokenFromStorage() {
    const saved = localStorage.getItem('authTokens');
    if (saved) this._token$.next(JSON.parse(saved));
  }

  logout() {
    localStorage.removeItem('authTokens');
    this._token$.next(null);
    this.router.navigate(['/auth']);
  }

  get tokenValue(): TokenResponse | null {
    return this._token$.value;
  }

  get isAuthenticated(): boolean {
    const saved = localStorage.getItem('authTokens');
    return !!saved;
  }
}
