import React from 'react';
import type { Review } from '../types';

interface ReviewListProps {
  reviews: Review[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onReport?: (id: string) => void;
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews, onEdit, onDelete, onReport }) => {
  if (!reviews || reviews.length === 0) {
    return <p className="text-gray-500">아직 등록된 리뷰가 없습니다.</p>;
  }
  return (
    <ul className="space-y-4">
      {reviews.map(review => (
        <li key={review.id} className="bg-white rounded shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-blue-700">{review.userName}</span>
            <span className="text-yellow-400 font-bold">{'★'.repeat(review.rating)}<span className="text-gray-400">{'★'.repeat(5 - review.rating)}</span></span>
          </div>
          <div className="text-sm text-gray-700 mb-2">{review.comment}</div>
          <div className="text-xs text-gray-400 mb-2">{new Date(review.date).toLocaleString('ko-KR')}</div>
          <div className="flex gap-2">
            {onEdit && <button className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700 hover:bg-blue-200" onClick={() => onEdit(review.id)}>수정</button>}
            {onDelete && <button className="text-xs px-2 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200" onClick={() => onDelete(review.id)}>삭제</button>}
            {onReport && <button className="text-xs px-2 py-1 rounded bg-yellow-100 text-yellow-700 hover:bg-yellow-200" onClick={() => onReport(review.id)}>신고</button>}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ReviewList;
