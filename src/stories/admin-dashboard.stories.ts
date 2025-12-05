import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AdminDashboard } from '../app/admin/admin-dashboard';
import { AdminService, AdminStats } from '../app/admin/admin.service';
import { of } from 'rxjs';

const mockStats: AdminStats = {
  totalUsers: 1500,
  totalOrders: 600,
  totalRevenue: 25000,
  topProducts: [
    { productId: '1', name: 'Stylo Bleu', sold: 120, revenue: 300 },
    { productId: '2', name: 'Cahier A5', sold: 100, revenue: 390 },
    { productId: '3', name: 'Classeur Rouge', sold: 80, revenue: 360 },
  ],
  recentOrders: [
    {
      id: 'ORD-2001',
      user: 'eve',
      total: 99.99,
      createdAt: new Date().toISOString(),
      status: 'Completed',
    },
    {
      id: 'ORD-2002',
      user: 'frank',
      total: 45.5,
      createdAt: new Date().toISOString(),
      status: 'Pending',
    },
  ],
};

const meta: Meta<AdminDashboard> = {
  title: 'Admin/AdminDashboard',
  component: AdminDashboard,
  decorators: [
    moduleMetadata({
      imports: [AdminDashboard],
      providers: [{ provide: AdminService, useValue: { getStats: () => of(mockStats) } }],
    }),
  ],
};
export default meta;
type Story = StoryObj<AdminDashboard>;

export const Default: Story = {};
