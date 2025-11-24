import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';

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

  constructor(private http: HttpClient) {}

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

  // Reactive total
  private validationSubject = new BehaviorSubject<number>(0);
  public readonly validation$: Observable<number> = this.validationSubject.asObservable();

  validateCart(discount: number = 0) {
    const items = this._cart();

    return this.http.post<{ total: number }>('/api/cart/validate/', { items }).pipe(
      tap((res) => {
        const totalWithDiscount = discount > 0 ? res.total * (1 - discount / 100) : res.total;
        this.validationSubject.next(totalWithDiscount); // update reactive total
        console.log('validated total with discount:', totalWithDiscount);
      }),
    );
  }

  getValidation(): number {
    return this.validationSubject.value; // current value
  }

  placeOrder(orderData: any) {
    const items = this._cart();
    return this.http
      .post('/api/order/', { items, ...orderData })
      .pipe(tap((res: any) => console.log('Order response:', res)));
  }
}
