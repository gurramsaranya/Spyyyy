import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import GuideCard from '../components/GuideCard';
import BookingModal from '../components/BookingModal';
import {
  Users,
  Search,
  Filter,
  IndianRupee,
  Star,
  Globe,
  ShieldCheck,
  RotateCcw,
  Sparkles
} from 'lucide-react';

export default function GuidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const destQuery = searchParams.get('destination') || 'all';

  const { guides, destinations } = useAppData();

  const [selectedDestination, setSelectedDestination] = useState(destQuery);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const [selectedGuideForBooking, setSelectedGuideForBooking] = useState(null);

  // Collect unique languages
  const allLanguages = useMemo(() => {
    const set = new Set();
    guides.forEach((g) => g.languages?.forEach((l) => set.add(l)));
    return ['All', ...Array.from(set)];
  }, [guides]);

  // Categories
  const categories = ['All', 'Pilgrimage & Heritage', 'Heritage & Culture', 'Food & Heritage', 'Coastal & Culture', 'Nature & Eco-Tourism', 'Urban & Nature'];

  // Filtered guides
  const filteredGuides = useMemo(() => {
    return guides.filter((g) => {
      // Destination filter
      const matchDest =
        selectedDestination === 'all' ||
        g.destinationId === selectedDestination ||
        g.location.toLowerCase().includes(selectedDestination.toLowerCase()) ||
        destinations.find((d) => d.id === selectedDestination)?.name.toLowerCase() === g.location.split(',')[0].toLowerCase();

      // Price filter
      const matchPrice = g.pricePerDay <= maxPrice;

      // Language filter
      const matchLang = selectedLanguage === 'All' || g.languages?.includes(selectedLanguage);

      // Rating filter
      const matchRating = g.rating >= minRating;

      // Category filter
      const matchCategory =
        selectedCategory === 'All' ||
        g.category?.toLowerCase() === selectedCategory.toLowerCase();

      // Verified status
      const matchVerified = !verifiedOnly || g.isVerified;

      return matchDest && matchPrice && matchLang && matchRating && matchCategory && matchVerified;
    });
  }, [guides, selectedDestination, maxPrice, selectedLanguage, minRating, selectedCategory, verifiedOnly, destinations]);

  const resetFilters = () => {
    setSelectedDestination('all');
    setMaxPrice(3000);
    setSelectedLanguage('All');
    setMinRating(0);
    setSelectedCategory('All');
    setVerifiedOnly(false);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
          <Users className="w-3.5 h-3.5" />
          <span>Local Guide Discovery</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
          Find & Compare Local Tour Guides
        </h1>
        <p className="text-slate-500 text-sm max-w-2xl">
          Verified local guides who share history, arrange temple darshan, and recommend authentic cuisine with transparent daily fees.
        </p>
      </div>

      {/* Filter Control Box */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-sky-600" /> Filter Criteria
          </span>
          <button
            onClick={resetFilters}
            className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" /> Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Destination */}
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Destination</label>
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white"
            >
              <option value="all">All Destinations</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.state})
                </option>
              ))}
            </select>
          </div>

          {/* Language */}
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Language</label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white"
            >
              {allLanguages.map((l) => (
                <option key={l} value={l}>
                  {l === 'All' ? 'All Languages' : l}
                </option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Minimum Rating</label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white"
            >
              <option value={0}>Any Rating</option>
              <option value={4.5}>4.5★ and above</option>
              <option value={4.8}>4.8★ and above</option>
              <option value={4.9}>4.9★ and above</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Trip Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Slider & Verified Switch */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="w-full sm:w-1/2 flex items-center space-x-3">
            <span className="font-semibold text-slate-700 shrink-0">
              Max Fee/Day: <strong className="text-teal-700">₹{maxPrice.toLocaleString('en-IN')}</strong>
            </span>
            <input
              type="range"
              min="1000"
              max="3500"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
          </div>

          <label className="flex items-center space-x-2 cursor-pointer text-slate-700 font-medium">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="rounded text-teal-600 focus:ring-teal-500 w-4 h-4"
            />
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              Show Verified Guides Only
            </span>
          </label>
        </div>
      </div>

      {/* Guide Cards Grid */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              onQuickBook={(g) => setSelectedGuideForBooking(g)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-serif text-xl font-bold text-slate-800">
            No Guides Match Your Filter Criteria
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your budget slider or clearing specific filters to see more verified local experts.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-sm"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Booking Modal */}
      {selectedGuideForBooking && (
        <BookingModal
          guide={selectedGuideForBooking}
          onClose={() => setSelectedGuideForBooking(null)}
          onBookingSuccess={() => setSelectedGuideForBooking(null)}
        />
      )}
    </div>
  );
}
