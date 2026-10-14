import React, { useState } from 'react';
import {
  X,
  Calculator,
  IndianRupee,
  CheckCircle,
  AlertTriangle,
  Info,
  Sliders,
  Sparkles
} from 'lucide-react';

export default function BudgetPlannerModal({ booking, destinationName, guideRate = 1800, onClose }) {
  const [userBudget, setUserBudget] = useState(12000);
  const [days, setDays] = useState(booking?.daysCount || 2);
  const [travelers, setTravelers] = useState(booking?.travelersCount || 2);
  const [hotelTier, setHotelTier] = useState('budget'); // 'budget' | 'mid' | 'luxury'
  const [foodTier, setFoodTier] = useState('authentic'); // 'thali' | 'authentic' | 'fine'

  // Dynamic calculations
  const guideCost = (booking?.estimatedGuideFee || guideRate * days);
  
  const hotelRatePerNight = hotelTier === 'budget' ? 1200 : hotelTier === 'mid' ? 3200 : 6500;
  const hotelCost = hotelRatePerNight * (days > 1 ? days - 1 : 1);

  const foodRatePerPersonPerDay = foodTier === 'thali' ? 400 : foodTier === 'authentic' ? 750 : 1600;
  const foodCost = foodRatePerPersonPerDay * travelers * days;

  const transportCost = 1400 * days;
  const entryFeesAndMisc = 350 * travelers * days;

  const totalEstimatedCost = guideCost + hotelCost + foodCost + transportCost + entryFeesAndMisc;
  const budgetDifference = userBudget - totalEstimatedCost;
  const isUnderBudget = budgetDifference >= 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-fade-in my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-700 to-sky-700 text-white p-5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2 text-teal-200 text-xs mb-1">
            <Calculator className="w-4 h-4 text-amber-300" />
            <span>Interactive Trip Budget Planner</span>
          </div>
          <h3 className="text-xl font-bold font-serif">
            Cost & Budget Calculator: {destinationName || booking?.destinationName || 'Destination'}
          </h3>
          <p className="text-xs text-teal-100">
            Compare estimated expenses against your target budget in real time
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Target Budget Input */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
              <span>Your Approximate Trip Budget (₹)</span>
              <span className="text-teal-600 font-bold text-sm">
                ₹{Number(userBudget).toLocaleString('en-IN')}
              </span>
            </label>
            <input
              type="range"
              min="3000"
              max="40000"
              step="500"
              value={userBudget}
              onChange={(e) => setUserBudget(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>₹3,000 (Budget)</span>
              <span>₹20,000 (Comfort)</span>
              <span>₹40,000 (Luxury)</span>
            </div>
          </div>

          {/* Quick Adjustments */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Accommodation Tier</label>
              <select
                value={hotelTier}
                onChange={(e) => setHotelTier(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-2 text-xs"
              >
                <option value="budget">Budget Guest House (₹1,200/night)</option>
                <option value="mid">Mid-Range 3-Star (₹3,200/night)</option>
                <option value="luxury">Luxury Heritage Resort (₹6,500/night)</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Food Preference</label>
              <select
                value={foodTier}
                onChange={(e) => setFoodTier(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-2 text-xs"
              >
                <option value="thali">Local Tiffins & Thalis (₹400/day)</option>
                <option value="authentic">Authentic Restaurants (₹750/day)</option>
                <option value="fine">Multi-Cuisine Dining (₹1,600/day)</option>
              </select>
            </div>
          </div>

          {/* Budget Health Status */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between ${
              isUnderBudget
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center space-x-3">
              {isUnderBudget ? (
                <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
              )}
              <div>
                <h4 className="font-bold text-sm">
                  {isUnderBudget ? 'Well Within Your Budget!' : 'Exceeds Your Budget Limit'}
                </h4>
                <p className="text-xs opacity-90">
                  {isUnderBudget
                    ? `You have a surplus buffer of ₹${budgetDifference.toLocaleString('en-IN')}`
                    : `Estimated expenses exceed by ₹${Math.abs(budgetDifference).toLocaleString('en-IN')}`}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold tracking-wide block">Total Estimated</span>
              <span className="text-lg font-extrabold">₹{totalEstimatedCost.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs">
            <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2">
              Itemized Cost Breakdown
            </h5>

            <div className="flex justify-between items-center text-slate-700 py-1 border-b border-slate-200/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                <span>Guide Fees (Fixed rate, {days} day(s))</span>
              </span>
              <span className="font-semibold">₹{guideCost.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-slate-700 py-1 border-b border-slate-200/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                <span>Accommodation ({hotelTier} tier)</span>
              </span>
              <span className="font-semibold">₹{hotelCost.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-slate-700 py-1 border-b border-slate-200/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>Food & Dining ({travelers} traveler(s))</span>
              </span>
              <span className="font-semibold">₹{foodCost.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-slate-700 py-1 border-b border-slate-200/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                <span>Transportation & Local Cab</span>
              </span>
              <span className="font-semibold">₹{transportCost.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center text-slate-700 py-1">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span>Attraction Entry Tickets & Tips</span>
              </span>
              <span className="font-semibold">₹{entryFeesAndMisc.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>
              <strong>Note on Transparency:</strong> Guide charges are fixed upon booking. Accommodation and food rates are indicative estimates to help plan realistically without hidden surprises.
            </span>
          </p>

          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-colors"
          >
            Close Planner
          </button>
        </div>
      </div>
    </div>
  );
}
