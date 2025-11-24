import { Injectable, signal } from '@angular/core';

export interface WishlistItem {
  id: number;
  name: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly STORAGE_KEY = 'wishlist';

  private readonly _wishlist = signal<WishlistItem[]>(
    JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]'),
  );

  readonly wishlist = this._wishlist.asReadonly();

  private save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this._wishlist()));
  }

  isWishlisted(id: number): boolean {
    return this._wishlist().some((item) => item.id === id);
  }

  add(item: WishlistItem) {
    if (this.isWishlisted(item.id)) return;

    this._wishlist.set([...this._wishlist(), item]);
    this.save();
  }

  remove(id: number) {
    this._wishlist.set(this._wishlist().filter((item) => item.id !== id));
    this.save();
  }

  toggle(item: WishlistItem) {
    if (this.isWishlisted(item.id)) {
      this.remove(item.id);
    } else {
      this.add(item);
    }
  }

  clear() {
    this._wishlist.set([]);
    this.save();
  }
}
