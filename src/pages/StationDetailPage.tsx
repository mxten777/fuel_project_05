import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useQuery } from '@tanstack/react-query';
import { useGasStationStore, useUserStore, useUIStore } from '../stores';
import { gasStationApi } from '../services/api';
import type { GasStation } from '../types';
import ReviewList from '../components/ReviewList';
import ReviewForm from '../components/ReviewForm';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import Button from '../components/UI/Button';
import toast from 'react-hot-toast';

// 샘플 주유소 데이터 (실제로는 API에서 가져옴)
const sampleStations: GasStation[] = [
  {
    id: 'sample1',
    name: '샘플 SK주유소',
    brand: 'SK' as const,
    address: '서울시 강남구 역삼동 123-45',
    coordinates: { latitude: 37.498, longitude: 127.027 },
    contact: { phone: '02-1234-5678', website: 'https://skgas.com' },
    businessHours: {
      '월요일': { open: '07:00', close: '23:00', is24Hours: false },
      '화요일': { open: '07:00', close: '23:00', is24Hours: false },
      '수요일': { open: '07:00', close: '23:00', is24Hours: false },
      '목요일': { open: '07:00', close: '23:00', is24Hours: false },
      '금요일': { open: '07:00', close: '23:00', is24Hours: false },
      '토요일': { open: '08:00', close: '22:00', is24Hours: false },
      '일요일': { open: '09:00', close: '21:00', is24Hours: false }
    },
    prices: { regular: 1750, diesel: 1550, lastUpdated: new Date().toISOString() },
    amenities: [
      { id: 'a1', name: '세차장', icon: '', category: 'facility' as const },
      { id: 'a2', name: '편의점', icon: '', category: 'convenience' as const },
      { id: 'a3', name: 'ATM', icon: '', category: 'convenience' as const },
      { id: 'a4', name: '무인세차', icon: '', category: 'service' as const }
    ],
    services: [
      { id: 's1', name: '엔진오일 교환', description: '엔진오일 및 필터 교환 서비스', price: 50000, duration: 30, available: true, icon: 'oil', category: 'service' as const },
      { id: 's2', name: '타이어 공기압 조정', description: '타이어 공기압 무료 점검', available: true, icon: 'tire', category: 'service' as const }
    ],
    rating: { average: 4.5, count: 12 },
    reviews: [
      {
        id: 'r1',
        userId: 'u1',
        userName: '김철수',
        rating: 5,
        comment: '직원분들이 친절하시고 가격도 합리적이에요. 세차장도 깨끗해서 자주 이용합니다.',
        date: '2024-01-15T10:30:00Z',
        helpful: 8,
        images: [],
        createdAt: '2024-01-15T10:30:00Z'
      },
      {
        id: 'r2',
        userId: 'u2',
        userName: '이영희',
        rating: 4,
        comment: '위치는 좋지만 주말에는 사람이 많아요. 그래도 편의시설이 잘 되어있어서 좋아요.',
        date: '2024-01-10T14:20:00Z',
        helpful: 5,
        images: [],
        createdAt: '2024-01-10T14:20:00Z'
      }
    ],
    images: [],
    isOpen: true,
    distance: 1.2,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    id: 'sample2',
    name: '샘플 GS칼텍스',
    brand: 'GS' as const,
    address: '서울시 서초구 서초동 456-78',
    coordinates: { latitude: 37.484, longitude: 127.015 },
    contact: { phone: '02-2345-6789', website: 'https://gscaltex.com' },
    businessHours: {
      '월요일': { open: '06:00', close: '22:00', is24Hours: false },
      '화요일': { open: '06:00', close: '22:00', is24Hours: false },
      '수요일': { open: '06:00', close: '22:00', is24Hours: false },
      '목요일': { open: '06:00', close: '22:00', is24Hours: false },
      '금요일': { open: '06:00', close: '22:00', is24Hours: false },
      '토요일': { open: '07:00', close: '21:00', is24Hours: false },
      '일요일': { open: '08:00', close: '20:00', is24Hours: false }
    },
    prices: { regular: 1720, diesel: 1530, lastUpdated: new Date().toISOString() },
    amenities: [
      { id: 'a2', name: '편의점', icon: '', category: 'convenience' as const },
      { id: 'a3', name: 'ATM', icon: '', category: 'convenience' as const },
      { id: 'a5', name: '카페', icon: '', category: 'convenience' as const }
    ],
    services: [
      { id: 's3', name: '와이퍼 교환', description: '와이퍼 블레이드 교환 서비스', price: 15000, duration: 15, available: true, icon: 'wiper', category: 'service' as const }
    ],
    rating: { average: 4.2, count: 8 },
    reviews: [
      {
        id: 'r3',
        userId: 'u3',
        userName: '박민수',
        rating: 4,
        comment: '가격이 저렴하고 위치가 편리해요. 다만 세차장은 조금 오래됐어요.',
        date: '2024-01-12T16:45:00Z',
        helpful: 3,
        images: [],
        createdAt: '2024-01-12T16:45:00Z'
      }
    ],
    images: [],
    isOpen: true,
    distance: 2.0,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    id: 'sample3',
    name: '샘플 현대오일뱅크',
    brand: '현대오일뱅크' as const,
    address: '서울시 송파구 잠실동 789-01',
    coordinates: { latitude: 37.513, longitude: 127.102 },
    contact: { phone: '02-3456-7890', website: 'https://hyundai-oilbank.com' },
    businessHours: {
      '월요일': { open: '00:00', close: '23:59', is24Hours: true },
      '화요일': { open: '00:00', close: '23:59', is24Hours: true },
      '수요일': { open: '00:00', close: '23:59', is24Hours: true },
      '목요일': { open: '00:00', close: '23:59', is24Hours: true },
      '금요일': { open: '00:00', close: '23:59', is24Hours: true },
      '토요일': { open: '00:00', close: '23:59', is24Hours: true },
      '일요일': { open: '00:00', close: '23:59', is24Hours: true }
    },
    prices: { regular: 1780, diesel: 1570, lastUpdated: new Date().toISOString() },
    amenities: [
      { id: 'a1', name: '세차장', icon: '', category: 'facility' as const },
      { id: 'a6', name: '주차장', icon: '', category: 'facility' as const }
    ],
    services: [
      { id: 's4', name: '차량 점검', description: '기본 차량 상태 점검', price: 30000, duration: 45, available: true, icon: 'inspection', category: 'service' as const }
    ],
    rating: { average: 4.7, count: 20 },
    reviews: [
      {
        id: 'r4',
        userId: 'u4',
        userName: '정수진',
        rating: 5,
        comment: '24시간 운영이라 언제든 이용하기 편해요. 시설도 깔끔하고 직원분들도 전문적이세요.',
        date: '2024-01-18T22:15:00Z',
        helpful: 12,
        images: [],
        createdAt: '2024-01-18T22:15:00Z'
      },
      {
        id: 'r5',
        userId: 'u5',
        userName: '최영호',
        rating: 5,
        comment: '야간에 이용했는데 조명도 밝고 안전했어요. 추천합니다!',
        date: '2024-01-16T01:30:00Z',
        helpful: 7,
        images: [],
        createdAt: '2024-01-16T01:30:00Z'
      }
    ],
    images: [],
    isOpen: true,
    distance: 3.5,
    updatedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  }
];

const stationIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/252/252025.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const StationDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { favoriteStations, addToFavorites, removeFromFavorites } = useGasStationStore();
  const { addPriceAlert } = useUserStore();
  const addNotification = useUIStore(state => state.addNotification);
  
  const [station, setStation] = useState<GasStation | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // 실제로는 API 호출
  const { data, isLoading, error } = useQuery({
    queryKey: ['station', id],
    queryFn: () => gasStationApi.getGasStation(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (data) {
      setStation(data);
    } else if (error) {
      // 샘플 데이터에서 찾기
      const sampleStation = sampleStations.find(s => s.id === id);
      if (sampleStation) {
        setStation(sampleStation);
      } else {
        toast.error('주유소를 찾을 수 없습니다.');
        navigate('/');
      }
    }
  }, [data, error, id, navigate]);

  if (isLoading || !station) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const isFavorite = favoriteStations.some(s => s.id === station.id);
  const currentDay = new Date().toLocaleDateString('ko-KR', { weekday: 'long' });
  const todayHours = station.businessHours[currentDay];

  const handlePriceAlert = (fuelType: keyof GasStation['prices'], currentPrice: number) => {
    const targetPrice = currentPrice - 50;
    addPriceAlert({
      id: Math.random().toString(36).slice(2),
      userId: 'me',
      stationId: station.id,
      fuelType,
      targetPrice,
      isActive: true,
      createdAt: new Date().toISOString(),
    });
    addNotification({
      type: 'success',
      message: `${fuelType === 'regular' ? '휘발유' : '경유'} 가격이 ${targetPrice.toLocaleString()}원 이하로 떨어지면 알림을 받습니다.`
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 헤더 섹션 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            ← 뒤로가기
          </Button>
          <button
            type="button"
            aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
            className={`text-2xl transition-colors ${isFavorite ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
            onClick={() => {
              if (isFavorite) {
                removeFromFavorites(station.id);
                toast.success('즐겨찾기에서 제거되었습니다.');
              } else {
                addToFavorites(station);
                toast.success('즐겨찾기에 추가되었습니다.');
              }
            }}
          >
            ★
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {station.name}
              </h1>
              <p className="text-lg text-gray-600 mb-2">{station.address}</p>
              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  station.brand === 'SK' ? 'bg-red-100 text-red-800' :
                  station.brand === 'GS' ? 'bg-blue-100 text-blue-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {station.brand}
                </span>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  station.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {station.isOpen ? '영업중' : '영업종료'}
                </div>
                {station.distance && (
                  <span className="text-sm text-gray-500">
                    {station.distance.toFixed(1)}km
                  </span>
                )}
              </div>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <div className="flex items-center space-x-1 mb-2">
                <span className="text-yellow-400 text-xl">★</span>
                <span className="text-lg font-semibold">{station.rating.average.toFixed(1)}</span>
                <span className="text-gray-500">({station.rating.count})</span>
              </div>
              <p className="text-sm text-gray-500">
                마지막 업데이트: {new Date(station.prices.lastUpdated).toLocaleString('ko-KR')}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 가격 정보 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h2 className="text-xl font-bold mb-4">가격 정보</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-blue-900">휘발유</h3>
              <span className="text-2xl font-bold text-blue-900">
                {station.prices.regular.toLocaleString()}원
              </span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => handlePriceAlert('regular', station.prices.regular)}
            >
              가격 알림 설정
            </Button>
          </div>
          {station.prices.diesel && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-green-900">경유</h3>
                <span className="text-2xl font-bold text-green-900">
                  {station.prices.diesel.toLocaleString()}원
                </span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => handlePriceAlert('diesel', station.prices?.diesel || 0)}
              >
                가격 알림 설정
              </Button>
            </div>
          )}
        </div>
      </motion.div>

      {/* 상세 정보 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <h2 className="text-xl font-bold mb-4">상세 정보</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">연락처 및 영업시간</h3>
            <div className="space-y-3">
              <div>
                <span className="font-medium">전화:</span>
                <a href={`tel:${station.contact.phone}`} className="ml-2 text-blue-600 hover:underline">
                  {station.contact.phone}
                </a>
              </div>
              {station.contact.website && (
                <div>
                  <span className="font-medium">웹사이트:</span>
                  <a href={station.contact.website} target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-600 hover:underline">
                    방문하기
                  </a>
                </div>
              )}
              <div>
                <span className="font-medium">오늘 영업시간:</span>
                <span className="ml-2">
                  {todayHours?.is24Hours ? '24시간' : `${todayHours?.open} - ${todayHours?.close}`}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">편의시설</h3>
            <div className="grid grid-cols-2 gap-2">
              {station.amenities.map((amenity) => (
                <div key={amenity.id} className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-sm">{amenity.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 지도 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <h2 className="text-xl font-bold mb-4">위치</h2>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="h-64 rounded-lg overflow-hidden">
            <MapContainer
              center={[station.coordinates.latitude, station.coordinates.longitude]}
              zoom={16}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker
                position={[station.coordinates.latitude, station.coordinates.longitude]}
                icon={stationIcon}
              >
                <Popup>{station.name}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </motion.div>

      {/* 리뷰 섹션 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">리뷰 ({station.reviews.length})</h2>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowReviewForm(!showReviewForm)}
          >
            {showReviewForm ? '취소' : '리뷰 작성'}
          </Button>
        </div>

        {showReviewForm && (
          <div className="mb-6">
            <ReviewForm
              stationId={station.id}
              onSubmit={() => {
                setShowReviewForm(false);
                toast.success('리뷰가 작성되었습니다.');
              }}
            />
          </div>
        )}

        <ReviewList reviews={station.reviews} />
      </motion.div>
    </div>
  );
};

export default StationDetailPage;