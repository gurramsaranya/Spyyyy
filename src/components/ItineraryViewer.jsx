import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Utensils,
  Hotel,
  Car,
  PhoneCall,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  Sparkles,
  Info
} from 'lucide-react';

export default function ItineraryViewer({ itinerary, booking }) {
  const [activeDay, setActiveDay] = useState(1);

  if (!itinerary || !itinerary.days || itinerary.days.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
        <Clock className="w-10 h-10 text-amber-500 mx-auto" />
        <h4 className="font-semibold text-slate-800 text-base">Itinerary Being Prepared</h4>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Your local guide is customizing the day-wise attractions, food spots, and accommodation suggestions. Once finalized, your full plan will appear here.
        </p>
      </div>
    );
  }

  const currentDayData = itinerary.days.find((d) => d.day === activeDay) || itinerary.days[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-sky-800 via-sky-700 to-teal-700 text-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-sky-200 text-xs mb-1">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Personalized Travel Plan &bull; {itinerary.destination}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif">{itinerary.title}</h2>
            <p className="text-xs text-sky-100 mt-1">
              Curated by Verified Guide: <strong className="text-white">{itinerary.guideName}</strong>
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 text-right">
            <span className="text-[11px] text-sky-200 block">Total Est. Expenses</span>
            <span className="text-lg font-bold text-white">
              ₹{Number(itinerary.totalEstimatedExpenses).toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Day Tabs */}
        <div className="flex space-x-2 mt-6 overflow-x-auto pb-1">
          {itinerary.days.map((d) => (
            <button
              key={d.day}
              onClick={() => setActiveDay(d.day)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeDay === d.day
                  ? 'bg-white text-sky-900 shadow-md scale-105'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              Day {d.day}: {d.date || `Part ${d.day}`}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Day Theme & Sights */}
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                Day {currentDayData.day} Focus
              </span>
              <h3 className="font-serif text-lg font-bold text-slate-900">
                {currentDayData.theme}
              </h3>
            </div>
            <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
              {currentDayData.activities?.length || 0} Scheduled Sights
            </span>
          </div>

          {/* Timeline of Activities */}
          <div className="space-y-4">
            {currentDayData.activities?.map((act, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 hover:bg-white hover:shadow-xs transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <h4 className="text-sm font-semibold text-slate-900">{act.activity}</h4>
                    <span className="text-xs font-medium text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {act.time}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>{act.location}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{act.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Food Recommendations (Requirement 9) */}
        <div>
          <div className="flex items-center space-x-2 text-slate-900 mb-3">
            <Utensils className="w-4 h-4 text-amber-500" />
            <h4 className="font-bold text-sm uppercase tracking-wide">
              Local Food & Dining Recommendations
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentDayData.foodRecommendations?.map((food, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-amber-200/70 bg-amber-50/40 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      food.type.toLowerCase().includes('veg') && !food.type.toLowerCase().includes('non')
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {food.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-700">{food.approxCost}</span>
                </div>
                <h5 className="font-semibold text-slate-900 text-sm">{food.name}</h5>
                <p className="text-xs text-slate-700">
                  <strong>Recommended:</strong> {food.dish}
                </p>
                {food.notes && <p className="text-[11px] text-slate-500 italic">{food.notes}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Accommodation Recommendations (Requirement 9) */}
        <div>
          <div className="flex items-center space-x-2 text-slate-900 mb-3">
            <Hotel className="w-4 h-4 text-teal-600" />
            <h4 className="font-bold text-sm uppercase tracking-wide">
              Recommended Accommodation (Budget & Mid-Range)
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentDayData.accommodationRecommendations?.map((hotel, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-teal-200/70 bg-teal-50/40 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase bg-teal-100 text-teal-800 px-2 py-0.5 rounded">
                    {hotel.category}
                  </span>
                  <span className="text-xs font-semibold text-teal-900">{hotel.approxPrice}</span>
                </div>
                <h5 className="font-semibold text-slate-900 text-sm">{hotel.name}</h5>
                <p className="text-xs text-slate-600">{hotel.amenities}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
            <Info className="w-3 h-3 shrink-0" />
            Note: Hotels and restaurants are recommended by your guide. Bookings are made directly by travelers at the properties.
          </p>
        </div>

        {/* Transportation Assistance (Requirement 7) */}
        {currentDayData.transportTips && (
          <div className="bg-sky-50 border border-sky-200/80 p-4 rounded-xl flex items-start space-x-3 text-xs text-sky-900">
            <Car className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-semibold mb-0.5">Transportation Assistance:</strong>
              <p className="text-sky-800 leading-relaxed">{currentDayData.transportTips}</p>
            </div>
          </div>
        )}

        {/* Emergency Contacts (Requirement 7) */}
        {itinerary.emergencyContacts && (
          <div className="pt-4 border-t border-slate-200">
            <div className="flex items-center space-x-1.5 text-rose-700 text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Emergency & Local Assistance Contacts</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-medium">Guide Emergency</span>
                <span className="font-semibold text-slate-800">{itinerary.emergencyContacts.guideEmergency}</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-medium">Police Helpline</span>
                <span className="font-semibold text-slate-800">{itinerary.emergencyContacts.policeHelpline}</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-medium">Medical / Hospital</span>
                <span className="font-semibold text-slate-800">{itinerary.emergencyContacts.medicalEmergency}</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-medium">Tourist Assistance</span>
                <span className="font-semibold text-slate-800">{itinerary.emergencyContacts.touristInfoCenter}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
