const mongoose = require('mongoose');

const instructorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: String,
  specialties: [String],
  bio: String,
  certifications: [String],
  experience: String
});

const reviewSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

const classScheduleSchema = new mongoose.Schema({
  day: { type: String, required: true },
  time: { type: String, required: true },
  className: { type: String, required: true },
  instructor: { type: String, required: true },
  duration: Number,
  level: String,
  capacity: Number
});

const pricingSchema = new mongoose.Schema({
  monthly: Number,
  annual: Number,
  dropIn: Number,
  personalTraining: Number,
  family: Number,
  student: Number,
  senior: Number
});

const socialMediaSchema = new mongoose.Schema({
  instagram: String,
  facebook: String,
  twitter: String,
  linkedin: String
});

const locationSchema = new mongoose.Schema({
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  address: { type: String, required: true },
  city: String,
  state: String,
  zipCode: String
});

const studioSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  priceRange: { type: String, enum: ['$', '$$', '$$$', '$$$$'], default: '$$' },
  location: { type: locationSchema, required: true },
  hours: { type: String, required: true },
  phone: { type: String, required: true },
  amenities: [String],
  classes: [String],
  images: [String],
  virtualTourUrl: String,
  instructors: [instructorSchema],
  reviews: [reviewSchema],
  
  // Enhanced data
  website: String,
  affiliateUrl: String,
  socialMedia: socialMediaSchema,
  pricing: pricingSchema,
  classSchedule: [classScheduleSchema],
  
  // Scoring data
  indexScore: { type: Number, default: 0 },
  scoringFactors: {
    affordability: { type: Number, default: 0 },
    cleanliness: { type: Number, default: 0 },
    accessibility: { type: Number, default: 0 },
    trainers: { type: Number, default: 0 },
    classes: { type: Number, default: 0 },
    amenities: { type: Number, default: 0 },
    location: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 }
  },
  ranking: Number,
  
  // Metadata
  lastUpdated: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  
  // Analytics
  viewCount: { type: Number, default: 0 },
  clickCount: { type: Number, default: 0 },
  affiliateClicks: { type: Number, default: 0 }
}, {
  timestamps: true
});

// Indexes for better performance
studioSchema.index({ name: 'text', description: 'text' });
studioSchema.index({ 'location.lat': 1, 'location.lng': 1 });
studioSchema.index({ indexScore: -1 });
studioSchema.index({ rating: -1 });
studioSchema.index({ priceRange: 1 });
studioSchema.index({ amenities: 1 });
studioSchema.index({ classes: 1 });
studioSchema.index({ isActive: 1, isVerified: 1 });

// Virtual for full address
studioSchema.virtual('fullAddress').get(function() {
  return `${this.location.address}, ${this.location.city}, ${this.location.state} ${this.location.zipCode}`;
});

// Method to calculate index score
studioSchema.methods.calculateIndexScore = function() {
  const weights = {
    affordability: 20,
    cleanliness: 15,
    accessibility: 15,
    trainers: 15,
    classes: 15,
    amenities: 10,
    location: 5,
    reviews: 5
  };

  let totalScore = 0;
  Object.keys(weights).forEach(factor => {
    const factorScore = this.scoringFactors[factor] || 0;
    totalScore += (factorScore * weights[factor]) / 100;
  });

  this.indexScore = Math.round(Math.min(100, Math.max(0, totalScore)));
  return this.indexScore;
};

// Method to update scoring factors
studioSchema.methods.updateScoringFactors = function(factors) {
  Object.keys(factors).forEach(factor => {
    if (this.scoringFactors.hasOwnProperty(factor)) {
      this.scoringFactors[factor] = factors[factor];
    }
  });
  this.calculateIndexScore();
  this.lastUpdated = new Date();
};

// Static method to find studios by location
studioSchema.statics.findNearby = function(lat, lng, maxDistance = 10) {
  return this.find({
    'location.lat': {
      $gte: lat - (maxDistance / 111), // Rough conversion: 1 degree ≈ 111 km
      $lte: lat + (maxDistance / 111)
    },
    'location.lng': {
      $gte: lng - (maxDistance / 111),
      $lte: lng + (maxDistance / 111)
    },
    isActive: true
  });
};

// Static method to get top studios
studioSchema.statics.getTopStudios = function(limit = 10, category = 'overall') {
  const sortField = category === 'overall' ? 'indexScore' : `scoringFactors.${category}`;
  return this.find({ isActive: true })
    .sort({ [sortField]: -1 })
    .limit(limit);
};

module.exports = mongoose.model('Studio', studioSchema);
