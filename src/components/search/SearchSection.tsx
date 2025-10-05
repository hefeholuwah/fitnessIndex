import React from 'react';
import { SearchBar } from './SearchBar';
import { FilterSection } from './FilterSection';

export function SearchSection() {
  const handleSearch = (query: string) => {
    console.log('Search query:', query);
  };

  const handleFilterChange = (filters: Record<string, string[]>) => {
    console.log('Filters changed:', filters);
  };

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Find Your Perfect Studio
          </h2>
          <div className="mb-8">
            <SearchBar onSearch={handleSearch} />
          </div>
          <div className="grid md:grid-cols-[300px,1fr] gap-8">
            <aside className="bg-white p-6 rounded-lg shadow-sm">
              <FilterSection onFilterChange={handleFilterChange} />
            </aside>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              {/* Studio results will be rendered here */}
              <p className="text-gray-500 text-center">
                Use the search and filters to find studios
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}