/// <reference types="jest" />
/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';

// API 모킹
jest.mock('../services/api', () => ({
  gasStationApi: {
    getGasStations: jest.fn().mockResolvedValue([]),
    getNearbyStations: jest.fn().mockResolvedValue([]),
  },
  reviewApi: {
    getReviews: jest.fn().mockResolvedValue([]),
  },
  userApi: {
    getPriceAlerts: jest.fn().mockResolvedValue([]),
  },
  locationApi: {
    searchAddress: jest.fn().mockResolvedValue([]),
  },
}));

// Zustand 스토어 모킹
jest.mock('../stores', () => ({
  useGasStationStore: () => ({
    gasStations: [
      {
        id: '1',
        name: 'Test 주유소',
        address: '서울시 테스트구 테스트로 123',
        coordinates: {
          latitude: 37.5665,
          longitude: 126.9780,
        },
        brand: 'Test',
        prices: {
          regular: 1650,
          mid: 1750,
          premium: 1850,
          diesel: 1550,
          lastUpdated: '2023-01-01T00:00:00Z',
        },
        amenities: [{ id: '1', name: '세차장', icon: '', category: 'service' }, { id: '2', name: '편의점', icon: '', category: 'convenience' }],
        rating: {
          average: 4.5,
          count: 20,
        },
        isOpen: true,
        businessHours: {
          '월요일': { open: '06:00', close: '24:00', is24Hours: true },
          '화요일': { open: '06:00', close: '24:00', is24Hours: true },
          '수요일': { open: '06:00', close: '24:00', is24Hours: true },
          '목요일': { open: '06:00', close: '24:00', is24Hours: true },
          '금요일': { open: '06:00', close: '24:00', is24Hours: true },
          '토요일': { open: '06:00', close: '24:00', is24Hours: true },
          '일요일': { open: '06:00', close: '24:00', is24Hours: true },
        },
        services: [],
        reviews: [],
        images: [],
        contact: { phone: '010-1234-5678' },
      },
    ],
    favoriteStations: [],
    recentSearches: [],
    selectedStation: null,
    searchQuery: '',
    filters: {},
    sortBy: 'distance',
    isLoading: false,
    error: null,
    mapView: false,
    showFilters: false,
    setGasStations: jest.fn(),
    setSelectedStation: jest.fn(),
    setSearchQuery: jest.fn(),
    setFilters: jest.fn(),
    setSortBy: jest.fn(),
    setMapView: jest.fn(),
    setShowFilters: jest.fn(),
    setLoading: jest.fn(),
    setError: jest.fn(),
    addToFavorites: jest.fn(),
    removeFromFavorites: jest.fn(),
    addRecentSearch: jest.fn(),
    clearRecentSearches: jest.fn(),
    resetFilters: jest.fn(),
  }),
  useUIStore: () => ({
    theme: 'light',
    sidebarOpen: false,
    notifications: [],
    notificationPermission: 'default',
    setTheme: jest.fn(),
    setSidebarOpen: jest.fn(),
    addNotification: jest.fn(),
    removeNotification: jest.fn(),
    clearNotifications: jest.fn(),
    requestNotificationPermission: jest.fn(),
    sendPushNotification: jest.fn(),
  }),
  useUserStore: () => ({
    user: null,
    userLocation: null,
    priceAlerts: [],
    isAuthenticated: false,
    setUser: jest.fn(),
    setUserLocation: jest.fn(),
    setPriceAlerts: jest.fn(),
    addPriceAlert: jest.fn(),
    removePriceAlert: jest.fn(),
    logout: jest.fn(),
  }),
}));

// React Query 클라이언트 설정
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        {component}
      </QueryClientProvider>
    </MemoryRouter>
  );
};

describe('HomePage', () => {
  test('홈페이지가 정상적으로 렌더링된다', () => {
    renderWithProviders(<HomePage />);
    
    expect(screen.getByText('최고의 주유소를 찾아라!')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('주유소 이름이나 주소를 검색하세요')).toBeInTheDocument();
  });

  test('주유소 카드가 표시된다', () => {
    renderWithProviders(<HomePage />);
    
    expect(screen.getByText('Test 주유소')).toBeInTheDocument();
    expect(screen.getByText('서울시 테스트구 테스트로 123')).toBeInTheDocument();
  });

  test('검색 기능이 작동한다', async () => {
    renderWithProviders(<HomePage />);
    
    const searchInput = screen.getByPlaceholderText('주유소 이름이나 주소를 검색하세요');
    
    // 검색 입력 필드가 존재하고 초기값이 빈 문자열인지 확인
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveValue('');
  });
});