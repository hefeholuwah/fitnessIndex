import React from 'react';
import { Search } from 'lucide-react';

export function SearchBar({ onSearch }: { onSearch: (query: string) => void }) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search for studios, classes, or trainers..."
        className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        onChange={(e) => onSearch(e.target.value)}
      />
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
    </div>
  );
}