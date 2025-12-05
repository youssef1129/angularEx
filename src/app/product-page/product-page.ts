import { Component } from '@angular/core';
import { ProductCard } from '../components/product-card/product-card';
import { Reviews } from '../components/reviews/reviews';

@Component({
  selector: 'app-product-page',
  imports: [ProductCard, Reviews],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {}
