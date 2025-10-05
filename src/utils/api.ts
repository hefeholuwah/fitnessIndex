// API integration utilities for Google Places and Yelp

export interface APIConfig {
  googlePlaces: {
    apiKey: string;
    baseUrl: string;
  };
  yelp: {
    apiKey: string;
    baseUrl: string;
  };
}

export interface GooglePlacesResult {
  place_id: string;
  name: string;
  rating: number;
  user_ratings_total: number;
  price_level: number;
  vicinity: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  opening_hours?: {
    open_now: boolean;
    weekday_text: string[];
  };
  photos?: Array<{
    photo_reference: string;
    height: number;
    width: number;
  }>;
  types: string[];
}

export interface YelpResult {
  id: string;
  name: string;
  rating: number;
  review_count: number;
  price: string;
  location: {
    address1: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
    display_address: string[];
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  hours: Array<{
    open: Array<{
      day: number;
      start: string;
      end: string;
      is_overnight: boolean;
    }>;
    hours_type: string;
    is_open_now: boolean;
  }>;
  photos: string[];
  categories: Array<{
    alias: string;
    title: string;
  }>;
  phone: string;
  url: string;
}

export class APIIntegration {
  private config: APIConfig;

  constructor(config: APIConfig) {
    this.config = config;
  }

  // Google Places API integration
  async searchGooglePlaces(query: string, location: string, radius: number = 5000): Promise<GooglePlacesResult[]> {
    try {
      const response = await fetch(
        `${this.config.googlePlaces.baseUrl}/textsearch/json?query=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}&radius=${radius}&key=${this.config.googlePlaces.apiKey}`
      );
      
      if (!response.ok) {
        throw new Error(`Google Places API error: ${response.status}`);
      }
      
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Google Places API error:', error);
      return [];
    }
  }

  async getPlaceDetails(placeId: string): Promise<GooglePlacesResult | null> {
    try {
      const response = await fetch(
        `${this.config.googlePlaces.baseUrl}/details/json?place_id=${placeId}&fields=place_id,name,rating,user_ratings_total,price_level,vicinity,geometry,opening_hours,photos,types&key=${this.config.googlePlaces.apiKey}`
      );
      
      if (!response.ok) {
        throw new Error(`Google Places API error: ${response.status}`);
      }
      
      const data = await response.json();
      return data.result || null;
    } catch (error) {
      console.error('Google Places API error:', error);
      return null;
    }
  }

  // Yelp API integration
  async searchYelpBusinesses(term: string, location: string, limit: number = 20): Promise<YelpResult[]> {
    try {
      const response = await fetch(
        `${this.config.yelp.baseUrl}/businesses/search?term=${encodeURIComponent(term)}&location=${encodeURIComponent(location)}&limit=${limit}`,
        {
          headers: {
            'Authorization': `Bearer ${this.config.yelp.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`Yelp API error: ${response.status}`);
      }
      
      const data = await response.json();
      return data.businesses || [];
    } catch (error) {
      console.error('Yelp API error:', error);
      return [];
    }
  }

  async getYelpBusinessDetails(businessId: string): Promise<YelpResult | null> {
    try {
      const response = await fetch(
        `${this.config.yelp.baseUrl}/businesses/${businessId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.config.yelp.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`Yelp API error: ${response.status}`);
      }
      
      const data = await response.json();
      return data || null;
    } catch (error) {
      console.error('Yelp API error:', error);
      return null;
    }
  }

  // Combined search function
  async searchFitnessStudios(query: string, location: string): Promise<{
    googlePlaces: GooglePlacesResult[];
    yelp: YelpResult[];
  }> {
    const [googleResults, yelpResults] = await Promise.all([
      this.searchGooglePlaces(query, location),
      this.searchYelpBusinesses(query, location)
    ]);

    return {
      googlePlaces: googleResults,
      yelp: yelpResults
    };
  }
}

// Mock API for development/testing
export class MockAPIIntegration {
  async searchGooglePlaces(query: string, location: string): Promise<GooglePlacesResult[]> {
    // Return mock data for development
    return [
      {
        place_id: 'mock_place_1',
        name: 'Mock Fitness Studio',
        rating: 4.5,
        user_ratings_total: 150,
        price_level: 2,
        vicinity: '123 Mock St, New York, NY',
        geometry: {
          location: {
            lat: 40.7128,
            lng: -74.0060
          }
        },
        opening_hours: {
          open_now: true,
          weekday_text: [
            'Monday: 6:00 AM – 10:00 PM',
            'Tuesday: 6:00 AM – 10:00 PM',
            'Wednesday: 6:00 AM – 10:00 PM',
            'Thursday: 6:00 AM – 10:00 PM',
            'Friday: 6:00 AM – 10:00 PM',
            'Saturday: 8:00 AM – 8:00 PM',
            'Sunday: 8:00 AM – 8:00 PM'
          ]
        },
        photos: [
          {
            photo_reference: 'mock_photo_ref',
            height: 400,
            width: 600
          }
        ],
        types: ['gym', 'health', 'establishment']
      }
    ];
  }

  async searchYelpBusinesses(term: string, location: string): Promise<YelpResult[]> {
    // Return mock data for development
    return [
      {
        id: 'mock_yelp_1',
        name: 'Mock Yelp Fitness',
        rating: 4.3,
        review_count: 200,
        price: '$$',
        location: {
          address1: '456 Yelp Ave',
          city: 'New York',
          state: 'NY',
          zip_code: '10001',
          country: 'US',
          display_address: ['456 Yelp Ave', 'New York, NY 10001']
        },
        coordinates: {
          latitude: 40.7589,
          longitude: -73.9851
        },
        hours: [
          {
            open: [
              { day: 0, start: '0800', end: '2000', is_overnight: false },
              { day: 1, start: '0600', end: '2200', is_overnight: false },
              { day: 2, start: '0600', end: '2200', is_overnight: false },
              { day: 3, start: '0600', end: '2200', is_overnight: false },
              { day: 4, start: '0600', end: '2200', is_overnight: false },
              { day: 5, start: '0600', end: '2200', is_overnight: false },
              { day: 6, start: '0800', end: '2000', is_overnight: false }
            ],
            hours_type: 'REGULAR',
            is_open_now: true
          }
        ],
        photos: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48'],
        categories: [
          { alias: 'gyms', title: 'Gyms' },
          { alias: 'fitness', title: 'Fitness' }
        ],
        phone: '+15551234567',
        url: 'https://mock-yelp-fitness.com'
      }
    ];
  }
}

// Factory function to create API instance
export function createAPIIntegration(config?: Partial<APIConfig>): APIIntegration | MockAPIIntegration {
  const defaultConfig: APIConfig = {
    googlePlaces: {
      apiKey: process.env.REACT_APP_GOOGLE_PLACES_API_KEY || '',
      baseUrl: 'https://maps.googleapis.com/maps/api/place'
    },
    yelp: {
      apiKey: process.env.REACT_APP_YELP_API_KEY || '',
      baseUrl: 'https://api.yelp.com/v3'
    }
  };

  const finalConfig = { ...defaultConfig, ...config };

  // Use mock API if no API keys are provided
  if (!finalConfig.googlePlaces.apiKey || !finalConfig.yelp.apiKey) {
    console.warn('API keys not provided, using mock API integration');
    return new MockAPIIntegration();
  }

  return new APIIntegration(finalConfig);
}

// Utility functions for data transformation
export function transformGooglePlacesToStudio(place: GooglePlacesResult): any {
  return {
    id: place.place_id,
    name: place.name,
    rating: place.rating,
    reviewCount: place.user_ratings_total,
    priceRange: place.price_level ? '$'.repeat(place.price_level) : '$$',
    location: {
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
      address: place.vicinity
    },
    hours: place.opening_hours?.weekday_text?.join(', ') || 'Hours not available',
    amenities: place.types.filter(type => 
      ['gym', 'health', 'fitness', 'sports_complex'].includes(type)
    ),
    classes: [], // Would need additional API call to get class information
    images: place.photos?.map(photo => 
      `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${photo.photo_reference}&key=${process.env.REACT_APP_GOOGLE_PLACES_API_KEY}`
    ) || [],
    virtualTourUrl: '',
    instructors: [],
    reviews: []
  };
}

export function transformYelpToStudio(business: YelpResult): any {
  return {
    id: business.id,
    name: business.name,
    rating: business.rating,
    reviewCount: business.review_count,
    priceRange: business.price,
    location: {
      lat: business.coordinates.latitude,
      lng: business.coordinates.longitude,
      address: business.location.display_address.join(', ')
    },
    hours: business.hours?.[0]?.open?.map(day => {
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return `${dayNames[day.day]}: ${day.start.slice(0, 2)}:${day.start.slice(2, 4)} - ${day.end.slice(0, 2)}:${day.end.slice(2, 4)}`;
    }).join(', ') || 'Hours not available',
    phone: business.phone,
    amenities: business.categories.map(cat => cat.title),
    classes: [], // Would need additional API call to get class information
    images: business.photos,
    virtualTourUrl: '',
    instructors: [],
    reviews: [],
    website: business.url
  };
}
