import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import {
  X,
  Calendar,
  Users,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  Info
} from 'lucide-react';

export default function BookingModal({ guide, destination, onClose, onBookingSuccess }) {
  const { currentUser, showToast } = useAuth();
  const { createBooking, checkBookingOverlap } = useAppData();

  // Pre-fill dates for convenient hackathon demo
  const today = new Date().toISOString().split('T')[0];
  const [startDate, setStartDate] = useState('2026-10-25');
  const [endDate, setEndDate] = useState('2026-10-26');
  const [travelersCount, setTravelersCount] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  const [selectedServices, setSelectedServices] = useState(
    guide.servicesOffered ? guide.servicesOffered.slice(0, 3) : ['Full-Day Guided Sightseeing']
  );
  const [includeTransport, setIncludeTransport] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate days
  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays > 0 ? diffDays : 1;
  };

  const daysCount = calculateDays();
  const guideFee = guide.pricePerDay * daysCount;
  const transportEst = includeTransport ? 1200 * daysCount : 0;
  const estMealsAndAttractions = 1500 * daysCount * travelersCount;
  const totalEstimatedCost = guideFee + transportEst + estMealsAndAttractions;

  // Toggle service checkbox
  const toggleService = (svc) => {
    if (selectedServices.includes(svc)) {
      setSelectedServices(selectedServices.filter((s) => s !== svc));
    } else {
      setSelectedServices([...selectedServices, svc]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      setError('Please log in as a tourist to request a guide.');
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    setIsSubmitting(true);

    const bookingPayload = {
      touristId: currentUser.id,
      touristName: currentUser.name,
      touristEmail: currentUser.email,
      touristPhone: currentUser.phone || '+91 98000 00000',
      guideId: guide.id,
      guideName: guide.name,
      destinationId: guide.destinationId || destination?.id || 'dest-tirupati',
      destinationName: destination?.name || guide.location.split(',')[0] || 'Tirupati',
      startDate,
      endDate,
      daysCount,
      travelersCount: Number(travelersCount),
      selectedServices,
      estimatedGuideFee: guideFee,
      estimatedTransportFee: transportEst,
      estimatedTotalBudget: totalEstimatedCost,
      specialRequests
    };

    const result = createBooking(bookingPayload);

    setIsSubmitting(false);

    if (result.success) {
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if not supported
      }

      showToast(`Booking request sent to ${guide.name}! Status: Pending`, 'success');
      if (onBookingSuccess) onBookingSuccess(result.booking);
      onClose();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-fade-in my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3">
            <img
              src={guide.avatar}
              alt={guide.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white/30"
            />
            <div>
              <span className="text-xs font-semibold bg-white/20 px-2 py-0.5 rounded-full inline-block mb-1">
                Booking Request
              </span>
              <h2 className="text-xl font-bold font-serif">{guide.name}</h2>
              <p className="text-xs text-sky-100 flex items-center gap-1">
                <span>{guide.location}</span> &bull; <span>₹{guide.pricePerDay}/day</span>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3 rounded-xl flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Date Range & Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-sky-600" /> Start Date
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full text-sm rounded-xl border border-slate-300 p-2.5 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-sky-600" /> End Date
              </label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full text-sm rounded-xl border border-slate-300 p-2.5 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-teal-600" /> Travelers
              </label>
              <input
                type="number"
                min="1"
                max="20"
                required
                value={travelersCount}
                onChange={(e) => setTravelersCount(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full text-sm rounded-xl border border-slate-300 p-2.5 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Duration Summary */}
          <div className="bg-sky-50 text-sky-800 text-xs px-3.5 py-2 rounded-xl flex items-center justify-between border border-sky-100 font-medium">
            <span>Calculated Trip Duration:</span>
            <span className="font-bold text-sky-900">{daysCount} Day(s)</span>
          </div>

          {/* Requested Services */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Select Services Needed:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {guide.servicesOffered?.map((service, idx) => (
                <label
                  key={idx}
                  className={`text-xs p-2.5 rounded-xl border cursor-pointer flex items-center space-x-2 transition-colors ${
                    selectedServices.includes(service)
                      ? 'border-teal-500 bg-teal-50/60 text-teal-900 font-medium'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(service)}
                    onChange={() => toggleService(service)}
                    className="rounded text-teal-600 focus:ring-teal-500"
                  />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Transportation Assistance Option */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="text-xs">
                <span className="font-semibold text-slate-800 block">Include Transportation Assistance</span>
                <span className="text-slate-500">Guide coordinates verified local taxi/cab at transparent rates</span>
              </div>
              <input
                type="checkbox"
                checked={includeTransport}
                onChange={(e) => setIncludeTransport(e.target.checked)}
                className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
              />
            </label>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Special Requests / Dietary / Accessibility Preferences:
            </label>
            <textarea
              rows="2"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. Elderly travelers, vegetarian food only, wheelchair access..."
              className="w-full text-xs rounded-xl border border-slate-300 p-2.5 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            ></textarea>
          </div>

          {/* Transparent Cost Breakdown (Requirement 8 & 19) */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-300 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                Transparent Cost Estimate Breakdown
              </span>
              <span className="text-[10px] bg-teal-950 text-teal-300 px-2 py-0.5 rounded border border-teal-800">
                Demo Prototype
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Guide Daily Fee (₹{guide.pricePerDay} &times; {daysCount} days):</span>
                <span className="font-semibold text-white">₹{guideFee.toLocaleString('en-IN')}</span>
              </div>

              {includeTransport && (
                <div className="flex justify-between text-slate-400">
                  <span>Estimated Transport Cab Assistance:</span>
                  <span>₹{transportEst.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-400">
                <span>Estimated Meals & Entry Allowances:</span>
                <span>₹{estMealsAndAttractions.toLocaleString('en-IN')}</span>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                <div>
                  <span className="text-sm font-bold text-teal-400">Total Estimated Trip Budget:</span>
                  <span className="block text-[10px] text-slate-400">
                    *Guide fee confirmed upon guide acceptance; food & entry fees paid on actuals.
                  </span>
                </div>
                <span className="text-xl font-extrabold text-white">
                  ₹{totalEstimatedCost.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting...' : 'Submit Booking Request'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
