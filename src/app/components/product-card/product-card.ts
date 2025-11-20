import { Component, inject, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatAnchor } from '@angular/material/button';
import { A11yModule } from '@angular/cdk/a11y';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatIconModule, DatePipe, CurrencyPipe, MatAnchor, A11yModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) price!: number;
  @Input({ required: true }) created_at!: string;
  @Input({ required: true }) avgRating!: number;
  @Input({ required: true }) id!: number;

  quantity = 1;
  private readonly cartService = inject(CartService);
  get isInCart(): boolean {
    return this.cartService.isProductInCart(this.id);
  }
  get stars(): number[] {
    return [1, 2, 3, 4, 5];
  }

  increase() {
    this.quantity++;
  }

  decrease() {
    if (this.quantity > 1) this.quantity--;
  }

  addToCart() {
    this.cartService.addToCart({
      id: this.id,
      name: this.name,
      price: this.price,
      quantity: this.quantity,
    });
  }
}
