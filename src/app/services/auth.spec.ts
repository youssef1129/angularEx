import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth';

describe('AuthService', () => {
  let service: AuthService;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService, { provide: Router, useValue: routerSpy }],
    });
    service = TestBed.inject(AuthService);

    // NETTOYAGE CRUCIAL
    localStorage.clear();
    // Si votre service utilise un Signal ou un BehaviorSubject,
    // assurez-vous qu'il repart de zéro.
    service.isAuthenticated.set(false);
  });

  it('should login with correct credentials', (done) => {
    service.login('admin@gmail.com', 'Admin123').subscribe({
      next: (tokens) => {
        // Note: vérifiez si votre mock renvoie 'access' ou 'accessToken'
        expect(service.isAuthenticated()).toBeTrue();
        expect(routerSpy.navigate).toHaveBeenCalledWith(['/products']);
        done();
      },
    });
  });

  it('should not login with wrong credentials', (done) => {
    // On s'assure qu'on part de false
    service.isAuthenticated.set(false);

    service.login('wrong@gmail.com', 'wrongpassword').subscribe({
      next: () => {
        fail('Le login aurait dû échouer');
      },
      error: (err) => {
        // L'état doit être false
        expect(service.isAuthenticated()).toBeFalse();
        // Le router ne doit pas avoir été appelé
        expect(routerSpy.navigate).not.toHaveBeenCalled();
        done();
      },
    });
  });
});
