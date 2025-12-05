import { Meta, StoryObj } from '@storybook/angular';
import { ProductsList } from '../app/components/products-list/products-list';

const meta: Meta<ProductsList> = {
  title: 'Components/Products Grid',
  component: ProductsList,
  argTypes: {
    products: { control: 'object' },
    ordering: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<ProductsList>;

export const Grid: Story = {
  args: {
    products: {
      count: 4,
      next: null,
      previous: null,
      results: [
        {
          id: 1,
          name: 'Laptop',
          price: 1200,
          created_at: '2025-01-01',
          owner_id: 1,
          ratings: [],
          _avg: 4.5,
        },
        {
          id: 2,
          name: 'Phone',
          price: 800,
          created_at: '2025-02-01',
          owner_id: 2,
          ratings: [],
          _avg: 4.2,
        },
        {
          id: 3,
          name: 'Headphones',
          price: 200,
          created_at: '2025-03-01',
          owner_id: 3,
          ratings: [],
          _avg: 4.8,
        },
        {
          id: 4,
          name: 'Smartwatch',
          price: 350,
          created_at: '2025-04-01',
          owner_id: 4,
          ratings: [],
          _avg: 4.6,
        },
      ],
    },
    ordering: '',
  },
};
