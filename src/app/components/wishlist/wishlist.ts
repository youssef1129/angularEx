import { Component, inject, signal, effect } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-wishlist',
  imports: [MatCardModule, MatIconModule, MatButtonModule, CurrencyPipe, CommonModule],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
  private readonly wishlistService = inject(WishlistService);
  private readonly router = inject(Router);

  readonly wishlist = signal<any>([]);

  constructor() {
    this.wishlist.set(this.wishlistService.wishlist());
  }

  goToProduct(id: number) {
    this.router.navigate(['/products', id]);
  }
}
