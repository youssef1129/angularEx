import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { DevIndexComponent } from './dev/dev-index.component';
import { DevAuthComponent } from './dev/dev-auth.component';
import { DevProductsComponent } from './dev/dev-products.component';
import { DevProductRatingComponent } from './dev/dev-product-rating.component';
import { AppPlaceholderComponent } from './app-placeholder.component';
import { Auth } from './auth/auth';
import { Products } from './products/products';
import { guestGuard } from './services/guest.guard';
import { authGuard } from './services/auth.guard';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { ProductCard } from './components/product-card/product-card';
import { Profile } from './profile/profile';
import { ProductPage } from './product-page/product-page';
import { AdminDashboard } from './admin/admin-dashboard';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'dev', component: DevIndexComponent },
  { path: 'dev/auth', component: DevAuthComponent },
  { path: 'dev/products', component: DevProductsComponent },
  { path: 'dev/products/:id/rating', component: DevProductRatingComponent },

  { path: 'auth', canActivate: [guestGuard], component: Auth },
  { path: 'app', canActivate: [authGuard], component: AppPlaceholderComponent },
  {
    path: 'products',
    canActivate: [authGuard],
    component: Products,
  },
  { path: 'products/:id', canActivate: [authGuard], component: ProductPage },
  {
    path: 'cart',
    canActivate: [authGuard],
    component: Cart,
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    component: Checkout,
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    component: Profile,
  },
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
  },
  { path: '**', redirectTo: '' },
];
