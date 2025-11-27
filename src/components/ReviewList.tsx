import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Review } from '../types';
import Button from './UI/Button';

interface ReviewListProps {
  reviews: Review[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onReport?: (id: string) => void;
  onHelpful?: (id: string) => void;
}

const ReviewList: React.FC<ReviewListProps> = ({
  reviews,
  onEdit,
  onDelete,
  onReport,
  onHelpful
}) => {
  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set());

  if (!reviews || reviews.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-8"
      >
        <div className="text-4xl mb-4">💬</div>
        <p className="text-gray-500 text-lg">아직 등록된 리뷰가 없습니다.</p>
        <p className="text-gray-400 text-sm mt-2">첫 번째 리뷰를 작성해보세요!</p>
      </motion.div>
    );
  }

  const handleHelpful = (reviewId: string) => {
    setHelpfulReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
    onHelpful?.(reviewId);
  };

  return (
    <div className="space-y-6">
      {reviews.map((review, index) => (
        <motion.div
          key={review.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-lg shadow-md p-6 border border-gray-100"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-700 font-semibold text-sm">
                  {review.userName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-sm ${
                          star <= review.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    {review.rating}/5
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">
                {new Date(review.date).toLocaleDateString('ko-KR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              {review.updatedAt && review.updatedAt !== review.createdAt && (
                <div className="text-xs text-gray-400">수정됨</div>
              )}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </div>

          {review.images && review.images.length > 0 && (
            <div className="mb-4">
              <div className="flex space-x-2 overflow-x-auto">
                {review.images.map((image, imgIndex) => (
                  <img
                    key={imgIndex}
                    src={image}
                    alt={`리뷰 이미지 ${imgIndex + 1}`}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleHelpful(review.id)}
                className={`flex items-center space-x-1 text-sm px-3 py-1 rounded-full transition-colors ${
                  helpfulReviews.has(review.id)
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>👍</span>
                <span>도움됨 ({review.helpful + (helpfulReviews.has(review.id) ? 1 : 0)})</span>
              </button>
            </div>

            <div className="flex space-x-2">
              {onEdit && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onEdit(review.id)}
                  className="text-xs"
                >
                  수정
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onDelete(review.id)}
                  className="text-xs !bg-red-100 !text-red-700 hover:!bg-red-200"
                >
                  삭제
                </Button>
              )}
              {onReport && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onReport(review.id)}
                  className="text-xs !bg-yellow-100 !text-yellow-700 hover:!bg-yellow-200"
                >
                  신고
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ReviewList;
