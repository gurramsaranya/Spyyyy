import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import {
  X,
  Star,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  MessageSquare
} from 'lucide-react';

export default function ReviewModal({ booking, onClose }) {
  const { currentUser, showToast } = useAuth();
  const { addReview } = useAppData();

  const [rating, setRating] = useState(5);
  const [behaviorRating, setBehaviorRating] = useState(5);
  const [pricingRating, setPricingRating] = useState(5);
  const [experienceRating, setExperienceRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!comment.trim()) {
      setError('Please provide a written review of your trip experience.');
      return;
    }

    setIsSubmitting(true);

    const reviewPayload = {
      bookingId: booking.id,
      guideId: booking.guideId,
      touristName: currentUser.name,
      touristAvatar: currentUser.avatar,
      rating: Number(rating),
      behaviorRating: Number(behaviorRating),
      pricingRating: Number(pricingRating),
      experienceRating: Number(experienceRating),
      tripDate: new Date(booking.startDate).toLocaleString('default', { month: 'long', year: 'numeric' }),
      comment: comment.trim(),
      destination: booking.destinationName
    };

    const res = addReview(reviewPayload);

    setIsSubmitting(false);

    if (res.success) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      showToast('Thank you! Your verified review and rating have been recorded.', 'success');
      onClose();
    } else {
      setError(res.error);
    }
  };

  const StarRatingInput = ({ label, value, onChange }) => (
    <div className="flex items-center justify-between py-1">
      <span className="text-xs font-medium text-slate-700">{label}</span>
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="p-1 focus:outline-none transition-transform hover:scale-110"
          >
            <Star
              className={`w-5 h-5 ${
                star <= value
                  ? 'fill-amber-400 text-amber-500'
                  : 'text-slate-200 fill-slate-100 hover:text-amber-300'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-fade-in my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-500 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-amber-200 text-xs mb-1">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>Verified Trip Review</span>
          </div>
          <h3 className="text-xl font-bold font-serif">Rate Your Trip with {booking.guideName}</h3>
          <p className="text-xs text-amber-100">
            Destination: {booking.destinationName} &bull; Booking ID: {booking.id}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Overall Rating */}
          <div className="bg-amber-50/60 border border-amber-200/80 p-3.5 rounded-2xl">
            <span className="text-xs font-bold text-amber-900 uppercase block mb-1">
              Overall Trip Rating:
            </span>
            <div className="flex items-center justify-center space-x-2 py-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1.5 focus:outline-none transition-transform hover:scale-125"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-slate-300 fill-slate-100'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-center text-xs font-semibold text-amber-800">
              {rating === 5
                ? 'Exceptional Experience! (5/5)'
                : rating === 4
                ? 'Great Trip (4/5)'
                : rating === 3
                ? 'Satisfactory (3/5)'
                : 'Needs Improvement'}
            </div>
          </div>

          {/* Granular Feedback */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Detailed Criteria Feedback
            </span>
            <StarRatingInput
              label="Guide Behavior & Hospitality"
              value={behaviorRating}
              onChange={setBehaviorRating}
            />
            <StarRatingInput
              label="Pricing Transparency & Fair Rates"
              value={pricingRating}
              onChange={setPricingRating}
            />
            <StarRatingInput
              label="Sightseeing & Overall Experience"
              value={experienceRating}
              onChange={setExperienceRating}
            />
          </div>

          {/* Written Review */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
              <span>Your Review & Recommendations:</span>
              <span className="text-slate-400 text-[10px]">Min 10 characters</span>
            </label>
            <textarea
              required
              rows="4"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What made your journey special? Did the guide help you discover hidden spots or navigate rituals smoothly?"
              className="w-full text-xs rounded-xl border border-slate-300 p-3 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
            ></textarea>
          </div>

          <p className="text-[11px] text-slate-400 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Badge "Verified Tourist Review" will be published on guide's public profile.</span>
          </p>

          {/* Submit */}
          <div className="flex items-center space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-medium hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-1.5 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting...' : 'Post Verified Review'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
