import { Component, inject } from '@angular/core';
import { ReviewService } from '../../services/review.service';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe, DatePipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './reviews.html',
})
export class Reviews {
  private readonly reviewService = inject(ReviewService);
  private readonly route = inject(ActivatedRoute);

  // Read productId immediately from route params
  productId = Number(this.route.snapshot.paramMap.get('id'));

  rating = 5;
  comment = '';

  // Observable of reviews from the service
  reviews$ = this.reviewService.reviews$;

  // Load reviews immediately
  constructor() {
    this.reviewService.loadReviews(this.productId);
  }

  submitReview() {
    if (!this.rating) return;

    this.reviewService
      .addReview(this.productId, {
        rating: this.rating,
        comment: this.comment,
      })
      .subscribe(() => {
        this.comment = '';
        this.rating = 5;
      });
  }
}
