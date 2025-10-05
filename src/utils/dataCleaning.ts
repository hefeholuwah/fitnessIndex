// Data cleaning utilities for the Fitness Studio Index

export interface CleanedStudio {
  id: string;
  name: string;
  normalizedName: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    normalizedAddress: string;
    city: string;
    state: string;
    zipCode: string;
  };
  hours: string;
  phone: string;
  normalizedPhone: string;
  amenities: string[];
  normalizedAmenities: string[];
  classes: string[];
  normalizedClasses: string[];
  images: string[];
  virtualTourUrl: string;
  instructors: any[];
  reviews: any[];
  website?: string;
  affiliateUrl?: string;
  socialMedia?: any;
  pricing?: any;
  classSchedule?: any[];
  lastUpdated?: string;
}

// Standard amenity mappings
const AMENITY_MAPPINGS: Record<string, string> = {
  'parking': 'Parking',
  'free parking': 'Parking',
  'valet parking': 'Valet Parking',
  'locker rooms': 'Locker Rooms',
  'lockers': 'Lockers',
  'showers': 'Showers',
  'sauna': 'Sauna',
  'steam room': 'Steam Room',
  'pool': 'Pool',
  'swimming pool': 'Pool',
  'hot tub': 'Hot Tub',
  'jacuzzi': 'Hot Tub',
  'personal training': 'Personal Training',
  'pt': 'Personal Training',
  'personal trainer': 'Personal Training',
  'certified trainers': 'Certified Trainers',
  'group classes': 'Group Classes',
  'fitness classes': 'Group Classes',
  'yoga': 'Yoga Classes',
  'pilates': 'Pilates Classes',
  'spinning': 'Spinning Classes',
  'crossfit': 'CrossFit Classes',
  'hiit': 'HIIT Classes',
  'boxing': 'Boxing Classes',
  'martial arts': 'Martial Arts',
  'dance': 'Dance Classes',
  'zumba': 'Zumba Classes',
  'barre': 'Barre Classes',
  'meditation': 'Meditation Room',
  'meditation room': 'Meditation Room',
  'childcare': 'Childcare',
  'kids care': 'Childcare',
  'daycare': 'Childcare',
  'senior programs': 'Senior Programs',
  'seniors': 'Senior Programs',
  'adaptive programs': 'Adaptive Programs',
  'wheelchair access': 'Wheelchair Access',
  'accessible': 'Wheelchair Access',
  'elevator': 'Elevator',
  'accessible parking': 'Accessible Parking',
  'handicap parking': 'Accessible Parking',
  '24/7': '24/7 Access',
  '24 hour': '24/7 Access',
  'open 24 hours': '24/7 Access',
  'cafe': 'Café',
  'coffee': 'Café',
  'juice bar': 'Juice Bar',
  'smoothie bar': 'Juice Bar',
  'nutrition counseling': 'Nutrition Counseling',
  'physical therapy': 'Physical Therapy',
  'pt therapy': 'Physical Therapy',
  'massage': 'Massage Therapy',
  'spa': 'Spa Services',
  'towel service': 'Towel Service',
  'towels': 'Towel Service',
  'cleaning stations': 'Cleaning Stations',
  'sanitizer': 'Sanitizer Stations',
  'air purification': 'Air Purification',
  'wifi': 'WiFi',
  'free wifi': 'WiFi',
  'internet': 'WiFi',
  'music': 'Music System',
  'sound system': 'Music System',
  'tv': 'TV',
  'television': 'TV',
  'virtual classes': 'Virtual Classes',
  'online classes': 'Virtual Classes',
  'live streaming': 'Virtual Classes'
};

// Standard class mappings
const CLASS_MAPPINGS: Record<string, string> = {
  'yoga': 'Yoga',
  'hatha yoga': 'Yoga',
  'vinyasa yoga': 'Yoga',
  'ashtanga yoga': 'Yoga',
  'bikram yoga': 'Yoga',
  'hot yoga': 'Yoga',
  'yin yoga': 'Yoga',
  'restorative yoga': 'Yoga',
  'pilates': 'Pilates',
  'mat pilates': 'Pilates',
  'reformer pilates': 'Pilates',
  'hiit': 'HIIT',
  'high intensity interval training': 'HIIT',
  'tabata': 'HIIT',
  'crossfit': 'CrossFit',
  'cross fit': 'CrossFit',
  'spinning': 'Spinning',
  'indoor cycling': 'Spinning',
  'cycle': 'Spinning',
  'boxing': 'Boxing',
  'kickboxing': 'Boxing',
  'muay thai': 'Boxing',
  'martial arts': 'Martial Arts',
  'karate': 'Martial Arts',
  'taekwondo': 'Martial Arts',
  'judo': 'Martial Arts',
  'dance': 'Dance',
  'zumba': 'Zumba',
  'barre': 'Barre',
  'ballet barre': 'Barre',
  'barre fitness': 'Barre',
  'strength training': 'Strength Training',
  'weight training': 'Strength Training',
  'powerlifting': 'Powerlifting',
  'olympic lifting': 'Olympic Lifting',
  'bodybuilding': 'Bodybuilding',
  'cardio': 'Cardio',
  'aerobic': 'Cardio',
  'step': 'Step',
  'step aerobics': 'Step',
  'dance fitness': 'Dance Fitness',
  'belly dance': 'Belly Dance',
  'salsa': 'Salsa',
  'bhangra': 'Bhangra',
  'meditation': 'Meditation',
  'mindfulness': 'Meditation',
  'breathwork': 'Breathwork',
  'breathing': 'Breathwork',
  'stretching': 'Stretching',
  'flexibility': 'Stretching',
  'mobility': 'Mobility',
  'functional fitness': 'Functional Fitness',
  'bootcamp': 'Bootcamp',
  'circuit training': 'Circuit Training',
  'trx': 'TRX',
  'kettlebell': 'Kettlebell',
  'functional movement': 'Functional Movement',
  'core': 'Core Training',
  'abs': 'Core Training',
  'swimming': 'Swimming',
  'aqua fitness': 'Aqua Fitness',
  'water aerobics': 'Aqua Fitness'
};

// Price range normalization
const PRICE_RANGE_MAPPINGS: Record<string, string> = {
  '$': '$',
  '$$': '$$',
  '$$$': '$$$',
  '$$$$': '$$$$',
  'budget': '$',
  'affordable': '$',
  'cheap': '$',
  'inexpensive': '$',
  'moderate': '$$',
  'mid-range': '$$',
  'premium': '$$$',
  'expensive': '$$$',
  'luxury': '$$$$',
  'high-end': '$$$$'
};

export function cleanStudioData(rawStudio: any): CleanedStudio {
  return {
    ...rawStudio,
    normalizedName: normalizeStudioName(rawStudio.name),
    location: {
      ...rawStudio.location,
      normalizedAddress: normalizeAddress(rawStudio.location.address),
      city: extractCity(rawStudio.location.address),
      state: extractState(rawStudio.location.address),
      zipCode: extractZipCode(rawStudio.location.address)
    },
    normalizedPhone: normalizePhone(rawStudio.phone),
    normalizedAmenities: normalizeAmenities(rawStudio.amenities || []),
    normalizedClasses: normalizeClasses(rawStudio.classes || []),
    priceRange: normalizePriceRange(rawStudio.priceRange)
  };
}

function normalizeStudioName(name: string): string {
  if (!name) return '';
  
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[^\w\s-]/g, '')
    .toLowerCase();
}

function normalizeAddress(address: string): string {
  if (!address) return '';
  
  return address
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[^\w\s,.-]/g, '')
    .toLowerCase();
}

function extractCity(address: string): string {
  if (!address) return '';
  
  const parts = address.split(',');
  if (parts.length >= 2) {
    return parts[1].trim();
  }
  return '';
}

function extractState(address: string): string {
  if (!address) return '';
  
  const parts = address.split(',');
  if (parts.length >= 3) {
    const statePart = parts[2].trim();
    return statePart.split(' ')[0];
  }
  return '';
}

function extractZipCode(address: string): string {
  if (!address) return '';
  
  const zipMatch = address.match(/\b\d{5}(-\d{4})?\b/);
  return zipMatch ? zipMatch[0] : '';
}

function normalizePhone(phone: string): string {
  if (!phone) return '';
  
  return phone
    .replace(/[^\d]/g, '')
    .replace(/^1/, '');
}

function normalizeAmenities(amenities: string[]): string[] {
  if (!Array.isArray(amenities)) return [];
  
  return amenities
    .map(amenity => {
      const normalized = amenity.toLowerCase().trim();
      return AMENITY_MAPPINGS[normalized] || amenity;
    })
    .filter((amenity, index, arr) => arr.indexOf(amenity) === index) // Remove duplicates
    .sort();
}

function normalizeClasses(classes: string[]): string[] {
  if (!Array.isArray(classes)) return [];
  
  return classes
    .map(className => {
      const normalized = className.toLowerCase().trim();
      return CLASS_MAPPINGS[normalized] || className;
    })
    .filter((className, index, arr) => arr.indexOf(className) === index) // Remove duplicates
    .sort();
}

function normalizePriceRange(priceRange: string): string {
  if (!priceRange) return '$$';
  
  const normalized = priceRange.toLowerCase().trim();
  return PRICE_RANGE_MAPPINGS[normalized] || priceRange;
}

// Function to detect and remove duplicate studios
export function removeDuplicateStudios(studios: CleanedStudio[]): CleanedStudio[] {
  const seen = new Set<string>();
  const uniqueStudios: CleanedStudio[] = [];
  
  for (const studio of studios) {
    const key = `${studio.normalizedName}-${studio.location.normalizedAddress}`;
    
    if (!seen.has(key)) {
      seen.add(key);
      uniqueStudios.push(studio);
    }
  }
  
  return uniqueStudios;
}

// Function to validate studio data completeness
export function validateStudioData(studio: CleanedStudio): {
  isValid: boolean;
  missingFields: string[];
  warnings: string[];
} {
  const missingFields: string[] = [];
  const warnings: string[] = [];
  
  // Required fields
  if (!studio.name) missingFields.push('name');
  if (!studio.location.address) missingFields.push('address');
  if (!studio.phone) missingFields.push('phone');
  if (!studio.hours) missingFields.push('hours');
  
  // Optional but important fields
  if (!studio.description) warnings.push('description');
  if (!studio.rating) warnings.push('rating');
  if (!studio.reviewCount) warnings.push('reviewCount');
  if (!studio.amenities || studio.amenities.length === 0) warnings.push('amenities');
  if (!studio.classes || studio.classes.length === 0) warnings.push('classes');
  if (!studio.images || studio.images.length === 0) warnings.push('images');
  
  // Data quality checks
  if (studio.rating && (studio.rating < 0 || studio.rating > 5)) {
    warnings.push('rating out of range (0-5)');
  }
  
  if (studio.reviewCount && studio.reviewCount < 0) {
    warnings.push('negative review count');
  }
  
  if (studio.location.lat && (studio.location.lat < -90 || studio.location.lat > 90)) {
    warnings.push('invalid latitude');
  }
  
  if (studio.location.lng && (studio.location.lng < -180 || studio.location.lng > 180)) {
    warnings.push('invalid longitude');
  }
  
  return {
    isValid: missingFields.length === 0,
    missingFields,
    warnings
  };
}

// Function to merge similar studios (for data deduplication)
export function mergeSimilarStudios(studios: CleanedStudio[]): CleanedStudio[] {
  const merged: CleanedStudio[] = [];
  const processed = new Set<string>();
  
  for (let i = 0; i < studios.length; i++) {
    if (processed.has(studios[i].id)) continue;
    
    const current = studios[i];
    const similar: CleanedStudio[] = [current];
    
    // Find similar studios
    for (let j = i + 1; j < studios.length; j++) {
      if (processed.has(studios[j].id)) continue;
      
      if (areStudiosSimilar(current, studios[j])) {
        similar.push(studios[j]);
        processed.add(studios[j].id);
      }
    }
    
    // Merge similar studios
    if (similar.length > 1) {
      merged.push(mergeStudios(similar));
    } else {
      merged.push(current);
    }
    
    processed.add(current.id);
  }
  
  return merged;
}

function areStudiosSimilar(studio1: CleanedStudio, studio2: CleanedStudio): boolean {
  // Check name similarity
  const nameSimilarity = calculateStringSimilarity(
    studio1.normalizedName, 
    studio2.normalizedName
  );
  
  // Check address similarity
  const addressSimilarity = calculateStringSimilarity(
    studio1.location.normalizedAddress,
    studio2.location.normalizedAddress
  );
  
  // Check phone similarity
  const phoneSimilarity = studio1.normalizedPhone === studio2.normalizedPhone;
  
  // Consider similar if name and address are similar, or phone matches
  return (nameSimilarity > 0.8 && addressSimilarity > 0.8) || phoneSimilarity;
}

function calculateStringSimilarity(str1: string, str2: string): number {
  if (!str1 || !str2) return 0;
  
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  
  if (longer.length === 0) return 1.0;
  
  const editDistance = levenshteinDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}

function levenshteinDistance(str1: string, str2: string): number {
  const matrix = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));
  
  for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
  for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;
  
  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1,
        matrix[j - 1][i] + 1,
        matrix[j - 1][i - 1] + indicator
      );
    }
  }
  
  return matrix[str2.length][str1.length];
}

function mergeStudios(studios: CleanedStudio[]): CleanedStudio {
  // Use the studio with the most complete data as the base
  const base = studios.reduce((best, current) => {
    const bestScore = calculateDataCompleteness(best);
    const currentScore = calculateDataCompleteness(current);
    return currentScore > bestScore ? current : best;
  });
  
  // Merge data from all studios
  const merged: CleanedStudio = { ...base };
  
  // Merge amenities and classes (union)
  const allAmenities = new Set(studios.flatMap(s => s.amenities));
  const allClasses = new Set(studios.flatMap(s => s.classes));
  
  merged.amenities = Array.from(allAmenities);
  merged.normalizedAmenities = Array.from(new Set(studios.flatMap(s => s.normalizedAmenities)));
  merged.classes = Array.from(allClasses);
  merged.normalizedClasses = Array.from(new Set(studios.flatMap(s => s.normalizedClasses)));
  
  // Use the highest rating and review count
  merged.rating = Math.max(...studios.map(s => s.rating || 0));
  merged.reviewCount = Math.max(...studios.map(s => s.reviewCount || 0));
  
  // Merge reviews (union)
  const allReviews = new Map();
  studios.forEach(studio => {
    studio.reviews?.forEach(review => {
      allReviews.set(review.id, review);
    });
  });
  merged.reviews = Array.from(allReviews.values());
  
  return merged;
}

function calculateDataCompleteness(studio: CleanedStudio): number {
  let score = 0;
  const maxScore = 10;
  
  if (studio.name) score++;
  if (studio.description) score++;
  if (studio.rating) score++;
  if (studio.reviewCount) score++;
  if (studio.location.address) score++;
  if (studio.phone) score++;
  if (studio.hours) score++;
  if (studio.amenities && studio.amenities.length > 0) score++;
  if (studio.classes && studio.classes.length > 0) score++;
  if (studio.images && studio.images.length > 0) score++;
  
  return score / maxScore;
}
