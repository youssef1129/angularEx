import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Pour les composants Standalone, on les met dans 'imports'
      imports: [ProductCard],
      providers: [
        // Résout l'erreur ActivatedRoute
        provideRouter([]),
        // Résout l'erreur _HttpClient pour le CartService
        provideHttpClient(),
        // Permet de mocker les appels sans envoyer de vraies requêtes
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;
    // On ne fait pas fixture.detectChanges() ici car les @Input ne sont pas encore mis
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should set product inputs correctly', () => {
    // 1. Assigner les valeurs aux @Input()
    component.id = 1;
    component.name = 'Test Product';
    component.price = 100;
    component.created_at = '2025-12-17';
    component.avgRating = 4.5;

    // 2. Déclencher la détection de changement pour prendre en compte les inputs
    fixture.detectChanges();

    // 3. Vérifications
    expect(component.id).toBe(1);
    expect(component.name).toBe('Test Product');
    expect(component.price).toBe(100);
    expect(component.created_at).toBe('2025-12-17');
    expect(component.avgRating).toBe(4.5);
  });
});
