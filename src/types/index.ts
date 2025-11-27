export interface GasStation {
  id: string; // 주유소 고유 ID
  name: string; // 주유소 이름
  brand: 'SK' | 'GS' | 'S-OIL' | '현대오일뱅크' | '알뜰' | '기타'; // 브랜드
  address: string; // 도로명 주소
  coordinates: {
    latitude: number;
    longitude: number;
  };
  contact: {
    phone: string;
    website?: string;
  };
  businessHours: {
    [day: string]: {
      open: string; // HH:mm
      close: string; // HH:mm
      is24Hours: boolean;
    };
  };
  prices: {
    regular: number;
    mid?: number;
    premium?: number;
    diesel?: number;
    lpg?: number;
    lastUpdated: string; // ISO8601
  };
  amenities: Amenity[];
  services: Service[];
  rating: {
    average: number; // 0~5
    count: number;
  };
  reviews: Review[];
  images: string[];
  isOpen: boolean;
  distance?: number; // km
  isFavorite?: boolean;
  updatedAt?: string; // 데이터 갱신일
  createdAt?: string; // 데이터 생성일
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  category: 'convenience' | 'service' | 'payment' | 'facility';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price?: number;
  duration?: number;
  available: boolean;
  icon: string;
  category: 'automation' | 'payment' | 'service';
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number; // 1~5
  comment: string;
  date: string; // ISO8601
  helpful: number;
  images?: string[];
  updatedAt?: string;
  createdAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences: UserPreferences;
  favoriteStations: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UserPreferences {
  fuelType: 'regular' | 'mid' | 'premium' | 'diesel' | 'lpg';
  maxDistance: number;
  sortBy: 'price' | 'distance' | 'rating';
  preferredAmenities: string[];
  priceAlerts: boolean;
  locationTracking: boolean;
}

export interface PriceAlert {
  id: string;
  userId: string;
  stationId: string;
  fuelType: string;
  targetPrice: number;
  isActive: boolean;
  createdAt: string;
}

export interface SearchFilters {
  brand?: string;
  fuelType?: string;
  amenities?: string[];
  services?: string[];
  maxDistance?: number;
  priceRange?: {
    min: number;
    max: number;
  };
  isOpen?: boolean;
  rating?: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
}