import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  isWishlisted?: boolean;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly STORAGE_KEY = 'cart';

  private readonly _cart = signal<CartItem[]>(
    JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]'),
  );

  readonly cart = this._cart.asReadonly();

  readonly count = computed(() => this._cart().reduce((sum) => sum + 1, 0));

  private save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._cart()));
  }

  addToCart(item: CartItem) {
    if (item.quantity <= 0) return;
    const cart = [...this._cart()];
    const existing = cart.find((c) => c.id === item.id);

    if (existing) {
      existing.quantity = item.quantity + existing.quantity;
    } else {
      cart.push({ ...item });
    }

    this._cart.set(cart);
    this.save();
  }

  updateQuantity(id: number, quantity: number) {
    const updated = this._cart().map((item) => (item.id === id ? { ...item, quantity } : item));

    this._cart.set(updated);
    this.save();
  }

  remove(id: number) {
    this._cart.set(this._cart().filter((item) => item.id !== id));
    this.save();
  }

  clear() {
    this._cart.set([]);
    this.save();
  }

  isProductInCart(id: number): boolean {
    return this._cart().some((item) => item.id === id);
  }

  setItemWishlisted(id: number, isWishlisted: boolean) {
    const updated = this._cart().map((item) => (item.id === id ? { ...item, isWishlisted } : item));

    this._cart.set(updated);
    this.save();
  }
}
