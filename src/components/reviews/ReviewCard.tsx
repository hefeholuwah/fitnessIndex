import React from 'react';
import { Star } from 'lucide-react';
import { Review } from '../../types/review';
import { formatDate } from '../../utils/date';

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{review.userName}</h3>
          <span className="text-sm text-gray-500">{formatDate(review.createdAt)}</span>
        </div>
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-gray-600">{review.comment}</p>
    </div>
  );
}