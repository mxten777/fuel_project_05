import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore, useUserStore } from '../../stores';
import Button from '../UI/Button';

const Sidebar = () => {
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const { isAuthenticated } = useUserStore();

  const navigation = [
    { name: '홈', href: '/', icon: '🏠' },
    { name: '지도', href: '/map', icon: '🗺️' },
    { name: '검색', href: '/search', icon: '🔍' },
    { name: '즐겨찾기', href: '/favorites', icon: '⭐' },
  ];

  const userNavigation = isAuthenticated ? [
    { name: '프로필', href: '/profile', icon: '👤' },
    { name: '가격 알림', href: '/price-alerts', icon: '🔔' },
    { name: '설정', href: '/settings', icon: '⚙️' },
  ] : [];

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          {/* 배경 오버레이 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-600 bg-opacity-75 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />

          {/* 사이드바 */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 z-30 w-64 h-full bg-white shadow-lg lg:translate-x-0 lg:static lg:inset-0"
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
              <Link to="/" className="flex items-center">
                <span className="text-2xl">⛽</span>
                <span className="ml-2 text-lg font-semibold text-gray-900">
                  주유소
                </span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 lg:hidden"
                onClick={() => setSidebarOpen(false)}
                aria-label="사이드바 닫기"
              >
                <span className="sr-only">사이드바 닫기</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            </div>

            <nav className="mt-8 px-4">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600'
                          : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="mr-3 text-lg">{item.icon}</span>
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {userNavigation.length > 0 && (
                <div className="mt-8">
                  <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    계정
                  </h3>
                  <div className="mt-2 space-y-1">
                    {userNavigation.map((item) => {
                      const isActive = location.pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            isActive
                              ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600'
                              : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                          }`}
                          onClick={() => setSidebarOpen(false)}
                        >
                          <span className="mr-3 text-lg">{item.icon}</span>
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </nav>

            {/* 하단 정보 */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
              <div className="text-xs text-gray-500 text-center">
                <p>v1.0.0</p>
                <p className="mt-1">© 2025 주유소 플랫폼</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;