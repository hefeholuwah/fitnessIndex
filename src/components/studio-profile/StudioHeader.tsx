import React from 'react';
import { Star, MapPin, Clock, Phone } from 'lucide-react';
import { Studio } from '../../types/studio';

type StudioHeaderProps = {
  studio: Studio;
};

export function StudioHeader({ studio }: StudioHeaderProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <div className="flex flex-wrap gap-8">
        <img
          src={studio.images[0]}
          alt={studio.name}
          className="w-64 h-64 object-cover rounded-lg"
        />
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-gray-900">{studio.name}</h1>
            <div className="flex items-center">
              <Star className="w-6 h-6 text-yellow-400 fill-current" />
              <span className="ml-1 text-2xl font-bold">{studio.rating.toFixed(1)}</span>
              <span className="ml-1 text-gray-500">({studio.reviewCount} reviews)</span>
            </div>
          </div>
          
          <p className="mt-4 text-gray-600">{studio.description}</p>
          
          <div className="mt-6 space-y-3">
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-2" />
              {studio.location.address}
            </div>
            <div className="flex items-center text-gray-600">
              <Clock className="w-5 h-5 mr-2" />
              {studio.hours}
            </div>
            <div className="flex items-center text-gray-600">
              <Phone className="w-5 h-5 mr-2" />
              {studio.phone}
            </div>
          </div>
          
          <div className="mt-6 flex flex-wrap gap-2">
            {studio.amenities.map((amenity) => (
              <span
                key={amenity}
                className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}