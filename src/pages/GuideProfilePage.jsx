import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import BookingModal from '../components/BookingModal';
import {
  Star,
  MapPin,
  Globe,
  Briefcase,
  ShieldCheck,
  Clock,
  IndianRupee,
  Calendar,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Sparkles,
  Phone,
  Mail,
  FileCheck2,
  CalendarCheck2
} from 'lucide-react';

export default function GuideProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { guides, reviews, bookings } = useAppData();

  const guide = guides.find((g) => g.id === id) || guides[0];
  const guideReviews = reviews.filter((r) => r.guideId === guide.id && r.isModerated);

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('October 2026');

  const isApproved = guide.verificationStatus === 'approved' && guide.isVerified;

  // Calendar dates mock simulation for demo
  const sampleCalendarDays = [
    { day: 20, status: 'available' },
    { day: 21, status: 'available' },
    { day: 22, status: 'available' },
    { day: 23, status: 'available' },
    { day: 24, status: 'booked' },
    { day: 25, status: 'booked' }, // Rahul Sharma's booking
    { day: 26, status: 'booked' },
    { day: 27, status: 'available' },
    { day: 28, status: 'available' },
    { day: 29, status: 'available' },
    { day: 30, status: 'available' },
    { day: 31, status: 'available' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Guides</span>
        </button>
      </div>

      {/* Guide Header Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start gap-8">
        {/* Avatar & Badges */}
        <div className="relative shrink-0 mx-auto md:mx-0">
          <img
            src={guide.avatar}
            alt={guide.name}
            className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl object-cover ring-4 ring-slate-100 shadow-md"
          />
          {isApproved ? (
            <div className="absolute -bottom-2 right-2 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Guide</span>
            </div>
          ) : (
            <div className="absolute -bottom-2 right-2 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>Pending Review</span>
            </div>
          )}
        </div>

        {/* Profile Info */}
        <div className="flex-1 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                  {guide.name}
                </h1>
                {isApproved && (
                  <span className="text-[11px] bg-teal-50 text-teal-700 border border-teal-200 px-2 py-0.5 rounded-full font-bold">
                    Official Tourist License
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{guide.location}</span>
                <span className="text-slate-300">&bull;</span>
                <span className="text-slate-600">{guide.category}</span>
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block font-medium">Daily Fee</span>
              <div className="text-2xl font-black text-slate-900">
                ₹{guide.pricePerDay.toLocaleString('en-IN')}
                <span className="text-xs text-slate-500 font-normal"> / day</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-slate-100 text-xs">
            <div className="space-y-0.5">
              <span className="text-slate-400 block">Overall Rating</span>
              <div className="flex items-center space-x-1 font-bold text-slate-800">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span>{guide.rating}</span>
                <span className="text-slate-400 font-normal">({guideReviews.length} reviews)</span>
              </div>
            </div>

            <div className="space-y-0.5">
              <span className="text-slate-400 block">Experience</span>
              <span className="font-bold text-slate-800">{guide.experienceYears} Years</span>
            </div>

            <div className="space-y-0.5">
              <span className="text-slate-400 block">Languages</span>
              <span className="font-bold text-slate-800">{guide.languages.join(', ')}</span>
            </div>

            <div className="space-y-0.5">
              <span className="text-slate-400 block">Availability</span>
              <span className="font-bold text-teal-700">{guide.availability}</span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-slate-600 leading-relaxed italic">
            "{guide.bio}"
          </p>

          {/* CTA Book Button */}
          <div className="pt-2 flex items-center space-x-3">
            <button
              onClick={() => setShowBookingModal(true)}
              className="py-3 px-6 bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <CalendarCheck2 className="w-4 h-4" />
              <span>Book Guide for Your Trip</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Details & Calendar Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Services, Inclusions, Verifications, Reviews */}
        <div className="lg:col-span-2 space-y-8">
          {/* Services Offered */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Services Offered
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {guide.servicesOffered?.map((svc, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs font-medium text-slate-700 flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{svc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Inclusions & Exclusions (Requirement 8) */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Transparent Fee Inclusions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-2 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/60">
                <span className="font-bold text-emerald-900 flex items-center gap-1.5 uppercase tracking-wide">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Included in Daily Fee
                </span>
                <ul className="space-y-1.5 text-emerald-800">
                  {guide.includedInFee?.map((inc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span>&bull;</span> <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 p-4 rounded-2xl bg-rose-50/50 border border-rose-200/60">
                <span className="font-bold text-rose-900 flex items-center gap-1.5 uppercase tracking-wide">
                  <XCircle className="w-4 h-4 text-rose-600" /> Paid Separately by Tourist
                </span>
                <ul className="space-y-1.5 text-rose-800">
                  {guide.excludedFromFee?.map((exc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span>&bull;</span> <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Guest Reviews */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  Guest Ratings & Reviews
                </h3>
                <p className="text-xs text-slate-500">
                  Verified reviews submitted by tourists after completed bookings.
                </p>
              </div>

              <div className="flex items-center space-x-1.5 bg-amber-50 text-amber-900 px-3 py-1.5 rounded-xl border border-amber-200">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span className="font-bold text-sm">{guide.rating}</span>
                <span className="text-xs text-amber-700">/ 5.0</span>
              </div>
            </div>

            {guideReviews.length > 0 ? (
              <div className="space-y-4">
                {guideReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={rev.touristAvatar}
                          alt={rev.touristName}
                          className="w-9 h-9 rounded-full object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-xs font-semibold text-slate-900">{rev.touristName}</h4>
                            {rev.isVerifiedBooking && (
                              <span className="text-[9px] bg-teal-100 text-teal-800 px-1.5 rounded font-medium">
                                Verified Trip
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400">{rev.tripDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed italic">
                      "{rev.comment}"
                    </p>

                    {/* Feedback Breakdown */}
                    {(rev.behaviorRating || rev.pricingRating) && (
                      <div className="flex flex-wrap gap-3 text-[10px] text-slate-500 pt-2 border-t border-slate-200/50">
                        {rev.behaviorRating && (
                          <span>Behavior: <strong>{rev.behaviorRating}/5</strong></span>
                        )}
                        {rev.pricingRating && (
                          <span>Pricing: <strong>{rev.pricingRating}/5</strong></span>
                        )}
                        {rev.experienceRating && (
                          <span>Experience: <strong>{rev.experienceRating}/5</strong></span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                No reviews recorded yet. Be the first to book and share feedback!
              </p>
            )}
          </div>
        </div>

        {/* Right Col: Availability Calendar & Verification Badge Details */}
        <div className="space-y-6">
          {/* Availability Calendar (Requirement 5) */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-serif font-bold text-sm text-slate-900 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky-600" />
                Availability Calendar
              </h4>
              <span className="text-xs font-medium text-slate-500">{selectedMonth}</span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {sampleCalendarDays.map((d) => (
                <div
                  key={d.day}
                  className={`p-2.5 rounded-xl border font-medium ${
                    d.status === 'booked'
                      ? 'bg-rose-50 border-rose-200 text-rose-700 line-through opacity-75'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  <span className="block font-bold">Oct {d.day}</span>
                  <span className="text-[10px] uppercase block mt-0.5">
                    {d.status === 'booked' ? 'Booked' : 'Open'}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                <span>Available</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                <span>Confirmed Booked</span>
              </span>
            </div>
          </div>

          {/* Verification Badge Details (Requirement 5 & 12) */}
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200/80 space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
              <FileCheck2 className="w-4 h-4 text-teal-600" />
              <span>Official Verification Status</span>
            </div>

            <div className="text-xs space-y-1.5 text-slate-600">
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span>Status:</span>
                <span className="font-bold text-teal-700 capitalize">{guide.verificationStatus}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span>Proof Type:</span>
                <span className="font-medium text-slate-800">{guide.idProofType}</span>
              </div>
              <div className="flex justify-between py-1">
                <span>License Ref:</span>
                <span className="font-mono text-slate-700">{guide.idProofNumber}</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 mt-2">
              Verified by Tourist Guide Administration against state tourism registry.
            </p>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          guide={guide}
          onClose={() => setShowBookingModal(false)}
          onBookingSuccess={() => setShowBookingModal(false)}
        />
      )}
    </div>
  );
}
