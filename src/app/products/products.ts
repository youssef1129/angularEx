import { AfterViewInit, ChangeDetectorRef, Component, inject, ViewChild } from '@angular/core';
import { AsyncPipe, DatePipe, CurrencyPipe } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductsService } from '../services/products.service';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { IProduct, IProducts } from '../types/globalTypes';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-products',
  imports: [
    AsyncPipe,
    DatePipe,
    CurrencyPipe,
    MatTableModule,
    MatCardModule,
    MatSortModule,
    MatProgressSpinnerModule,
    RouterLink,
    MatButton,
    RouterOutlet,
    MatDivider,
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements AfterViewInit {
  private readonly productsService = inject(ProductsService);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly products$ = this.productsService.products$;
  dataSource = new MatTableDataSource<IProduct>([]);
  displayedColumns: string[] = ['id', 'name', 'price', '_avg', 'created_at', 'action'];

  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.productsService.loadProducts().subscribe({
      next: (data: IProducts) => {
        if (data?.results?.length) {
          this.dataSource.data = data.results;
          this.dataSource.sort = this.sort;
          this.cdr.detectChanges(); // ✅
        }
      },
    });
  }
}
