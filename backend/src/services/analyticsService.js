const {
  SearchEvent,
  ClickEvent,
  FilterEvent,
  UserEngagement,
  AffiliateClick,
  getSearchAnalytics,
  getTopQueries,
  getFilterUsage,
  getAffiliateAnalytics,
  getUserEngagement
} = require('../models/Analytics');
const logger = require('../utils/logger');

class AnalyticsService {
  // Track search event
  async trackSearch(query, filters, resultsCount, userId = null, sessionId = null) {
    try {
      const searchEvent = new SearchEvent({
        query,
        filters,
        resultsCount,
        userId,
        sessionId
      });

      await searchEvent.save();
      logger.info(`Search tracked: "${query}" - ${resultsCount} results`);
    } catch (error) {
      logger.error('Error tracking search:', error);
    }
  }

  // Track click event
  async trackClick(studioId, studioName, eventType, source, userId = null, sessionId = null) {
    try {
      const clickEvent = new ClickEvent({
        studioId,
        studioName,
        eventType,
        source,
        userId,
        sessionId
      });

      await clickEvent.save();
      logger.info(`Click tracked: ${eventType} for ${studioName}`);
    } catch (error) {
      logger.error('Error tracking click:', error);
    }
  }

  // Track filter event
  async trackFilter(filterType, filterValue, action, userId = null, sessionId = null) {
    try {
      const filterEvent = new FilterEvent({
        filterType,
        filterValue,
        action,
        userId,
        sessionId
      });

      await filterEvent.save();
      logger.info(`Filter tracked: ${action} ${filterType}: ${filterValue}`);
    } catch (error) {
      logger.error('Error tracking filter:', error);
    }
  }

  // Track user engagement
  async trackEngagement(userId, sessionId, page, timeSpent, actions = []) {
    try {
      const engagement = new UserEngagement({
        userId,
        sessionId,
        page,
        timeSpent,
        actions
      });

      await engagement.save();
      logger.info(`Engagement tracked: ${page} - ${timeSpent}s`);
    } catch (error) {
      logger.error('Error tracking engagement:', error);
    }
  }

  // Track affiliate click
  async trackAffiliateClick(studioId, studioName, affiliateUrl, source, userId = null, sessionId = null) {
    try {
      const affiliateClick = new AffiliateClick({
        studioId,
        studioName,
        affiliateUrl,
        source,
        userId,
        sessionId
      });

      await affiliateClick.save();
      logger.info(`Affiliate click tracked: ${studioName} - ${source}`);
    } catch (error) {
      logger.error('Error tracking affiliate click:', error);
    }
  }

  // Get analytics dashboard data
  async getDashboardAnalytics(startDate, endDate) {
    try {
      const [
        searchAnalytics,
        topQueries,
        filterUsage,
        affiliateAnalytics,
        userEngagement
      ] = await Promise.all([
        getSearchAnalytics(startDate, endDate),
        getTopQueries(startDate, endDate),
        getFilterUsage(startDate, endDate),
        getAffiliateAnalytics(startDate, endDate),
        getUserEngagement(startDate, endDate)
      ]);

      return {
        searchAnalytics: searchAnalytics[0] || {
          totalSearches: 0,
          averageResults: 0,
          uniqueUsers: 0
        },
        topQueries: topQueries.map(q => ({
          query: q._id,
          count: q.count
        })),
        filterUsage: filterUsage.map(f => ({
          filterType: f._id,
          count: f.count,
          applied: f.applied,
          removed: f.removed
        })),
        affiliateAnalytics: {
          totalClicks: affiliateAnalytics.reduce((sum, a) => sum + a.clicks, 0),
          topStudios: affiliateAnalytics.slice(0, 10).map(s => ({
            studioId: s._id,
            studioName: s.studioName,
            clicks: s.clicks
          }))
        },
        userEngagement: userEngagement[0] || {
          totalSessions: 0,
          averageTimeSpent: 0,
          totalPageViews: 0
        }
      };
    } catch (error) {
      logger.error('Error getting dashboard analytics:', error);
      throw error;
    }
  }

  // Get search trends
  async getSearchTrends(startDate, endDate, interval = 'day') {
    try {
      const groupBy = interval === 'hour' ? {
        year: { $year: '$timestamp' },
        month: { $month: '$timestamp' },
        day: { $dayOfMonth: '$timestamp' },
        hour: { $hour: '$timestamp' }
      } : {
        year: { $year: '$timestamp' },
        month: { $month: '$timestamp' },
        day: { $dayOfMonth: '$timestamp' }
      };

      const trends = await SearchEvent.aggregate([
        {
          $match: {
            timestamp: {
              $gte: startDate,
              $lte: endDate
            }
          }
        },
        {
          $group: {
            _id: groupBy,
            searches: { $sum: 1 },
            uniqueUsers: { $addToSet: '$userId' }
          }
        },
        {
          $project: {
            date: {
              $dateFromParts: {
                year: '$_id.year',
                month: '$_id.month',
                day: '$_id.day',
                ...(interval === 'hour' && { hour: '$_id.hour' })
              }
            },
            searches: 1,
            uniqueUsers: { $size: '$uniqueUsers' }
          }
        },
        {
          $sort: { date: 1 }
        }
      ]);

      return trends;
    } catch (error) {
      logger.error('Error getting search trends:', error);
      throw error;
    }
  }

  // Get studio performance analytics
  async getStudioPerformance(studioId, startDate, endDate) {
    try {
      const [views, clicks, affiliateClicks] = await Promise.all([
        ClickEvent.countDocuments({
          studioId,
          eventType: 'studio_view',
          timestamp: { $gte: startDate, $lte: endDate }
        }),
        ClickEvent.countDocuments({
          studioId,
          eventType: { $in: ['profile_open', 'comparison', 'ranking_click'] },
          timestamp: { $gte: startDate, $lte: endDate }
        }),
        AffiliateClick.countDocuments({
          studioId,
          timestamp: { $gte: startDate, $lte: endDate }
        })
      ]);

      return {
        views,
        clicks,
        affiliateClicks,
        clickThroughRate: views > 0 ? (clicks / views) : 0,
        affiliateClickThroughRate: views > 0 ? (affiliateClicks / views) : 0
      };
    } catch (error) {
      logger.error('Error getting studio performance:', error);
      throw error;
    }
  }

  // Get user behavior analytics
  async getUserBehavior(userId, startDate, endDate) {
    try {
      const [searches, clicks, filters, engagement] = await Promise.all([
        SearchEvent.find({ userId, timestamp: { $gte: startDate, $lte: endDate } }),
        ClickEvent.find({ userId, timestamp: { $gte: startDate, $lte: endDate } }),
        FilterEvent.find({ userId, timestamp: { $gte: startDate, $lte: endDate } }),
        UserEngagement.find({ userId, timestamp: { $gte: startDate, $lte: endDate } })
      ]);

      return {
        totalSearches: searches.length,
        totalClicks: clicks.length,
        totalFilters: filters.length,
        averageTimeSpent: engagement.reduce((sum, e) => sum + e.timeSpent, 0) / engagement.length || 0,
        favoriteStudios: [...new Set(clicks.map(c => c.studioId))],
        searchHistory: searches.map(s => ({
          query: s.query,
          filters: s.filters,
          resultsCount: s.resultsCount,
          timestamp: s.timestamp
        }))
      };
    } catch (error) {
      logger.error('Error getting user behavior:', error);
      throw error;
    }
  }

  // Clean up old analytics data
  async cleanupOldData(daysToKeep = 90) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      const [searchResult, clickResult, filterResult, engagementResult, affiliateResult] = await Promise.all([
        SearchEvent.deleteMany({ timestamp: { $lt: cutoffDate } }),
        ClickEvent.deleteMany({ timestamp: { $lt: cutoffDate } }),
        FilterEvent.deleteMany({ timestamp: { $lt: cutoffDate } }),
        UserEngagement.deleteMany({ timestamp: { $lt: cutoffDate } }),
        AffiliateClick.deleteMany({ timestamp: { $lt: cutoffDate } })
      ]);

      logger.info(`Cleaned up analytics data older than ${daysToKeep} days:`, {
        searches: searchResult.deletedCount,
        clicks: clickResult.deletedCount,
        filters: filterResult.deletedCount,
        engagement: engagementResult.deletedCount,
        affiliateClicks: affiliateResult.deletedCount
      });

      return {
        searches: searchResult.deletedCount,
        clicks: clickResult.deletedCount,
        filters: filterResult.deletedCount,
        engagement: engagementResult.deletedCount,
        affiliateClicks: affiliateResult.deletedCount
      };
    } catch (error) {
      logger.error('Error cleaning up old data:', error);
      throw error;
    }
  }
}

module.exports = new AnalyticsService();
