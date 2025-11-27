/// <reference types="jest" />
/// <reference types="@testing-library/jest-dom" />
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import GasStationCard from '../components/GasStationCard';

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
    gasStations: [],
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
    <QueryClientProvider client={queryClient}>
      {component}
    </QueryClientProvider>
  );
};

const mockStation = {
  id: '1',
  name: 'Test 주유소',
  address: '서울시 테스트구 테스트로 123',
  coordinates: {
    latitude: 37.5665,
    longitude: 126.9780,
  },
  brand: 'SK' as const,
  prices: {
    regular: 1650,
    diesel: 1550,
    lastUpdated: '2023-01-01T00:00:00Z',
  },
  amenities: [
    { id: 'a1', name: '세차장', icon: '', category: 'facility' as const },
    { id: 'a2', name: '편의점', icon: '', category: 'convenience' as const },
  ],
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
  distance: 1.5,
  updatedAt: '2023-01-01T00:00:00Z',
  createdAt: '2023-01-01T00:00:00Z',
};

describe('GasStationCard', () => {
  test('주유소 카드가 정상적으로 렌더링된다', () => {
    const mockOnClick = jest.fn();
    renderWithProviders(<GasStationCard station={mockStation} onClick={mockOnClick} />);
    
    expect(screen.getByText('Test 주유소')).toBeInTheDocument();
    expect(screen.getByText('서울시 테스트구 테스트로 123')).toBeInTheDocument();
    expect(screen.getByText('1,650원')).toBeInTheDocument();
    expect(screen.getByText('1,550원')).toBeInTheDocument();
  });

  test('카드 클릭 시 onClick이 호출된다', () => {
    const mockOnClick = jest.fn();
    renderWithProviders(<GasStationCard station={mockStation} onClick={mockOnClick} />);
    
    const card = screen.getByText('Test 주유소').closest('div');
    fireEvent.click(card!);
    
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  test('즐겨찾기 버튼이 표시된다', () => {
    const mockOnClick = jest.fn();
    renderWithProviders(<GasStationCard station={mockStation} onClick={mockOnClick} />);
    
    const favoriteButton = screen.getByLabelText('즐겨찾기 추가');
    expect(favoriteButton).toBeInTheDocument();
  });

  test('가격 알림 버튼이 표시된다', () => {
    const mockOnClick = jest.fn();
    renderWithProviders(<GasStationCard station={mockStation} onClick={mockOnClick} />);
    
    const priceAlertButtons = screen.getAllByText('가격 알림 등록');
    expect(priceAlertButtons).toHaveLength(2); // 휘발유와 경유 버튼
  });
});