import axios from 'axios';
import type { GasStation, SearchFilters, UserLocation, MapBounds, Review, PriceAlert, UserPreferences } from '../types';

// API 기본 설정
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.fuel-platform.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 응답 인터셉터
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const gasStationApi = {
  // 주유소 목록 조회
  getGasStations: async (filters?: SearchFilters, location?: UserLocation): Promise<GasStation[]> => {
    const params = {
      ...filters,
      lat: location?.latitude,
      lng: location?.longitude,
    };
    const response = await api.get('/gas-stations', { params });
    return response.data;
  },

  // 특정 주유소 상세 정보
  getGasStation: async (id: string): Promise<GasStation> => {
    const response = await api.get(`/gas-stations/${id}`);
    return response.data;
  },

  // 주변 주유소 검색
  getNearbyStations: async (location: UserLocation, radius: number = 5): Promise<GasStation[]> => {
    const response = await api.get('/gas-stations/nearby', {
      params: {
        lat: location.latitude,
        lng: location.longitude,
        radius,
      },
    });
    return response.data;
  },

  // 맵 영역 내 주유소 조회
  getStationsInBounds: async (bounds: MapBounds): Promise<GasStation[]> => {
    const response = await api.get('/gas-stations/bounds', {
      params: bounds,
    });
    return response.data;
  },

  // 실시간 유가 정보
  getRealTimePrices: async (stationId: string): Promise<GasStation['prices']> => {
    const response = await api.get(`/gas-stations/${stationId}/prices/realtime`);
    return response.data;
  },

  // 가격 히스토리
  getPriceHistory: async (
    stationId: string,
    fuelType: keyof GasStation['prices'],
    days: number = 30
  ): Promise<Array<{ date: string; price: number }>> => {
    const response = await api.get(`/gas-stations/${stationId}/prices/history`, {
      params: { fuelType, days },
    });
    return response.data;
  },
};

export const reviewApi = {
  // 리뷰 목록 조회
  getReviews: async (stationId: string): Promise<Review[]> => {
    const response = await api.get(`/gas-stations/${stationId}/reviews`);
    return response.data;
  },

  // 리뷰 작성
  createReview: async (stationId: string, review: Omit<Review, 'id' | 'date'>) => {
    const response = await api.post(`/gas-stations/${stationId}/reviews`, review);
    return response.data;
  },

  // 리뷰 수정
  updateReview: async (reviewId: string, review: Partial<Review>) => {
    const response = await api.put(`/reviews/${reviewId}`, review);
    return response.data;
  },

  // 리뷰 삭제
  deleteReview: async (reviewId: string) => {
    const response = await api.delete(`/reviews/${reviewId}`);
    return response.data;
  },

  // 리뷰 도움돼요
  markReviewHelpful: async (reviewId: string) => {
    const response = await api.post(`/reviews/${reviewId}/helpful`);
    return response.data;
  },
};

export const userApi = {
  // 즐겨찾기 추가/제거
  toggleFavorite: async (stationId: string) => {
    const response = await api.post(`/user/favorites/${stationId}/toggle`);
    return response.data;
  },

  // 가격 알림 설정
  setPriceAlert: async (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => {
    const response = await api.post('/user/price-alerts', alert);
    return response.data;
  },

  // 가격 알림 목록
  getPriceAlerts: async (): Promise<PriceAlert[]> => {
    const response = await api.get('/user/price-alerts');
    return response.data;
  },

  // 사용자 설정 업데이트
  updatePreferences: async (preferences: UserPreferences) => {
    const response = await api.put('/user/preferences', preferences);
    return response.data;
  },
};

export const locationApi = {
  // 주소 검색
  searchAddress: async (query: string) => {
    const response = await api.get('/location/search', {
      params: { q: query },
    });
    return response.data;
  },

  // 좌표를 주소로 변환
  reverseGeocode: async (lat: number, lng: number) => {
    const response = await api.get('/location/reverse', {
      params: { lat, lng },
    });
    return response.data;
  },

  // 경로 안내
  getDirections: async (from: UserLocation, to: UserLocation) => {
    const response = await api.get('/location/directions', {
      params: {
        fromLat: from.latitude,
        fromLng: from.longitude,
        toLat: to.latitude,
        toLng: to.longitude,
      },
    });
    return response.data;
  },
};

export default api;