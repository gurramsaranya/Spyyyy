import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import {
  X,
  Plus,
  Trash2,
  Calendar,
  Clock,
  MapPin,
  Utensils,
  Hotel,
  Car,
  PhoneCall,
  Save,
  Sparkles
} from 'lucide-react';

export default function ItineraryEditorModal({ booking, existingItinerary, onClose }) {
  const { showToast } = useAuth();
  const { saveItinerary } = useAppData();

  const [title, setTitle] = useState(
    existingItinerary?.title || `${booking.daysCount}-Day Personalized ${booking.destinationName} Itinerary`
  );
  const [totalEstimatedExpenses, setTotalEstimatedExpenses] = useState(
    existingItinerary?.totalEstimatedExpenses || booking.estimatedTotalBudget || 8500
  );

  const [emergencyContacts, setEmergencyContacts] = useState(
    existingItinerary?.emergencyContacts || {
      guideEmergency: '+91 98490 12345',
      policeHelpline: '100 / 112',
      medicalEmergency: 'Local General Hospital: 0877-2287777',
      touristInfoCenter: '0877-2264252'
    }
  );

  // Generate default days array
  const [days, setDays] = useState(() => {
    if (existingItinerary?.days && existingItinerary.days.length > 0) {
      return existingItinerary.days;
    }
    // create blank template for booking.daysCount
    return Array.from({ length: booking.daysCount || 2 }, (_, i) => ({
      day: i + 1,
      date: `Day ${i + 1}`,
      theme: i === 0 ? 'City Highlights & Cultural Landmarks' : 'Historical Fortresses & Scenic Viewpoints',
      activities: [
        {
          time: '08:30 AM - 11:30 AM',
          activity: 'Primary Heritage Sightseeing',
          location: booking.destinationName,
          details: 'Assisted visit and historical background narration.'
        },
        {
          time: '01:00 PM - 02:30 PM',
          activity: 'Local Authentic Lunch Walk',
          location: 'Old Market Quarter',
          details: 'Tasting authentic regional recipes.'
        },
        {
          time: '04:00 PM - 06:30 PM',
          activity: 'Sunset & Cultural Bazaar Walk',
          location: 'Central Promenade',
          details: 'Handicrafts, silk weavers, and photography spot.'
        }
      ],
      foodRecommendations: [
        {
          type: 'Pure Vegetarian',
          name: 'Classic Heritage Tiffin House',
          dish: 'Ghee Roast Dosa & Filter Coffee',
          approxCost: '₹200 per person',
          notes: 'Freshly prepared traditional South Indian fare.'
        },
        {
          type: 'Traditional Regional Dining',
          name: 'Royal Heritage Kitchen',
          dish: 'Thali & Local Special Curry',
          approxCost: '₹350 per person',
          notes: 'Clean hygiene standards and family dining room.'
        }
      ],
      accommodationRecommendations: [
        {
          category: 'Mid-Range Hotel',
          name: 'Grand City Plaza Hotel',
          approxPrice: '₹3,500 / night',
          amenities: 'AC, Free Wi-Fi, Breakfast buffet included'
        },
        {
          category: 'Budget Friendly',
          name: 'Traveler Comfort Guest House',
          approxPrice: '₹1,400 / night',
          amenities: 'Near transit hub, 24h reception, hot water'
        }
      ],
      transportTips: 'Guide coordinates verified taxi service. Auto rickshaw fixed rates arranged on arrival.'
    }));
  });

  const [activeDayIdx, setActiveDayIdx] = useState(0);

  // Add an activity to the active day
  const handleAddActivity = () => {
    const updated = [...days];
    updated[activeDayIdx].activities.push({
      time: '02:00 PM - 03:30 PM',
      activity: 'New Sightseeing Stop',
      location: booking.destinationName,
      details: 'Guided visit with local insights.'
    });
    setDays(updated);
  };

  // Remove an activity
  const handleRemoveActivity = (actIdx) => {
    const updated = [...days];
    updated[activeDayIdx].activities.splice(actIdx, 1);
    setDays(updated);
  };

  // Update an activity field
  const handleActivityChange = (actIdx, field, val) => {
    const updated = [...days];
    updated[activeDayIdx].activities[actIdx][field] = val;
    setDays(updated);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const payload = {
      bookingId: booking.id,
      destination: booking.destinationName,
      guideName: booking.guideName,
      title,
      totalEstimatedExpenses: Number(totalEstimatedExpenses),
      emergencyContacts,
      days
    };

    saveItinerary(payload);
    showToast('Trip itinerary saved and sent to tourist!', 'success');
    onClose();
  };

  const curDay = days[activeDayIdx];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-fade-in my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-700 via-sky-700 to-sky-800 text-white p-5 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center space-x-2 text-teal-200 text-xs mb-1">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Guide Itinerary Builder & Manager</span>
            </div>
            <h3 className="text-xl font-bold font-serif">
              Plan Itinerary for {booking.touristName} &bull; {booking.destinationName}
            </h3>
            <p className="text-xs text-sky-100">
              Booking #{booking.id} ({booking.daysCount} Days, {booking.travelersCount} Travelers)
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title & Estimated Cost */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Itinerary Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-sm rounded-xl border border-slate-300 p-2.5"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Total Est. Trip Expenses (₹)
              </label>
              <input
                type="number"
                required
                value={totalEstimatedExpenses}
                onChange={(e) => setTotalEstimatedExpenses(e.target.value)}
                className="w-full text-sm rounded-xl border border-slate-300 p-2.5"
              />
            </div>
          </div>

          {/* Day Navigation Tabs */}
          <div className="flex space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
            {days.map((d, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveDayIdx(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeDayIdx === idx
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Day {d.day} Plan
              </button>
            ))}
          </div>

          {/* Current Day Config */}
          <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Day {curDay.day} Theme / Focus
              </label>
              <input
                type="text"
                value={curDay.theme}
                onChange={(e) => {
                  const updated = [...days];
                  updated[activeDayIdx].theme = e.target.value;
                  setDays(updated);
                }}
                className="w-full text-xs rounded-xl border border-slate-300 p-2 bg-white"
              />
            </div>

            {/* Activities List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Day {curDay.day} Sightseeing Timeline
                </span>
                <button
                  type="button"
                  onClick={handleAddActivity}
                  className="text-xs text-teal-700 bg-teal-50 hover:bg-teal-100 font-semibold px-2.5 py-1 rounded-lg border border-teal-200 flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Sightseeing Stop
                </button>
              </div>

              {curDay.activities.map((act, actIdx) => (
                <div
                  key={actIdx}
                  className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2 relative"
                >
                  <button
                    type="button"
                    onClick={() => handleRemoveActivity(actIdx)}
                    className="absolute top-2.5 right-2.5 text-slate-400 hover:text-rose-600 p-1"
                    title="Remove activity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pr-8">
                    <div>
                      <label className="text-[10px] text-slate-400 block font-medium">Timing</label>
                      <input
                        type="text"
                        value={act.time}
                        onChange={(e) => handleActivityChange(actIdx, 'time', e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded-lg p-1.5"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 block font-medium">Attraction / Activity</label>
                      <input
                        type="text"
                        value={act.activity}
                        onChange={(e) => handleActivityChange(actIdx, 'activity', e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded-lg p-1.5"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 block font-medium">Location</label>
                      <input
                        type="text"
                        value={act.location}
                        onChange={(e) => handleActivityChange(actIdx, 'location', e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded-lg p-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-400 block font-medium">Visiting Instructions</label>
                    <input
                      type="text"
                      value={act.details}
                      onChange={(e) => handleActivityChange(actIdx, 'details', e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded-lg p-1.5"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Transport Tips */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <Car className="w-3.5 h-3.5 text-sky-600" /> Transportation Assistance for Day {curDay.day}
              </label>
              <input
                type="text"
                value={curDay.transportTips}
                onChange={(e) => {
                  const updated = [...days];
                  updated[activeDayIdx].transportTips = e.target.value;
                  setDays(updated);
                }}
                className="w-full text-xs rounded-xl border border-slate-300 p-2 bg-white"
              />
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-200 space-y-2">
            <span className="text-xs font-bold text-rose-800 uppercase tracking-wider block">
              Emergency Contact Information
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[10px] text-slate-500 block">Your Emergency Phone</label>
                <input
                  type="text"
                  value={emergencyContacts.guideEmergency}
                  onChange={(e) =>
                    setEmergencyContacts({ ...emergencyContacts, guideEmergency: e.target.value })
                  }
                  className="w-full text-xs border border-slate-300 rounded-lg p-1.5 bg-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 block">Police Helpline</label>
                <input
                  type="text"
                  value={emergencyContacts.policeHelpline}
                  onChange={(e) =>
                    setEmergencyContacts({ ...emergencyContacts, policeHelpline: e.target.value })
                  }
                  className="w-full text-xs border border-slate-300 rounded-lg p-1.5 bg-white"
                />
              </div>
            </div>
          </div>

          {/* Footer Save Button */}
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
              className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-1.5 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save & Publish Itinerary</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
