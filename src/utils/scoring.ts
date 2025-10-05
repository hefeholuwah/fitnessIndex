export interface ScoringWeights {
  affordability: number;
  cleanliness: number;
  accessibility: number;
  trainers: number;
  classes: number;
  amenities: number;
  location: number;
  reviews: number;
}

export interface ScoringFactors {
  affordability: number;
  cleanliness: number;
  accessibility: number;
  trainers: number;
  classes: number;
  amenities: number;
  location: number;
  reviews: number;
}

export interface StudioScore {
  overall: number;
  factors: ScoringFactors;
  breakdown: {
    factor: string;
    score: number;
    weight: number;
    weightedScore: number;
  }[];
}

// Default scoring weights (can be adjusted based on research)
export const DEFAULT_SCORING_WEIGHTS: ScoringWeights = {
  affordability: 20,    // 20% - Price competitiveness
  cleanliness: 15,      // 15% - Facility cleanliness and maintenance
  accessibility: 15,    // 15% - Accessibility features and inclusivity
  trainers: 15,         // 15% - Quality and certification of trainers
  classes: 15,          // 15% - Variety and quality of classes
  amenities: 10,        // 10% - Available amenities and equipment
  location: 5,          // 5% - Location convenience
  reviews: 5,           // 5% - Customer satisfaction scores
};

export function calculateStudioScore(
  studio: any,
  weights: ScoringWeights = DEFAULT_SCORING_WEIGHTS
): StudioScore {
  const factors = calculateScoringFactors(studio);
  
  const breakdown = Object.entries(factors).map(([factor, score]) => ({
    factor: factor.charAt(0).toUpperCase() + factor.slice(1),
    score: Math.round(score),
    weight: weights[factor as keyof ScoringWeights],
    weightedScore: Math.round(score * (weights[factor as keyof ScoringWeights] / 100))
  }));

  const overall = breakdown.reduce((sum, item) => sum + item.weightedScore, 0);

  return {
    overall: Math.min(100, Math.max(0, overall)),
    factors,
    breakdown
  };
}

function calculateScoringFactors(studio: any): ScoringFactors {
  return {
    affordability: calculateAffordabilityScore(studio),
    cleanliness: calculateCleanlinessScore(studio),
    accessibility: calculateAccessibilityScore(studio),
    trainers: calculateTrainersScore(studio),
    classes: calculateClassesScore(studio),
    amenities: calculateAmenitiesScore(studio),
    location: calculateLocationScore(studio),
    reviews: calculateReviewsScore(studio),
  };
}

function calculateAffordabilityScore(studio: any): number {
  // Price range scoring: $ = 90-100, $$ = 70-89, $$$ = 50-69, $$$$ = 30-49
  const priceScores = { '$': 95, '$$': 80, '$$$': 60, '$$$$': 40 };
  let score = priceScores[studio.priceRange as keyof typeof priceScores] || 50;
  
  // Bonus for family-friendly pricing or senior discounts
  if (studio.amenities.includes('Childcare')) score += 5;
  if (studio.amenities.includes('Senior Programs')) score += 5;
  
  return Math.min(100, score);
}

function calculateCleanlinessScore(studio: any): number {
  let score = 70; // Base score
  
  // Amenities that indicate cleanliness
  const cleanlinessIndicators = [
    'Locker Rooms', 'Showers', 'Towels', 'Cleaning Stations',
    'Air Purification', 'Sanitizer Stations'
  ];
  
  const cleanlinessCount = cleanlinessIndicators.filter(amenity => 
    studio.amenities.includes(amenity)
  ).length;
  
  score += cleanlinessCount * 5;
  
  // Bonus for high-end facilities
  if (studio.amenities.includes('Sauna') || studio.amenities.includes('Pool')) {
    score += 10;
  }
  
  return Math.min(100, score);
}

function calculateAccessibilityScore(studio: any): number {
  let score = 50; // Base score
  
  const accessibilityFeatures = [
    'Wheelchair Access', 'Elevator', 'Accessible Parking',
    'Adaptive Equipment', 'Sign Language', 'Braille',
    'Wide Aisles', 'Accessible Restrooms'
  ];
  
  const accessibilityCount = accessibilityFeatures.filter(feature => 
    studio.amenities.includes(feature)
  ).length;
  
  score += accessibilityCount * 8;
  
  // Bonus for specialized programs
  if (studio.amenities.includes('Adaptive Programs')) score += 15;
  if (studio.amenities.includes('Senior Programs')) score += 10;
  
  return Math.min(100, score);
}

function calculateTrainersScore(studio: any): number {
  let score = 60; // Base score
  
  // More instructors generally means better coverage
  const instructorCount = studio.instructors?.length || 0;
  score += Math.min(20, instructorCount * 3);
  
  // Quality indicators
  if (studio.amenities.includes('Personal Training')) score += 10;
  if (studio.amenities.includes('Certified Trainers')) score += 15;
  
  // Specialized training programs
  const specializedPrograms = [
    'Physical Therapy', 'Nutrition Counseling', 'Rehabilitation',
    'Senior Fitness', 'Adaptive Training'
  ];
  
  const specializedCount = specializedPrograms.filter(program => 
    studio.amenities.includes(program)
  ).length;
  
  score += specializedCount * 5;
  
  return Math.min(100, score);
}

function calculateClassesScore(studio: any): number {
  let score = 50; // Base score
  
  // More variety is better
  const classCount = studio.classes?.length || 0;
  score += Math.min(30, classCount * 4);
  
  // Popular class types get bonus points
  const popularClasses = ['Yoga', 'HIIT', 'Pilates', 'Spinning', 'CrossFit'];
  const popularCount = popularClasses.filter(className => 
    studio.classes.includes(className)
  ).length;
  
  score += popularCount * 3;
  
  // Specialized programs
  if (studio.amenities.includes('Group Classes')) score += 10;
  if (studio.amenities.includes('Virtual Classes')) score += 5;
  
  return Math.min(100, score);
}

function calculateAmenitiesScore(studio: any): number {
  let score = 40; // Base score
  
  const amenityCount = studio.amenities?.length || 0;
  score += Math.min(40, amenityCount * 2);
  
  // Premium amenities get extra points
  const premiumAmenities = [
    'Pool', 'Sauna', 'Spa', 'Café', 'Childcare',
    'Parking', 'Locker Rooms', 'Showers'
  ];
  
  const premiumCount = premiumAmenities.filter(amenity => 
    studio.amenities.includes(amenity)
  ).length;
  
  score += premiumCount * 3;
  
  return Math.min(100, score);
}

function calculateLocationScore(studio: any): number {
  let score = 70; // Base score
  
  // Location convenience factors
  if (studio.amenities.includes('Parking')) score += 10;
  if (studio.amenities.includes('Public Transit Access')) score += 10;
  if (studio.amenities.includes('24/7 Access')) score += 5;
  
  // Address quality (simplified - in real implementation, would use geocoding)
  const address = studio.location?.address || '';
  if (address.includes('NYC') || address.includes('Manhattan')) score += 5;
  
  return Math.min(100, score);
}

function calculateReviewsScore(studio: any): number {
  const rating = studio.rating || 0;
  const reviewCount = studio.reviewCount || 0;
  
  // Convert 5-star rating to 100-point scale
  let score = rating * 20;
  
  // Bonus for having more reviews (indicates popularity and reliability)
  if (reviewCount > 100) score += 10;
  else if (reviewCount > 50) score += 5;
  else if (reviewCount < 10) score -= 10;
  
  return Math.min(100, Math.max(0, score));
}

// Utility function to get score color based on value
export function getScoreColor(score: number): string {
  if (score >= 90) return 'text-green-600 bg-green-50';
  if (score >= 80) return 'text-blue-600 bg-blue-50';
  if (score >= 70) return 'text-yellow-600 bg-yellow-50';
  if (score >= 60) return 'text-orange-600 bg-orange-50';
  return 'text-red-600 bg-red-50';
}

// Utility function to get score label
export function getScoreLabel(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Very Good';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Fair';
  return 'Needs Improvement';
}
