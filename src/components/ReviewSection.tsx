/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Flower2, Sparkles, MessageSquare, Send } from 'lucide-react';
import { REVIEWS } from '../data';

interface UserReview {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export default function ReviewSection() {
  const [reviews, setReviews] = useState<UserReview[]>(REVIEWS);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showForm, setShowForm] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim() || !newReviewName.trim()) return;

    const formattedDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const userReview: UserReview = {
      id: `review-${Date.now()}`,
      name: newReviewName,
      rating: newReviewRating,
      text: newReviewText,
      date: formattedDate
    };

    setReviews([userReview, ...reviews]);
    setNewReviewName('');
    setNewReviewText('');
    setNewReviewRating(5);
    setShowForm(false);
  };

  return (
    <div id="reviews-section-container" className="bg-stone-50 border border-stone-200/60 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-sans text-lg font-bold tracking-tight text-stone-800 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-stone-600" />
            Client Experience & Quality
          </h3>
          <p className="font-sans text-xs text-stone-500 mt-0.5">
            Hear from our community of serene, pain-free individuals.
          </p>
        </div>

        {/* Aggregate Stars */}
        <div className="flex items-center gap-3 bg-white border border-stone-200 px-4 py-2 rounded-xl shrink-0 shadow-sm">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <div className="text-left leading-none">
            <span className="font-sans text-xs font-extrabold text-stone-800 block">4.9 / 5.0</span>
            <span className="font-sans text-[9px] text-stone-500 font-medium">{reviews.length + 338} peaceful reviews</span>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-2.5 mb-6 text-center">
        <div className="bg-white border border-stone-150 p-2.5 rounded-xl flex flex-col items-center">
          <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
          <span className="font-sans text-[10px] font-bold text-stone-800 leading-tight">Licensed Experts</span>
          <span className="font-sans text-[8px] text-stone-500 mt-0.5">Licensed massage therapists only</span>
        </div>
        <div className="bg-white border border-stone-150 p-2.5 rounded-xl flex flex-col items-center">
          <Flower2 className="w-4 h-4 text-emerald-600 mb-1" />
          <span className="font-sans text-[10px] font-bold text-stone-800 leading-tight">Pure Aromatherapy</span>
          <span className="font-sans text-[8px] text-stone-500 mt-0.5">100% organic cold-pressed oil</span>
        </div>
        <div className="bg-white border border-stone-150 p-2.5 rounded-xl flex flex-col items-center">
          <Sparkles className="w-4 h-4 text-emerald-600 mb-1" />
          <span className="font-sans text-[10px] font-bold text-stone-800 leading-tight">Heated & Safe</span>
          <span className="font-sans text-[8px] text-stone-500 mt-0.5">Sterilized between every visit</span>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-3.5 mb-6">
        <AnimatePresence initial={false}>
          {reviews.map((rev) => (
            <motion.div
              id={`review-item-${rev.id}`}
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-stone-200/60 p-4 rounded-xl shadow-sm"
            >
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-sans text-xs font-bold text-stone-800">{rev.name}</span>
                <span className="font-sans text-[10px] text-stone-400 font-medium">{rev.date}</span>
              </div>
              
              <div className="flex items-center gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < rev.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-stone-200'
                    }`}
                  />
                ))}
              </div>
              
              <p className="font-sans text-xs text-stone-600 leading-relaxed italic">
                "{rev.text}"
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Share Experience CTA */}
      <div className="border-t border-stone-200/60 pt-4 text-center">
        {!showForm ? (
          <button
            id="write-review-cta"
            onClick={() => setShowForm(true)}
            className="font-sans text-xs font-bold text-stone-700 hover:text-stone-950 underline underline-offset-4 decoration-stone-300"
          >
            Leave your own review of Nirvana Spa
          </button>
        ) : (
          <motion.form
            id="review-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            onSubmit={handleSubmitReview}
            className="bg-white border border-stone-200 p-4 rounded-xl shadow-inner text-left space-y-3"
          >
            <div>
              <label className="block font-sans text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                Your Name
              </label>
              <input
                id="review-author-name"
                type="text"
                required
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
                placeholder="E.g., Samantha P."
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400"
              />
            </div>

            <div>
              <label className="block font-sans text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                Rating
              </label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    id={`review-rating-star-${star}`}
                    type="button"
                    key={star}
                    onClick={() => setNewReviewRating(star)}
                    className="p-0.5 focus:outline-none"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= newReviewRating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-stone-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-sans text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">
                Your Experience
              </label>
              <textarea
                id="review-text-input"
                required
                rows={2}
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                placeholder="Describe the massage, atmosphere, pressure, or therapist..."
                className="w-full bg-stone-50 border border-stone-200 rounded-lg p-2 font-sans text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 resize-none"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                id="cancel-review-btn"
                type="button"
                onClick={() => setShowForm(false)}
                className="font-sans text-xs font-semibold text-stone-500 hover:text-stone-700 px-3 py-1.5 rounded"
              >
                Cancel
              </button>
              <button
                id="submit-review-btn"
                type="submit"
                className="flex items-center gap-1 bg-stone-800 hover:bg-stone-900 text-white font-sans text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
              >
                Post Review
                <Send className="w-3 h-3" />
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </div>
  );
}
