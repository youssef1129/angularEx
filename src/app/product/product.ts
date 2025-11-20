import { Component, Inject } from '@angular/core';
import { ProductCard } from '../components/product-card/product-card';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatCard } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-product',
  imports: [CommonModule, MatDialogModule, ProductCard, MatCard, MatProgressSpinner],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
}
