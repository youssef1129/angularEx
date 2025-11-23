import { Component, effect, inject, Input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatAnchor } from '@angular/material/button';
import { A11yModule } from '@angular/cdk/a11y';
import { CartService } from '../../services/cart.service';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../../mocks/data';

@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatIconModule, DatePipe, CurrencyPipe, MatAnchor, A11yModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() id?: number;

  @Input() name?: string;
  @Input() price?: number;
  @Input() created_at?: string;
  @Input() avgRating?: number;

  product = signal<Product>({} as Product);
  isWishlisted = signal(false);

  private readonly route = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  protected readonly productsService = inject(ProductsService);

  effectiveId = signal<number | null>(null);

  constructor() {
    effect(() => {
      const routeId = Number(this.route.snapshot.paramMap.get('id'));
      const finalId = this.id ?? (routeId || null);
      if (!finalId) return;

      this.effectiveId.set(finalId);

      // Load product data
      this.productsService.getProductById(finalId).subscribe((p) => {
        this.product.set(p);
      });

      // Initialize wishlist from cart or localStorage
      const itemInCart = this.cartService.cart().find((i) => i.id === finalId);
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '{}');
      this.isWishlisted.set(itemInCart?.isWishlisted ?? wishlist[finalId] ?? false);
    });
  }

  // Quantity logic
  quantity = 1;

  increase() {
    this.quantity++;
  }

  decrease() {
    if (this.quantity > 1) this.quantity--;
  }

  get isInCart(): boolean {
    return this.effectiveId() !== null && this.cartService.isProductInCart(this.effectiveId()!);
  }

  get stars(): number[] {
    return [1, 2, 3, 4, 5];
  }

  addToCart() {
    if (!this.effectiveId()) return;

    this.cartService.addToCart({
      id: this.effectiveId()!,
      name: this.name!,
      price: this.price!,
      quantity: this.quantity,
    });
  }

  toggleWishlist() {
    const id = this.effectiveId();
    if (!id) return;

    const newValue = !this.isWishlisted();
    this.isWishlisted.set(newValue);

    const item = this.cartService.cart().find((i) => i.id === id);

    if (item) {
      this.cartService.setItemWishlisted(id, newValue);
    } else {
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '{}');
      wishlist[id] = newValue;
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }
  }
}
