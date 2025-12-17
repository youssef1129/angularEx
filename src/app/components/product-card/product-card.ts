import { Component, effect, inject, Input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ProductsService } from '../../services/products.service';
import { WishlistService } from '../../services/wishlist.service';
import { Product } from '../../../mocks/data';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatAnchor } from '@angular/material/button';
import { A11yModule } from '@angular/cdk/a11y';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  imports: [MatCardModule, MatIconModule, DatePipe, CurrencyPipe, MatAnchor, A11yModule],
})
export class ProductCard {
  @Input() id?: number;

  @Input() name?: string;
  @Input() price?: number;
  @Input() created_at?: string;
  @Input() avgRating?: number;

  product = signal<Product>({} as Product);
  isWishlisted = signal(false);

  quantity = 1;

  private readonly route = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly productsService = inject(ProductsService);
  private readonly wishlistService = inject(WishlistService);

  effectiveId = signal<number | null>(null);

  constructor() {
    // Sync product from @Input immediately
    // effect(() => {
    //   if (this.id && this.name && this.price) {
    //     this.product.set({
    //       id: this.id,
    //       name: this.name,
    //       price: this.price,
    //       created_at: this.created_at ?? '',
    //       ratings: this.avgRating ? [{ user_id: 0, value: this.avgRating }] : [],
    //       owner_id: 0,
    //       inStock: false,
    //       itemLeft: 0,
    //     });
    //   }
    // });

    effect(() => {
      const routeId = Number(this.route.snapshot.paramMap.get('id'));
      const finalId = this.id ?? (routeId || null);
      if (!finalId) return;

      this.effectiveId.set(finalId);

      // Load full product details (fallback)
      this.productsService.getProductById(finalId).subscribe((p) => {
        this.product.set(p);
      });

      // Load wishlist state
      this.isWishlisted.set(this.wishlistService.isWishlisted(finalId));
    });
  }

  increase() {
    this.quantity++;
  }

  decrease() {
    if (this.quantity > 1) this.quantity--;
  }

  get isInCart(): boolean {
    const id = this.effectiveId();
    return id != null && this.cartService.isProductInCart(id);
  }

  get stars(): number[] {
    return [1, 2, 3, 4, 5];
  }

  addToCart() {
    const id = this.effectiveId();
    if (!id) return;

    this.cartService.addToCart({
      id,
      name: this.product().name!,
      price: this.product().price!,
      quantity: this.quantity,
    });
  }

  toggleWishlist() {
    const p = this.product();
    if (!p?.id) return;

    this.wishlistService.toggle({
      id: p.id,
      name: p.name,
      price: p.price,
    });

    // Update UI
    this.isWishlisted.set(this.wishlistService.isWishlisted(p.id));
  }
}
