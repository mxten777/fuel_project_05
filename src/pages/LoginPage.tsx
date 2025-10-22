import React, { useState } from 'react';
import { useUserStore, useUIStore } from '../stores';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useUserStore(state => state.setUser);
  const addNotification = useUIStore(state => state.addNotification);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // 임시: 이메일/비밀번호가 있으면 로그인 성공 처리
    if (email && password) {
      setUser({
        id: 'u_' + Math.random().toString(36).slice(2),
        name: email.split('@')[0],
        email,
        preferences: {
          fuelType: 'regular',
          maxDistance: 10,
          sortBy: 'distance',
          preferredAmenities: [],
          priceAlerts: true,
          locationTracking: true,
        },
        favoriteStations: [],
      });
      addNotification({ type: 'success', message: '로그인 성공!' });
    } else {
      addNotification({ type: 'error', message: '이메일과 비밀번호를 입력하세요.' });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">로그인</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block mb-1 text-sm font-medium">이메일</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium">비밀번호</label>
          <input
            type="password"
            className="w-full px-3 py-2 border rounded"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >로그인</button>
      </form>
    </div>
  );
};

export default LoginPage;
