import { TestBed } from '@angular/core/testing';
import { ProductsService } from './products.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('ProductsService', () => {
  let service: ProductsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductsService],
    });
    service = TestBed.inject(ProductsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Vérifie qu'aucune requête n'est restée sans réponse
    httpMock.verify();
  });

  it('should load products and update global state', () => {
    const mockProducts = { results: [], count: 0, next: null, previous: null };

    // 1. Déclencher l'appel
    service.loadProducts().subscribe((data) => {
      expect(data).toEqual(mockProducts);
    });

    // 2. Intercepter la requête
    // On utilise une fonction pour vérifier que l'URL contient le chemin de base,
    // ignorant les paramètres ?page=1...
    const req = httpMock.expectOne((request) => request.url.includes('/api/products/'));

    expect(req.request.method).toBe('GET');

    // 3. Simuler la réponse (Flush)
    req.flush(mockProducts);

    // 4. Vérifier l'état global
    service.products$.subscribe((state) => {
      expect(state).toEqual(mockProducts);
    });
  });
});
