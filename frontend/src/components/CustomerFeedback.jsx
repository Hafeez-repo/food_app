import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, MessageSquare, Send, Trash2, CheckCircle2, Sparkles, Lock } from 'lucide-react';
import { reviewsApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const RATING_LABELS = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent!',
};

const CustomerFeedback = () => {
  const { user } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [breakdown, setBreakdown] = useState({ '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 });
  const [loading, setLoading] = useState(true);

  // Form state
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [dishName, setDishName] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchReviews = async () => {
    try {
      const data = await reviewsApi.getAll();
      setReviews(data.reviews || []);
      setAverageRating(data.average_rating || 0);
      setTotalReviews(data.total_reviews || 0);
      setBreakdown(data.rating_breakdown || { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 });
    } catch (err) {
      console.error('Failed to load reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!comment.trim() || comment.trim().length < 3) {
      setError('Please write at least a short review.');
      return;
    }

    setSubmitting(true);
    try {
      await reviewsApi.create({
        rating,
        comment: comment.trim(),
        dish_name: dishName.trim() || null,
      });
      setComment('');
      setDishName('');
      setRating(5);
      setSuccessMsg('Thank you! Your review has been posted.');
      await fetchReviews();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reviewId) => {
    try {
      await reviewsApi.remove(reviewId);
      await fetchReviews();
    } catch (err) {
      console.error('Delete review failed:', err);
    }
  };

  const activeStar = hoverRating || rating;

  return (
    <section id="reviews" className="py-16 bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-primary bg-orange-50 px-3.5 py-1.5 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Customer Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Loved by Foodies Across Town
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Read verified customer reviews or share your own 5-star experience.
            </p>
          </div>
        </div>

        {/* Top Grid: Rating Summary + Write a Review Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Rating Summary Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-5 mb-6">
                <div className="bg-orange-50 rounded-2xl px-5 py-4 text-center border border-orange-100">
                  <div className="text-4xl font-black text-primary">
                    {totalReviews > 0 ? averageRating.toFixed(1) : '5.0'}
                  </div>
                  <div className="text-[11px] font-bold text-gray-500 uppercase mt-1">Out of 5</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.round(averageRating || 5)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-200 fill-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm font-bold text-gray-900">
                    Based on {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Real ratings from FoodieExpress diners</p>
                </div>
              </div>

              {/* 5-Star Breakdown Bars */}
              <div className="space-y-2.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = breakdown[String(star)] || 0;
                  const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs">
                      <span className="font-bold text-gray-700 w-7 flex items-center gap-0.5">
                        {star} <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      </span>
                      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-gray-400 font-semibold w-8 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Submit Feedback Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-gray-100">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 bg-orange-50 text-primary rounded-xl">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-gray-900">Leave a Review</h3>
                <p className="text-xs text-gray-500">Rate your meal and delivery experience</p>
              </div>
            </div>

            {user ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Interactive 5-Star Selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Your Rating
                  </label>
                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center gap-1"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          className="p-1 transition-transform hover:scale-110 focus:outline-none"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-7 h-7 transition-colors ${
                              star <= activeStar
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-gray-200 fill-gray-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="ml-2 text-xs font-extrabold text-primary bg-orange-50 px-2.5 py-1 rounded-full">
                      {activeStar}/5 — {RATING_LABELS[activeStar]}
                    </span>
                  </div>
                </div>

                {/* Dish Name (Optional) */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Dish Ordered <span className="text-gray-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={dishName}
                    onChange={(e) => setDishName(e.target.value)}
                    placeholder="e.g. Hyderabadi Dum Chicken Biryani, Margherita Pizza"
                    maxLength={120}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about the food quality, taste, and delivery speed..."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
                    {error}
                  </p>
                )}

                {successMsg && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover disabled:opacity-60 text-white font-bold px-6 py-3 rounded-full text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="bg-gray-50 rounded-2xl p-6 text-center border border-dashed border-gray-200">
                <Lock className="w-8 h-8 text-primary mx-auto mb-2.5" />
                <h4 className="text-sm font-bold text-gray-900 mb-1">
                  Sign in to share your feedback
                </h4>
                <p className="text-xs text-gray-500 mb-4">
                  Log in to your FoodieExpress account to rate dishes out of 5 stars and post a review.
                </p>
                <Link
                  to="/login?next=/"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primaryHover text-white font-bold px-6 py-2.5 rounded-full text-xs shadow-sm transition-all"
                >
                  Log In to Review
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Reviews List */}
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-100 text-primary font-black flex items-center justify-center text-sm flex-shrink-0">
                        {rev.customer_name?.charAt(0).toUpperCase() || 'F'}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-bold text-gray-900">{rev.customer_name}</h4>
                          {rev.verified && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                              Verified
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-gray-400">
                          {rev.created_at ? new Date(rev.created_at).toLocaleDateString() : 'Recent'}
                        </span>
                      </div>
                    </div>

                    {user && rev.user_id === user.id && (
                      <button
                        onClick={() => handleDelete(rev.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors p-1"
                        title="Delete my review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* 5-star row */}
                  <div className="flex items-center gap-0.5 mb-2.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= rev.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-200 fill-gray-200'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed">{rev.comment}</p>
                </div>

                {rev.dish_name && (
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <span className="inline-block text-[11px] font-semibold text-primary bg-orange-50 px-2.5 py-1 rounded-full">
                      🍽️ {rev.dish_name}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CustomerFeedback;
