import React, { useState } from 'react';
import type { Review } from '../types';

interface ReviewFormProps {
  onSubmit: (review: Omit<Review, 'id' | 'date' | 'helpful' | 'createdAt' | 'updatedAt'>) => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit }) => {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !comment) return;
    onSubmit({ userId: 'me', userName, rating, comment, images: [] });
    setUserName('');
    setRating(5);
    setComment('');
  };

  return (
    <form className="mb-6 p-4 bg-gray-50 rounded shadow" onSubmit={handleSubmit}>
      <div className="mb-2">
        <label className="block text-sm font-medium mb-1">닉네임</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded"
          value={userName}
          onChange={e => setUserName(e.target.value)}
          required
        />
      </div>
      <div className="mb-2">
        <label className="block text-sm font-medium mb-1">평점</label>
        <select
          className="w-full px-3 py-2 border rounded"
          value={rating}
          onChange={e => setRating(Number(e.target.value))}
        >
          {[5,4,3,2,1].map(r => (
            <option key={r} value={r}>{r}점</option>
          ))}
        </select>
      </div>
      <div className="mb-2">
        <label className="block text-sm font-medium mb-1">리뷰 내용</label>
        <textarea
          className="w-full px-3 py-2 border rounded"
          value={comment}
          onChange={e => setComment(e.target.value)}
          rows={3}
          required
        />
      </div>
      <button
        type="submit"
        className="mt-2 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
      >리뷰 등록</button>
    </form>
  );
};

export default ReviewForm;
