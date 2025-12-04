import { Component, Input, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { IProducts } from '../../types/globalTypes';
import { MatDialog } from '@angular/material/dialog';
import { Product } from '../../product/product';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-list',
  imports: [
    CurrencyPipe,
    DatePipe,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    CommonModule,
    RouterLink,
  ],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  @Input({ required: true }) products!: IProducts;
  @Input() ordering!: string;
  @Output() orderingChange = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<any>();

  private dialog = inject(MatDialog);

  openProductModal(product: any) {
    this.dialog.open(Product, {
      data: product,
      width: '400px',
    });
  }
}
