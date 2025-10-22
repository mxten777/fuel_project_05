/// <reference types="jest" />
/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

// Zustand 스토어 모킹
jest.mock('../stores', () => ({
  useGasStationStore: () => ({
    gasStations: [
      {
        id: '1',
        name: 'Test 주유소',
        address: '서울시 테스트구 테스트로 123',
        latitude: 37.5665,
        longitude: 126.9780,
        brand: 'Test',
        prices: {
          regular: 1650,
          mid: 1750,
          premium: 1850,
          diesel: 1550,
        },
        amenities: ['세차장', '편의점'],
        rating: 4.5,
        isOpen: true,
        hours: {
          open: '06:00',
          close: '24:00',
        },
      },
    ],
    selectedStation: null,
    searchQuery: '',
    isLoading: false,
    error: null,
    fetchGasStations: jest.fn(),
    setSelectedStation: jest.fn(),
    setSearchQuery: jest.fn(),
  }),
}));

describe('App', () => {
  test('앱이 정상적으로 렌더링된다', () => {
    render(<App />);
    
    expect(screen.getByText('⛽ 최고의 주유소 플랫폼')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('주유소 이름이나 주소를 검색하세요')).toBeInTheDocument();
  });

  test('주유소 카드가 표시된다', () => {
    render(<App />);
    
    expect(screen.getByText('Test 주유소')).toBeInTheDocument();
    expect(screen.getByText('서울시 테스트구 테스트로 123')).toBeInTheDocument();
  });

  test('검색 기능이 작동한다', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const searchInput = screen.getByPlaceholderText('주유소 이름이나 주소를 검색하세요');
    await user.type(searchInput, 'Test');
    
    expect(searchInput).toHaveValue('Test');
  });
});