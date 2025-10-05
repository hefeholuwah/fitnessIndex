import React from 'react';
import { Studio } from '../../types/studio';
import { StudioCard } from './StudioCard';

type StudioListProps = {
  studios: Studio[];
};

export function StudioList({ studios }: StudioListProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {studios.map(studio => (
        <StudioCard key={studio.id} studio={studio} />
      ))}
    </div>
  );
}