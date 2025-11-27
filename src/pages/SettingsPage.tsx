import { useState } from 'react';
import { motion } from 'framer-motion';
import { useUserStore, useUIStore } from '../stores';
import { useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const navigate = useNavigate();
  const user = useUserStore(state => state.user);
  const { theme, setTheme } = useUIStore();
  const [settings, setSettings] = useState({
    notifications: {
      priceAlerts: true,
      reviewReplies: true,
      marketing: false,
      pushNotifications: true,
    },
    privacy: {
      locationTracking: true,
      dataCollection: true,
      profileVisibility: 'public' as 'public' | 'friends' | 'private',
    },
    preferences: {
      language: 'ko',
      units: 'metric' as 'metric' | 'imperial',
      defaultFuelType: 'regular' as 'regular' | 'diesel' | 'lpg',
    },
  });

  const [activeSection, setActiveSection] = useState<'general' | 'notifications' | 'privacy' | 'account'>('general');

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSettingChange = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value,
      },
    }));
    toast.success('설정이 저장되었습니다.');
  };

  const handleSaveAll = () => {
    // 실제로는 API 호출
    toast.success('모든 설정이 저장되었습니다.');
  };

  const handleReset = () => {
    if (window.confirm('모든 설정을 기본값으로 초기화하시겠습니까?')) {
      setSettings({
        notifications: {
          priceAlerts: true,
          reviewReplies: true,
          marketing: false,
          pushNotifications: true,
        },
        privacy: {
          locationTracking: true,
          dataCollection: true,
          profileVisibility: 'public',
        },
        preferences: {
          language: 'ko',
          units: 'metric',
          defaultFuelType: 'regular',
        },
      });
      toast.success('설정이 초기화되었습니다.');
    }
  };

  const sections = [
    { id: 'general', label: '일반', icon: '⚙️' },
    { id: 'notifications', label: '알림', icon: '🔔' },
    { id: 'privacy', label: '개인정보', icon: '🔒' },
    { id: 'account', label: '계정', icon: '👤' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">설정</h1>
        <p className="text-gray-600">앱 사용 환경을 맞춤 설정하세요.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 사이드바 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as typeof activeSection)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>{section.icon}</span>
                  <span>{section.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* 메인 콘텐츠 */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-3"
        >
          <div className="bg-white rounded-lg shadow-md p-6">
            {/* 일반 설정 */}
            {activeSection === 'general' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">일반 설정</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      테마
                    </label>
                    <div className="flex space-x-4">
                      <button
                        onClick={() => setTheme('light')}
                        className={`px-4 py-2 rounded-md border ${
                          theme === 'light'
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        ☀️ 라이트
                      </button>
                      <button
                        onClick={() => setTheme('dark')}
                        className={`px-4 py-2 rounded-md border ${
                          theme === 'dark'
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        🌙 다크
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      언어
                    </label>
                    <select
                      value={settings.preferences.language}
                      onChange={(e) => handleSettingChange('preferences', 'language', e.target.value)}
                      className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="ko">한국어</option>
                      <option value="en">English</option>
                      <option value="ja">日本語</option>
                      <option value="zh">中文</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      단위
                    </label>
                    <div className="flex space-x-4">
                      <button
                        onClick={() => handleSettingChange('preferences', 'units', 'metric')}
                        className={`px-4 py-2 rounded-md border ${
                          settings.preferences.units === 'metric'
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        미터법 (km, L)
                      </button>
                      <button
                        onClick={() => handleSettingChange('preferences', 'units', 'imperial')}
                        className={`px-4 py-2 rounded-md border ${
                          settings.preferences.units === 'imperial'
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        영국식 (mile, gallon)
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      기본 연료 종류
                    </label>
                    <select
                      value={settings.preferences.defaultFuelType}
                      onChange={(e) => handleSettingChange('preferences', 'defaultFuelType', e.target.value)}
                      className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="regular">휘발유</option>
                      <option value="diesel">경유</option>
                      <option value="lpg">LPG</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 알림 설정 */}
            {activeSection === 'notifications' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">알림 설정</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">가격 알림</h3>
                      <p className="text-sm text-gray-500">설정한 가격에 도달하면 알림을 받습니다</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.priceAlerts}
                        onChange={(e) => handleSettingChange('notifications', 'priceAlerts', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">리뷰 답글 알림</h3>
                      <p className="text-sm text-gray-500">내 리뷰에 답글이 달리면 알림을 받습니다</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.reviewReplies}
                        onChange={(e) => handleSettingChange('notifications', 'reviewReplies', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">푸시 알림</h3>
                      <p className="text-sm text-gray-500">브라우저 푸시 알림을 받습니다</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.pushNotifications}
                        onChange={(e) => handleSettingChange('notifications', 'pushNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">마케팅 알림</h3>
                      <p className="text-sm text-gray-500">프로모션 및 이벤트 정보를 받습니다</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.marketing}
                        onChange={(e) => handleSettingChange('notifications', 'marketing', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 개인정보 설정 */}
            {activeSection === 'privacy' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">개인정보 설정</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">위치 추적</h3>
                      <p className="text-sm text-gray-500">현재 위치를 기반으로 주유소를 추천합니다</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.privacy.locationTracking}
                        onChange={(e) => handleSettingChange('privacy', 'locationTracking', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">데이터 수집</h3>
                      <p className="text-sm text-gray-500">서비스 개선을 위한 사용 데이터 수집</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.privacy.dataCollection}
                        onChange={(e) => handleSettingChange('privacy', 'dataCollection', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      프로필 공개 범위
                    </label>
                    <select
                      value={settings.privacy.profileVisibility}
                      onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
                      className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="public">전체 공개</option>
                      <option value="friends">친구만</option>
                      <option value="private">비공개</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 계정 설정 */}
            {activeSection === 'account' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">계정 설정</h2>
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-sm font-medium text-gray-900 mb-2">계정 정보</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>이메일: {user.email}</p>
                      <p>가입일: {new Date(user.createdAt || Date.now()).toLocaleDateString('ko-KR')}</p>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">위험한 작업</h3>
                    <div className="space-y-3">
                      <Button
                        variant="secondary"
                        onClick={() => navigate('/profile')}
                        className="!bg-blue-100 !text-blue-700 hover:!bg-blue-200"
                      >
                        프로필로 이동
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          if (window.confirm('정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
                            toast.error('계정 삭제 기능은 현재 지원되지 않습니다.');
                          }
                        }}
                        className="!bg-red-100 !text-red-700 hover:!bg-red-200"
                      >
                        계정 삭제
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 저장 버튼들 */}
            <div className="border-t pt-6 mt-8 flex justify-between">
              <Button
                variant="secondary"
                onClick={handleReset}
                className="!bg-gray-100 !text-gray-700 hover:!bg-gray-200"
              >
                초기화
              </Button>
              <Button
                variant="primary"
                onClick={handleSaveAll}
              >
                모든 설정 저장
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsPage;