import { Component, signal, effect, inject } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { AdminService, AdminStats } from './admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatListModule,
    MatDividerModule,
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  stats = signal<AdminStats | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  private adminService = inject(AdminService) as AdminService;

  constructor() {
    this.fetchStats();
  }

  fetchStats() {
    this.loading.set(true);
    this.adminService.getStats().subscribe({
      next: (stats: AdminStats) => {
        this.stats.set(stats);
        this.loading.set(false);
      },
      error: (err: any) => {
        this.error.set('Failed to load admin stats');
        this.loading.set(false);
      },
    });
  }
}
