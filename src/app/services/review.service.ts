import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Review } from '../../mocks/data';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private readonly ApiUrl = '/api/products/';
  private readonly _reviews$ = new BehaviorSubject<Review[]>([]);
  readonly reviews$ = this._reviews$.asObservable();

  constructor(private http: HttpClient) {}

  loadReviews(productId: number): void {
    this.http
      .get<any>(`${this.ApiUrl}${productId}/reviews/`)
      .pipe(
        tap((data) => this._reviews$.next(data.results)),
        catchError((err) => {
          this._reviews$.next([]);
          return throwError(() => new Error(`${err.status} ${err.statusText}`));
        }),
      )
      .subscribe();
  }

  addReview(productId: number, review: { rating: number; comment: string }): Observable<Review> {
    return this.http.post<Review>(`${this.ApiUrl}${productId}/reviews/`, review).pipe(
      tap(() => this.loadReviews(productId)),
      catchError((err) => {
        return throwError(() => new Error(`${err.status} ${err.statusText}`));
      }),
    );
  }
}
