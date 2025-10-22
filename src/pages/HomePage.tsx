import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { useGasStationStore, useUserStore } from '../stores';
import { gasStationApi } from '../services/api';
import GasStationCard from '../components/GasStationCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import Button from '../components/UI/Button';
import toast from 'react-hot-toast';

const HomePage = () => {
  const { 
    gasStations, 
    setGasStations, 
    searchQuery, 
    filters, 
    sortBy,
    isLoading,
    setLoading 
  } = useGasStationStore();
  
  const { userLocation } = useUserStore();

  // React Query를 사용한 데이터 페칭
  const { data, error, isLoading: queryLoading } = useQuery({
    queryKey: ['gasStations', filters, userLocation],
    queryFn: () => gasStationApi.getGasStations(filters, userLocation || undefined),
    staleTime: 5 * 60 * 1000, // 5분간 캐시 유지
    refetchInterval: 30 * 1000, // 30초마다 리프레시 (실시간 가격용)
  });

  useEffect(() => {
    setLoading(queryLoading);
    if (data) {
      setGasStations(data);
    }
    if (error) {
  toast.error('주유소 데이터를 불러오는데 실패했습니다.');
    }
  }, [data, error, queryLoading, setGasStations, setLoading]);

  // 검색 및 정렬 필터링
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
    <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* 헤더 섹션 */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
        aria-label="플랫폼 소개"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-700 mb-4 flex items-center justify-center gap-2">
          <span role="img" aria-label="주유소">⛽</span>
          최고의 주유소 플랫폼
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          실시간 유가 정보와 편의시설을 한눈에 비교하세요
        </p>
      </motion.section>

      {/* 검색바 */}
      <section className="mb-8" aria-label="주유소 검색">
        <SearchBar />
      </section>

      {/* 빠른 필터 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-4 justify-center mb-10"
        aria-label="빠른 필터"
      >
        <Button variant="secondary" size="md" aria-label="가까운 순">가까운 순</Button>
        <Button variant="secondary" size="md" className="!bg-green-100 !text-green-700 hover:!bg-green-200 focus:!ring-green-400" aria-label="저렴한 순">저렴한 순</Button>
        <Button variant="secondary" size="md" className="!bg-purple-100 !text-purple-700 hover:!bg-purple-200 focus:!ring-purple-400" aria-label="평점 높은 순">평점 높은 순</Button>
        <Button variant="secondary" size="md" className="!bg-orange-100 !text-orange-700 hover:!bg-orange-200 focus:!ring-orange-400" aria-label="24시간 운영">24시간 운영</Button>
      </motion.section>

      {/* 로딩 상태 */}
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

      {/* 주유소 목록 */}
      {!isLoading && filteredStations.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
          aria-label="주변 주유소 목록"
        >
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">
                주변 주유소 <span className="text-primary-600">({filteredStations.length}개)</span>
              </h2>
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
                value={sortBy}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => useGasStationStore.getState().setSortBy(e.target.value as 'price' | 'distance' | 'rating')}
                aria-label="정렬 기준 선택"
              >
                <option value="distance">거리순</option>
                <option value="price">가격순</option>
                <option value="rating">평점순</option>
              </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GasStationCard
                  station={station}
                  onClick={() => {
                    // 상세 페이지로 이동 로직
                    console.log('Station clicked:', station.id);
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* 검색 결과 없음 */}
      {!isLoading && filteredStations.length === 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          aria-label="검색 결과 없음"
        >
          <div className="text-gray-400 text-7xl mb-6">🔍</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            검색 결과가 없습니다
          </h3>
          <p className="text-lg text-gray-600">
            다른 검색어를 입력하거나 필터를 조정해보세요
          </p>
        </motion.section>
      )}

      {/* 최근 검색어 및 빠른 액세스 */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-12 p-6 bg-white rounded-2xl shadow-lg"
        aria-label="빠른 액세스"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-6">빠른 액세스</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors shadow-sm">
            <div className="text-3xl mb-3">🗺️</div>
            <span className="text-base text-gray-700 font-medium">지도에서 찾기</span>
          </div>
          <div className="text-center p-6 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors shadow-sm">
            <div className="text-3xl mb-3">⭐</div>
            <span className="text-base text-gray-700 font-medium">즐겨찾기</span>
          </div>
          <div className="text-center p-6 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors shadow-sm">
            <div className="text-3xl mb-3">🔔</div>
            <span className="text-base text-gray-700 font-medium">가격 알림</span>
          </div>
          <div className="text-center p-6 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors shadow-sm">
            <div className="text-3xl mb-3">📊</div>
            <span className="text-base text-gray-700 font-medium">가격 비교</span>
          </div>
        </div>
      </motion.section>
    </main>
  );
};

export default HomePage;