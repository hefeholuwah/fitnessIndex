export type Instructor = {
  id: string;
  name: string;
  image: string;
  specialties: string[];
  bio: string;
};

export type Review = {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Studio = {
  id: string;
  name: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  hours: string;
  phone: string;
  amenities: string[];
  classes: string[];
  images: string[];
  virtualTourUrl: string;
  instructors: Instructor[];
  reviews: Review[];
  // Scoring and ranking data
  indexScore?: number;
  ranking?: number;
  affiliateUrl?: string;
  lastUpdated?: string;
  // Additional data for enhanced profiles
  website?: string;
  socialMedia?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
  pricing?: {
    monthly?: number;
    annual?: number;
    dropIn?: number;
    personalTraining?: number;
  };
  classSchedule?: {
    day: string;
    time: string;
    class: string;
    instructor: string;
  }[];
};

export type StudioFilters = {
  priceRange: string[];
  amenities: string[];
  classes: string[];
  rating: number;
};