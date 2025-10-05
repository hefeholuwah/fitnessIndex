import React from 'react';
import { Dumbbell, Users, DollarSign } from 'lucide-react';

type FilterOption = {
  id: string;
  label: string;
  options: string[];
};

const filterOptions: FilterOption[] = [
  {
    id: 'classes',
    label: 'Classes',
    options: ['Yoga', 'HIIT', 'Pilates', 'Strength', 'Cardio']
  },
  {
    id: 'equipment',
    label: 'Equipment',
    options: ['Free Weights', 'Machines', 'Cardio Equipment', 'Yoga Props']
  },
  {
    id: 'price',
    label: 'Price Range',
    options: ['$0-50', '$51-100', '$101-200', '$200+']
  }
];

export function FilterSection({ onFilterChange }: { onFilterChange: (filters: Record<string, string[]>) => void }) {
  return (
    <div className="space-y-6">
      {filterOptions.map((filter) => (
        <div key={filter.id} className="space-y-2">
          <h3 className="font-semibold text-gray-700">{filter.label}</h3>
          <div className="space-y-2">
            {filter.options.map((option) => (
              <label key={option} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  onChange={(e) => {
                    const value = e.target.checked ? [option] : [];
                    onFilterChange({ [filter.id]: value });
                  }}
                />
                <span className="text-gray-600">{option}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}