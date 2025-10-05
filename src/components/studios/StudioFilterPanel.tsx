import React from 'react';
import { StudioFilters } from '../../types/studio';

const PRICE_RANGES = ['$', '$$', '$$$', '$$$$'];
const AMENITIES = ['Pool', 'Sauna', 'Personal Training', 'Parking', 'Lockers'];
const CLASSES = ['Yoga', 'HIIT', 'Pilates', 'Spinning', 'CrossFit'];

type StudioFilterPanelProps = {
  filters: StudioFilters;
  onFilterChange: (filters: StudioFilters) => void;
};

export function StudioFilterPanel({ filters, onFilterChange }: StudioFilterPanelProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Price Range</h3>
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map(range => (
            <button
              key={range}
              className={`px-4 py-2 rounded-lg border ${
                filters.priceRange.includes(range)
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'border-gray-300 text-gray-700 hover:border-indigo-600'
              }`}
              onClick={() => {
                const newRanges = filters.priceRange.includes(range)
                  ? filters.priceRange.filter(r => r !== range)
                  : [...filters.priceRange, range];
                onFilterChange({ ...filters, priceRange: newRanges });
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Amenities</h3>
        <div className="space-y-2">
          {AMENITIES.map(amenity => (
            <label key={amenity} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={e => {
                  const newAmenities = e.target.checked
                    ? [...filters.amenities, amenity]
                    : filters.amenities.filter(a => a !== amenity);
                  onFilterChange({ ...filters, amenities: newAmenities });
                }}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-gray-700">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Classes</h3>
        <div className="space-y-2">
          {CLASSES.map(className => (
            <label key={className} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.classes.includes(className)}
                onChange={e => {
                  const newClasses = e.target.checked
                    ? [...filters.classes, className]
                    : filters.classes.filter(c => c !== className);
                  onFilterChange({ ...filters, classes: newClasses });
                }}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="ml-2 text-gray-700">{className}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Minimum Rating</h3>
        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={filters.rating}
          onChange={e => onFilterChange({ ...filters, rating: Number(e.target.value) })}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-gray-600">
          <span>Any</span>
          <span>{filters.rating} Stars</span>
        </div>
      </div>
    </div>
  );
}