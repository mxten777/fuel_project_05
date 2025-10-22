import { motion } from 'framer-motion';
import { useState } from 'react';
import { useGasStationStore } from '../stores';

const SearchBar = () => {
  const { searchQuery, setSearchQuery, recentSearches, addRecentSearch, clearRecentSearches } = useGasStationStore();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
  };

  const handleRecentClick = (query: string) => {
    setSearchQuery(query);
    addRecentSearch(query);
    setShowDropdown(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
  className="w-full max-w-full sm:max-w-md mx-auto px-2 sm:px-0"
    >
      <div className="relative">
        <input
          type="text"
          placeholder="주유소 이름이나 주소를 검색하세요"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setShowDropdown(true)}
          onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
          className="w-full pl-10 pr-3 py-3 sm:pl-12 sm:pr-4 sm:py-3 border-2 border-gray-200 rounded-full focus:border-blue-500 focus:outline-none transition-colors text-base sm:text-lg"
        />
  <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        {showDropdown && recentSearches.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 text-base sm:text-sm">
            <div className="flex justify-between items-center px-3 sm:px-4 py-2 border-b">
              <span className="text-xs text-gray-500">최근 검색어</span>
              <button
                type="button"
                className="text-xs text-blue-500 hover:underline"
                onClick={() => { clearRecentSearches(); setShowDropdown(false); }}
              >전체삭제</button>
            </div>
            <ul>
              {recentSearches.map((query) => (
                <li key={query}>
                  <button
                    type="button"
                    className="w-full text-left px-3 sm:px-4 py-2 hover:bg-gray-100 text-base sm:text-sm"
                    onMouseDown={() => handleRecentClick(query)}
                  >{query}</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SearchBar;