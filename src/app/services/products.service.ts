import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';
import { IProducts, ProductRating } from '../types/globalTypes';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly ProductsApiUrl = '/api/products/';
  private readonly ProductApiUrl = '/api/products/';

  private readonly _products$ = new BehaviorSubject<IProducts | null>(null);
  readonly products$ = this._products$.asObservable();

  page = 1;
  pageSize = 10;
  minRating = 0;
  ordering = '';

  constructor(private http: HttpClient) {}

  loadProducts(): Observable<IProducts> {
    const params = new HttpParams({
      fromObject: {
        page: this.page,
        page_size: this.pageSize,
        min_rating: this.minRating,
        ordering: this.ordering,
      } as any,
    });

    return this.http.get<IProducts>(this.ProductsApiUrl, { params }).pipe(
      tap((data) => {
        this._products$.next(data);
      }),
      catchError((err) => {
        console.error('Failed to load products', err);
        return throwError(() => new Error(`${err.status} ${err.statusText}`));
      }),
    );
  }

  getProductRating(id: number): Observable<ProductRating> {
    return this.http.get<ProductRating>(`${this.ProductApiUrl}${id}/rating/`);
  }
}
