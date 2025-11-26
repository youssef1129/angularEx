import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

const LS_KEY = 'user';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  profile = signal<any>(this.loadFromLocalStorage());

  constructor(private http: HttpClient) {}

  private loadFromLocalStorage() {
    return JSON.parse(localStorage.getItem(LS_KEY) || 'null');
  }

  private saveToLocalStorage(v: any) {
    localStorage.setItem(LS_KEY, JSON.stringify(v));
  }

  loadProfile() {
    return this.http.get('/api/me/').pipe(
      tap((user: any) => {
        this.profile.set(user);
        this.saveToLocalStorage(user);
      }),
    );
  }

  updateProfile(patch: any) {
    return this.http.patch('/api/me/', patch).pipe(
      tap((updated: any) => {
        this.profile.set(updated);
        this.saveToLocalStorage(updated);
      }),
    );
  }

  addOrderToProfile(order: any) {
    const updated = {
      ...this.profile(),
      orders: [...(this.profile()?.orders || []), order],
    };
    this.profile.set(updated);
    this.saveToLocalStorage(updated);
  }
}
