import { Meta, StoryObj } from '@storybook/angular';
import { Reviews } from '../app/components/reviews/reviews';
import { moduleMetadata } from '@storybook/angular';
import { of } from 'rxjs';
import { HttpClientModule } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { ReviewService } from '../app/services/review.service';

const meta: Meta<Reviews> = {
  title: 'Components/Reviews',
  component: Reviews,
  decorators: [
    moduleMetadata({
      imports: [Reviews, HttpClientModule],
      providers: [
        {
          provide: 'mockReviews$',
          useValue: of([
            {
              id: 1,
              productId: 1,
              user: { id: 'u123', username: 'demo_user' },
              rating: 5,
              comment: 'Amazing product!',
              created_at: '2025-11-10',
            },
            {
              id: 2,
              productId: 1,
              user: { id: 'u456', username: 'sarah_dev' },
              rating: 4,
              comment: 'Very good, would buy again.',
              created_at: '2025-11-12',
            },
          ]),
        },
        ReviewService,
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => 1 } } } },
      ],
    }),
  ],
  argTypes: {
    productId: { control: 'number', defaultValue: 1 },
  },
};

export default meta;
type Story = StoryObj<Reviews>;

export const Customizable: Story = {
  args: {
    productId: 1,
  },
};
