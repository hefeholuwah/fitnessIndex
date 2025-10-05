import React from 'react';
import { Star } from 'lucide-react';
import { Studio } from '../../types/studio';

type StudioCardProps = {
  studio: Studio;
  onSelect: (studioId: string) => void;
};

export function StudioCard({ studio, onSelect }: StudioCardProps) {
  return (
    <div 
      className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => onSelect(studio.id)}
    >
      <img
        src={studio.images[0]}
        alt={studio.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{studio.name}</h3>
          <div className="flex items-center">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="ml-1 text-gray-900">{studio.rating.toFixed(1)}</span>
            <span className="ml-1 text-sm text-gray-500">
              ({studio.reviewCount})
            </span>
          </div>
        </div>
        <p className="text-gray-600 mb-4">{studio.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {studio.classes.map(className => (
            <span
              key={className}
              className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm"
            >
              {className}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">{studio.location.address}</span>
          <span className="font-semibold text-gray-900">{studio.priceRange}</span>
        </div>
      </div>
    </div>
  );
}