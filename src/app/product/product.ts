import { Component, inject } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { ProductRating } from '../types/globalTypes';
import { ActivatedRoute } from '@angular/router';
import { map, Observable, switchMap } from 'rxjs';
import { MatCard } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AsyncPipe } from '@angular/common';
import { ProductCard } from '../components/product-card/product-card';

@Component({
  selector: 'app-product',
  imports: [MatCard, MatProgressSpinner, AsyncPipe, ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);

  readonly rating$: Observable<ProductRating> = this.route.paramMap.pipe(
    switchMap((params) => {
      const id = Number(params.get('id'));
      return this.productsService.getProductRating(id);
    }),
  );

  readonly params$: Observable<{ name: string; price: number; created_at: string; id: number }> =
    this.route.queryParamMap.pipe(
      map((params) => ({
        name: params.get('name') || '',
        price: Number(params.get('price')) || 0,
        created_at: params.get('created_at') || '',
        id: Number(params.get('id')) || 0,
      })),
    );
}
