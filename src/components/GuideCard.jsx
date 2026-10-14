import React from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  Globe,
  Briefcase,
  ShieldCheck,
  Clock,
  IndianRupee,
  CalendarCheck,
  ArrowRight
} from 'lucide-react';

export default function GuideCard({ guide, onQuickBook }) {
  const isApproved = guide.verificationStatus === 'approved' && guide.isVerified;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
      {/* Top Banner & Photo */}
      <div className="relative p-5 pb-0 flex items-start space-x-4">
        {/* Avatar */}
        <div className="relative shrink-0">
          <img
            src={guide.avatar}
            alt={guide.name}
            className="w-20 h-20 rounded-2xl object-cover ring-2 ring-slate-100 group-hover:scale-105 transition-transform"
          />
          {isApproved ? (
            <div
              className="absolute -bottom-1 -right-1 bg-teal-600 text-white p-1 rounded-full shadow-md"
              title="Verified Local Guide (Approved by Admin)"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          ) : (
            <div
              className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-1 rounded-full shadow-md"
              title="Verification Pending"
            >
              <Clock className="w-3.5 h-3.5" />
            </div>
          )}
        </div>

        {/* Name, Location & Rating */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 text-base truncate group-hover:text-sky-600 transition-colors">
              {guide.name}
            </h3>
          </div>

          <div className="flex items-center space-x-1 text-xs text-slate-500 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span className="truncate">{guide.location}</span>
          </div>

          {/* Rating & Verification Badges */}
          <div className="flex items-center flex-wrap gap-1.5 mt-2">
            <div className="flex items-center space-x-1 bg-amber-50 text-amber-800 border border-amber-200/60 px-2 py-0.5 rounded-md text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>{guide.rating}</span>
              <span className="text-amber-600 text-[10px]">({guide.reviewCount})</span>
            </div>

            {isApproved ? (
              <span className="bg-teal-50 text-teal-700 border border-teal-200/70 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-teal-600" /> Verified
              </span>
            ) : (
              <span className="bg-amber-50 text-amber-700 border border-amber-200/70 text-[10px] font-medium px-2 py-0.5 rounded-md">
                Pending Verification
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Details Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        {/* Bio snippet */}
        <p className="text-xs text-slate-600 line-clamp-2 italic">
          "{guide.bio}"
        </p>

        {/* Experience & Languages */}
        <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
          <div className="flex items-center space-x-2">
            <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Experience: <strong className="text-slate-800">{guide.experienceYears} Years</strong></span>
          </div>
          <div className="flex items-center space-x-2">
            <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">Languages: <strong className="text-slate-800">{guide.languages.join(', ')}</strong></span>
          </div>
        </div>

        {/* Specialization Tags */}
        <div className="flex flex-wrap gap-1">
          {guide.specializations.slice(0, 3).map((spec, i) => (
            <span
              key={i}
              className="text-[11px] bg-sky-50 text-sky-800 px-2 py-0.5 rounded-md border border-sky-100 font-medium"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Price & Booking Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Fee per day</span>
            <div className="flex items-baseline space-x-0.5 text-slate-900 font-bold text-lg">
              <span className="text-sm font-medium">₹</span>
              <span>{guide.pricePerDay.toLocaleString('en-IN')}</span>
              <span className="text-xs text-slate-500 font-normal">/day</span>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <Link
              to={`/guides/${guide.id}`}
              className="p-2 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-sky-600 rounded-xl text-xs font-medium transition-colors"
              title="View full profile & reviews"
            >
              Profile
            </Link>

            <button
              onClick={() => onQuickBook && onQuickBook(guide)}
              className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow transition-all flex items-center gap-1 group/btn"
            >
              <span>Book Guide</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
