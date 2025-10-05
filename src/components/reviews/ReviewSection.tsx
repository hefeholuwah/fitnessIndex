import React from 'react';
import { Review } from '../../types/review';
import { ReviewList } from './ReviewList';
import { ReviewForm } from './ReviewForm';
import { ReviewStats } from './ReviewStats';

type ReviewSectionProps = {
  reviews: Review[];
  onSubmitReview: (review: { rating: number; comment: string }) => void;
  isSubmitting?: boolean;
};

export function ReviewSection({ reviews, onSubmitReview, isSubmitting }: ReviewSectionProps) {
  return (
    <div className="space-y-8">
      <ReviewStats reviews={reviews} />
      
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Write a Review</h3>
        <ReviewForm onSubmit={onSubmitReview} isSubmitting={isSubmitting} />
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Reviews ({reviews.length})
        </h3>
        <ReviewList reviews={reviews} />
      </div>
    </div>
  );
}