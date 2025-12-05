import type { Meta, StoryObj } from '@storybook/angular';
import { ProductCard } from '../app/components/product-card/product-card';
import { CartService } from '../app/services/cart.service';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../app/services/products.service';
import { WishlistService } from '../app/services/wishlist.service';
import { HttpClientModule } from '@angular/common/http';

const meta: Meta<ProductCard> = {
  title: 'Components/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'text' },
    price: { control: 'number' },
    avgRating: { control: 'number', min: 0, max: 5 },
    created_at: { control: 'text' },
    id: { control: 'number' },
  },
  decorators: [
    (story) => ({
      ...story,
      moduleMetadata: {
        imports: [HttpClientModule],
        providers: [
          CartService,
          ProductsService,
          WishlistService,
          { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => null } } } },
        ],
      },
    }),
  ],
};

export default meta;
type Story = StoryObj<ProductCard>;

export const Default: Story = {
  args: {
    id: 1,
    name: 'Tampon Encreur',
    price: 5,
    created_at: '2025-04-20T15:00:00Z',
    avgRating: 4,
  },
};

export const Customizable: Story = {
  args: {
    id: 99,
    name: 'Custom Product',
    price: 10,
    created_at: '2025-06-01T10:00:00Z',
    avgRating: 3,
  },
};

export const HighRating: Story = {
  args: {
    id: 2,
    name: 'Luxury Notebook',
    price: 30,
    created_at: '2025-05-01T09:00:00Z',
    avgRating: 5,
  },
};

export const LowRating: Story = {
  args: {
    id: 3,
    name: 'Cheap Pen',
    price: 1.5,
    created_at: '2025-03-11T12:00:00Z',
    avgRating: 2,
  },
};
