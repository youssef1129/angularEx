import { TestBed } from '@angular/core/testing';
import { CartService, CartItem } from './cart.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CartService', () => {
  let service: CartService;
  const mockItem: CartItem = { id: 1, name: 'Test', price: 10, quantity: 1 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CartService],
    });
    service = TestBed.inject(CartService);
    localStorage.clear();
    service['\x5Fcart'].set([]); // clear cart signal
  });

  it('should add item to cart', () => {
    service.addToCart(mockItem);
    expect(service.cart().length).toBe(1);
    expect(service.cart()[0].id).toBe(mockItem.id);
  });

  it('should update quantity if item exists', () => {
    service.addToCart(mockItem);
    service.addToCart({ ...mockItem, quantity: 2 });
    expect(service.cart()[0].quantity).toBe(3);
  });

  it('should update item quantity with updateQuantity', () => {
    service.addToCart(mockItem);
    service.updateQuantity(mockItem.id, 5);
    expect(service.cart()[0].quantity).toBe(5);
  });

  it('should remove item from cart', () => {
    service.addToCart(mockItem);
    service.remove(mockItem.id);
    expect(service.cart().length).toBe(0);
  });
});
