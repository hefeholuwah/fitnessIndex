const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Studio = require('../models/Studio');
const { optionalAuth } = require('../middleware/authMiddleware');
const analyticsService = require('../services/analyticsService');
const logger = require('../utils/logger');

const router = express.Router();

// Advanced search endpoint
router.post('/', [
  body('query').optional().isString().trim(),
  body('filters').optional().isObject(),
  body('location').optional().isObject(),
  body('sortBy').optional().isIn(['indexScore', 'rating', 'name', 'distance']),
  body('sortOrder').optional().isIn(['asc', 'desc']),
  body('page').optional().isInt({ min: 1 }),
  body('limit').optional().isInt({ min: 1, max: 100 })
], optionalAuth, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const {
      query: searchQuery = '',
      filters = {},
      location = null,
      sortBy = 'indexScore',
      sortOrder = 'desc',
      page = 1,
      limit = 20
    } = req.body;

    const startTime = Date.now();

    // Build filter object
    const filter = { isActive: true };

    // Text search
    if (searchQuery) {
      filter.$or = [
        { name: { $regex: searchQuery, $options: 'i' } },
        { description: { $regex: searchQuery, $options: 'i' } },
        { 'location.address': { $regex: searchQuery, $options: 'i' } },
        { 'location.city': { $regex: searchQuery, $options: 'i' } },
        { classes: { $in: [new RegExp(searchQuery, 'i')] } },
        { amenities: { $in: [new RegExp(searchQuery, 'i')] } }
      ];
    }

    // Apply filters
    if (filters.priceRange && filters.priceRange.length > 0) {
      filter.priceRange = { $in: filters.priceRange };
    }

    if (filters.rating && filters.rating > 0) {
      filter.rating = { $gte: filters.rating };
    }

    if (filters.amenities && filters.amenities.length > 0) {
      filter.amenities = { $all: filters.amenities };
    }

    if (filters.classes && filters.classes.length > 0) {
      filter.classes = { $in: filters.classes };
    }

    if (filters.hours) {
      // Handle hours filter (e.g., "24/7", "early morning", "evening")
      if (filters.hours === '24/7') {
        filter.amenities = { ...filter.amenities, $in: ['24/7 Access'] };
      }
    }

    // Location-based search
    let studios;
    if (location && location.lat && location.lng) {
      const maxDistance = location.maxDistance || 10; // km
      studios = await Studio.findNearby(location.lat, location.lng, maxDistance);
      
      // Apply additional filters to nearby results
      studios = studios.filter(studio => {
        if (filter.priceRange && !filter.priceRange.includes(studio.priceRange)) return false;
        if (filter.rating && studio.rating < filter.rating) return false;
        if (filter.amenities && !filter.amenities.every(a => studio.amenities.includes(a))) return false;
        if (filter.classes && !filter.classes.some(c => studio.classes.includes(c))) return false;
        return true;
      });

      // Add distance calculation
      studios = studios.map(studio => {
        const distance = calculateDistance(
          location.lat, location.lng,
          studio.location.lat, studio.location.lng
        );
        return { ...studio.toObject(), distance };
      });
    } else {
      studios = await Studio.find(filter);
    }

    // Sort results
    if (sortBy === 'distance' && location) {
      studios.sort((a, b) => a.distance - b.distance);
    } else {
      const sortField = sortBy === 'indexScore' ? 'indexScore' : sortBy;
      studios.sort((a, b) => {
        const aValue = a[sortField] || 0;
        const bValue = b[sortField] || 0;
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      });
    }

    // Pagination
    const skip = (page - 1) * limit;
    const paginatedStudios = studios.slice(skip, skip + limit);

    const searchTime = Date.now() - startTime;

    // Track search analytics
    analyticsService.trackSearch(
      searchQuery,
      filters,
      paginatedStudios.length,
      req.user?.id,
      req.sessionId
    );

    res.json({
      success: true,
      data: {
        studios: paginatedStudios,
        pagination: {
          page,
          limit,
          total: studios.length,
          pages: Math.ceil(studios.length / limit),
          hasMore: skip + paginatedStudios.length < studios.length
        },
        searchTime,
        filters: {
          priceRange: ['$', '$$', '$$$', '$$$$'],
          amenities: ['Pool', 'Sauna', 'Personal Training', 'Parking', 'Childcare', '24/7 Access'],
          classes: ['Yoga', 'HIIT', 'Pilates', 'CrossFit', 'Spinning', 'Boxing'],
          hours: ['24/7', 'Early Morning', 'Evening', 'Weekend']
        }
      }
    });
  } catch (error) {
    logger.error('Error performing search:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get search suggestions
router.get('/suggestions', [
  query('q').isString().withMessage('Query is required'),
  query('type').optional().isIn(['studios', 'classes', 'amenities', 'locations'])
], optionalAuth, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { q, type = 'studios' } = req.query;
    const query = q.toLowerCase();

    let suggestions = [];

    switch (type) {
      case 'studios':
        const studios = await Studio.find({
          name: { $regex: query, $options: 'i' },
          isActive: true
        })
        .select('name location.address')
        .limit(5);
        
        suggestions = studios.map(studio => ({
          type: 'studio',
          value: studio.name,
          label: `${studio.name} - ${studio.location.address}`,
          id: studio._id
        }));
        break;

      case 'classes':
        const classSuggestions = [
          'Yoga', 'HIIT', 'Pilates', 'CrossFit', 'Spinning', 'Boxing',
          'Zumba', 'Barre', 'Dance', 'Swimming', 'Personal Training'
        ];
        suggestions = classSuggestions
          .filter(cls => cls.toLowerCase().includes(query))
          .map(cls => ({
            type: 'class',
            value: cls,
            label: cls
          }));
        break;

      case 'amenities':
        const amenitySuggestions = [
          'Pool', 'Sauna', 'Personal Training', 'Parking', 'Childcare',
          '24/7 Access', 'Locker Rooms', 'Showers', 'Café', 'Spa'
        ];
        suggestions = amenitySuggestions
          .filter(amenity => amenity.toLowerCase().includes(query))
          .map(amenity => ({
            type: 'amenity',
            value: amenity,
            label: amenity
          }));
        break;

      case 'locations':
        const locationSuggestions = [
          'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX',
          'Phoenix, AZ', 'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA'
        ];
        suggestions = locationSuggestions
          .filter(loc => loc.toLowerCase().includes(query))
          .map(loc => ({
            type: 'location',
            value: loc,
            label: loc
          }));
        break;
    }

    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    logger.error('Error getting search suggestions:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get search filters
router.get('/filters', (req, res) => {
  const filters = {
    priceRange: [
      { value: '$', label: 'Budget ($0-50)' },
      { value: '$$', label: 'Moderate ($51-100)' },
      { value: '$$$', label: 'Premium ($101-200)' },
      { value: '$$$$', label: 'Luxury ($200+)' }
    ],
    amenities: [
      'Pool', 'Sauna', 'Personal Training', 'Parking', 'Childcare',
      '24/7 Access', 'Locker Rooms', 'Showers', 'Café', 'Spa',
      'Wheelchair Access', 'Senior Programs', 'Adaptive Equipment'
    ],
    classes: [
      'Yoga', 'HIIT', 'Pilates', 'CrossFit', 'Spinning', 'Boxing',
      'Zumba', 'Barre', 'Dance', 'Swimming', 'Personal Training',
      'Martial Arts', 'Meditation', 'Breathwork'
    ],
    hours: [
      { value: '24/7', label: '24/7 Access' },
      { value: 'early', label: 'Early Morning (5-8 AM)' },
      { value: 'evening', label: 'Evening (6-10 PM)' },
      { value: 'weekend', label: 'Weekend Hours' }
    ]
  };

  res.json({
    success: true,
    data: filters
  });
});

// Helper function to calculate distance between two points
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

module.exports = router;
