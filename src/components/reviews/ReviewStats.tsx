import React from 'react';
import { Star } from 'lucide-react';
import { Review } from '../../types/review';

type ReviewStatsProps = {
  reviews: Review[];
};

export function ReviewStats({ reviews }: ReviewStatsProps) {
  const averageRating = reviews.length
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
    : 0;

  const ratingCounts = reviews.reduce((acc, review) => {
    acc[review.rating] = (acc[review.rating] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="text-center">
          <div className="text-5xl font-bold text-gray-900 mb-2">
            {averageRating.toFixed(1)}
          </div>
          <div className="flex justify-center mb-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <Star
                key={value}
                className={`w-6 h-6 ${
                  value <= averageRating
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-gray-600">{reviews.length} reviews</p>
        </div>

        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center">
              <span className="w-12 text-sm text-gray-600">{rating} stars</span>
              <div className="flex-1 mx-4">
                <div className="h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-2 bg-yellow-400 rounded-full"
                    style={{
                      width: `${((ratingCounts[rating] || 0) / reviews.length) * 100}%`
                    }}
                  />
                </div>
              </div>
              <span className="w-12 text-sm text-gray-600">
                {ratingCounts[rating] || 0}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}