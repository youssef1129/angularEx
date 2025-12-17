import { Injectable, inject, signal } from '@angular/core';

export interface Notification {
  message: string;
  action?: string;
  duration?: number;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notificationSignal = signal<Notification | null>(null);

  get notification() {
    return this.notificationSignal;
  }

  show(notification: Notification) {
    this.notificationSignal.set(notification);
  }

  clear() {
    this.notificationSignal.set(null);
  }
}
