import React, { useState } from 'react';
import { useUserStore, useUIStore } from '../stores';

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useUserStore(state => state.setUser);
  const addNotification = useUIStore(state => state.addNotification);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name && password) {
      setUser({
        id: 'u_' + Math.random().toString(36).slice(2),
        name,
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
      addNotification({ type: 'success', message: '회원가입 성공! 자동 로그인되었습니다.' });
    } else {
      addNotification({ type: 'error', message: '모든 정보를 입력하세요.' });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">회원가입</h2>
      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label className="block mb-1 text-sm font-medium">이름</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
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
          className="w-full py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700"
        >회원가입</button>
      </form>
    </div>
  );
};

export default RegisterPage;
