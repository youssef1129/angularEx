import { Component, effect, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  template: '',
})
export class NotificationComponent {
  private snackBar = inject(MatSnackBar);
  private notificationService = inject(NotificationService);

  constructor() {
    effect(() => {
      const notification = this.notificationService.notification();
      if (notification) {
        this.snackBar.open(notification.message, notification.action || 'Close', {
          duration: notification.duration || 3000,
        });
        this.notificationService.clear();
      }
    });
  }
}
