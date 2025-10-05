import React from 'react';
import { CircularProgress } from './CircularProgress';

type ScoreCardProps = {
  title: string;
  score: number;
  description: string;
};

export function ScoreCard({ title, score, description }: ScoreCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        <CircularProgress value={score} />
      </div>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}