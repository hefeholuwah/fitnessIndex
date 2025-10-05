const express = require('express');
const { query } = require('express-validator');
const Studio = require('../models/Studio');
const { optionalAuth } = require('../middleware/authMiddleware');
const analyticsService = require('../services/analyticsService');
const logger = require('../utils/logger');

const router = express.Router();

// Get rankings by category
router.get('/', [
  query('category').optional().isIn(['overall', 'affordability', 'cleanliness', 'accessibility', 'trainers', 'classes', 'amenities', 'location', 'reviews']),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('location').optional().isString().trim()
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
      category = 'overall',
      limit = 10,
      location
    } = req.query;

    let studios;

    if (location) {
      // Parse location (assuming format: "lat,lng" or "city,state")
      const [lat, lng] = location.split(',').map(coord => parseFloat(coord));
      
      if (!isNaN(lat) && !isNaN(lng)) {
        // Geographic search
        studios = await Studio.findNearby(lat, lng, 50); // 50km radius
      } else {
        // Text search
        studios = await Studio.find({
          $or: [
            { 'location.city': { $regex: location, $options: 'i' } },
            { 'location.state': { $regex: location, $options: 'i' } },
            { 'location.address': { $regex: location, $options: 'i' } }
          ],
          isActive: true
        });
      }
    } else {
      studios = await Studio.find({ isActive: true });
    }

    // Sort by category
    const sortField = category === 'overall' ? 'indexScore' : `scoringFactors.${category}`;
    studios.sort((a, b) => {
      const aScore = category === 'overall' ? a.indexScore : a.scoringFactors[category];
      const bScore = category === 'overall' ? b.indexScore : b.scoringFactors[category];
      return bScore - aScore;
    });

    // Limit results
    studios = studios.slice(0, parseInt(limit));

    // Add ranking position
    const rankedStudios = studios.map((studio, index) => ({
      ...studio.toObject(),
      ranking: index + 1
    }));

    // Track ranking view
    analyticsService.trackClick(
      null,
      'Rankings',
      'ranking_view',
      category,
      req.user?.id,
      req.sessionId
    );

    res.json({
      success: true,
      data: {
        category,
        rankings: rankedStudios,
        total: studios.length,
        lastUpdated: new Date().toISOString()
      }
    });
  } catch (error) {
    logger.error('Error fetching rankings:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get top studios by category
router.get('/top/:category', [
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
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

    const { category } = req.params;
    const limit = parseInt(req.query.limit) || 10;

    const validCategories = ['overall', 'affordability', 'cleanliness', 'accessibility', 'trainers', 'classes', 'amenities', 'location', 'reviews'];
    
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid category'
      });
    }

    const studios = await Studio.getTopStudios(limit, category);

    // Add ranking position
    const rankedStudios = studios.map((studio, index) => ({
      ...studio.toObject(),
      ranking: index + 1
    }));

    res.json({
      success: true,
      data: {
        category,
        rankings: rankedStudios,
        total: studios.length
      }
    });
  } catch (error) {
    logger.error('Error fetching top studios:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get studio comparison data
router.get('/compare', [
  query('ids').isString().withMessage('Studio IDs are required'),
  query('ids').custom((value) => {
    const ids = value.split(',');
    if (ids.length < 2 || ids.length > 3) {
      throw new Error('Must provide 2-3 studio IDs for comparison');
    }
    return true;
  })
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

    const studioIds = req.query.ids.split(',');
    const studios = await Studio.find({
      _id: { $in: studioIds },
      isActive: true
    });

    if (studios.length !== studioIds.length) {
      return res.status(404).json({
        success: false,
        error: 'One or more studios not found'
      });
    }

    // Track comparison
    analyticsService.trackClick(
      null,
      'Comparison',
      'comparison',
      'studio_comparison',
      req.user?.id,
      req.sessionId
    );

    res.json({
      success: true,
      data: {
        studios,
        comparisonCount: studios.length,
        comparedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    logger.error('Error fetching comparison data:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get ranking categories
router.get('/categories', (req, res) => {
  const categories = [
    {
      id: 'overall',
      name: 'Overall Score',
      description: 'Combined score across all factors'
    },
    {
      id: 'affordability',
      name: 'Most Affordable',
      description: 'Best value for money'
    },
    {
      id: 'cleanliness',
      name: 'Cleanest',
      description: 'Facility cleanliness and maintenance'
    },
    {
      id: 'accessibility',
      name: 'Most Accessible',
      description: 'Inclusive features and adaptive programs'
    },
    {
      id: 'trainers',
      name: 'Best Trainers',
      description: 'Quality and certification of instructors'
    },
    {
      id: 'classes',
      name: 'Best Classes',
      description: 'Variety and quality of fitness programs'
    },
    {
      id: 'amenities',
      name: 'Best Amenities',
      description: 'Available facilities and equipment'
    },
    {
      id: 'location',
      name: 'Best Location',
      description: 'Convenience and accessibility'
    },
    {
      id: 'reviews',
      name: 'Highest Rated',
      description: 'Customer satisfaction scores'
    }
  ];

  res.json({
    success: true,
    data: categories
  });
});

// Get ranking statistics
router.get('/stats', async (req, res) => {
  try {
    const [
      totalStudios,
      averageScore,
      scoreDistribution,
      topPerformingStudios
    ] = await Promise.all([
      Studio.countDocuments({ isActive: true }),
      Studio.aggregate([
        { $match: { isActive: true } },
        { $group: { _id: null, avgScore: { $avg: '$indexScore' } } }
      ]),
      Studio.aggregate([
        { $match: { isActive: true } },
        {
          $bucket: {
            groupBy: '$indexScore',
            boundaries: [0, 20, 40, 60, 80, 100],
            default: 'Other',
            output: {
              count: { $sum: 1 }
            }
          }
        }
      ]),
      Studio.find({ isActive: true })
        .sort({ indexScore: -1 })
        .limit(5)
        .select('name indexScore')
    ]);

    res.json({
      success: true,
      data: {
        totalStudios,
        averageScore: averageScore[0]?.avgScore || 0,
        scoreDistribution,
        topPerformingStudios
      }
    });
  } catch (error) {
    logger.error('Error fetching ranking stats:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;
