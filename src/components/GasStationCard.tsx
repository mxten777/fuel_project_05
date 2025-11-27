import { motion } from 'framer-motion';
import { memo } from 'react';
import type { GasStation } from '../types';
import { useGasStationStore, useUserStore, useUIStore } from '../stores';

interface GasStationCardProps {
  station: GasStation;
  onClick: () => void;
}

const GasStationCard = memo(({ station, onClick }: GasStationCardProps) => {
  const currentDay = new Date().toLocaleDateString('ko-KR', { weekday: 'long' });
  const todayHours = station.businessHours[currentDay];
  const { favoriteStations, addToFavorites, removeFromFavorites } = useGasStationStore();
  const isFavorite = favoriteStations.some(s => s.id === station.id);
  const { addPriceAlert } = useUserStore();
  const addNotification = useUIStore(state => state.addNotification);
  const sendPushNotification = useUIStore(state => state.sendPushNotification);
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-lg shadow-md p-4 sm:p-6 cursor-pointer border border-gray-200 hover:shadow-lg transition-shadow flex flex-col gap-3 sm:gap-4 w-full h-full min-h-[360px]"
      onClick={onClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${station.name} 주유소 상세 정보 보기`}
    >
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 gap-2 sm:gap-0">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center gap-2">
            {station.name}
            <button
              type="button"
              aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
              className={`ml-1 text-lg sm:text-xl transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-1 rounded ${
                isFavorite ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
              }`}
              onClick={e => {
                e.stopPropagation();
                if (isFavorite) {
                  removeFromFavorites(station.id);
                } else {
                  addToFavorites(station);
                }
              }}
            >★</button>
          </h3>
          <p className="text-sm text-gray-600">{station.address}</p>
          <p className="text-xs text-gray-500 mt-1">{station.brand}</p>
        </div>
        <div className="flex flex-col items-end space-y-1">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            station.isOpen 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {station.isOpen ? '영업중' : '영업종료'}
          </div>
          {station.distance && (
            <span className="text-xs text-gray-500">
              {station.distance.toFixed(1)}km
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 flex-1">
        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-xs text-blue-600 font-medium">휘발유</p>
          <p className="text-lg font-bold text-blue-900">
            {station.prices.regular.toLocaleString()}원
          </p>
          <button
            type="button"
            className="mt-2 px-2 py-1 text-xs rounded bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors"
            onClick={e => {
              e.stopPropagation();
              const targetPrice = station.prices.regular - 50; // 예시: 현재가보다 50원 낮을 때 알림
              addPriceAlert({
                id: Math.random().toString(36).slice(2),
                userId: 'me',
                stationId: station.id,
                fuelType: 'regular',
                targetPrice,
                isActive: true,
                createdAt: new Date().toISOString(),
              });
              addNotification({
                type: 'success',
                message: `휘발유 가격이 ${targetPrice.toLocaleString()}원 이하로 떨어지면 알림을 받습니다.`
              });
              sendPushNotification(
                '가격 알림 설정 완료',
                {
                  body: `${station.name}의 휘발유 가격이 ${targetPrice.toLocaleString()}원 이하로 떨어지면 알림을 드립니다.`,
                  icon: '/icon-192.png',
                  tag: `price-alert-${station.id}`,
                }
              );
            }}
          >가격 알림 등록</button>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-xs text-green-600 font-medium">경유</p>
          <p className="text-lg font-bold text-green-900">
            {station.prices.diesel !== undefined ? `${station.prices.diesel.toLocaleString()}원` : '-'}
          </p>
          {typeof station.prices.diesel === 'number' && (
            <button
              type="button"
              className="mt-2 px-2 py-1 text-xs rounded bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition-colors"
              onClick={e => {
                e.stopPropagation();
                const targetPrice = station.prices.diesel! - 50;
                addPriceAlert({
                  id: Math.random().toString(36).slice(2),
                  userId: 'me',
                  stationId: station.id,
                  fuelType: 'diesel',
                  targetPrice,
                  isActive: true,
                  createdAt: new Date().toISOString(),
                });
                addNotification({
                  type: 'success',
                  message: `경유 가격이 ${targetPrice.toLocaleString()}원 이하로 떨어지면 알림을 받습니다.`
                });
                sendPushNotification(
                  '가격 알림 설정 완료',
                  {
                    body: `${station.name}의 경유 가격이 ${targetPrice.toLocaleString()}원 이하로 떨어지면 알림을 드립니다.`,
                    icon: '/icon-192.png',
                    tag: `price-alert-${station.id}`,
                  }
                );
              }}
            >가격 알림 등록</button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 flex-1">
        <div className="flex items-center space-x-1">
          <span className="text-yellow-400">★</span>
          <span className="text-xs sm:text-sm text-gray-700">
            {station.rating.average.toFixed(1)} ({station.rating.count})
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {station.amenities.slice(0, 3).map((amenity, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {amenity.name}
            </span>
          ))}
          {station.amenities.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
              +{station.amenities.length - 3}
            </span>
          )}
        </div>
      </div>

      {todayHours && (
        <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100 flex-1 flex items-end">
          <p className="text-xs text-gray-500">
            영업시간: {todayHours.is24Hours ? '24시간' : `${todayHours.open} - ${todayHours.close}`}
          </p>
        </div>
      )}
    </motion.div>
  );
});

GasStationCard.displayName = 'GasStationCard';

export default GasStationCard;