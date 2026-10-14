import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, IndianRupee, Users, ArrowRight, Sparkles } from 'lucide-react';

export default function DestinationCard({ destination }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Destination Image with Tag & Count */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="bg-white/90 backdrop-blur-md text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-sky-600" />
            {destination.state}
          </span>
          <span className="bg-teal-600/90 backdrop-blur-md text-white text-xs font-medium px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {destination.guideCount} Guides
          </span>
        </div>

        {/* Bottom Destination Title */}
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
            {destination.name}
          </h3>
          <p className="text-xs text-slate-200 line-clamp-1">
            {destination.tagline}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
          {destination.description}
        </p>

        {/* Popular Attractions Preview */}
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Key Attractions
          </span>
          <div className="flex flex-wrap gap-1.5">
            {destination.popularAttractions.slice(0, 3).map((att, i) => (
              <span
                key={i}
                className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/60"
              >
                {att}
              </span>
            ))}
            {destination.popularAttractions.length > 3 && (
              <span className="text-xs bg-sky-50 text-sky-700 font-medium px-1.5 py-0.5 rounded-md">
                +{destination.popularAttractions.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Quick Travel Specs */}
        <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-500">
          <div className="flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-sky-500 shrink-0" />
            <span>Duration: <strong className="text-slate-700">{destination.estimatedDuration}</strong></span>
          </div>
          <div className="flex items-center space-x-1.5">
            <IndianRupee className="w-4 h-4 text-teal-500 shrink-0" />
            <span>Est. Budget: <strong className="text-slate-700">{destination.indicativeBudget}</strong></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center space-x-2">
          <Link
            to={`/destinations/${destination.id}`}
            className="flex-1 text-center py-2 px-3 rounded-xl border border-slate-300 text-slate-700 hover:text-sky-700 hover:border-sky-300 font-medium text-xs transition-colors"
          >
            Destination Info
          </Link>
          <Link
            to={`/guides?destination=${destination.id}`}
            className="flex-1 text-center py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-medium text-xs shadow-sm hover:shadow transition-all flex items-center justify-center gap-1 group/btn"
          >
            <span>View Guides</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
