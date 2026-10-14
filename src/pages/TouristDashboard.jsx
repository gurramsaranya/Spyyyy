import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import ItineraryViewer from '../components/ItineraryViewer';
import BudgetPlannerModal from '../components/BudgetPlannerModal';
import ChatModal from '../components/ChatModal';
import ReviewModal from '../components/ReviewModal';
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  FileText,
  Calculator,
  Compass,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export default function TouristDashboard() {
  const { currentUser } = useAuth();
  const { bookings, itineraries } = useAppData();

  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'trips' | 'itineraries' | 'profile'
  const [selectedBookingForChat, setSelectedBookingForChat] = useState(null);
  const [selectedBookingForReview, setSelectedBookingForReview] = useState(null);
  const [selectedBookingForBudget, setSelectedBookingForBudget] = useState(null);
  const [viewingItineraryBooking, setViewingItineraryBooking] = useState(null);

  // Filter bookings for this tourist (or all demo bookings if in tourist mode)
  const myBookings = bookings.filter((b) => b.touristId === currentUser?.id || currentUser?.role === 'tourist');

  const upcomingTrips = myBookings.filter(
    (b) => b.status === 'Accepted' || b.status === 'In Progress'
  );
  const pendingRequests = myBookings.filter((b) => b.status === 'Pending');
  const completedTrips = myBookings.filter((b) => b.status === 'Completed');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'In Progress':
        return 'bg-sky-100 text-sky-800 border-sky-200 animate-pulse';
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Cancelled':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-800 via-sky-700 to-teal-700 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
          />
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold bg-white/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Tourist Portal
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
              Welcome back, {currentUser?.name || 'Traveler'}!
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 mt-0.5">
              Manage your destination bookings, day-wise itineraries, and guide communications.
            </p>
          </div>
        </div>

        <Link
          to="/guides"
          className="self-start sm:self-center py-2.5 px-5 bg-white text-sky-900 hover:bg-sky-50 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
        >
          <Compass className="w-4 h-4 text-sky-600" />
          <span>Book Another Guide</span>
        </Link>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-3 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => {
            setActiveTab('bookings');
            setViewingItineraryBooking(null);
          }}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'bookings'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Active Bookings & Trips ({myBookings.length})
        </button>

        <button
          onClick={() => {
            setActiveTab('completed');
            setViewingItineraryBooking(null);
          }}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'completed'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Completed & Reviews ({completedTrips.length})
        </button>

        <button
          onClick={() => {
            setActiveTab('profile');
            setViewingItineraryBooking(null);
          }}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'profile'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Profile Settings
        </button>
      </div>

      {/* Itinerary Expanded View */}
      {viewingItineraryBooking && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-slate-800">
              Trip Itinerary: {viewingItineraryBooking.destinationName}
            </h3>
            <button
              onClick={() => setViewingItineraryBooking(null)}
              className="text-xs text-sky-600 hover:text-sky-800 font-semibold"
            >
              &larr; Back to Booking List
            </button>
          </div>

          <ItineraryViewer
            itinerary={itineraries[viewingItineraryBooking.id]}
            booking={viewingItineraryBooking}
          />
        </div>
      )}

      {/* Main Content Areas */}
      {!viewingItineraryBooking && activeTab === 'bookings' && (
        <div className="space-y-6">
          {/* Section: Pending & Confirmed */}
          <div className="grid grid-cols-1 gap-4">
            {myBookings.length > 0 ? (
              myBookings.map((bk) => (
                <div
                  key={bk.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-base">
                          {bk.destinationName} Guided Trip
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${getStatusBadge(
                            bk.status
                          )}`}
                        >
                          {bk.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Guide: <strong className="text-slate-800">{bk.guideName}</strong> &bull; Booking ID: #{bk.id}
                      </p>
                    </div>

                    <div className="flex items-baseline sm:flex-col sm:items-end justify-between text-xs">
                      <span className="text-slate-400">Total Est. Budget:</span>
                      <span className="text-base font-bold text-slate-900">
                        ₹{bk.estimatedTotalBudget?.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Trip Details Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/50">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Travel Dates</span>
                      <span className="font-medium text-slate-800">{bk.startDate} to {bk.endDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Duration</span>
                      <span className="font-medium text-slate-800">{bk.daysCount} Day(s)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Travelers</span>
                      <span className="font-medium text-slate-800">{bk.travelersCount} Person(s)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Guide Fee (Est.)</span>
                      <span className="font-semibold text-teal-700">₹{bk.estimatedGuideFee}</span>
                    </div>
                  </div>

                  {/* Special Requests */}
                  {bk.specialRequests && (
                    <p className="text-xs text-slate-500 italic bg-amber-50/50 p-2.5 rounded-xl border border-amber-100">
                      <strong>Special Request:</strong> "{bk.specialRequests}"
                    </p>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedBookingForChat(bk)}
                        className="py-2 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-sky-600" />
                        <span>Chat with Guide</span>
                      </button>

                      <button
                        onClick={() => setSelectedBookingForBudget(bk)}
                        className="py-2 px-3.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Calculator className="w-3.5 h-3.5 text-teal-600" />
                        <span>Budget Breakdown</span>
                      </button>
                    </div>

                    <div className="flex items-center space-x-2">
                      {itineraries[bk.id] ? (
                        <button
                          onClick={() => setViewingItineraryBooking(bk)}
                          className="py-2 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-all"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Day-Wise Itinerary</span>
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 italic">
                          Guide preparing itinerary...
                        </span>
                      )}

                      {bk.status === 'Completed' && !bk.hasReview && (
                        <button
                          onClick={() => setSelectedBookingForReview(bk)}
                          className="py-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5"
                        >
                          <Star className="w-3.5 h-3.5 fill-white" />
                          <span>Write Review</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
                <Compass className="w-10 h-10 text-slate-300 mx-auto" />
                <h4 className="font-bold text-slate-800 text-base">No Bookings Yet</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Ready for your next journey? Discover local guides in Tirupati, Hyderabad, Goa, or Jaipur!
                </p>
                <Link
                  to="/guides"
                  className="inline-block mt-2 px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded-xl"
                >
                  Explore Local Guides
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Completed & Reviews Tab */}
      {!viewingItineraryBooking && activeTab === 'completed' && (
        <div className="space-y-4">
          {completedTrips.length > 0 ? (
            completedTrips.map((bk) => (
              <div
                key={bk.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-base">{bk.destinationName}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                      Completed Trip
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Guided by {bk.guideName} &bull; {bk.startDate} to {bk.endDate}
                  </p>
                </div>

                <div>
                  {bk.hasReview ? (
                    <span className="text-xs text-teal-700 font-semibold bg-teal-50 border border-teal-200 px-3 py-1 rounded-xl flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      <span>Review Submitted</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => setSelectedBookingForReview(bk)}
                      className="py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5"
                    >
                      <Star className="w-4 h-4 fill-white" />
                      <span>Post Rating & Review</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 text-xs text-slate-500">
              No completed trips recorded yet. Once your guide marks your booking as "Completed", you can rate and review here.
            </div>
          )}
        </div>
      )}

      {/* Profile Settings Tab */}
      {!viewingItineraryBooking && activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs max-w-xl space-y-4">
          <h3 className="font-serif text-lg font-bold text-slate-900">
            Tourist Profile Information
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block font-medium">Full Name</label>
              <input
                type="text"
                disabled
                value={currentUser?.name || ''}
                className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-slate-700"
              />
            </div>
            <div>
              <label className="text-slate-400 block font-medium">Email Address</label>
              <input
                type="text"
                disabled
                value={currentUser?.email || ''}
                className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-slate-700"
              />
            </div>
            <div>
              <label className="text-slate-400 block font-medium">Contact Phone</label>
              <input
                type="text"
                disabled
                value={currentUser?.phone || '+91 98111 22334'}
                className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-slate-700"
              />
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {selectedBookingForChat && (
        <ChatModal
          booking={selectedBookingForChat}
          onClose={() => setSelectedBookingForChat(null)}
        />
      )}

      {/* Budget Planner Modal */}
      {selectedBookingForBudget && (
        <BudgetPlannerModal
          booking={selectedBookingForBudget}
          destinationName={selectedBookingForBudget.destinationName}
          onClose={() => setSelectedBookingForBudget(null)}
        />
      )}

      {/* Review Modal */}
      {selectedBookingForReview && (
        <ReviewModal
          booking={selectedBookingForReview}
          onClose={() => setSelectedBookingForReview(null)}
        />
      )}
    </div>
  );
}
