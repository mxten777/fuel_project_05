import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import type { Review } from '../types';
import Button from './UI/Button';

const reviewSchema = z.object({
  userName: z.string().min(2, '닉네임은 최소 2자 이상이어야 합니다'),
  rating: z.number().min(1, '평점을 선택해주세요').max(5),
  comment: z.string().min(10, '리뷰는 최소 10자 이상 작성해주세요'),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  stationId?: string;
  onSubmit: (review: Omit<Review, 'id' | 'date' | 'helpful' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Partial<ReviewFormData>;
  isEditing?: boolean;
  onCancel?: () => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({
  onSubmit,
  initialData,
  isEditing = false,
  onCancel
}) => {
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      userName: initialData?.userName || '',
      rating: initialData?.rating || 5,
      comment: initialData?.comment || '',
    },
  });

  const rating = watch('rating');

  const handleRatingClick = (newRating: number) => {
    setValue('rating', newRating);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedImages(prev => [...prev, ...files].slice(0, 5)); // 최대 5장
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const onFormSubmit = (data: ReviewFormData) => {
    onSubmit({
      userId: 'me', // 실제로는 로그인된 사용자 ID
      userName: data.userName,
      rating: data.rating,
      comment: data.comment,
      images: selectedImages.map(file => URL.createObjectURL(file)), // 실제로는 업로드 후 URL
    });

    if (!isEditing) {
      reset();
      setSelectedImages([]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {isEditing ? '리뷰 수정' : '리뷰 작성'}
        </h3>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            닉네임
          </label>
          <input
            type="text"
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.userName ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="리뷰에 표시될 닉네임을 입력하세요"
            {...register('userName')}
          />
          {errors.userName && (
            <p className="mt-1 text-sm text-red-600">{errors.userName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            평점
          </label>
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className="text-2xl focus:outline-none"
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                onClick={() => handleRatingClick(star)}
              >
                <span
                  className={`${
                    star <= (hoveredRating || rating)
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  } transition-colors`}
                >
                  ★
                </span>
              </button>
            ))}
            <span className="ml-2 text-sm text-gray-600">
              {rating}/5점
            </span>
          </div>
          {errors.rating && (
            <p className="mt-1 text-sm text-red-600">{errors.rating.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            리뷰 내용
          </label>
          <textarea
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none ${
              errors.comment ? 'border-red-300' : 'border-gray-300'
            }`}
            rows={4}
            placeholder="주유소에 대한 솔직한 리뷰를 작성해주세요. (시설, 가격, 서비스 등)"
            {...register('comment')}
          />
          {errors.comment && (
            <p className="mt-1 text-sm text-red-600">{errors.comment.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            사진 첨부 (선택사항)
          </label>
          <div className="flex items-center space-x-4">
            <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-md transition-colors">
              <span className="text-sm text-gray-700">사진 선택</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            <span className="text-sm text-gray-500">
              {selectedImages.length}/5장
            </span>
          </div>

          {selectedImages.length > 0 && (
            <div className="mt-3 flex space-x-2 overflow-x-auto">
              {selectedImages.map((file, index) => (
                <div key={index} className="relative flex-shrink-0">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`선택된 이미지 ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex space-x-3">
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="flex-1"
          >
            {isSubmitting ? '등록 중...' : (isEditing ? '수정하기' : '리뷰 등록')}
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
            >
              취소
            </Button>
          )}
        </div>
      </form>
    </motion.div>
  );
};

export default ReviewForm;
