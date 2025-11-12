import { Component, inject } from '@angular/core';
import { LoginFormComponent } from './Login-Form';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-auth',
  imports: [LoginFormComponent, MatSnackBarModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  constructor(private snackBar: MatSnackBar) {}
  private auth = inject(AuthService);

  onLogin(data: { email: string; password: string }) {
    this.auth.login(data.email, data.password).subscribe({
      next: (tokens) => this.snackBar.open(`Welcome, ${data.email}!`, 'Close', { duration: 3000 }),
      error: (err) => this.snackBar.open(err.message, 'Close', { duration: 3000 }),
    });
  }
}
