const express = require('express');
const { body, validationResult, query } = require('express-validator');
const { protect, authorize } = require('../middleware/authMiddleware');
const Studio = require('../models/Studio');
const User = require('../models/User');
const scoringService = require('../services/scoringService');
const analyticsService = require('../services/analyticsService');
const logger = require('../utils/logger');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// Get admin dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const [
      totalStudios,
      activeStudios,
      totalUsers,
      recentStudios,
      topPerformingStudios
    ] = await Promise.all([
      Studio.countDocuments(),
      Studio.countDocuments({ isActive: true }),
      User.countDocuments(),
      Studio.find({ isActive: true })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name createdAt indexScore'),
      Studio.find({ isActive: true })
        .sort({ indexScore: -1 })
        .limit(5)
        .select('name indexScore viewCount affiliateClicks')
    ]);

    res.json({
      success: true,
      data: {
        totalStudios,
        activeStudios,
        totalUsers,
        recentStudios,
        topPerformingStudios
      }
    });
  } catch (error) {
    logger.error('Error fetching admin dashboard:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get all studios for admin
router.get('/studios', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString(),
  query('status').optional().isIn(['active', 'inactive', 'all'])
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

    const {
      page = 1,
      limit = 20,
      search = '',
      status = 'all'
    } = req.query;

    // Build filter
    const filter = {};
    if (status === 'active') filter.isActive = true;
    if (status === 'inactive') filter.isActive = false;

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { 'location.address': { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const [studios, total] = await Promise.all([
      Studio.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Studio.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: {
        studios,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching admin studios:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update studio status
router.patch('/studios/:id/status', [
  body('isActive').isBoolean().withMessage('isActive must be a boolean')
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

    const { id } = req.params;
    const { isActive } = req.body;

    const studio = await Studio.findByIdAndUpdate(
      id,
      { isActive },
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
      data: studio
    });
  } catch (error) {
    logger.error('Error updating studio status:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update studio verification
router.patch('/studios/:id/verify', [
  body('isVerified').isBoolean().withMessage('isVerified must be a boolean')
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

    const { id } = req.params;
    const { isVerified } = req.body;

    const studio = await Studio.findByIdAndUpdate(
      id,
      { isVerified },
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
      data: studio
    });
  } catch (error) {
    logger.error('Error updating studio verification:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Recalculate all studio scores
router.post('/studios/recalculate-scores', async (req, res) => {
  try {
    const results = await scoringService.updateAllStudioScores();
    
    const successCount = results.filter(r => r.success).length;
    const failureCount = results.filter(r => !r.success).length;

    res.json({
      success: true,
      message: `Recalculated scores for ${successCount} studios`,
      data: {
        total: results.length,
        success: successCount,
        failures: failureCount,
        results
      }
    });
  } catch (error) {
    logger.error('Error recalculating studio scores:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get all users
router.get('/users', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString(),
  query('role').optional().isIn(['user', 'admin', 'moderator'])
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

    const {
      page = 1,
      limit = 20,
      search = '',
      role
    } = req.query;

    // Build filter
    const filter = {};
    if (role) filter.role = role;

    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      User.find(filter)
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error fetching admin users:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update user role
router.patch('/users/:id/role', [
  body('role').isIn(['user', 'admin', 'moderator']).withMessage('Invalid role')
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

    const { id } = req.params;
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    logger.error('Error updating user role:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update user status
router.patch('/users/:id/status', [
  body('isActive').isBoolean().withMessage('isActive must be a boolean')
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

    const { id } = req.params;
    const { isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { isActive },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    logger.error('Error updating user status:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get analytics data
router.get('/analytics', [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601()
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

    const endDate = new Date(req.query.endDate || Date.now());
    const startDate = new Date(req.query.startDate || new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000));

    const analytics = await analyticsService.getDashboardAnalytics(startDate, endDate);

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    logger.error('Error fetching admin analytics:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Clean up old data
router.post('/cleanup', [
  body('daysToKeep').optional().isInt({ min: 1, max: 365 })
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

    const daysToKeep = req.body.daysToKeep || 90;
    const result = await analyticsService.cleanupOldData(daysToKeep);

    res.json({
      success: true,
      message: `Cleaned up data older than ${daysToKeep} days`,
      data: result
    });
  } catch (error) {
    logger.error('Error cleaning up data:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;
