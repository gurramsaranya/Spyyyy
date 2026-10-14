import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import ItineraryEditorModal from '../components/ItineraryEditorModal';
import ChatModal from '../components/ChatModal';
import {
  Calendar,
  Clock,
  IndianRupee,
  Star,
  CheckCircle,
  XCircle,
  FileEdit,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Users,
  Settings,
  Sparkles,
  PlayCircle,
  CheckCheck
} from 'lucide-react';

export default function GuideDashboard() {
  const { currentUser, showToast } = useAuth();
  const { bookings, updateBookingStatus, reviews, itineraries } = useAppData();

  const [activeTab, setActiveTab] = useState('requests'); // 'requests' | 'itineraries' | 'reviews' | 'earnings'
  const [selectedBookingForItinerary, setSelectedBookingForItinerary] = useState(null);
  const [selectedBookingForChat, setSelectedBookingForChat] = useState(null);

  // Guide's relevant bookings (or all demo bookings if in guide demo mode)
  const guideBookings = bookings.filter(
    (b) => b.guideId === currentUser?.id || currentUser?.role === 'guide'
  );

  const pendingRequests = guideBookings.filter((b) => b.status === 'Pending');
  const activeBookings = guideBookings.filter(
    (b) => b.status === 'Accepted' || b.status === 'In Progress'
  );
  const completedBookings = guideBookings.filter((b) => b.status === 'Completed');

  // Calculate earnings
  const completedEarnings = completedBookings.reduce(
    (acc, b) => acc + (b.estimatedGuideFee || 0),
    0
  );
  const potentialEarnings = activeBookings.reduce(
    (acc, b) => acc + (b.estimatedGuideFee || 0),
    0
  );

  // Handle Accept
  const handleAccept = (bookingId) => {
    const res = updateBookingStatus(bookingId, 'Accepted');
    if (res.success) {
      showToast('Booking request accepted! You can now prepare the trip itinerary.', 'success');
    } else {
      showToast(res.error, 'error');
    }
  };

  // Handle Reject
  const handleReject = (bookingId) => {
    if (window.confirm('Are you sure you want to decline this booking request?')) {
      updateBookingStatus(bookingId, 'Rejected');
      showToast('Booking request declined.', 'info');
    }
  };

  // Handle Status Update (e.g. Start Trip or Mark Completed)
  const handleUpdateStatus = (bookingId, newStatus) => {
    updateBookingStatus(bookingId, newStatus);
    showToast(`Trip status updated to: ${newStatus}`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-sky-800 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
          />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold bg-white/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Guide Portal
              </span>
              <span className="text-xs bg-teal-950 text-teal-300 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
              {currentUser?.name || 'Local Guide'}
            </h1>
            <p className="text-xs sm:text-sm text-teal-100 mt-0.5">
              Tirupati Local Expert &bull; ₹{currentUser?.pricePerDay || 1800}/day fee
            </p>
          </div>
        </div>

        {/* Quick Earnings Metric Pill */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-right">
          <span className="text-[11px] text-teal-200 block font-medium">Estimated Earnings</span>
          <div className="text-2xl font-black text-white">
            ₹{(completedEarnings + potentialEarnings).toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-teal-300">
            ₹{completedEarnings.toLocaleString('en-IN')} confirmed completed
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-3 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-xl transition-all relative ${
            activeTab === 'requests'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <span>Incoming Requests ({pendingRequests.length})</span>
          {pendingRequests.length > 0 && (
            <span className="ml-1.5 px-1.5 py-0.2 bg-amber-400 text-slate-900 rounded-full font-bold text-[10px]">
              New
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('active')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'active'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Active Trips & Itineraries ({activeBookings.length})
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'completed'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Completed Bookings ({completedBookings.length})
        </button>
      </div>

      {/* Tab: Pending Requests */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          {pendingRequests.length > 0 ? (
            pendingRequests.map((bk) => (
              <div
                key={bk.id}
                className="bg-white rounded-3xl p-6 border-2 border-amber-300/60 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold uppercase px-2 py-0.5 rounded-full inline-block mb-1">
                      New Booking Request
                    </span>
                    <h3 className="font-serif text-lg font-bold text-slate-900">
                      {bk.touristName} &bull; {bk.destinationName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Dates: <strong>{bk.startDate}</strong> to <strong>{bk.endDate}</strong> ({bk.daysCount} Days, {bk.travelersCount} Travelers)
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-slate-400 block">Your Guide Fee</span>
                    <span className="text-xl font-black text-teal-700">
                      ₹{bk.estimatedGuideFee?.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Requested Services */}
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Requested Services
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {bk.selectedServices?.map((s, i) => (
                      <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {bk.specialRequests && (
                  <p className="text-xs text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <strong>Tourist Notes:</strong> "{bk.specialRequests}"
                  </p>
                )}

                {/* Accept / Reject Controls */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setSelectedBookingForChat(bk)}
                    className="text-xs text-sky-600 hover:text-sky-700 font-semibold flex items-center gap-1"
                  >
                    <MessageCircle className="w-4 h-4" /> Message Tourist
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleReject(bk.id)}
                      className="px-4 py-2 border border-rose-300 text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-semibold transition-colors"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => handleAccept(bk.id)}
                      className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Accept Booking</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 text-xs text-slate-500 space-y-2">
              <CheckCircle className="w-10 h-10 text-teal-500 mx-auto" />
              <p className="font-semibold text-slate-700 text-sm">No Pending Requests</p>
              <p>You have responded to all new booking requests. Great job!</p>
            </div>
          )}
        </div>
      )}

      {/* Tab: Active Trips & Itinerary Builder */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          {activeBookings.length > 0 ? (
            activeBookings.map((bk) => (
              <div
                key={bk.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-serif text-lg font-bold text-slate-900">
                        {bk.destinationName} Tour with {bk.touristName}
                      </h3>
                      <span className="text-[10px] font-bold uppercase bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">
                        {bk.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {bk.startDate} to {bk.endDate} &bull; {bk.travelersCount} Travelers &bull; Fee: ₹{bk.estimatedGuideFee}
                    </p>
                  </div>

                  {/* Status progression button */}
                  <div className="flex items-center space-x-2">
                    {bk.status === 'Accepted' && (
                      <button
                        onClick={() => handleUpdateStatus(bk.id, 'In Progress')}
                        className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-xs"
                      >
                        <PlayCircle className="w-3.5 h-3.5" /> Start Trip
                      </button>
                    )}

                    {bk.status === 'In Progress' && (
                      <button
                        onClick={() => handleUpdateStatus(bk.id, 'Completed')}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-xs"
                      >
                        <CheckCheck className="w-3.5 h-3.5" /> Mark Completed
                      </button>
                    )}
                  </div>
                </div>

                {/* Itinerary Status & Builder button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="text-xs">
                    <span className="font-bold text-slate-800 block">Personalized Itinerary Status:</span>
                    <span className="text-slate-500">
                      {itineraries[bk.id]
                        ? `Customized: "${itineraries[bk.id].title}" (${itineraries[bk.id].days.length} Days prepared)`
                        : 'No customized itinerary published yet.'}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setSelectedBookingForChat(bk)}
                      className="px-3 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-sky-600" />
                      <span>Chat</span>
                    </button>

                    <button
                      onClick={() => setSelectedBookingForItinerary(bk)}
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                      <span>{itineraries[bk.id] ? 'Edit Itinerary' : 'Create Itinerary'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 text-xs text-slate-500">
              No active tours at this moment. Accepted tours will appear here.
            </div>
          )}
        </div>
      )}

      {/* Tab: Completed Bookings */}
      {activeTab === 'completed' && (
        <div className="space-y-4">
          {completedBookings.length > 0 ? (
            completedBookings.map((bk) => (
              <div
                key={bk.id}
                className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between"
              >
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {bk.touristName} &bull; {bk.destinationName}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {bk.startDate} to {bk.endDate} &bull; Earned: <strong>₹{bk.estimatedGuideFee}</strong>
                  </p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                  Completed & Verified
                </span>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 text-xs text-slate-500">
              No completed trips yet.
            </div>
          )}
        </div>
      )}

      {/* Itinerary Editor Modal */}
      {selectedBookingForItinerary && (
        <ItineraryEditorModal
          booking={selectedBookingForItinerary}
          existingItinerary={itineraries[selectedBookingForItinerary.id]}
          onClose={() => setSelectedBookingForItinerary(null)}
        />
      )}

      {/* Chat Modal */}
      {selectedBookingForChat && (
        <ChatModal
          booking={selectedBookingForChat}
          onClose={() => setSelectedBookingForChat(null)}
        />
      )}
    </div>
  );
}
