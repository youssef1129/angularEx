import { Component, computed, inject, signal } from '@angular/core';
import { CartService, CartItem } from '../services/cart.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { ProfileService } from '../services/profile.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CurrencyPipe,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatDividerModule,
    MatSelectModule,
  ],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class Checkout {
  private readonly cartService = inject(CartService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly profileService = inject(ProfileService);
  private readonly notificationService = inject(NotificationService);

  readonly cart = this.cartService.cart;
  total = signal<number>(0);
  orderConfirmation = signal<{ id: number; status: string } | null>(null);

  constructor() {
    // Update total when cart is validated
    this.cartService.validation$.subscribe((value) => this.total.set(value));

    // Pre-fill form with profile defaults if available
    const profile = this.profileService.profile();
    if (profile) {
      this.form.patchValue({
        fullName: profile.fullName || '',
        email: profile.email || '',
        address: profile.defaultAddress?.street || '',
      });
    }
  }

  form: FormGroup = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
    cardName: ['', Validators.required],
    cardExpiration: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
    cardCvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
  });

  checkout() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    const orderData = { ...this.form.value, total: this.total() };

    this.cartService.placeOrder(orderData).subscribe({
      next: (res: any) => {
        this.orderConfirmation.set({ id: res.id, status: res.status });
        this.notificationService.show({
          message: 'Order placed successfully!',
          action: 'Close',
          duration: 3000,
        });
        this.cartService.clear();
        this.form.reset();
        this.router.navigate(['/profile']);
      },
      error: (err) =>
        this.notificationService.show({
          message: 'Failed to place order',
          action: 'Close',
          duration: 3000,
        }),
    });
  }

  closeModal() {
    this.orderConfirmation.set(null);
  }
}
