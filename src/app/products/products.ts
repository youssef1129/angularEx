import {
  Component,
  inject,
  signal,
  effect,
  ChangeDetectorRef,
  AfterViewInit,
  ViewChild,
} from '@angular/core';
import { ProductsService } from '../services/products.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { RouterOutlet } from '@angular/router';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductsList } from '../components/products-list/products-list';
import { MatCard } from '@angular/material/card';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    AsyncPipe,
    ProductsList,
    RouterOutlet,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatCard,
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements AfterViewInit {
  private readonly productsService = inject(ProductsService);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly products$ = this.productsService.products$;
  readonly ordering = signal<string>('');
  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(10);

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor() {
    effect(() => {
      const ordering = this.ordering();
      const page = this.page();
      const pageSize = this.pageSize();

      this.productsService
        .loadProducts({ page, pageSize, minRating: 0, ordering })
        .subscribe(() => {
          this.cdr.detectChanges();
        });
    });
  }

  ngAfterViewInit() {}

  onOrderingChange(value: string) {
    this.ordering.set(value);
    this.page.set(1);
  }

  onPageChange(event: any) {
    this.page.set(event.pageIndex + 1);
    this.pageSize.set(event.pageSize);
  }
}
