import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUIStore, useUserStore } from '../../stores';
import Button from '../UI/Button';

const Header = () => {
  const location = useLocation();
  const { setSidebarOpen, sidebarOpen } = useUIStore();
  const { user, isAuthenticated } = useUserStore();

  const navigation = [
    { name: '홈', href: '/', icon: '🏠' },
    { name: '지도', href: '/map', icon: '🗺️' },
    { name: '검색', href: '/search', icon: '🔍' },
    { name: '즐겨찾기', href: '/favorites', icon: '⭐' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 pt-2 sm:pt-0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-row items-center h-16 w-full gap-2 sm:gap-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 lg:hidden"
          >
            <span className="sr-only">사이드바 열기</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link to="/" className="flex items-center ml-2 sm:ml-4 lg:ml-0">
            <span className="text-2xl">⛽</span>
            <span className="ml-2 text-xl font-bold text-gray-900 whitespace-nowrap">
              주유소 플랫폼
            </span>
          </Link>
          <div className="flex-grow" />
          <div className="flex items-center gap-2 sm:hidden flex-1 justify-end pr-2">
            <Button variant="ghost" size="sm" className="flex-1 min-w-0">로그인</Button>
            <Button variant="primary" size="sm" className="flex-1 min-w-0">회원가입</Button>
          </div>
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="hidden sm:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/price-alerts"
                  className="p-2 text-gray-400 hover:text-gray-500 relative"
                >
                  <span className="sr-only">가격 알림</span>
                  🔔
                </Link>
                <div className="relative">
                  <button className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <span className="sr-only">사용자 메뉴 열기</span>
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="md">로그인</Button>
                <Button variant="primary" size="md">회원가입</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;