const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Studio = require('../models/Studio');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
const scoringService = require('../services/scoringService');
const analyticsService = require('../services/analyticsService');
const logger = require('../utils/logger');

const router = express.Router();

// Get all studios with filtering and pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('search').optional().isString().trim(),
  query('priceRange').optional().isArray(),
  query('amenities').optional().isArray(),
  query('classes').optional().isArray(),
  query('rating').optional().isFloat({ min: 0, max: 5 }),
  query('sortBy').optional().isIn(['indexScore', 'rating', 'name', 'createdAt']),
  query('sortOrder').optional().isIn(['asc', 'desc'])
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
      page = 1,
      limit = 20,
      search = '',
      priceRange = [],
      amenities = [],
      classes = [],
      rating = 0,
      sortBy = 'indexScore',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    // Text search
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.address': { $regex: search, $options: 'i' } }
      ];
    }

    // Price range filter
    if (priceRange.length > 0) {
      filter.priceRange = { $in: priceRange };
    }

    // Rating filter
    if (rating > 0) {
      filter.rating = { $gte: rating };
    }

    // Amenities filter
    if (amenities.length > 0) {
      filter.amenities = { $all: amenities };
    }

    // Classes filter
    if (classes.length > 0) {
      filter.classes = { $in: classes };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Execute query
    const [studios, total] = await Promise.all([
      Studio.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Studio.countDocuments(filter)
    ]);

    // Track search analytics
    if (search || priceRange.length > 0 || amenities.length > 0 || classes.length > 0) {
      analyticsService.trackSearch(
        search,
        { priceRange, amenities, classes, rating },
        studios.length,
        req.user?.id,
        req.sessionId
      );
    }

    res.json({
      success: true,
      data: {
        studios,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
          hasMore: skip + studios.length < total
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching studios:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get studio by ID
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const studio = await Studio.findById(req.params.id);

    if (!studio || !studio.isActive) {
      return res.status(404).json({
        success: false,
        error: 'Studio not found'
      });
    }

    // Track studio view
    analyticsService.trackClick(
      studio._id,
      studio.name,
      'studio_view',
      'studio_detail',
      req.user?.id,
      req.sessionId
    );

    // Increment view count
    await Studio.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });

    res.json({
      success: true,
      data: studio
    });
  } catch (error) {
    logger.error('Error fetching studio:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get studio profile (detailed view)
router.get('/:id/profile', optionalAuth, async (req, res) => {
  try {
    const studio = await Studio.findById(req.params.id);

    if (!studio || !studio.isActive) {
      return res.status(404).json({
        success: false,
        error: 'Studio not found'
      });
    }

    // Track profile open
    analyticsService.trackClick(
      studio._id,
      studio.name,
      'profile_open',
      'studio_profile',
      req.user?.id,
      req.sessionId
    );

    res.json({
      success: true,
      data: studio
    });
  } catch (error) {
    logger.error('Error fetching studio profile:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Track affiliate click
router.post('/:id/affiliate-click', optionalAuth, async (req, res) => {
  try {
    const studio = await Studio.findById(req.params.id);

    if (!studio || !studio.isActive) {
      return res.status(404).json({
        success: false,
        error: 'Studio not found'
      });
    }

    // Track affiliate click
    analyticsService.trackAffiliateClick(
      studio._id,
      studio.name,
      studio.affiliateUrl,
      req.body.source || 'unknown',
      req.user?.id,
      req.sessionId
    );

    // Increment affiliate click count
    await Studio.findByIdAndUpdate(req.params.id, { $inc: { affiliateClicks: 1 } });

    res.json({
      success: true,
      message: 'Affiliate click tracked',
      data: {
        affiliateUrl: studio.affiliateUrl
      }
    });
  } catch (error) {
    logger.error('Error tracking affiliate click:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get nearby studios
router.get('/nearby/:lat/:lng', [
  query('maxDistance').optional().isFloat({ min: 0, max: 100 }).withMessage('Max distance must be between 0 and 100 km')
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

    const { lat, lng } = req.params;
    const maxDistance = parseFloat(req.query.maxDistance) || 10;

    const studios = await Studio.findNearby(parseFloat(lat), parseFloat(lng), maxDistance);

    res.json({
      success: true,
      data: studios
    });
  } catch (error) {
    logger.error('Error fetching nearby studios:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Create studio (admin only)
router.post('/', [
  protect,
  body('name').notEmpty().withMessage('Name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('location.lat').isFloat().withMessage('Valid latitude is required'),
  body('location.lng').isFloat().withMessage('Valid longitude is required'),
  body('location.address').notEmpty().withMessage('Address is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('hours').notEmpty().withMessage('Hours are required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const studio = new Studio(req.body);
    await studio.save();

    // Calculate initial scores
    await scoringService.updateStudioScores(studio._id);

    res.status(201).json({
      success: true,
      data: studio
    });
  } catch (error) {
    logger.error('Error creating studio:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update studio (admin only)
router.put('/:id', protect, async (req, res) => {
  try {
    const studio = await Studio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!studio) {
      return res.status(404).json({
        success: false,
        error: 'Studio not found'
      });
    }

    // Recalculate scores
    await scoringService.updateStudioScores(studio._id);

    res.json({
      success: true,
      data: studio
    });
  } catch (error) {
    logger.error('Error updating studio:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Delete studio (admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const studio = await Studio.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!studio) {
      return res.status(404).json({
        success: false,
        error: 'Studio not found'
      });
    }

    res.json({
      success: true,
      message: 'Studio deactivated successfully'
    });
  } catch (error) {
    logger.error('Error deleting studio:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;
