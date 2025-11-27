import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { GasStation, SearchFilters, UserLocation, User, PriceAlert } from '../types';

interface GasStationState {
  // 데이터
  gasStations: GasStation[];
  selectedStation: GasStation | null;
  favoriteStations: GasStation[];
  recentSearches: string[];
  
  // 필터링 및 검색
  searchQuery: string;
  filters: SearchFilters;
  sortBy: 'price' | 'distance' | 'rating';
  
  // UI 상태
  isLoading: boolean;
  error: string | null;
  mapView: boolean;
  showFilters: boolean;
  
  // 액션
  setGasStations: (stations: GasStation[] | ((prev: GasStation[]) => GasStation[])) => void;
  setSelectedStation: (station: GasStation | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setSortBy: (sortBy: 'price' | 'distance' | 'rating') => void;
  setMapView: (mapView: boolean) => void;
  setShowFilters: (show: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addToFavorites: (station: GasStation) => void;
  removeFromFavorites: (stationId: string) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  resetFilters: () => void;
}

export const useGasStationStore = create<GasStationState>()(
  persist(
    (set, get) => ({
      // 초기 상태
      gasStations: [],
      selectedStation: null,
      favoriteStations: [],
      recentSearches: [],
      searchQuery: '',
      filters: {},
      sortBy: 'distance',
      isLoading: false,
      error: null,
      mapView: false,
      showFilters: false,

      // 액션들
      setGasStations: (stations) => set((state) => ({ 
        gasStations: typeof stations === 'function' ? stations(state.gasStations) : stations 
      })),
      
      setSelectedStation: (station) => set({ selectedStation: station }),
      
      setSearchQuery: (query) => {
        set({ searchQuery: query });
        if (query.length > 2) {
          get().addRecentSearch(query);
        }
      },
      
      setFilters: (newFilters) => 
        set((state) => ({ filters: { ...state.filters, ...newFilters } })),
      
      setSortBy: (sortBy) => set({ sortBy }),
      
      setMapView: (mapView) => set({ mapView }),
      
      setShowFilters: (show) => set({ showFilters: show }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setError: (error) => set({ error }),
      
      addToFavorites: (station) => {
        const { favoriteStations } = get();
        if (!favoriteStations.find(s => s.id === station.id)) {
          set({ favoriteStations: [...favoriteStations, station] });
        }
      },
      
      removeFromFavorites: (stationId) => {
        const { favoriteStations } = get();
        set({ 
          favoriteStations: favoriteStations.filter(s => s.id !== stationId) 
        });
      },
      
      addRecentSearch: (query) => {
        const { recentSearches } = get();
        const newSearches = [query, ...recentSearches.filter(s => s !== query)].slice(0, 10);
        set({ recentSearches: newSearches });
      },
      
      clearRecentSearches: () => set({ recentSearches: [] }),
      
      resetFilters: () => set({ filters: {}, searchQuery: '' }),
    }),
    {
      name: 'gas-station-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        favoriteStations: state.favoriteStations,
        recentSearches: state.recentSearches,
        sortBy: state.sortBy,
        mapView: state.mapView,
      }),
    }
  )
);

interface UserState {
  user: User | null;
  userLocation: UserLocation | null;
  priceAlerts: PriceAlert[];
  isAuthenticated: boolean;
  
  // 액션
  setUser: (user: User | null) => void;
  setUserLocation: (location: UserLocation | null) => void;
  setPriceAlerts: (alerts: PriceAlert[]) => void;
  addPriceAlert: (alert: PriceAlert) => void;
  removePriceAlert: (alertId: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      userLocation: null,
      priceAlerts: [],
      isAuthenticated: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setUserLocation: (location) => set({ userLocation: location }),
      
      setPriceAlerts: (alerts) => set({ priceAlerts: alerts }),
      
      addPriceAlert: (alert) => {
        const { priceAlerts } = get();
        set({ priceAlerts: [...priceAlerts, alert] });
      },
      
      removePriceAlert: (alertId) => {
        const { priceAlerts } = get();
        set({ priceAlerts: priceAlerts.filter(a => a.id !== alertId) });
      },
      
      logout: () => {
        localStorage.removeItem('authToken');
        set({ user: null, isAuthenticated: false, priceAlerts: [] });
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

interface UIState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    timestamp: number;
  }>;
  notificationPermission: NotificationPermission;
  
  // 액션
  setTheme: (theme: 'light' | 'dark') => void;
  setSidebarOpen: (open: boolean) => void;
  addNotification: (notification: Omit<UIState['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  requestNotificationPermission: () => Promise<NotificationPermission>;
  sendPushNotification: (title: string, options?: NotificationOptions) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      sidebarOpen: false,
      notifications: [],
      notificationPermission: 'default',

      setTheme: (theme) => set({ theme }),
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      addNotification: (notification) => {
        const id = Math.random().toString(36).substring(7);
        const timestamp = Date.now();
        const { notifications } = get();
        set({ 
          notifications: [...notifications, { ...notification, id, timestamp }] 
        });
        
        // 5초 후 자동 제거
        setTimeout(() => {
          get().removeNotification(id);
        }, 5000);
      },
      
      removeNotification: (id) => {
        const { notifications } = get();
        set({ notifications: notifications.filter(n => n.id !== id) });
      },
      
      clearNotifications: () => set({ notifications: [] }),

      requestNotificationPermission: async () => {
        if (!('Notification' in window)) {
          return 'denied';
        }
        
        const permission = await Notification.requestPermission();
        set({ notificationPermission: permission });
        return permission;
      },

      sendPushNotification: (title, options = {}) => {
        const { notificationPermission } = get();
        
        if (notificationPermission === 'granted' && 'serviceWorker' in navigator) {
          navigator.serviceWorker.ready.then((registration) => {
            registration.showNotification(title, {
              icon: '/icon-192.png',
              badge: '/icon-192.png',
              ...options,
            });
          });
        } else if (notificationPermission === 'default') {
          // 권한이 아직 요청되지 않은 경우
          get().requestNotificationPermission().then((permission) => {
            if (permission === 'granted') {
              get().sendPushNotification(title, options);
            }
          });
        }
      },
    }),
    {
      name: 'ui-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        sidebarOpen: state.sidebarOpen,
        notificationPermission: state.notificationPermission,
      }),
    }
  )
);