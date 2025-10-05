const express = require('express');
const { query, body } = require('express-validator');
const { protect, authorize } = require('../middleware/authMiddleware');
const analyticsService = require('../services/analyticsService');
const Studio = require('../models/Studio');
const logger = require('../utils/logger');

const router = express.Router();

// Get dashboard analytics (admin only)
router.get('/dashboard', protect, authorize('admin'), [
  query('startDate').optional().isISO8601().withMessage('Start date must be valid ISO 8601 date'),
  query('endDate').optional().isISO8601().withMessage('End date must be valid ISO 8601 date')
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
    const startDate = new Date(req.query.startDate || new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000)); // 30 days ago

    const analytics = await analyticsService.getDashboardAnalytics(startDate, endDate);

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    logger.error('Error fetching dashboard analytics:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get search trends
router.get('/search-trends', protect, authorize('admin'), [
  query('startDate').optional().isISO8601(),
  query('endDate').optional().isISO8601(),
  query('interval').optional().isIn(['hour', 'day', 'week', 'month'])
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
    const interval = req.query.interval || 'day';

    const trends = await analyticsService.getSearchTrends(startDate, endDate, interval);

    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    logger.error('Error fetching search trends:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get studio performance analytics
router.get('/studio/:id', protect, authorize('admin'), [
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

    const { id } = req.params;
    const endDate = new Date(req.query.endDate || Date.now());
    const startDate = new Date(req.query.startDate || new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000));

    const studio = await Studio.findById(id);
    if (!studio) {
      return res.status(404).json({
        success: false,
        error: 'Studio not found'
      });
    }

    const performance = await analyticsService.getStudioPerformance(id, startDate, endDate);

    res.json({
      success: true,
      data: {
        studio: {
          id: studio._id,
          name: studio.name
        },
        performance
      }
    });
  } catch (error) {
    logger.error('Error fetching studio performance:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get user behavior analytics
router.get('/user/:id', protect, authorize('admin'), [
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

    const { id } = req.params;
    const endDate = new Date(req.query.endDate || Date.now());
    const startDate = new Date(req.query.startDate || new Date(endDate.getTime() - 30 * 24 * 60 * 60 * 1000));

    const behavior = await analyticsService.getUserBehavior(id, startDate, endDate);

    res.json({
      success: true,
      data: behavior
    });
  } catch (error) {
    logger.error('Error fetching user behavior:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Track custom event
router.post('/track', [
  body('eventType').isString().withMessage('Event type is required'),
  body('data').isObject().withMessage('Event data is required')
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

    const { eventType, data } = req.body;
    const { userId, sessionId } = req.body;

    // Track different event types
    switch (eventType) {
      case 'search':
        await analyticsService.trackSearch(
          data.query,
          data.filters,
          data.resultsCount,
          userId,
          sessionId
        );
        break;

      case 'click':
        await analyticsService.trackClick(
          data.studioId,
          data.studioName,
          data.eventType,
          data.source,
          userId,
          sessionId
        );
        break;

      case 'filter':
        await analyticsService.trackFilter(
          data.filterType,
          data.filterValue,
          data.action,
          userId,
          sessionId
        );
        break;

      case 'engagement':
        await analyticsService.trackEngagement(
          userId,
          sessionId,
          data.page,
          data.timeSpent,
          data.actions
        );
        break;

      case 'affiliate_click':
        await analyticsService.trackAffiliateClick(
          data.studioId,
          data.studioName,
          data.affiliateUrl,
          data.source,
          userId,
          sessionId
        );
        break;

      default:
        return res.status(400).json({
          success: false,
          error: 'Invalid event type'
        });
    }

    res.json({
      success: true,
      message: 'Event tracked successfully'
    });
  } catch (error) {
    logger.error('Error tracking event:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get analytics summary
router.get('/summary', protect, authorize('admin'), async (req, res) => {
  try {
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - 7 * 24 * 60 * 60 * 1000); // Last 7 days

    const [
      totalStudios,
      totalUsers,
      weeklyAnalytics,
      topStudios
    ] = await Promise.all([
      Studio.countDocuments({ isActive: true }),
      // User.countDocuments({ isActive: true }), // Uncomment when User model is available
      analyticsService.getDashboardAnalytics(startDate, endDate),
      Studio.find({ isActive: true })
        .sort({ viewCount: -1 })
        .limit(5)
        .select('name viewCount affiliateClicks')
    ]);

    res.json({
      success: true,
      data: {
        totalStudios,
        totalUsers: 0, // Placeholder
        weeklyAnalytics,
        topStudios
      }
    });
  } catch (error) {
    logger.error('Error fetching analytics summary:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Clean up old analytics data
router.post('/cleanup', protect, authorize('admin'), [
  body('daysToKeep').optional().isInt({ min: 1, max: 365 }).withMessage('Days to keep must be between 1 and 365')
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
      message: `Cleaned up analytics data older than ${daysToKeep} days`,
      data: result
    });
  } catch (error) {
    logger.error('Error cleaning up analytics data:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

module.exports = router;
