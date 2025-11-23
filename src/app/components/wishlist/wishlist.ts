import { Component, inject, signal, effect } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-wishlist',
  imports: [MatCardModule, MatIconModule, MatButtonModule, CurrencyPipe],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  readonly wishlist = signal<any>([]);

  constructor() {
    this.wishlist.set(this.cartService.cart().filter((item) => item.isWishlisted));
  }

  goToProduct(id: number) {
    this.router.navigate(['/products', id]);
  }
}
