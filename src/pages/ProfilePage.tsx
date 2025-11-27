import { useState } from 'react';
import { motion } from 'framer-motion';
import { useUserStore, useGasStationStore, useUIStore } from '../stores';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';
import GasStationCard from '../components/GasStationCard';
import ReviewList from '../components/ReviewList';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const navigate = useNavigate();
  const user = useUserStore(state => state.user);
  const logout = useUserStore(state => state.logout);
  const setUser = useUserStore(state => state.setUser);
  const addNotification = useUIStore(state => state.addNotification);
  const { favoriteStations } = useGasStationStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'favorites' | 'reviews'>('profile');
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">로그인이 필요합니다</h2>
          <p className="text-gray-600 mb-6">프로필을 확인하려면 먼저 로그인해주세요.</p>
          <Link to="/login">
            <Button variant="primary" size="lg">
              로그인하기
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    addNotification({ type: 'info', message: '로그아웃되었습니다.' });
    toast.success('로그아웃되었습니다.');
    navigate('/');
  };

  const handleWithdraw = () => {
    if (window.confirm('정말로 회원 탈퇴를 진행하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      setUser(null);
      addNotification({ type: 'error', message: '회원 탈퇴가 완료되었습니다.' });
      toast.error('회원 탈퇴가 완료되었습니다.');
      navigate('/');
    }
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({ ...user, name, email });
      setEditMode(false);
      addNotification({ type: 'success', message: '프로필 정보가 수정되었습니다.' });
      toast.success('프로필 정보가 수정되었습니다.');
    }
  };

  // 샘플 리뷰 데이터 (실제로는 API에서 가져와야 함)
  const userReviews = [
    {
      id: 'r1',
      userId: user.id,
      userName: user.name,
      rating: 5,
      comment: '직원분들이 친절하시고 가격도 합리적이에요.',
      date: '2024-01-15T10:30:00Z',
      helpful: 8,
      images: [],
      createdAt: '2024-01-15T10:30:00Z'
    }
  ];

  const tabs = [
    { id: 'profile', label: '프로필', icon: '👤' },
    { id: 'favorites', label: '즐겨찾기', icon: '⭐', count: favoriteStations.length },
    { id: 'reviews', label: '내 리뷰', icon: '💬', count: userReviews.length },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">프로필</h1>
        <p className="text-gray-600">계정 정보와 활동 내역을 관리하세요.</p>
      </motion.div>

      {/* 탭 네비게이션 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1">
          <div className="grid grid-cols-3 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-white bg-opacity-20'
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 탭 콘텐츠 */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'profile' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">기본 정보</h2>
              {!editMode && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setEditMode(true)}
                >
                  수정
                </Button>
              )}
            </div>

            {editMode ? (
              <form onSubmit={handleEdit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이름
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이메일
                    </label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button type="submit" variant="primary">
                    저장
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setEditMode(false);
                      setName(user.name);
                      setEmail(user.email);
                    }}
                  >
                    취소
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      이름
                    </label>
                    <p className="text-lg text-gray-900">{user.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      이메일
                    </label>
                    <p className="text-lg text-gray-900">{user.email}</p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">계정 관리</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="secondary"
                      onClick={handleLogout}
                      className="!bg-gray-100 !text-gray-700 hover:!bg-gray-200"
                    >
                      로그아웃
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleWithdraw}
                      className="!bg-red-100 !text-red-700 hover:!bg-red-200"
                    >
                      회원 탈퇴
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                즐겨찾기 ({favoriteStations.length})
              </h2>
            </div>

            {favoriteStations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favoriteStations.map((station) => (
                  <GasStationCard
                    key={station.id}
                    station={station}
                    onClick={() => navigate(`/station/${station.id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  즐겨찾기한 주유소가 없습니다
                </h3>
                <p className="text-gray-600 mb-6">
                  마음에 드는 주유소를 즐겨찾기에 추가해보세요.
                </p>
                <Button variant="primary" onClick={() => navigate('/')}>
                  주유소 찾기
                </Button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                내 리뷰 ({userReviews.length})
              </h2>
              <Button variant="primary" size="sm" onClick={() => navigate('/')}>
                리뷰 작성하기
              </Button>
            </div>

            {userReviews.length > 0 ? (
              <ReviewList
                reviews={userReviews}
                onEdit={(_id) => {
                  // 리뷰 수정 로직
                  toast('리뷰 수정 기능은 곧 제공될 예정입니다.', { icon: 'ℹ️' });
                }}
                onDelete={(_id) => {
                  if (window.confirm('정말로 이 리뷰를 삭제하시겠습니까?')) {
                    // 리뷰 삭제 로직
                    toast.success('리뷰가 삭제되었습니다.');
                  }
                }}
                onHelpful={(_id) => {
                  // 도움됨 토글 로직
                }}
              />
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  작성한 리뷰가 없습니다
                </h3>
                <p className="text-gray-600 mb-6">
                  주유소 이용 후 솔직한 리뷰를 작성해보세요.
                </p>
                <Button variant="primary" onClick={() => navigate('/')}>
                  리뷰 작성하기
                </Button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProfilePage;