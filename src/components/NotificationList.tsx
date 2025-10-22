import React from 'react';
import { useUIStore } from '../stores';

const NotificationList: React.FC = () => {
  const notifications = useUIStore(state => state.notifications);
  const removeNotification = useUIStore(state => state.removeNotification);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map(n => (
        <div
          key={n.id}
          className={`px-4 py-2 rounded shadow-lg text-sm flex items-center gap-2 transition-all
            ${n.type === 'success' ? 'bg-green-100 text-green-800' : ''}
            ${n.type === 'error' ? 'bg-red-100 text-red-800' : ''}
            ${n.type === 'warning' ? 'bg-yellow-100 text-yellow-800' : ''}
            ${n.type === 'info' ? 'bg-blue-100 text-blue-800' : ''}
          `}
        >
          <span>{n.message}</span>
          <button
            className="ml-2 text-xs text-gray-500 hover:text-gray-900"
            onClick={() => removeNotification(n.id)}
            aria-label="알림 닫기"
          >✕</button>
        </div>
      ))}
    </div>
  );
};

export default NotificationList;
