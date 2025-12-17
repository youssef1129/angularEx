import { Component, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth';
import { LoginForm } from '../components/login-form/login-form';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-auth',
  imports: [LoginForm, MatSnackBarModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  constructor(private snackBar: MatSnackBar) {}
  private auth = inject(AuthService);
  private readonly notificationService = inject(NotificationService);

  onLogin(data: { email: string; password: string }) {
    this.auth.login(data.email, data.password).subscribe({
      next: (tokens) =>
        this.notificationService.show({
          message: `Welcome, ${data.email}!`,
          action: 'Close',
          duration: 3000,
        }),
      error: (err) =>
        this.notificationService.show({ message: err.message, action: 'Close', duration: 3000 }),
    });
  }
}
