import { useUserStore, useUIStore } from '../stores';

const PriceAlertsPage = () => {
  const priceAlerts = useUserStore(state => state.priceAlerts);
  const removePriceAlert = useUserStore(state => state.removePriceAlert);
  const addNotification = useUIStore(state => state.addNotification);

  const handleRemove = (id: string) => {
    removePriceAlert(id);
    addNotification({
      type: 'info',
      message: '가격 알림이 해제되었습니다.'
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">가격 알림</h1>
      {priceAlerts.length === 0 ? (
        <p className="text-gray-500">등록된 가격 알림이 없습니다.</p>
      ) : (
        <ul className="space-y-3">
          {priceAlerts.map(alert => (
            <li key={alert.id} className="bg-white rounded shadow p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold text-blue-700">{alert.fuelType === 'regular' ? '휘발유' : alert.fuelType === 'diesel' ? '경유' : alert.fuelType}</div>
                <div className="text-sm text-gray-700">주유소 ID: {alert.stationId}</div>
                <div className="text-sm text-gray-500">목표 가격: {alert.targetPrice.toLocaleString()}원</div>
                <div className="text-xs text-gray-400">등록일: {new Date(alert.createdAt).toLocaleString('ko-KR')}</div>
              </div>
              <button
                className="ml-4 px-3 py-1 text-xs rounded bg-red-100 text-red-700 hover:bg-red-200"
                onClick={() => handleRemove(alert.id)}
              >알림 해제</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PriceAlertsPage;