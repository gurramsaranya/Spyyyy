import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import GuideVerificationModal from '../components/GuideVerificationModal';
import {
  ShieldCheck,
  Users,
  UserCheck,
  CalendarCheck,
  FileCheck2,
  Star,
  MapPin,
  AlertCircle,
  CheckCircle,
  XCircle,
  Plus,
  Trash2,
  Eye,
  SlidersHorizontal,
  ExternalLink
} from 'lucide-react';

export default function AdminDashboard() {
  const { currentUser, showToast } = useAuth();
  const {
    destinations,
    guides,
    bookings,
    reviews,
    updateGuideVerification,
    saveDestination,
    deleteDestination,
    toggleReviewModeration
  } = useAppData();

  const [activeTab, setActiveTab] = useState('verification'); // 'verification' | 'destinations' | 'reviews' | 'bookings'
  const [selectedGuideForVerification, setSelectedGuideForVerification] = useState(null);

  // New Destination Form State
  const [showNewDestModal, setShowNewDestModal] = useState(false);
  const [destForm, setDestForm] = useState({
    name: '',
    state: '',
    tagline: '',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80',
    description: '',
    popularAttractions: 'Historical Monument, City Park, Local Market',
    indicativeBudget: '₹4,000 – ₹7,500 / day',
    estimatedDuration: '2 - 3 Days'
  });

  // Verification lists
  const pendingGuides = guides.filter((g) => g.verificationStatus === 'pending');
  const approvedGuides = guides.filter((g) => g.verificationStatus === 'approved');

  // Stats
  const totalBookings = bookings.length;
  const completedTrips = bookings.filter((b) => b.status === 'Completed').length;
  const totalVolume = bookings.reduce((acc, b) => acc + (b.estimatedTotalBudget || 0), 0);

  const handleCreateDestination = (e) => {
    e.preventDefault();
    if (!destForm.name.trim()) return;

    saveDestination({
      name: destForm.name,
      state: destForm.state,
      tagline: destForm.tagline,
      image: destForm.image,
      description: destForm.description,
      popularAttractions: destForm.popularAttractions.split(',').map((s) => s.trim()),
      indicativeBudget: destForm.indicativeBudget,
      estimatedDuration: destForm.estimatedDuration,
      idealFor: ['Heritage', 'Sightseeing'],
      guideCount: 1,
      isFeatured: true
    });

    showToast(`Destination ${destForm.name} added successfully!`, 'success');
    setShowNewDestModal(false);
    setDestForm({
      name: '',
      state: '',
      tagline: '',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=80',
      description: '',
      popularAttractions: '',
      indicativeBudget: '',
      estimatedDuration: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Administrator Portal
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            System Administration & Oversight
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Manage tourist & guide accounts, verify tourist licenses, oversee bookings, and moderate reviews.
          </p>
        </div>

        <button
          onClick={() => setShowNewDestModal(true)}
          className="self-start sm:self-center py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Destination</span>
        </button>
      </div>

      {/* KPI Stats Grid (Requirement 15: Total users, registered guides, pending verification, bookings) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase">Total Users</span>
            <Users className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {guides.length + 12}
          </div>
          <p className="text-[11px] text-slate-500">Guides & active tourists</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase">Registered Guides</span>
            <UserCheck className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{guides.length}</div>
          <p className="text-[11px] text-teal-600 font-medium">{approvedGuides.length} verified & approved</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase">Pending Verification</span>
            <FileCheck2 className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-600">
            {pendingGuides.length}
          </div>
          <p className="text-[11px] text-slate-500">Requires admin review</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold uppercase">Total Bookings</span>
            <CalendarCheck className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{totalBookings}</div>
          <p className="text-[11px] text-slate-500">{completedTrips} trips completed</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200 pb-3 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveTab('verification')}
          className={`px-4 py-2 rounded-xl transition-all relative ${
            activeTab === 'verification'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <span>Guide Verification Queue ({pendingGuides.length})</span>
          {pendingGuides.length > 0 && (
            <span className="ml-1.5 px-1.5 py-0.2 bg-amber-400 text-slate-900 rounded-full font-bold text-[10px]">
              Action Needed
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('destinations')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'destinations'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Destination Listings ({destinations.length})
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'reviews'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Review Moderation ({reviews.length})
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'bookings'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Platform Bookings ({bookings.length})
        </button>
      </div>

      {/* Tab: Guide Verification Queue (Requirement 15) */}
      {activeTab === 'verification' && (
        <div className="space-y-6">
          {pendingGuides.length > 0 ? (
            <div className="bg-amber-50/60 border border-amber-200 rounded-3xl p-6 space-y-4">
              <div className="flex items-center space-x-2 text-amber-900 font-bold text-sm">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <span>Pending Verification Applications Awaiting Approval</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pendingGuides.map((guide) => (
                  <div
                    key={guide.id}
                    className="bg-white p-5 rounded-2xl border border-amber-200 shadow-xs flex flex-col justify-between space-y-4"
                  >
                    <div className="flex items-start space-x-3.5">
                      <img
                        src={guide.avatar}
                        alt={guide.name}
                        className="w-14 h-14 rounded-2xl object-cover ring-1 ring-slate-200"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{guide.name}</h4>
                        <p className="text-xs text-slate-500">{guide.location}</p>
                        <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 inline-block mt-1">
                          License: {guide.idProofNumber}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 italic">
                      "{guide.bio}"
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedGuideForVerification(guide)}
                        className="text-xs text-sky-600 hover:text-sky-800 font-semibold"
                      >
                        Inspect Full Documents &rarr;
                      </button>

                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => {
                            updateGuideVerification(guide.id, 'rejected');
                            showToast(`Guide ${guide.name} rejected.`, 'info');
                          }}
                          className="px-2.5 py-1 text-xs border border-rose-300 text-rose-700 hover:bg-rose-50 rounded-lg"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => {
                            updateGuideVerification(guide.id, 'approved');
                            showToast(`Guide ${guide.name} approved and verified!`, 'success');
                          }}
                          className="px-3 py-1 text-xs bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold shadow-xs"
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 text-xs text-slate-500">
              <CheckCircle className="w-8 h-8 text-teal-600 mx-auto mb-2" />
              <span>All guide verification requests have been processed. Zero pending items!</span>
            </div>
          )}

          {/* Approved Guides Directory */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Active Verified Guides ({approvedGuides.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {approvedGuides.map((guide) => (
                <div
                  key={guide.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={guide.avatar}
                      alt={guide.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs">{guide.name}</h5>
                      <span className="text-[10px] text-teal-600 font-semibold flex items-center gap-0.5">
                        <ShieldCheck className="w-3 h-3" /> Verified &bull; ₹{guide.pricePerDay}/day
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-700">★ {guide.rating}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Destination Listings */}
      {activeTab === 'destinations' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Destination Directory Management
            </h3>
            <button
              onClick={() => setShowNewDestModal(true)}
              className="text-xs bg-sky-600 hover:bg-sky-700 text-white font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Destination
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {destinations.map((d) => (
              <div key={d.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <img src={d.image} alt={d.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">{d.name} ({d.state})</h5>
                    <p className="text-xs text-slate-500 line-clamp-1">{d.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs">
                  <span className="bg-slate-100 px-2.5 py-1 rounded-md text-slate-600 font-medium">
                    {d.indicativeBudget}
                  </span>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete destination ${d.name}?`)) {
                        deleteDestination(d.id);
                        showToast(`Deleted ${d.name}`, 'info');
                      }
                    }}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                    title="Delete Destination"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Review Moderation */}
      {activeTab === 'reviews' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="font-serif text-lg font-bold text-slate-900">
            Review Moderation & Compliance
          </h3>
          <div className="space-y-3">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-slate-900">{r.touristName}</span>
                    <span className="text-[10px] text-slate-400">&rarr; {r.destination}</span>
                    <span className="text-xs font-semibold text-amber-600">★ {r.rating}</span>
                  </div>
                  <p className="text-xs text-slate-600 italic">"{r.comment}"</p>
                </div>

                <div className="flex items-center space-x-2">
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      r.isModerated ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {r.isModerated ? 'Approved' : 'Flagged'}
                  </span>

                  <button
                    onClick={() => {
                      toggleReviewModeration(r.id);
                      showToast(
                        r.isModerated ? 'Review flagged/hidden' : 'Review approved for public display',
                        'info'
                      );
                    }}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-white text-slate-700"
                  >
                    {r.isModerated ? 'Flag / Hide' : 'Approve'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Platform Bookings */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="font-serif text-lg font-bold text-slate-900">
            All Platform Bookings ({bookings.length})
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            {bookings.map((b) => (
              <div key={b.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-slate-400 mr-2">#{b.id}</span>
                  <span className="font-bold text-slate-900">{b.touristName}</span>
                  <span className="text-slate-400"> booked </span>
                  <span className="font-bold text-teal-700">{b.guideName}</span>
                  <span className="text-slate-500"> ({b.destinationName})</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-semibold text-slate-800">₹{b.estimatedTotalBudget}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Guide Verification Modal */}
      {selectedGuideForVerification && (
        <GuideVerificationModal
          guide={selectedGuideForVerification}
          onClose={() => setSelectedGuideForVerification(null)}
        />
      )}

      {/* Add Destination Modal */}
      {showNewDestModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-fade-in">
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Add New Destination Listing
            </h3>
            <form onSubmit={handleCreateDestination} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-0.5">Destination Name</label>
                <input
                  type="text"
                  required
                  value={destForm.name}
                  onChange={(e) => setDestForm({ ...destForm, name: e.target.value })}
                  placeholder="e.g. Varanasi, Hampi, Shimla..."
                  className="w-full border rounded-xl p-2"
                />
              </div>

              <div>
                <label className="font-semibold block mb-0.5">State / Region</label>
                <input
                  type="text"
                  required
                  value={destForm.state}
                  onChange={(e) => setDestForm({ ...destForm, state: e.target.value })}
                  placeholder="e.g. Uttar Pradesh"
                  className="w-full border rounded-xl p-2"
                />
              </div>

              <div>
                <label className="font-semibold block mb-0.5">Tagline</label>
                <input
                  type="text"
                  value={destForm.tagline}
                  onChange={(e) => setDestForm({ ...destForm, tagline: e.target.value })}
                  placeholder="Short catchy travel tagline"
                  className="w-full border rounded-xl p-2"
                />
              </div>

              <div>
                <label className="font-semibold block mb-0.5">Key Attractions (comma separated)</label>
                <input
                  type="text"
                  value={destForm.popularAttractions}
                  onChange={(e) => setDestForm({ ...destForm, popularAttractions: e.target.value })}
                  className="w-full border rounded-xl p-2"
                />
              </div>

              <div>
                <label className="font-semibold block mb-0.5">Description</label>
                <textarea
                  rows="3"
                  value={destForm.description}
                  onChange={(e) => setDestForm({ ...destForm, description: e.target.value })}
                  className="w-full border rounded-xl p-2"
                ></textarea>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewDestModal(false)}
                  className="flex-1 py-2 border rounded-xl text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-teal-600 text-white rounded-xl font-semibold"
                >
                  Create Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
