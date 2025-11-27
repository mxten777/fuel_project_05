import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useGasStationStore } from '../stores';
import { GasStationCard, SearchBar, Button, LoadingSpinner } from '../components';
import type { GasStation } from '../types';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    gasStations,
    isLoading,
    setLoading,
    setGasStations,
    searchQuery,
    sortBy,
    filters
  } = useGasStationStore();

  // API 호출 로직 (실제로는 API에서 데이터를 받아옴)
  useEffect(() => {
    const fetchStations = async () => {
      setLoading(true);
      try {
        // 실제 API 호출 대신 샘플 데이터 사용
        const now = new Date().toISOString();
        const sampleStations: GasStation[] = [
          {
            id: 'sample1',
            name: 'SK에너지 강남대로점',
            brand: 'SK' as const,
            address: '서울시 강남구 강남대로 123-45',
            coordinates: { latitude: 37.497946, longitude: 127.027637 },
            contact: { phone: '02-1234-5678', website: 'https://skgas.com' },
            businessHours: {
              '월요일': { open: '06:00', close: '23:00', is24Hours: false },
              '화요일': { open: '06:00', close: '23:00', is24Hours: false },
              '수요일': { open: '06:00', close: '23:00', is24Hours: false },
              '목요일': { open: '06:00', close: '23:00', is24Hours: false },
              '금요일': { open: '06:00', close: '23:00', is24Hours: false },
              '토요일': { open: '07:00', close: '22:00', is24Hours: false },
              '일요일': { open: '07:00', close: '22:00', is24Hours: false }
            },
            prices: { regular: 1700, diesel: 1500, premium: 1900, lastUpdated: now },
            amenities: [
              { id: 'a1', name: '세차장', icon: 'car', category: 'facility' as const },
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a3', name: 'ATM', icon: 'atm', category: 'convenience' as const }
            ],
            services: [],
            rating: { average: 4.5, count: 127 },
            reviews: [
              { id: 'r1', userId: 'u1', userName: '김철수', rating: 5, comment: '가격이 저렴하고 직원분들이 친절하세요!', date: now, helpful: 0, images: [] },
              { id: 'r2', userId: 'u2', userName: '이영희', rating: 4, comment: '세차장도 같이 있어서 편리해요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/sk-gangnam-1.jpg', '/images/stations/sk-gangnam-2.jpg'],
            isOpen: true,
            distance: 1.2,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample2',
            name: 'GS칼텍스 서초주유소',
            brand: 'GS' as const,
            address: '서울시 서초구 서초대로 456-78',
            coordinates: { latitude: 37.484208, longitude: 127.015678 },
            contact: { phone: '02-2345-6789', website: 'https://gscaltex.com' },
            businessHours: {
              '월요일': { open: '06:00', close: '22:00', is24Hours: false },
              '화요일': { open: '06:00', close: '22:00', is24Hours: false },
              '수요일': { open: '06:00', close: '22:00', is24Hours: false },
              '목요일': { open: '06:00', close: '22:00', is24Hours: false },
              '금요일': { open: '06:00', close: '22:00', is24Hours: false },
              '토요일': { open: '07:00', close: '21:00', is24Hours: false },
              '일요일': { open: '07:00', close: '21:00', is24Hours: false }
            },
            prices: { regular: 1720, diesel: 1530, premium: 1920, lastUpdated: now },
            amenities: [
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a3', name: 'ATM', icon: 'atm', category: 'convenience' as const },
              { id: 'a6', name: '충전소', icon: 'charge', category: 'facility' as const }
            ],
            services: [],
            rating: { average: 4.2, count: 89 },
            reviews: [
              { id: 'r3', userId: 'u3', userName: '박민수', rating: 4, comment: '가격이 적당하고 위치가 좋아 차가 많아요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/gs-seocho-1.jpg'],
            isOpen: true,
            distance: 2.0,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample3',
            name: '현대오일뱅크 잠실점',
            brand: '현대오일뱅크' as const,
            address: '서울시 송파구 잠실로 789-01',
            coordinates: { latitude: 37.513261, longitude: 127.102233 },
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
            prices: { regular: 1780, diesel: 1570, premium: 1980, lastUpdated: now },
            amenities: [
              { id: 'a1', name: '세차장', icon: 'car', category: 'facility' as const },
              { id: 'a7', name: '무인주유소', icon: 'robot', category: 'facility' as const }
            ],
            services: [
              { id: 's1', name: '무인주유', description: '24시간 무인 주유 서비스', available: true, icon: 'robot', category: 'automation' as const },
              { id: 's4', name: '현금 결제', description: '현금 카드 결제 가능', available: true, icon: 'card', category: 'payment' as const }
            ],
            rating: { average: 4.7, count: 203 },
            reviews: [
              { id: 'r4', userId: 'u4', userName: '정수진', rating: 5, comment: '24시간 운영이라 언제든 편리해요! 가격도 좋아요.', date: now, helpful: 0, images: [] },
              { id: 'r5', userId: 'u5', userName: '강민호', rating: 4, comment: '가격이 좀 비싸지만 24시간이라 주로 이용해요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/hyundai-jamsil-1.jpg', '/images/stations/hyundai-jamsil-2.jpg'],
            isOpen: true,
            distance: 3.5,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample4',
            name: 'S-OIL 강남대로주유소',
            brand: 'S-OIL' as const,
            address: '서울시 강남구 테헤란로 234-56',
            coordinates: { latitude: 37.500614, longitude: 127.028789 },
            contact: { phone: '02-4567-8901', website: 'https://soil.co.kr' },
            businessHours: {
              '월요일': { open: '07:30', close: '22:30', is24Hours: false },
              '화요일': { open: '07:30', close: '22:30', is24Hours: false },
              '수요일': { open: '07:30', close: '22:30', is24Hours: false },
              '목요일': { open: '07:30', close: '22:30', is24Hours: false },
              '금요일': { open: '07:30', close: '22:30', is24Hours: false },
              '토요일': { open: '08:00', close: '21:00', is24Hours: false },
              '일요일': { open: '08:00', close: '21:00', is24Hours: false }
            },
            prices: { regular: 1690, diesel: 1490, premium: 1890, lastUpdated: now },
            amenities: [
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a8', name: '주유카드', icon: 'card', category: 'convenience' as const }
            ],
            services: [
              { id: 's2', name: '모바일결제', description: '모바일 앱으로 간편 결제', available: true, icon: 'mobile', category: 'payment' as const }
            ],
            rating: { average: 4.3, count: 156 },
            reviews: [
              { id: 'r6', userId: 'u6', userName: '최영희', rating: 4, comment: '가격이 적당하고 위치가 좋고 편의점이 있어 좋아요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/soil-gangnam-1.jpg'],
            isOpen: true,
            distance: 0.8,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample5',
            name: '알뜰주유소 대치점',
            brand: '알뜰' as const,
            address: '서울시 강남구 대치동 345-67',
            coordinates: { latitude: 37.516334, longitude: 127.019456 },
            contact: { phone: '02-5678-9012', website: '' },
            businessHours: {
              '월요일': { open: '08:00', close: '20:00', is24Hours: false },
              '화요일': { open: '08:00', close: '20:00', is24Hours: false },
              '수요일': { open: '08:00', close: '20:00', is24Hours: false },
              '목요일': { open: '08:00', close: '20:00', is24Hours: false },
              '금요일': { open: '08:00', close: '20:00', is24Hours: false },
              '토요일': { open: '09:00', close: '18:00', is24Hours: false },
              '일요일': { open: '09:00', close: '18:00', is24Hours: false }
            },
            prices: { regular: 1650, diesel: 1450, lastUpdated: now },
            amenities: [],
            services: [
              { id: 's4', name: '현금 결제', description: '현금 결제 가능', available: true, icon: 'cash', category: 'payment' as const }
            ],
            rating: { average: 3.8, count: 67 },
            reviews: [
              { id: 'r7', userId: 'u7', userName: '김지현', rating: 4, comment: '가격이 정말 저렴하지만 편의시설이 부족해요.', date: now, helpful: 0, images: [] }
            ],
            images: [],
            isOpen: true,
            distance: 2.3,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample6',
            name: '현대차정비소 부속주유소',
            brand: '현대오일뱅크' as const,
            address: '서울시 강남구 삼성동 456-78',
            coordinates: { latitude: 37.509345, longitude: 127.063789 },
            contact: { phone: '02-6789-0123', website: 'https://hyundai-oilbank.com' },
            businessHours: {
              '월요일': { open: '08:00', close: '18:00', is24Hours: false },
              '화요일': { open: '08:00', close: '18:00', is24Hours: false },
              '수요일': { open: '08:00', close: '18:00', is24Hours: false },
              '목요일': { open: '08:00', close: '18:00', is24Hours: false },
              '금요일': { open: '08:00', close: '18:00', is24Hours: false },
              '토요일': { open: '휴무', close: '휴무', is24Hours: false },
              '일요일': { open: '휴무', close: '휴무', is24Hours: false }
            },
            prices: { regular: 1710, diesel: 1510, premium: 1910, lastUpdated: now },
            amenities: [
              { id: 'a9', name: '정비소', icon: 'repair', category: 'facility' as const },
              { id: 'a5', name: '주차장', icon: 'parking', category: 'facility' as const }
            ],
            services: [
              { id: 's5', name: '차량 정비', description: '전문 차량 정비 서비스', available: true, icon: 'repair', category: 'service' as const }
            ],
            rating: { average: 4.6, count: 178 },
            reviews: [
              { id: 'r8', userId: 'u8', userName: '박지영', rating: 5, comment: '정비소와 같이 있어서 차량 정비하고 주유하기 편리해요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/service-station-1.jpg'],
            isOpen: false,
            distance: 4.1,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample7',
            name: '알뜰주유소 역삼점',
            brand: '알뜰' as const,
            address: '서울시 강남구 역삼동 789-01',
            coordinates: { latitude: 37.511234, longitude: 127.032456 },
            contact: { phone: '02-7890-1234', website: '' },
            businessHours: {
              '월요일': { open: '07:00', close: '21:00', is24Hours: false },
              '화요일': { open: '07:00', close: '21:00', is24Hours: false },
              '수요일': { open: '07:00', close: '21:00', is24Hours: false },
              '목요일': { open: '07:00', close: '21:00', is24Hours: false },
              '금요일': { open: '07:00', close: '21:00', is24Hours: false },
              '토요일': { open: '08:00', close: '20:00', is24Hours: false },
              '일요일': { open: '08:00', close: '20:00', is24Hours: false }
            },
            prices: { regular: 1620, diesel: 1420, lastUpdated: now },
            amenities: [],
            services: [
              { id: 's4', name: '현금 결제', description: '현금 결제 가능', available: true, icon: 'cash', category: 'payment' as const }
            ],
            rating: { average: 3.9, count: 45 },
            reviews: [
              { id: 'r9', userId: 'u9', userName: '김민지', rating: 4, comment: '가격이 정말 착해서 주로 이용해요.', date: now, helpful: 0, images: [] }
            ],
            images: [],
            isOpen: true,
            distance: 1.8,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample8',
            name: '지에스칼텍스 코엑스점',
            brand: 'GS' as const,
            address: '서울시 강남구 삼성동 123-45',
            coordinates: { latitude: 37.512345, longitude: 127.058789 },
            contact: { phone: '02-8901-2345', website: 'https://gscaltex.com' },
            businessHours: {
              '월요일': { open: '06:00', close: '23:00', is24Hours: false },
              '화요일': { open: '06:00', close: '23:00', is24Hours: false },
              '수요일': { open: '06:00', close: '23:00', is24Hours: false },
              '목요일': { open: '06:00', close: '23:00', is24Hours: false },
              '금요일': { open: '06:00', close: '23:00', is24Hours: false },
              '토요일': { open: '07:00', close: '22:00', is24Hours: false },
              '일요일': { open: '07:00', close: '22:00', is24Hours: false }
            },
            prices: { regular: 1740, diesel: 1540, premium: 1940, lastUpdated: now },
            amenities: [
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a10', name: '카워시', icon: 'car-wash', category: 'facility' as const }
            ],
            services: [
              { id: 's2', name: '모바일결제', description: '모바일 앱으로 결제', available: true, icon: 'mobile', category: 'payment' as const },
              { id: 's6', name: '카워시 서비스', description: '자동차 세차 서비스', available: true, icon: 'car-wash', category: 'service' as const }
            ],
            rating: { average: 4.4, count: 89 },
            reviews: [
              { id: 'r10', userId: 'u10', userName: '이지훈', rating: 5, comment: '코엑스 근처에 위치가 좋고 차량설비가 있어 편리해요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/gs-coex-1.jpg'],
            isOpen: true,
            distance: 3.2,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample9',
            name: 'SK에너지 테헤란로점',
            brand: 'SK' as const,
            address: '서울시 강남구 테헤란로 456-78',
            coordinates: { latitude: 37.502345, longitude: 127.037890 },
            contact: { phone: '02-9012-3456', website: 'https://skgas.com' },
            businessHours: {
              '월요일': { open: '07:00', close: '23:00', is24Hours: false },
              '화요일': { open: '07:00', close: '23:00', is24Hours: false },
              '수요일': { open: '07:00', close: '23:00', is24Hours: false },
              '목요일': { open: '07:00', close: '23:00', is24Hours: false },
              '금요일': { open: '07:00', close: '23:00', is24Hours: false },
              '토요일': { open: '08:00', close: '22:00', is24Hours: false },
              '일요일': { open: '08:00', close: '22:00', is24Hours: false }
            },
            prices: { regular: 1760, diesel: 1560, premium: 1960, lastUpdated: now },
            amenities: [
              { id: 'a1', name: '세차장', icon: 'car', category: 'facility' as const },
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a11', name: '무인세차장', icon: 'robot', category: 'facility' as const }
            ],
            services: [
              { id: 's1', name: '무인주유', description: '24시간 무인 주유 시스템', available: true, icon: 'robot', category: 'automation' as const },
              { id: 's7', name: '무인세차', description: '자동 세차 서비스', available: true, icon: 'car-wash', category: 'service' as const }
            ],
            rating: { average: 4.6, count: 134 },
            reviews: [
              { id: 'r11', userId: 'u11', userName: '박서연', rating: 5, comment: '무인주유가 있어 편리하고 세차장도 같이 있어서 정말 좋아요.', date: now, helpful: 0, images: [] },
              { id: 'r12', userId: 'u12', userName: '김지훈', rating: 4, comment: '직원분들이 친절하고 설비가 깨끗해요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/sk-teheran-1.jpg', '/images/stations/sk-teheran-2.jpg'],
            isOpen: true,
            distance: 1.5,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample10',
            name: '현대오일뱅크 선릉점',
            brand: '현대오일뱅크' as const,
            address: '서울시 강남구 삼성동 789-01',
            coordinates: { latitude: 37.505678, longitude: 127.048901 },
            contact: { phone: '02-0123-4567', website: 'https://hyundai-oilbank.com' },
            businessHours: {
              '월요일': { open: '06:30', close: '22:30', is24Hours: false },
              '화요일': { open: '06:30', close: '22:30', is24Hours: false },
              '수요일': { open: '06:30', close: '22:30', is24Hours: false },
              '목요일': { open: '06:30', close: '22:30', is24Hours: false },
              '금요일': { open: '06:30', close: '22:30', is24Hours: false },
              '토요일': { open: '07:00', close: '21:00', is24Hours: false },
              '일요일': { open: '07:00', close: '21:00', is24Hours: false }
            },
            prices: { regular: 1730, diesel: 1530, premium: 1930, lastUpdated: now },
            amenities: [
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a5', name: '주차장', icon: 'parking', category: 'facility' as const }
            ],
            services: [
              { id: 's2', name: '모바일결제', description: '모바일 앱 결제 지원', available: true, icon: 'mobile', category: 'payment' as const }
            ],
            rating: { average: 4.3, count: 76 },
            reviews: [
              { id: 'r13', userId: 'u13', userName: '이지영', rating: 4, comment: '선릉 근처에 위치가 좋고 가격도 적당해요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/hyundai-seolleung-1.jpg'],
            isOpen: true,
            distance: 2.7,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample11',
            name: '알뜰주유소 논현점',
            brand: '알뜰' as const,
            address: '서울시 강남구 논현동 234-56',
            coordinates: { latitude: 37.494567, longitude: 127.062345 },
            contact: { phone: '02-1234-5678', website: '' },
            businessHours: {
              '월요일': { open: '08:00', close: '20:00', is24Hours: false },
              '화요일': { open: '08:00', close: '20:00', is24Hours: false },
              '수요일': { open: '08:00', close: '20:00', is24Hours: false },
              '목요일': { open: '08:00', close: '20:00', is24Hours: false },
              '금요일': { open: '08:00', close: '20:00', is24Hours: false },
              '토요일': { open: '휴무', close: '휴무', is24Hours: false },
              '일요일': { open: '휴무', close: '휴무', is24Hours: false }
            },
            prices: { regular: 1590, diesel: 1390, lastUpdated: now },
            amenities: [],
            services: [
              { id: 's4', name: '현금 결제', description: '현금 결제 가능', available: true, icon: 'cash', category: 'payment' as const }
            ],
            rating: { average: 3.7, count: 23 },
            reviews: [
              { id: 'r14', userId: 'u14', userName: '이지현', rating: 3, comment: '가격이 저렴하지만 설비가 낡았어요.', date: now, helpful: 0, images: [] }
            ],
            images: [],
            isOpen: false,
            distance: 4.5,
            updatedAt: now,
            createdAt: now
          },
          {
            id: 'sample12',
            name: 'S-OIL 봉은사로점',
            brand: 'S-OIL' as const,
            address: '서울시 강남구 삼성동 567-89',
            coordinates: { latitude: 37.514567, longitude: 127.060123 },
            contact: { phone: '02-2345-6789', website: 'https://soil.co.kr' },
            businessHours: {
              '월요일': { open: '07:00', close: '22:00', is24Hours: false },
              '화요일': { open: '07:00', close: '22:00', is24Hours: false },
              '수요일': { open: '07:00', close: '22:00', is24Hours: false },
              '목요일': { open: '07:00', close: '22:00', is24Hours: false },
              '금요일': { open: '07:00', close: '22:00', is24Hours: false },
              '토요일': { open: '08:00', close: '21:00', is24Hours: false },
              '일요일': { open: '08:00', close: '21:00', is24Hours: false }
            },
            prices: { regular: 1680, diesel: 1480, premium: 1880, lastUpdated: now },
            amenities: [
              { id: 'a2', name: '편의점', icon: 'store', category: 'convenience' as const },
              { id: 'a12', name: '충전소', icon: 'charge', category: 'facility' as const }
            ],
            services: [
              { id: 's2', name: '모바일결제', description: '모바일 결제 지원', available: true, icon: 'mobile', category: 'payment' as const },
              { id: 's8', name: '전기차충전', description: '전기차 충전 서비스', available: true, icon: 'electric', category: 'service' as const }
            ],
            rating: { average: 4.1, count: 67 },
            reviews: [
              { id: 'r15', userId: 'u15', userName: '김지훈', rating: 4, comment: '전기차충전기가 있고 편의점이 있어 좋아요.', date: now, helpful: 0, images: [] }
            ],
            images: ['/images/stations/soil-bongeunsa-1.jpg'],
            isOpen: true,
            distance: 3.8,
            updatedAt: now,
            createdAt: now
          }
        ];
        setGasStations(sampleStations);
        toast('현재 위치 로딩 중이므로 샘플 주유소를 보여줍니다.', { icon: 'ℹ', style: { background: '#f3f4f6', color: '#222' } });
      } catch (error) {
        console.error('Failed to fetch gas stations:', error);
        toast.error('주유소 정보를 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, [setGasStations, setLoading]);

  // 가격 변동 시뮬레이션
  useEffect(() => {
    const interval = setInterval(() => {
      setGasStations((currentStations: GasStation[]) =>
        currentStations.map((station: GasStation) => {
          const priceChange = Math.floor(Math.random() * 21) - 10;
          return {
            ...station,
            prices: {
              ...station.prices,
              regular: Math.max(1500, station.prices.regular + priceChange),
              diesel: station.prices.diesel ? Math.max(1300, station.prices.diesel + priceChange) : undefined,
              premium: station.prices.premium ? Math.max(1700, station.prices.premium + priceChange) : undefined,
              lastUpdated: new Date().toISOString()
            }
          };
        })
      );
    }, 30000);

    return () => clearInterval(interval);
  }, [setGasStations]);

  // 검색 및 필터 로직
  const filteredStations = gasStations
    .filter(station =>
      station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.prices.regular - b.prices.regular;
        case 'distance':
          return (a.distance || 0) - (b.distance || 0);
        case 'rating':
          return b.rating.average - a.rating.average;
        default:
          return 0;
      }
    });

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 bg-white dark:bg-gray-900 transition-colors">
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
        aria-label="환영 메시지"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-700 dark:text-primary-400 mb-4 flex items-center justify-center gap-2">
          <span role="img" aria-label="주유기"></span>
          최고의 주유소를 찾아라!
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
          실시간 가격 비교와 편의시설 정보를 통해 비교하세요
        </p>
      </motion.section>

      <section className="mb-8" aria-label="주유소 검색">
        <SearchBar />
      </section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-4 justify-center mb-10"
        aria-label="빠른 필터"
      >
        <Button
          variant="secondary"
          size="md"
          aria-label="가까운 순"
          onClick={() => useGasStationStore.getState().setSortBy('distance')}
          className={sortBy === 'distance' ? '!bg-blue-100 !text-blue-700' : ''}
        >
          가까운 순
        </Button>
        <Button
          variant="secondary"
          size="md"
          className="!bg-green-100 !text-green-700 hover:!bg-green-200 focus:!ring-green-400"
          aria-label="저렴한 순"
          onClick={() => useGasStationStore.getState().setSortBy('price')}
        >
          저렴한 순
        </Button>
        <Button
          variant="secondary"
          size="md"
          className="!bg-purple-100 !text-purple-700 hover:!bg-purple-200 focus:!ring-purple-400"
          aria-label="평점 높은 순"
          onClick={() => useGasStationStore.getState().setSortBy('rating')}
        >
          평점 높은 순
        </Button>
        <Button
          variant="secondary"
          size="md"
          className="!bg-orange-100 !text-orange-700 hover:!bg-orange-200 focus:!ring-orange-400"
          aria-label="24시간 운영"
          onClick={() => {
            const newFilters = { ...filters, isOpen: true };
            useGasStationStore.getState().setFilters(newFilters);
          }}
        >
          24시간 운영
        </Button>
      </motion.section>

      {isLoading && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center py-16"
          aria-label="로딩 중"
        >
          <LoadingSpinner size="lg" />
        </motion.section>
      )}

      {!isLoading && filteredStations.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
          aria-label="주요 주유소 목록"
        >
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              주요 주유소 <span className="text-primary-600 dark:text-primary-400">({filteredStations.length}개)</span>
            </h2>
            <select
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
              value={sortBy}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => useGasStationStore.getState().setSortBy(e.target.value as 'price' | 'distance' | 'rating')}
              aria-label="정렬 기준 선택"
            >
              <option value="distance">거리순</option>
              <option value="price">가격순</option>
              <option value="rating">평점순</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {filteredStations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GasStationCard
                  station={station}
                  onClick={() => navigate(`/station/${station.id}`)}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {!isLoading && filteredStations.length === 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          aria-label="검색 결과 없음"
        >
          <div className="text-gray-400 text-7xl mb-6"></div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            검색결과가 없습니다
          </h3>
          <p className="text-lg text-gray-600">
            다른 검색어로 시도하거나 필터를 조정해보세요
          </p>
        </motion.section>
      )}

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
        aria-label="빠른 메뉴"
      >
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">빠른 메뉴</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          <button
            className="text-center p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl cursor-pointer transition-colors shadow-sm flex flex-col items-center min-h-[90px] sm:min-h-[120px] bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={() => navigate('/map')}
            aria-label="지도에서 주유소 찾기"
          >
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" aria-hidden="true"></div>
            <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">지도에서 찾기</span>
          </button>
          <button
            className="text-center p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl cursor-pointer transition-colors shadow-sm flex flex-col items-center min-h-[90px] sm:min-h-[120px] bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={() => navigate('/favorites')}
            aria-label="즐겨찾기 주유소 보기"
          >
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" aria-hidden="true"></div>
            <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">즐겨찾기</span>
          </button>
          <button
            className="text-center p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl cursor-pointer transition-colors shadow-sm flex flex-col items-center min-h-[90px] sm:min-h-[120px] bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={() => navigate('/price-alerts')}
            aria-label="가격 알림 설정"
          >
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" aria-hidden="true"></div>
            <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">가격 알림</span>
          </button>
          <button
            className="text-center p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl cursor-pointer transition-colors shadow-sm flex flex-col items-center min-h-[90px] sm:min-h-[120px] bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={() => navigate('/search')}
            aria-label="주유소 가격 비교"
          >
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3" aria-hidden="true"></div>
            <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium">가격 비교</span>
          </button>
        </div>
      </motion.section>
    </main>
  );
};

export default HomePage;
