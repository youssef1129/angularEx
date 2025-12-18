import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { WishlistService, WishlistItem } from './wishlist.service';

describe('WishlistService', () => {
  let service: WishlistService;
  const mockItem: WishlistItem = { id: 1, name: 'Test', price: 10 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(WishlistService);
    localStorage.clear();
    service['\x5Fwishlist'].set([]); // clear wishlist signal
  });

  it('should add item to wishlist', () => {
    service.add(mockItem);
    expect(service.wishlist().length).toBe(1);
    expect(service.wishlist()[0].id).toBe(mockItem.id);
  });

  it('should not add duplicate item', () => {
    service.add(mockItem);
    service.add(mockItem);
    expect(service.wishlist().length).toBe(1);
  });

  it('should remove item from wishlist', () => {
    service.add(mockItem);
    service.remove(mockItem.id);
    expect(service.wishlist().length).toBe(0);
  });

  it('should toggle item in wishlist', () => {
    service.toggle(mockItem);
    expect(service.isWishlisted(mockItem.id)).toBeTrue();
    service.toggle(mockItem);
    expect(service.isWishlisted(mockItem.id)).toBeFalse();
  });
});
