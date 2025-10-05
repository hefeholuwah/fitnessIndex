import { useState, useEffect } from 'react';
import { Studio, StudioFilters } from '../types/studio';
import { mockStudios } from '../data/mockStudios';

export function useStudios() {
  const [studios, setStudios] = useState<Studio[]>(mockStudios);
  const [filters, setFilters] = useState<StudioFilters>({
    priceRange: [],
    amenities: [],
    classes: [],
    rating: 0
  });

  useEffect(() => {
    // Filter studios based on selected filters
    const filtered = mockStudios.filter(studio => {
      if (filters.priceRange.length && !filters.priceRange.includes(studio.priceRange)) {
        return false;
      }
      if (filters.rating && studio.rating < filters.rating) {
        return false;
      }
      if (filters.amenities.length && !filters.amenities.every(a => studio.amenities.includes(a))) {
        return false;
      }
      if (filters.classes.length && !filters.classes.some(c => studio.classes.includes(c))) {
        return false;
      }
      return true;
    });

    setStudios(filtered);
  }, [filters]);

  return { studios, filters, setFilters };
}