import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartService, CartItem } from '../services/cart.service';
import { Router, RouterLink } from '@angular/router';
import { Wishlist } from '../components/wishlist/wishlist';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, Wishlist],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private cartService = inject(CartService);

  readonly cart = this.cartService.cart;
  readonly couponCode = signal('');
  readonly discount = signal(0);
  readonly couponMessage = signal('');
  private router = inject(Router);
  private readonly notificationService = inject(NotificationService);

  readonly subtotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  readonly total = computed(() => {
    const sub = this.subtotal();
    const disc = this.discount();
    return disc > 0 ? sub * (1 - disc / 100) : sub;
  });

  updateQuantity(item: CartItem, quantity: number) {
    if (quantity > 0) {
      this.cartService.updateQuantity(item.id, quantity);
    }
  }

  removeItem(id: number) {
    this.cartService.remove(id);
  }

  clearCart() {
    this.cartService.clear();
  }

  applyCoupon() {
    const code = this.couponCode().trim().toUpperCase();
    if (!code) return;

    // Mocked API response
    const coupons = [
      { code: 'SAVE10', discount: 10, description: 'Save 10% on your order' },
      { code: 'SAVE20', discount: 20, description: 'Save 20% on your order' },
      { code: 'FREESHIP', discount: 0, description: 'Free shipping (mocked)' },
    ];

    const coupon = coupons.find((c) => c.code === code);

    if (coupon) {
      this.discount.set(coupon.discount);
      this.couponMessage.set(`Coupon applied: ${coupon.description}`);
    } else {
      this.discount.set(0);
      this.couponMessage.set('Invalid coupon code');
      this.notificationService.show({
        message: 'Invalid coupon code',
        action: 'Close',
        duration: 3000,
      });
    }
  }

  proceedToCheckout() {
    this.cartService.validateCart(this.discount()).subscribe({
      next: () => this.router.navigate(['/checkout']),
      error: (err) => {
        console.log('error', err);
      },
    });
  }
}
