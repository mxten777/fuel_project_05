import '@testing-library/jest-dom';

// TextEncoder/TextDecoder 폴리필 추가
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// import.meta mock 추가
(global as any).import = {
  meta: {
    env: {
      VITE_API_URL: 'https://api.test.com',
    },
  },
};