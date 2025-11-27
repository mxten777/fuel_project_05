import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUserStore, useUIStore } from '../stores';
import Button from '../components/UI/Button';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('올바른 이메일 형식을 입력하세요'),
  password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다'),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setUser = useUserStore(state => state.setUser);
  const addNotification = useUIStore(state => state.addNotification);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      // 실제로는 API 호출
      await new Promise(resolve => setTimeout(resolve, 1000)); // 임시 딜레이

      setUser({
        id: 'u_' + Math.random().toString(36).slice(2),
        name: data.email.split('@')[0],
        email: data.email,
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
      toast.success('로그인되었습니다!');
      navigate('/');
    } catch (error) {
      addNotification({ type: 'error', message: '로그인에 실패했습니다.' });
      toast.error('로그인에 실패했습니다.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
      >
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary-100">
            <span className="text-2xl">⛽</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            로그인
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            계정이 없으신가요?{' '}
            <Link
              to="/register"
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              회원가입하기
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                이메일
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                }`}
                {...register('email')}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                비밀번호
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 ${
                  errors.password ? 'border-red-300' : 'border-gray-300'
                }`}
                {...register('password')}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>
          </div>

          <div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? '로그인 중...' : '로그인'}
            </Button>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-sm text-gray-600 hover:text-gray-900"
              onClick={() => {
                // 임시 로그인 (데모용)
                setUser({
                  id: 'demo_user',
                  name: '데모 사용자',
                  email: 'demo@example.com',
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
                toast.success('데모 로그인되었습니다!');
                navigate('/');
              }}
            >
              데모 로그인 (테스트용)
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
