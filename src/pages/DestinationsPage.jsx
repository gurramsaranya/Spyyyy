import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import DestinationCard from '../components/DestinationCard';
import {
  Search,
  MapPin,
  Filter,
  Sparkles,
  SlidersHorizontal,
  Compass,
  X
} from 'lucide-react';

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const { destinations } = useAppData();

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedState, setSelectedState] = useState('All');

  // Categories list
  const categories = ['All', 'Pilgrimage', 'Heritage', 'Beaches', 'Culture', 'Nature Walks', 'Urban Exploration'];

  // States list
  const states = useMemo(() => {
    const list = ['All'];
    destinations.forEach((d) => {
      if (!list.includes(d.state)) list.push(d.state);
    });
    return list;
  }, [destinations]);

  // Filtered destinations
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchSearch =
        dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.popularAttractions.some((att) =>
          att.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchCategory =
        selectedCategory === 'All' ||
        dest.idealFor.some((c) => c.toLowerCase().includes(selectedCategory.toLowerCase()));

      const matchState = selectedState === 'All' || dest.state === selectedState;

      return matchSearch && matchCategory && matchState;
    });
  }, [destinations, searchTerm, selectedCategory, selectedState]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedState('All');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
          <Compass className="w-3.5 h-3.5" />
          <span>Destination Directory</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
          Explore Tourist Destinations in India
        </h1>
        <p className="text-slate-500 text-sm max-w-2xl">
          Search sacred temples, historic fortresses, tropical beaches, and scenic valleys. Connect with verified local guides for every destination.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Input */}
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by city or attraction (e.g. Tirupati, Charminar, Fort Aguada...)"
              className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* State Filter */}
          <div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full text-xs sm:text-sm py-2.5 px-3 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 bg-white"
            >
              <option value="All">All States / Regions</option>
              {states.filter((s) => s !== 'All').map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 border-t border-slate-100">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> Themes:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}

          {(searchTerm || selectedCategory !== 'All' || selectedState !== 'All') && (
            <button
              onClick={clearFilters}
              className="text-xs text-rose-600 hover:text-rose-700 font-medium px-2 py-1 rounded hover:bg-rose-50 whitespace-nowrap"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Destinations Grid */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <MapPin className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="font-serif text-xl font-bold text-slate-800">
            No Destinations Found
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            We couldn't find any destinations matching your current filters. Try searching for "Tirupati" or "Hyderabad".
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-sm"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
