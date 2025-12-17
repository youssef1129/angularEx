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
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductsList } from '../components/products-list/products-list';
import { MatCard } from '@angular/material/card';
import { AsyncPipe } from '@angular/common';
import { debounceTime, Subject } from 'rxjs';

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
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly products$ = this.productsService.products$;
  readonly ordering = signal<string>('');
  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(10);

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  private loadTrigger$ = new Subject<void>();

  constructor() {
    const params = this.route.snapshot.queryParamMap;

    this.ordering.set(params.get('ordering') ?? '');
    this.page.set(Number(params.get('page') ?? 1));
    this.pageSize.set(Number(params.get('pageSize') ?? 10));

    // 2️⃣ URL → signals (back / forward support)
    this.route.queryParamMap.subscribe((params) => {
      const ordering = params.get('ordering') ?? '';
      const page = Number(params.get('page') ?? 1);
      const pageSize = Number(params.get('pageSize') ?? 10);

      if (ordering !== this.ordering()) this.ordering.set(ordering);
      if (page !== this.page()) this.page.set(page);
      if (pageSize !== this.pageSize()) this.pageSize.set(pageSize);
    });

    this.loadTrigger$.pipe(debounceTime(400)).subscribe(() => {
      this.productsService
        .loadProducts({
          page: this.page(),
          pageSize: this.pageSize(),
          minRating: 0,
          ordering: this.ordering(),
        })
        .subscribe(() => this.cdr.detectChanges());
    });

    // 4️⃣ Signals → trigger API
    effect(() => {
      this.ordering();
      this.page();
      this.pageSize();
      this.loadTrigger$.next();
    });

    // 5️⃣ Signals → URL sync
    effect(() => {
      const ordering = this.ordering();
      const page = this.page();
      const pageSize = this.pageSize();

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          ordering: ordering || null,
          page,
          pageSize,
        },
        queryParamsHandling: 'merge',
        replaceUrl: true,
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
