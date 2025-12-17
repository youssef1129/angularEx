import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from './services/auth';
import { CartService } from './services/cart.service';
import { NotificationComponent } from './components/notification.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatDividerModule,
    RouterLinkWithHref,
    NotificationComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-shop');
  private auth = inject(AuthService);
  readonly isAuthenticated = this.auth.isAuthenticated;
  private readonly cartService = inject(CartService);
  readonly cartCount = this.cartService.count;

  logout() {
    this.auth.logout();
  }
}
