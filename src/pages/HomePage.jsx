import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import DestinationCard from '../components/DestinationCard';
import GuideCard from '../components/GuideCard';
import BookingModal from '../components/BookingModal';
import {
  Search,
  MapPin,
  ShieldCheck,
  CalendarCheck,
  Star,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  HeartHandshake,
  Utensils,
  Car
} from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { destinations, guides, reviews } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuideForBooking, setSelectedGuideForBooking] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/destinations');
    }
  };

  const featuredGuides = guides.filter((g) => g.isVerified).slice(0, 3);
  const featuredDestinations = destinations.slice(0, 3);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80"
            alt="Travel Hero Scenic"
            className="w-full h-full object-cover scale-105 animate-pulse-subtle"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/75 to-teal-950/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-16 space-y-8">
          <div className="inline-flex items-center space-x-2 bg-teal-500/20 backdrop-blur-md border border-teal-400/40 px-4 py-1.5 rounded-full text-xs sm:text-sm text-teal-300 font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Connect with Verified Local Experts Across India</span>
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
              Explore More, <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-sky-300 to-amber-200">
                Worry Less
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Discover destinations with trusted local guides who take care of your journey — from sightseeing and sacred temple darshan to authentic food trails and comfortable travel.
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={handleSearch}
              className="bg-white/95 backdrop-blur-lg p-2.5 rounded-2xl shadow-2xl border border-white/20 flex flex-col sm:flex-row items-center gap-2"
            >
              <div className="flex-1 flex items-center px-3 w-full">
                <Search className="w-5 h-5 text-sky-600 shrink-0 mr-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Where are you traveling? (e.g. Tirupati, Hyderabad, Goa, Jaipur...)"
                  className="w-full text-slate-800 placeholder-slate-400 text-sm py-2 bg-transparent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-semibold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Find Guides</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick destination tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-slate-300">
              <span className="text-slate-400 font-medium">Popular quick search:</span>
              {['Tirupati', 'Hyderabad', 'Goa', 'Jaipur', 'Kerala', 'Bengaluru'].map((city) => (
                <button
                  key={city}
                  onClick={() => navigate(`/destinations?search=${city}`)}
                  className="bg-slate-800/80 hover:bg-teal-600/80 text-slate-200 hover:text-white px-3 py-1 rounded-full border border-slate-700 transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/destinations"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-xs sm:text-sm border border-white/20 transition-all flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-sky-400" />
              <span>Explore Destinations</span>
            </Link>
            <Link
              to="/guides"
              className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-white" />
              <span>Browse All Guides</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Highlights Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">100% Verified Guides</h4>
              <p className="text-xs text-slate-500">Government license & background checked by Admin</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Tailored Itineraries</h4>
              <p className="text-xs text-slate-500">Day-by-day sights, timings, and local hidden gems</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Authentic Food & Stay</h4>
              <p className="text-xs text-slate-500">Veg & Non-Veg recommendations without tourist traps</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Transport Assistance</h4>
              <p className="text-xs text-slate-500">Fair price cab negotiation and station pickup guidance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block mb-1">
              Top Travel Spots
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Popular Destinations
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Handcrafted destination guides featuring iconic attractions and estimated budgets.
            </p>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center space-x-1.5 text-sky-600 hover:text-sky-700 font-semibold text-sm group"
          >
            <span>View All Destinations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
              Simple 4-Step Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              How Tourist Guide Works
            </h2>
            <p className="text-slate-400 text-sm">
              We connect you directly with knowledgeable locals to take the stress out of vacation planning.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/60 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 font-bold text-lg flex items-center justify-center border border-sky-500/30">
                1
              </div>
              <h3 className="font-bold text-lg text-white">Search Destination</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Choose your destination like Tirupati, Hyderabad, or Goa. Explore attractions, climate, and estimated duration.
              </p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/60 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 font-bold text-lg flex items-center justify-center border border-teal-500/30">
                2
              </div>
              <h3 className="font-bold text-lg text-white">Select Verified Guide</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Compare guides by languages, experience, authentic guest reviews, and clear daily fees with no middleman markup.
              </p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/60 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 font-bold text-lg flex items-center justify-center border border-amber-500/30">
                3
              </div>
              <h3 className="font-bold text-lg text-white">Customized Itinerary</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your guide prepares day-wise sights, local cuisine spots, transport guidance, and emergency contacts.
              </p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700/60 space-y-4 relative">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-lg flex items-center justify-center border border-emerald-500/30">
                4
              </div>
              <h3 className="font-bold text-lg text-white">Travel & Review</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Experience hassle-free travel, stay in touch via in-app chat, and post a verified 5-star rating after completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Local Guides Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest block mb-1">
              Local Expertise
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Featured Verified Guides
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Top-rated guides ready to welcome you with personalized care.
            </p>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center space-x-1.5 text-teal-600 hover:text-teal-700 font-semibold text-sm group"
          >
            <span>View All Guides</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              onQuickBook={(g) => setSelectedGuideForBooking(g)}
            />
          ))}
        </div>
      </section>

      {/* Customer Testimonials Section (Requirement 2 & 18: Clearly marked as demo content) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Customer Testimonials (Demo Content)</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Stories From Our Travelers
          </h2>
          <p className="text-slate-500 text-xs">
            Read authentic feedback from travelers who booked verified local guides for their journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4 relative"
            >
              <div className="space-y-3">
                <div className="flex items-center space-x-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-700 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-3 border-t border-slate-100">
                <img
                  src={rev.touristAvatar}
                  alt={rev.touristName}
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200"
                />
                <div>
                  <h4 className="text-xs font-semibold text-slate-900">{rev.touristName}</h4>
                  <p className="text-[10px] text-teal-600 font-medium">
                    Visited {rev.destination} &bull; {rev.tripDate}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Modal if triggered */}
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
