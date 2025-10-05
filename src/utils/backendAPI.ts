// Backend API utilities for serving gym data, scores, and rankings

export interface BackendConfig {
  baseUrl: string;
  apiKey?: string;
  timeout: number;
}

export interface StudioAPIResponse {
  studios: any[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface RankingAPIResponse {
  rankings: {
    overall: any[];
    affordability: any[];
    cleanliness: any[];
    accessibility: any[];
    trainers: any[];
    classes: any[];
    amenities: any[];
    location: any[];
    reviews: any[];
  };
  lastUpdated: string;
}

export interface SearchAPIResponse {
  studios: any[];
  filters: {
    priceRange: string[];
    amenities: string[];
    classes: string[];
    locations: string[];
  };
  total: number;
  searchTime: number;
}

export interface AnalyticsAPIResponse {
  searchAnalytics: {
    totalSearches: number;
    averageResults: number;
    topQueries: Array<{ query: string; count: number }>;
    searchTrends: Array<{ date: string; searches: number }>;
  };
  filterAnalytics: {
    mostUsedFilters: Array<{ filter: string; count: number }>;
    filterCombinations: Array<{ filters: string[]; count: number }>;
  };
  affiliateAnalytics: {
    totalClicks: number;
    clickThroughRate: number;
    topStudios: Array<{ studioId: string; studioName: string; clicks: number }>;
  };
  userEngagement: {
    averageSessionTime: number;
    pageViews: number;
    bounceRate: number;
    returnVisitors: number;
  };
}

// Mock backend API service for development
export class MockBackendAPI {
  private config: BackendConfig;
  private mockData: any[];

  constructor(config: BackendConfig) {
    this.config = config;
    this.mockData = [];
  }

  async getStudios(params: {
    page?: number;
    limit?: number;
    search?: string;
    filters?: Record<string, any>;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<StudioAPIResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const { page = 1, limit = 20, search = '', filters = {}, sortBy = 'indexScore', sortOrder = 'desc' } = params;
    
    // In a real implementation, this would make an actual API call
    let filteredData = [...this.mockData];
    
    // Apply search filter
    if (search) {
      filteredData = filteredData.filter(studio =>
        studio.name.toLowerCase().includes(search.toLowerCase()) ||
        studio.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Apply other filters
    if (filters.priceRange && filters.priceRange.length > 0) {
      filteredData = filteredData.filter(studio =>
        filters.priceRange.includes(studio.priceRange)
      );
    }
    
    if (filters.amenities && filters.amenities.length > 0) {
      filteredData = filteredData.filter(studio =>
        filters.amenities.some((amenity: string) => studio.amenities.includes(amenity))
      );
    }
    
    if (filters.classes && filters.classes.length > 0) {
      filteredData = filteredData.filter(studio =>
        filters.classes.some((className: string) => studio.classes.includes(className))
      );
    }
    
    // Apply sorting
    filteredData.sort((a, b) => {
      const aValue = a[sortBy] || 0;
      const bValue = b[sortBy] || 0;
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filteredData.slice(startIndex, endIndex);
    
    return {
      studios: paginatedData,
      total: filteredData.length,
      page,
      limit,
      hasMore: endIndex < filteredData.length
    };
  }

  async getRankings(category: string = 'overall'): Promise<RankingAPIResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // In a real implementation, this would fetch rankings from the database
    const mockRankings = {
      overall: this.mockData.sort((a, b) => (b.indexScore || 0) - (a.indexScore || 0)),
      affordability: this.mockData.sort((a, b) => (b.affordabilityScore || 0) - (a.affordabilityScore || 0)),
      cleanliness: this.mockData.sort((a, b) => (b.cleanlinessScore || 0) - (a.cleanlinessScore || 0)),
      accessibility: this.mockData.sort((a, b) => (b.accessibilityScore || 0) - (a.accessibilityScore || 0)),
      trainers: this.mockData.sort((a, b) => (b.trainersScore || 0) - (a.trainersScore || 0)),
      classes: this.mockData.sort((a, b) => (b.classesScore || 0) - (a.classesScore || 0)),
      amenities: this.mockData.sort((a, b) => (b.amenitiesScore || 0) - (a.amenitiesScore || 0)),
      location: this.mockData.sort((a, b) => (b.locationScore || 0) - (a.locationScore || 0)),
      reviews: this.mockData.sort((a, b) => (b.reviewsScore || 0) - (a.reviewsScore || 0))
    };

    return {
      rankings: mockRankings,
      lastUpdated: new Date().toISOString()
    };
  }

  async searchStudios(query: string, filters: Record<string, any> = {}): Promise<SearchAPIResponse> {
    const startTime = Date.now();
    
    const response = await this.getStudios({
      search: query,
      filters,
      limit: 50
    });
    
    const searchTime = Date.now() - startTime;
    
    return {
      studios: response.studios,
      filters: {
        priceRange: ['$', '$$', '$$$', '$$$$'],
        amenities: ['Pool', 'Sauna', 'Personal Training', 'Parking', 'Childcare'],
        classes: ['Yoga', 'HIIT', 'Pilates', 'CrossFit', 'Spinning'],
        locations: ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island']
      },
      total: response.total,
      searchTime
    };
  }

  async getAnalytics(): Promise<AnalyticsAPIResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    return {
      searchAnalytics: {
        totalSearches: 1250,
        averageResults: 12.5,
        topQueries: [
          { query: 'yoga studio', count: 150 },
          { query: 'gym near me', count: 120 },
          { query: 'crossfit', count: 95 },
          { query: 'pilates', count: 80 },
          { query: 'personal training', count: 65 }
        ],
        searchTrends: [
          { date: '2024-02-01', searches: 45 },
          { date: '2024-02-02', searches: 52 },
          { date: '2024-02-03', searches: 48 },
          { date: '2024-02-04', searches: 61 },
          { date: '2024-02-05', searches: 55 }
        ]
      },
      filterAnalytics: {
        mostUsedFilters: [
          { filter: 'priceRange', count: 320 },
          { filter: 'amenities', count: 280 },
          { filter: 'classes', count: 250 },
          { filter: 'rating', count: 180 }
        ],
        filterCombinations: [
          { filters: ['priceRange', 'amenities'], count: 150 },
          { filters: ['classes', 'rating'], count: 120 },
          { filters: ['priceRange', 'classes', 'amenities'], count: 80 }
        ]
      },
      affiliateAnalytics: {
        totalClicks: 450,
        clickThroughRate: 0.15,
        topStudios: [
          { studioId: '1', studioName: 'PureMotion Fitness', clicks: 85 },
          { studioId: '2', studioName: 'Balance Yoga Studio', clicks: 72 },
          { studioId: '3', studioName: 'Iron Temple Gym', clicks: 65 }
        ]
      },
      userEngagement: {
        averageSessionTime: 180, // seconds
        pageViews: 2500,
        bounceRate: 0.35,
        returnVisitors: 0.45
      }
    };
  }

  async updateStudio(studioId: string, updates: Partial<any>): Promise<any> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const studioIndex = this.mockData.findIndex(studio => studio.id === studioId);
    if (studioIndex !== -1) {
      this.mockData[studioIndex] = { ...this.mockData[studioIndex], ...updates };
      return this.mockData[studioIndex];
    }
    
    throw new Error('Studio not found');
  }

  async deleteStudio(studioId: string): Promise<boolean> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    const studioIndex = this.mockData.findIndex(studio => studio.id === studioId);
    if (studioIndex !== -1) {
      this.mockData.splice(studioIndex, 1);
      return true;
    }
    
    return false;
  }

  // Method to set mock data (for testing)
  setMockData(data: any[]): void {
    this.mockData = data;
  }
}

// Real backend API service (would make actual HTTP requests)
export class BackendAPI {
  private config: BackendConfig;

  constructor(config: BackendConfig) {
    this.config = config;
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.config.baseUrl}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(this.config.apiKey && { 'Authorization': `Bearer ${this.config.apiKey}` }),
      ...options.headers
    };

    const response = await fetch(url, {
      ...options,
      headers,
      signal: AbortSignal.timeout(this.config.timeout)
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getStudios(params: Record<string, any>): Promise<StudioAPIResponse> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, value.toString());
      }
    });

    return this.makeRequest<StudioAPIResponse>(`/studios?${queryParams.toString()}`);
  }

  async getRankings(category: string): Promise<RankingAPIResponse> {
    return this.makeRequest<RankingAPIResponse>(`/rankings/${category}`);
  }

  async searchStudios(query: string, filters: Record<string, any>): Promise<SearchAPIResponse> {
    return this.makeRequest<SearchAPIResponse>('/search', {
      method: 'POST',
      body: JSON.stringify({ query, filters })
    });
  }

  async getAnalytics(): Promise<AnalyticsAPIResponse> {
    return this.makeRequest<AnalyticsAPIResponse>('/analytics');
  }

  async updateStudio(studioId: string, updates: Partial<any>): Promise<any> {
    return this.makeRequest(`/studios/${studioId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates)
    });
  }

  async deleteStudio(studioId: string): Promise<boolean> {
    await this.makeRequest(`/studios/${studioId}`, {
      method: 'DELETE'
    });
    return true;
  }
}

// Factory function to create backend API instance
export function createBackendAPI(config?: Partial<BackendConfig>): BackendAPI | MockBackendAPI {
  const defaultConfig: BackendConfig = {
    baseUrl: process.env.REACT_APP_BACKEND_API_URL || 'http://localhost:3001/api',
    apiKey: process.env.REACT_APP_BACKEND_API_KEY,
    timeout: 10000
  };

  const finalConfig = { ...defaultConfig, ...config };

  // Use mock API if no backend URL is provided
  if (!finalConfig.baseUrl || finalConfig.baseUrl.includes('localhost')) {
    console.warn('Backend API URL not configured, using mock API');
    return new MockBackendAPI(finalConfig);
  }

  return new BackendAPI(finalConfig);
}

// Utility functions for data transformation
export function transformAPIResponseToStudios(response: StudioAPIResponse): any[] {
  return response.studios.map(studio => ({
    ...studio,
    // Add any necessary transformations here
  }));
}

export function transformSearchResponseToStudios(response: SearchAPIResponse): any[] {
  return response.studios.map(studio => ({
    ...studio,
    // Add any necessary transformations here
  }));
}
