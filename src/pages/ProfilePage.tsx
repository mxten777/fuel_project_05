import { useUserStore, useUIStore } from '../stores';
import { useState } from 'react';

const ProfilePage = () => {
  const user = useUserStore(state => state.user);
  // setUser는 아래에서만 선언
  const logout = useUserStore(state => state.logout);
  const setUser = useUserStore(state => state.setUser);
  const handleWithdraw = () => {
    setUser(null);
    addNotification({ type: 'error', message: '회원 탈퇴가 완료되었습니다.' });
  };
  const addNotification = useUIStore(state => state.addNotification);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');

  const handleLogout = () => {
    logout();
    addNotification({ type: 'info', message: '로그아웃되었습니다.' });
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({ ...user, name, email });
      setEditMode(false);
      addNotification({ type: 'success', message: '프로필 정보가 수정되었습니다.' });
    }
  };

  return (
  <div className="max-w-full sm:max-w-md mx-auto mt-6 sm:mt-10 p-4 sm:p-6 bg-white rounded shadow">
  <h1 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">프로필</h1>
      {user ? (
        <div className="space-y-3">
          {editMode ? (
            <form onSubmit={handleEdit} className="space-y-2">
              <div>
                <label className="block text-xs sm:text-sm font-medium mb-1">이름</label>
                <input
                  type="text"
                  className="w-full px-2 sm:px-3 py-2 border rounded text-base sm:text-sm"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium mb-1">이메일</label>
                <input
                  type="email"
                  className="w-full px-2 sm:px-3 py-2 border rounded text-base sm:text-sm"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-2 mt-2">
                <button type="submit" className="px-3 sm:px-4 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700 text-sm sm:text-base">저장</button>
                <button type="button" className="px-3 sm:px-4 py-2 rounded bg-gray-300 text-gray-700 font-semibold hover:bg-gray-400 text-sm sm:text-base" onClick={() => setEditMode(false)}>취소</button>
              </div>
            </form>
          ) : (
            <>
              <div><span className="font-semibold">이름:</span> {user.name}</div>
              <div><span className="font-semibold">이메일:</span> {user.email}</div>
              <div className="flex gap-2 mt-4">
                <button
                  className="px-3 sm:px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 text-sm sm:text-base"
                  onClick={() => setEditMode(true)}
                >정보 수정</button>
                <button
                  className="px-3 sm:px-4 py-2 rounded bg-red-600 text-white font-semibold hover:bg-red-700 text-sm sm:text-base"
                  onClick={handleLogout}
                >로그아웃</button>
                <button
                  className="px-3 sm:px-4 py-2 rounded bg-gray-600 text-white font-semibold hover:bg-gray-700 text-sm sm:text-base"
                  onClick={handleWithdraw}
                >회원 탈퇴</button>
              </div>
            </>
          )}
        </div>
      ) : (
        <p className="text-gray-500">로그인된 사용자가 없습니다.</p>
      )}
    </div>
  );
};

export default ProfilePage;