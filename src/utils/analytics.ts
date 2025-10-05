// Analytics tracking utilities for the Fitness Studio Index

export interface AnalyticsEvent {
  event: string;
  properties: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
}

export interface SearchAnalytics {
  query: string;
  filters: Record<string, any>;
  resultsCount: number;
  timestamp: number;
}

export interface FilterAnalytics {
  filterType: string;
  filterValue: string;
  action: 'applied' | 'removed';
  timestamp: number;
}

export interface AffiliateClickAnalytics {
  studioId: string;
  studioName: string;
  affiliateUrl: string;
  timestamp: number;
  source: 'studio_card' | 'profile_page' | 'comparison' | 'ranking';
}

export interface SignupAnalytics {
  source: 'newsletter' | 'affiliate' | 'direct';
  timestamp: number;
  email?: string;
}

class AnalyticsTracker {
  private sessionId: string;
  private events: AnalyticsEvent[] = [];
  private isEnabled: boolean = true;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.loadStoredEvents();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private loadStoredEvents(): void {
    try {
      const stored = localStorage.getItem('fitness_studio_analytics');
      if (stored) {
        this.events = JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Failed to load stored analytics events:', error);
    }
  }

  private saveEvents(): void {
    try {
      localStorage.setItem('fitness_studio_analytics', JSON.stringify(this.events));
    } catch (error) {
      console.warn('Failed to save analytics events:', error);
    }
  }

  private track(event: string, properties: Record<string, any> = {}): void {
    if (!this.isEnabled) return;

    const analyticsEvent: AnalyticsEvent = {
      event,
      properties,
      timestamp: Date.now(),
      sessionId: this.sessionId
    };

    this.events.push(analyticsEvent);
    this.saveEvents();

    // In a real implementation, this would send to analytics service
    console.log('Analytics Event:', analyticsEvent);
  }

  // Search tracking
  trackSearch(query: string, filters: Record<string, any>, resultsCount: number): void {
    this.track('search', {
      query,
      filters,
      resultsCount,
      searchType: 'studio_search'
    });
  }

  // Filter tracking
  trackFilterApplied(filterType: string, filterValue: string): void {
    this.track('filter_applied', {
      filterType,
      filterValue,
      action: 'applied'
    });
  }

  trackFilterRemoved(filterType: string, filterValue: string): void {
    this.track('filter_removed', {
      filterType,
      filterValue,
      action: 'removed'
    });
  }

  // Studio interaction tracking
  trackStudioView(studioId: string, studioName: string, source: string): void {
    this.track('studio_view', {
      studioId,
      studioName,
      source
    });
  }

  trackStudioProfileOpen(studioId: string, studioName: string): void {
    this.track('studio_profile_open', {
      studioId,
      studioName
    });
  }

  trackStudioComparison(studioIds: string[]): void {
    this.track('studio_comparison', {
      studioIds,
      comparisonCount: studioIds.length
    });
  }

  // Affiliate tracking
  trackAffiliateClick(studioId: string, studioName: string, affiliateUrl: string, source: string): void {
    this.track('affiliate_click', {
      studioId,
      studioName,
      affiliateUrl,
      source
    });
  }

  // Ranking tracking
  trackRankingView(category: string): void {
    this.track('ranking_view', {
      category
    });
  }

  trackRankingStudioClick(studioId: string, studioName: string, rank: number, category: string): void {
    this.track('ranking_studio_click', {
      studioId,
      studioName,
      rank,
      category
    });
  }

  // Signup tracking
  trackNewsletterSignup(email: string): void {
    this.track('newsletter_signup', {
      email,
      source: 'newsletter'
    });
  }

  trackAffiliateSignup(studioId: string, studioName: string): void {
    this.track('affiliate_signup', {
      studioId,
      studioName,
      source: 'affiliate'
    });
  }

  // Page view tracking
  trackPageView(page: string, referrer?: string): void {
    this.track('page_view', {
      page,
      referrer
    });
  }

  // User engagement tracking
  trackEngagement(action: string, properties: Record<string, any> = {}): void {
    this.track('engagement', {
      action,
      ...properties
    });
  }

  // Error tracking
  trackError(error: string, context: Record<string, any> = {}): void {
    this.track('error', {
      error,
      context
    });
  }

  // Get analytics data
  getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  getEventsByType(eventType: string): AnalyticsEvent[] {
    return this.events.filter(event => event.event === eventType);
  }

  getSearchAnalytics(): SearchAnalytics[] {
    return this.events
      .filter(event => event.event === 'search')
      .map(event => ({
        query: event.properties.query,
        filters: event.properties.filters,
        resultsCount: event.properties.resultsCount,
        timestamp: event.timestamp
      }));
  }

  getAffiliateClicks(): AffiliateClickAnalytics[] {
    return this.events
      .filter(event => event.event === 'affiliate_click')
      .map(event => ({
        studioId: event.properties.studioId,
        studioName: event.properties.studioName,
        affiliateUrl: event.properties.affiliateUrl,
        timestamp: event.timestamp,
        source: event.properties.source
      }));
  }

  getFilterUsage(): FilterAnalytics[] {
    const applied = this.events
      .filter(event => event.event === 'filter_applied')
      .map(event => ({
        filterType: event.properties.filterType,
        filterValue: event.properties.filterValue,
        action: 'applied' as const,
        timestamp: event.timestamp
      }));

    const removed = this.events
      .filter(event => event.event === 'filter_removed')
      .map(event => ({
        filterType: event.properties.filterType,
        filterValue: event.properties.filterValue,
        action: 'removed' as const,
        timestamp: event.timestamp
      }));

    return [...applied, ...removed].sort((a, b) => b.timestamp - a.timestamp);
  }

  // Export analytics data
  exportAnalytics(): string {
    return JSON.stringify({
      sessionId: this.sessionId,
      events: this.events,
      exportedAt: new Date().toISOString()
    }, null, 2);
  }

  // Clear analytics data
  clearAnalytics(): void {
    this.events = [];
    localStorage.removeItem('fitness_studio_analytics');
  }

  // Enable/disable tracking
  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  isTrackingEnabled(): boolean {
    return this.isEnabled;
  }
}

// Create singleton instance
export const analytics = new AnalyticsTracker();

// Convenience functions for common tracking
export const trackSearch = (query: string, filters: Record<string, any>, resultsCount: number) => {
  analytics.trackSearch(query, filters, resultsCount);
};

export const trackFilterApplied = (filterType: string, filterValue: string) => {
  analytics.trackFilterApplied(filterType, filterValue);
};

export const trackFilterRemoved = (filterType: string, filterValue: string) => {
  analytics.trackFilterRemoved(filterType, filterValue);
};

export const trackStudioView = (studioId: string, studioName: string, source: string) => {
  analytics.trackStudioView(studioId, studioName, source);
};

export const trackAffiliateClick = (studioId: string, studioName: string, affiliateUrl: string, source: string) => {
  analytics.trackAffiliateClick(studioId, studioName, affiliateUrl, source);
};

export const trackPageView = (page: string, referrer?: string) => {
  analytics.trackPageView(page, referrer);
};

export const trackNewsletterSignup = (email: string) => {
  analytics.trackNewsletterSignup(email);
};
