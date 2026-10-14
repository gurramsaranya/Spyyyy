import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, Heart, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center text-white shadow-lg">
                <Compass className="w-6 h-6" />
              </div>
              <span className="font-serif font-bold text-xl text-white">
                Tourist Guide
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your personal travel companion connecting passionate tourists with verified local guides for authentic, safe, and budget-friendly journeys.
            </p>
            <div className="inline-flex items-center space-x-1.5 text-xs text-teal-400 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Local Guides Only</span>
            </div>
          </div>

          {/* Popular Destinations */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Explore Destinations
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/destinations?search=Tirupati" className="hover:text-teal-400 transition-colors">
                  Tirupati (Seven Hills & Heritage)
                </Link>
              </li>
              <li>
                <Link to="/destinations?search=Hyderabad" className="hover:text-teal-400 transition-colors">
                  Hyderabad (City of Pearls)
                </Link>
              </li>
              <li>
                <Link to="/destinations?search=Goa" className="hover:text-teal-400 transition-colors">
                  Goa (Beaches & Latin Quarter)
                </Link>
              </li>
              <li>
                <Link to="/destinations?search=Jaipur" className="hover:text-teal-400 transition-colors">
                  Jaipur (Pink City Palaces)
                </Link>
              </li>
              <li>
                <Link to="/destinations?search=Kerala" className="hover:text-teal-400 transition-colors">
                  Kerala (God’s Own Country)
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Dashboards */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/guides" className="hover:text-teal-400 transition-colors">
                  Find & Compare Guides
                </Link>
              </li>
              <li>
                <Link to="/dashboard/tourist" className="hover:text-teal-400 transition-colors">
                  Tourist Dashboard & Trips
                </Link>
              </li>
              <li>
                <Link to="/dashboard/guide" className="hover:text-teal-400 transition-colors">
                  Guide Dashboard & Itineraries
                </Link>
              </li>
              <li>
                <Link to="/dashboard/admin" className="hover:text-teal-400 transition-colors">
                  Admin Verification & Oversight
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-teal-400 transition-colors">
                  Become a Local Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Safety & Support
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>support@touristguide.demo</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-teal-400" />
                <span>+91 1800 200 4843 (Toll Free)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Verified City Operations across India</span>
              </div>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-800">
                24/7 tourist helpline & emergency coordination assistance.
              </p>
            </div>
          </div>
        </div>

        {/* Demo Disclaimer and Hackathon Note */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="space-y-1 text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} <strong>Tourist Guide Application</strong>. Built for College Hackathon Demonstration.
            </p>
            <p className="text-[11px] text-amber-400/80">
              Notice: All profiles, itineraries, pricing estimates, and reviews are clearly marked demo data. No actual payments collected.
            </p>
          </div>
          <div className="flex items-center space-x-4 text-slate-400">
            <span className="flex items-center gap-1">
              Tech Stack: <strong className="text-slate-200">React + Vite + Tailwind + Supabase</strong>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
