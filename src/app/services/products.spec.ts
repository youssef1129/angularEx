import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ProductsService } from './products.service';

describe('Products', () => {
  let products: ProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    products = TestBed.inject(ProductsService);
  });

  it('should be created', () => {
    expect(products).toBeTruthy();
  });
});
