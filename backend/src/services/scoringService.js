const Studio = require('../models/Studio');
const logger = require('../utils/logger');

class ScoringService {
  constructor() {
    this.weights = {
      affordability: 20,
      cleanliness: 15,
      accessibility: 15,
      trainers: 15,
      classes: 15,
      amenities: 10,
      location: 5,
      reviews: 5
    };
  }

  // Calculate affordability score
  calculateAffordabilityScore(studio) {
    let score = 50; // Base score

    // Price range scoring
    const priceScores = { '$': 95, '$$': 80, '$$$': 60, '$$$$': 40 };
    score = priceScores[studio.priceRange] || 50;

    // Bonus for family-friendly pricing
    if (studio.amenities.includes('Childcare')) score += 5;
    if (studio.amenities.includes('Senior Programs')) score += 5;
    if (studio.pricing?.family) score += 3;
    if (studio.pricing?.student) score += 3;

    return Math.min(100, Math.max(0, score));
  }

  // Calculate cleanliness score
  calculateCleanlinessScore(studio) {
    let score = 70; // Base score

    const cleanlinessIndicators = [
      'Locker Rooms', 'Showers', 'Towels', 'Cleaning Stations',
      'Air Purification', 'Sanitizer Stations', 'Sauna', 'Pool'
    ];

    const cleanlinessCount = cleanlinessIndicators.filter(amenity => 
      studio.amenities.includes(amenity)
    ).length;

    score += cleanlinessCount * 3;

    // Bonus for high-end facilities
    if (studio.amenities.includes('Sauna')) score += 5;
    if (studio.amenities.includes('Pool')) score += 5;

    return Math.min(100, Math.max(0, score));
  }

  // Calculate accessibility score
  calculateAccessibilityScore(studio) {
    let score = 50; // Base score

    const accessibilityFeatures = [
      'Wheelchair Access', 'Elevator', 'Accessible Parking',
      'Adaptive Equipment', 'Sign Language', 'Braille',
      'Wide Aisles', 'Accessible Restrooms', 'Adaptive Programs'
    ];

    const accessibilityCount = accessibilityFeatures.filter(feature => 
      studio.amenities.includes(feature)
    ).length;

    score += accessibilityCount * 6;

    // Bonus for specialized programs
    if (studio.amenities.includes('Senior Programs')) score += 10;
    if (studio.amenities.includes('Childcare')) score += 5;

    return Math.min(100, Math.max(0, score));
  }

  // Calculate trainers score
  calculateTrainersScore(studio) {
    let score = 60; // Base score

    // More instructors generally means better coverage
    const instructorCount = studio.instructors?.length || 0;
    score += Math.min(20, instructorCount * 4);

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

    return Math.min(100, Math.max(0, score));
  }

  // Calculate classes score
  calculateClassesScore(studio) {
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

    return Math.min(100, Math.max(0, score));
  }

  // Calculate amenities score
  calculateAmenitiesScore(studio) {
    let score = 40; // Base score

    const amenityCount = studio.amenities?.length || 0;
    score += Math.min(40, amenityCount * 2);

    // Premium amenities get extra points
    const premiumAmenities = [
      'Pool', 'Sauna', 'Spa', 'Café', 'Childcare',
      'Parking', 'Locker Rooms', 'Showers', '24/7 Access'
    ];

    const premiumCount = premiumAmenities.filter(amenity => 
      studio.amenities.includes(amenity)
    ).length;

    score += premiumCount * 3;

    return Math.min(100, Math.max(0, score));
  }

  // Calculate location score
  calculateLocationScore(studio) {
    let score = 70; // Base score

    // Location convenience factors
    if (studio.amenities.includes('Parking')) score += 10;
    if (studio.amenities.includes('Public Transit Access')) score += 10;
    if (studio.amenities.includes('24/7 Access')) score += 5;

    // Address quality (simplified)
    const address = studio.location?.address || '';
    if (address.includes('NYC') || address.includes('Manhattan')) score += 5;

    return Math.min(100, Math.max(0, score));
  }

  // Calculate reviews score
  calculateReviewsScore(studio) {
    const rating = studio.rating || 0;
    const reviewCount = studio.reviewCount || 0;

    // Convert 5-star rating to 100-point scale
    let score = rating * 20;

    // Bonus for having more reviews
    if (reviewCount > 100) score += 10;
    else if (reviewCount > 50) score += 5;
    else if (reviewCount < 10) score -= 10;

    return Math.min(100, Math.max(0, score));
  }

  // Calculate all scoring factors
  calculateAllFactors(studio) {
    return {
      affordability: this.calculateAffordabilityScore(studio),
      cleanliness: this.calculateCleanlinessScore(studio),
      accessibility: this.calculateAccessibilityScore(studio),
      trainers: this.calculateTrainersScore(studio),
      classes: this.calculateClassesScore(studio),
      amenities: this.calculateAmenitiesScore(studio),
      location: this.calculateLocationScore(studio),
      reviews: this.calculateReviewsScore(studio)
    };
  }

  // Calculate overall index score
  calculateIndexScore(studio) {
    const factors = this.calculateAllFactors(studio);
    
    let totalScore = 0;
    Object.keys(this.weights).forEach(factor => {
      const factorScore = factors[factor] || 0;
      totalScore += (factorScore * this.weights[factor]) / 100;
    });

    return Math.round(Math.min(100, Math.max(0, totalScore)));
  }

  // Update studio scores
  async updateStudioScores(studioId) {
    try {
      const studio = await Studio.findById(studioId);
      if (!studio) {
        throw new Error('Studio not found');
      }

      const factors = this.calculateAllFactors(studio);
      const indexScore = this.calculateIndexScore(studio);

      studio.scoringFactors = factors;
      studio.indexScore = indexScore;
      studio.lastUpdated = new Date();

      await studio.save();

      logger.info(`Updated scores for studio ${studio.name}: ${indexScore}/100`);

      return { factors, indexScore };
    } catch (error) {
      logger.error('Error updating studio scores:', error);
      throw error;
    }
  }

  // Update all studio scores
  async updateAllStudioScores() {
    try {
      const studios = await Studio.find({ isActive: true });
      const results = [];

      for (const studio of studios) {
        try {
          const result = await this.updateStudioScores(studio._id);
          results.push({
            studioId: studio._id,
            studioName: studio.name,
            indexScore: result.indexScore,
            success: true
          });
        } catch (error) {
          results.push({
            studioId: studio._id,
            studioName: studio.name,
            error: error.message,
            success: false
          });
        }
      }

      logger.info(`Updated scores for ${results.length} studios`);
      return results;
    } catch (error) {
      logger.error('Error updating all studio scores:', error);
      throw error;
    }
  }

  // Get scoring breakdown
  getScoringBreakdown(factors) {
    return Object.entries(factors).map(([factor, score]) => ({
      factor: factor.charAt(0).toUpperCase() + factor.slice(1),
      score: Math.round(score),
      weight: this.weights[factor],
      weightedScore: Math.round(score * (this.weights[factor] / 100))
    }));
  }
}

module.exports = new ScoringService();
