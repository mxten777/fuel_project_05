import ReviewList from '../components/ReviewList';
import ReviewForm from '../components/ReviewForm';
import { useUIStore } from '../stores';
import { useState } from 'react';
import type { Review } from '../types';

const initialReviews = [
  {
    id: 'r1',
    userId: 'u1',
    userName: '홍길동',
    rating: 5,
    comment: '친절하고 가격도 저렴해요!',
    date: new Date().toISOString(),
    helpful: 3,
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: '김철수',
    rating: 4,
    comment: '시설이 깨끗하고 접근성이 좋아요.',
    date: new Date().toISOString(),
    helpful: 1,
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const ReviewsPage = () => {
  const addNotification = useUIStore(state => state.addNotification);
  const [reviews, setReviews] = useState(initialReviews);
  const [sortBy, setSortBy] = useState<'latest' | 'rating'>('latest');
  const [filterRating, setFilterRating] = useState<number | null>(null);
  // 평균 평점 계산
  const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2) : '-';

  // 정렬 및 필터 적용
  let displayedReviews = [...reviews];
  if (filterRating) {
    displayedReviews = displayedReviews.filter(r => r.rating === filterRating);
  }
  if (sortBy === 'rating') {
    displayedReviews.sort((a, b) => b.rating - a.rating);
  } else {
    displayedReviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
  const [reportedIds, setReportedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingReview, setEditingReview] = useState<Omit<Review, 'id' | 'date' | 'helpful' | 'createdAt' | 'updatedAt'> | null>(null);

  const handleEdit = (id: string) => {
    const review = reviews.find(r => r.id === id);
    if (review) {
      setEditingId(id);
      setEditingReview({
        userId: review.userId,
        userName: review.userName,
        rating: review.rating,
        comment: review.comment,
        images: review.images ?? [],
      });
    }
  };
  const handleDelete = (id: string) => {
    setReviews(reviews.filter(r => r.id !== id));
    addNotification({ type: 'error', message: '리뷰가 삭제되었습니다.' });
  };
  const handleReport = (id: string) => {
    setReportedIds([...reportedIds, id]);
    addNotification({ type: 'warning', message: '리뷰가 신고되었습니다.' });
  };
  const handleSubmit = (review: Omit<Review, 'id' | 'date' | 'helpful' | 'createdAt' | 'updatedAt'>) => {
    if (editingId) {
      setReviews(reviews.map(r => r.id === editingId ? {
        ...r,
        ...review,
        updatedAt: new Date().toISOString(),
        images: [],
      } : r));
      setEditingId(null);
      setEditingReview(null);
      addNotification({ type: 'success', message: '리뷰가 수정되었습니다.' });
    } else {
      setReviews([
        {
          ...review,
          id: Math.random().toString(36).slice(2),
          date: new Date().toISOString(),
          helpful: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          images: [],
        },
        ...reviews,
      ]);
      addNotification({ type: 'success', message: '리뷰가 등록되었습니다.' });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">리뷰</h1>
      <div className="mb-4 flex flex-wrap gap-4 items-center">
        <span className="text-lg font-semibold text-yellow-600">평균 평점: {avgRating} / 5</span>
        <select
          className="px-2 py-1 border rounded"
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'latest' | 'rating')}
        >
          <option value="latest">최신순</option>
          <option value="rating">평점순</option>
        </select>
        <select
          className="px-2 py-1 border rounded"
          value={filterRating ?? ''}
          onChange={e => setFilterRating(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">전체 평점</option>
          {[5,4,3,2,1].map(r => (
            <option key={r} value={r}>{r}점만 보기</option>
          ))}
        </select>
      </div>
      <ReviewForm onSubmit={handleSubmit} {...(editingReview ? { ...editingReview } : {})} />
      <ReviewList
        reviews={displayedReviews.map(r => reportedIds.includes(r.id) ? { ...r, comment: `[신고됨] ${r.comment}` } : r)}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReport={handleReport}
      />
    </div>
  );
};

export default ReviewsPage;