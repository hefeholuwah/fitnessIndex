const mongoose = require('mongoose');

const searchEventSchema = new mongoose.Schema({
  query: String,
  filters: mongoose.Schema.Types.Mixed,
  resultsCount: Number,
  userId: String,
  sessionId: String,
  timestamp: { type: Date, default: Date.now }
});

const clickEventSchema = new mongoose.Schema({
  studioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Studio' },
  studioName: String,
  eventType: { 
    type: String, 
    enum: ['studio_view', 'profile_open', 'affiliate_click', 'comparison', 'ranking_click'] 
  },
  source: String,
  userId: String,
  sessionId: String,
  timestamp: { type: Date, default: Date.now }
});

const filterEventSchema = new mongoose.Schema({
  filterType: String,
  filterValue: String,
  action: { type: String, enum: ['applied', 'removed'] },
  userId: String,
  sessionId: String,
  timestamp: { type: Date, default: Date.now }
});

const userEngagementSchema = new mongoose.Schema({
  userId: String,
  sessionId: String,
  page: String,
  timeSpent: Number, // in seconds
  actions: [String],
  timestamp: { type: Date, default: Date.now }
});

const affiliateClickSchema = new mongoose.Schema({
  studioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Studio' },
  studioName: String,
  affiliateUrl: String,
  source: String,
  userId: String,
  sessionId: String,
  timestamp: { type: Date, default: Date.now }
});

// Create models
const SearchEvent = mongoose.model('SearchEvent', searchEventSchema);
const ClickEvent = mongoose.model('ClickEvent', clickEventSchema);
const FilterEvent = mongoose.model('FilterEvent', filterEventSchema);
const UserEngagement = mongoose.model('UserEngagement', userEngagementSchema);
const AffiliateClick = mongoose.model('AffiliateClick', affiliateClickSchema);

// Analytics aggregation methods
const getSearchAnalytics = async (startDate, endDate) => {
  return await SearchEvent.aggregate([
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
        _id: null,
        totalSearches: { $sum: 1 },
        averageResults: { $avg: '$resultsCount' },
        uniqueUsers: { $addToSet: '$userId' }
      }
    },
    {
      $project: {
        totalSearches: 1,
        averageResults: { $round: ['$averageResults', 2] },
        uniqueUsers: { $size: '$uniqueUsers' }
      }
    }
  ]);
};

const getTopQueries = async (startDate, endDate, limit = 10) => {
  return await SearchEvent.aggregate([
    {
      $match: {
        timestamp: {
          $gte: startDate,
          $lte: endDate
        },
        query: { $exists: true, $ne: '' }
      }
    },
    {
      $group: {
        _id: '$query',
        count: { $sum: 1 }
      }
    },
    {
      $sort: { count: -1 }
    },
    {
      $limit: limit
    }
  ]);
};

const getFilterUsage = async (startDate, endDate) => {
  return await FilterEvent.aggregate([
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
        _id: '$filterType',
        count: { $sum: 1 },
        applied: {
          $sum: { $cond: [{ $eq: ['$action', 'applied'] }, 1, 0] }
        },
        removed: {
          $sum: { $cond: [{ $eq: ['$action', 'removed'] }, 1, 0] }
        }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);
};

const getAffiliateAnalytics = async (startDate, endDate) => {
  return await AffiliateClick.aggregate([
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
        _id: '$studioId',
        studioName: { $first: '$studioName' },
        clicks: { $sum: 1 }
      }
    },
    {
      $sort: { clicks: -1 }
    }
  ]);
};

const getUserEngagement = async (startDate, endDate) => {
  return await UserEngagement.aggregate([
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
        _id: null,
        totalSessions: { $addToSet: '$sessionId' },
        averageTimeSpent: { $avg: '$timeSpent' },
        totalPageViews: { $sum: 1 }
      }
    },
    {
      $project: {
        totalSessions: { $size: '$totalSessions' },
        averageTimeSpent: { $round: ['$averageTimeSpent', 2] },
        totalPageViews: 1
      }
    }
  ]);
};

module.exports = {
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
};
