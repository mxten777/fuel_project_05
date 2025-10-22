import React from 'react';
import { useUIStore } from '../stores';

const NotificationList: React.FC = () => {
  const notifications = useUIStore(state => state.notifications);
  const removeNotification = useUIStore(state => state.removeNotification);

  if (notifications.length === 0) return null;

  return (
  <div className="fixed top-4 right-1 sm:right-4 z-50 w-full max-w-xs sm:max-w-sm flex flex-col items-center space-y-2">
      {notifications.map(n => (
        <div
          key={n.id}
          className={`w-full px-3 py-3 sm:px-4 sm:py-2 rounded shadow-lg text-sm flex flex-col sm:flex-row items-center gap-2 transition-all text-center break-words
            ${n.type === 'success' ? 'bg-green-100 text-green-800' : ''}
            ${n.type === 'error' ? 'bg-red-500 text-white' : ''}
            ${n.type === 'warning' ? 'bg-yellow-100 text-yellow-800' : ''}
            ${n.type === 'info' ? 'bg-blue-100 text-blue-800' : ''}
          `}
        >
          <div className="flex items-center justify-center w-full">
            {n.type === 'error' && <span className="mr-2 text-lg">❌</span>}
            {n.type === 'success' && <span className="mr-2 text-lg">✅</span>}
            {n.type === 'warning' && <span className="mr-2 text-lg">⚠️</span>}
            {n.type === 'info' && <span className="mr-2 text-lg">ℹ️</span>}
            <span className="whitespace-pre-line w-full text-center">{n.message}</span>
          </div>
          <button
            className="mt-2 sm:mt-0 text-xs text-gray-200 sm:text-gray-500 hover:text-gray-900"
            onClick={() => removeNotification(n.id)}
            aria-label="알림 닫기"
          >✕</button>
        </div>
      ))}
    </div>
  );
};

export default NotificationList;
