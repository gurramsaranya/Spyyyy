import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import GuideCard from '../components/GuideCard';
import BookingModal from '../components/BookingModal';
import BudgetPlannerModal from '../components/BudgetPlannerModal';
import {
  MapPin,
  Clock,
  IndianRupee,
  Users,
  CheckCircle,
  Calendar,
  Sparkles,
  ArrowLeft,
  Calculator,
  Compass,
  ShieldCheck
} from 'lucide-react';

export default function DestinationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { destinations, guides } = useAppData();

  const destination = destinations.find((d) => d.id === id) || destinations[0];
  const destinationGuides = guides.filter(
    (g) => g.destinationId === destination.id || g.supportedDestinations?.includes(destination.name)
  );

  const [selectedGuideForBooking, setSelectedGuideForBooking] = useState(null);
  const [showBudgetPlanner, setShowBudgetPlanner] = useState(false);

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <div className="relative h-[380px] sm:h-[460px] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

        {/* Back Button */}
        <div className="absolute top-6 left-6 z-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-1.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white px-3.5 py-1.5 rounded-xl text-xs font-medium border border-white/20 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>

        {/* Destination Header Info */}
        <div className="absolute bottom-6 left-6 right-6 max-w-7xl mx-auto text-white">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-sky-600 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <MapPin className="w-3.5 h-3.5" />
              {destination.state}, India
            </span>
            <span className="bg-teal-500/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
              Best Season: {destination.bestSeason}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            {destination.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-1 max-w-2xl">
            {destination.tagline}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Quick Travel Specs & Budget Planner CTA */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase font-semibold block flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-sky-600" /> Recommended Duration
            </span>
            <p className="text-base font-bold text-slate-800">{destination.estimatedDuration}</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase font-semibold block flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5 text-teal-600" /> Indicative Budget
            </span>
            <p className="text-base font-bold text-slate-800">{destination.indicativeBudget}</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 uppercase font-semibold block flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-amber-500" /> Verified Guides
            </span>
            <p className="text-base font-bold text-slate-800">{destinationGuides.length} Guides Available</p>
          </div>

          <div>
            <button
              onClick={() => setShowBudgetPlanner(true)}
              className="w-full py-3 px-4 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <Calculator className="w-4 h-4 text-teal-600" />
              <span>Launch Budget Planner</span>
            </button>
          </div>
        </div>

        {/* Destination Description & Attractions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-3">
                About {destination.name}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {destination.description}
              </p>
            </div>

            {/* Attractions List */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-sky-600" />
                Must-Visit Attractions & Sacred Spots
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.popularAttractions.map((att, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start space-x-3 text-xs text-slate-800"
                  >
                    <CheckCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900">{att}</strong>
                      <span className="text-slate-500 text-[11px]">
                        Guided tour & assistance available
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal for categories */}
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                Trip Types
              </span>
              <div className="flex flex-wrap gap-2">
                {destination.idealFor?.map((type, i) => (
                  <span
                    key={i}
                    className="bg-sky-50 text-sky-800 border border-sky-200/60 text-xs px-3 py-1 rounded-full font-medium"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick sidebar tips */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-sky-900 to-slate-900 text-white p-6 rounded-3xl space-y-4 shadow-md">
              <div className="flex items-center space-x-2 text-amber-300 text-xs font-semibold uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Local Guide Advantage</span>
              </div>
              <h4 className="font-serif text-lg font-bold">Why explore with a local?</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 font-bold">&bull;</span>
                  <span>Avoid long queues and navigate darshan token procedures smoothly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 font-bold">&bull;</span>
                  <span>Dine at hygienic, authentic regional food places with zero tourist markup.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 font-bold">&bull;</span>
                  <span>Direct emergency contacts and taxi assistance from station/airport.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Available Guides Section */}
        <div className="space-y-6 pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wider block">
                Local Travel Experts
              </span>
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                Available Local Guides for {destination.name}
              </h2>
            </div>
            <Link
              to={`/guides?destination=${destination.id}`}
              className="text-xs text-sky-600 font-semibold hover:underline"
            >
              Filter Guides
            </Link>
          </div>

          {destinationGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinationGuides.map((guide) => (
                <GuideCard
                  key={guide.id}
                  guide={guide}
                  onQuickBook={(g) => setSelectedGuideForBooking(g)}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center">
              <p className="text-sm text-slate-500">
                No guides currently assigned directly to this destination. Browse all guides across India:
              </p>
              <Link
                to="/guides"
                className="mt-3 inline-block px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold"
              >
                Browse All Guides
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedGuideForBooking && (
        <BookingModal
          guide={selectedGuideForBooking}
          destination={destination}
          onClose={() => setSelectedGuideForBooking(null)}
          onBookingSuccess={() => setSelectedGuideForBooking(null)}
        />
      )}

      {/* Budget Planner Modal */}
      {showBudgetPlanner && (
        <BudgetPlannerModal
          destinationName={destination.name}
          onClose={() => setShowBudgetPlanner(false)}
        />
      )}
    </div>
  );
}
