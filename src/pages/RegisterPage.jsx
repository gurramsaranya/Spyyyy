import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Compass,
  UserCheck,
  User,
  ShieldCheck,
  Upload,
  CheckCircle,
  FileText,
  Mail,
  Lock,
  Phone,
  MapPin,
  IndianRupee,
  Briefcase,
  Globe
} from 'lucide-react';

export default function RegisterPage() {
  const { registerTourist, registerGuide } = useAuth();
  const navigate = useNavigate();

  const [activeRole, setActiveRole] = useState('tourist'); // 'tourist' | 'guide'

  // Tourist state
  const [touristForm, setTouristForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: ''
  });

  // Guide state
  const [guideForm, setGuideForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Tirupati',
    experienceYears: 4,
    languages: 'Telugu, Hindi, English',
    specializations: 'Heritage Walk, Temple Guidance',
    pricePerDay: 1600,
    idProofType: 'Government Tourist License',
    idProofNumber: 'IN-TOUR-2024-8890',
    bio: '',
    category: 'Pilgrimage & Heritage'
  });

  const handleTouristSubmit = (e) => {
    e.preventDefault();
    const res = registerTourist(touristForm);
    if (res.success) {
      navigate('/dashboard/tourist');
    }
  };

  const handleGuideSubmit = (e) => {
    e.preventDefault();
    const res = registerGuide({
      ...guideForm,
      languages: guideForm.languages.split(',').map((l) => l.trim()),
      specializations: guideForm.specializations.split(',').map((s) => s.trim())
    });
    if (res.success) {
      navigate('/dashboard/guide');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xl space-y-6 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 mx-auto flex items-center justify-center text-white shadow-md">
            <Compass className="w-7 h-7" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Create Your Account
          </h2>
          <p className="text-xs text-slate-500">
            Join thousands of travelers and verified local guides across India
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100 rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveRole('tourist')}
            className={`py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeRole === 'tourist'
                ? 'bg-white text-sky-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="w-4 h-4 text-sky-600" />
            <span>I Am a Tourist</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveRole('guide')}
            className={`py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              activeRole === 'guide'
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-4 h-4 text-teal-600" />
            <span>I Am a Local Guide</span>
          </button>
        </div>

        {/* Tourist Registration Form */}
        {activeRole === 'tourist' && (
          <form onSubmit={handleTouristSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={touristForm.name}
                  onChange={(e) => setTouristForm({ ...touristForm, name: e.target.value })}
                  placeholder="Rahul Sharma"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={touristForm.email}
                  onChange={(e) => setTouristForm({ ...touristForm, email: e.target.value })}
                  placeholder="rahul@example.com"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={touristForm.phone}
                  onChange={(e) => setTouristForm({ ...touristForm, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Current City</label>
                <input
                  type="text"
                  value={touristForm.city}
                  onChange={(e) => setTouristForm({ ...touristForm, city: e.target.value })}
                  placeholder="New Delhi"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Create Password</label>
              <input
                type="password"
                required
                value={touristForm.password}
                onChange={(e) => setTouristForm({ ...touristForm, password: e.target.value })}
                placeholder="••••••••"
                className="w-full p-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-xl shadow-md transition-all text-xs"
            >
              Complete Tourist Registration
            </button>
          </form>
        )}

        {/* Guide Registration Form */}
        {activeRole === 'guide' && (
          <form onSubmit={handleGuideSubmit} className="space-y-4 text-xs">
            <div className="bg-teal-50 border border-teal-200 p-3 rounded-2xl flex items-start space-x-2 text-teal-900">
              <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block">Guide Verification Notice:</strong>
                <span>
                  All guide applications undergo administrative verification of licenses before receiving the public "Verified Guide" badge.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Guide Full Name</label>
                <input
                  type="text"
                  required
                  value={guideForm.name}
                  onChange={(e) => setGuideForm({ ...guideForm, name: e.target.value })}
                  placeholder="Venkatesh Rao"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={guideForm.email}
                  onChange={(e) => setGuideForm({ ...guideForm, email: e.target.value })}
                  placeholder="venkatesh@guide.com"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Base Destination / City</label>
                <input
                  type="text"
                  required
                  value={guideForm.city}
                  onChange={(e) => setGuideForm({ ...guideForm, city: e.target.value })}
                  placeholder="Tirupati"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Years of Experience</label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  required
                  value={guideForm.experienceYears}
                  onChange={(e) => setGuideForm({ ...guideForm, experienceYears: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Price Per Day (₹)</label>
                <input
                  type="number"
                  min="500"
                  max="10000"
                  step="100"
                  required
                  value={guideForm.pricePerDay}
                  onChange={(e) => setGuideForm({ ...guideForm, pricePerDay: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Languages Spoken (comma separated)</label>
                <input
                  type="text"
                  required
                  value={guideForm.languages}
                  onChange={(e) => setGuideForm({ ...guideForm, languages: e.target.value })}
                  placeholder="Telugu, Hindi, English"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Specializations</label>
                <input
                  type="text"
                  required
                  value={guideForm.specializations}
                  onChange={(e) => setGuideForm({ ...guideForm, specializations: e.target.value })}
                  placeholder="Temple Rituals, Food Trails, Forts"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            {/* Verification Documents Section (Requirement 1, 5, 12) */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <span className="font-bold text-slate-800 uppercase tracking-wider block">
                Verification Details & ID Proof
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Document Type</label>
                  <select
                    value={guideForm.idProofType}
                    onChange={(e) => setGuideForm({ ...guideForm, idProofType: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Government Tourist License">Government Tourist License</option>
                    <option value="State Tourism Registration Certificate">State Tourism Certificate</option>
                    <option value="Certified Archeological Guide Card">Certified Archeological Guide Card</option>
                    <option value="Aadhaar / Government ID">Aadhaar / Government Photo ID</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">License / Document Number</label>
                  <input
                    type="text"
                    required
                    value={guideForm.idProofNumber}
                    onChange={(e) => setGuideForm({ ...guideForm, idProofNumber: e.target.value })}
                    placeholder="e.g. AP-TOUR-2024-8890"
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Short Guide Biography</label>
              <textarea
                rows="3"
                value={guideForm.bio}
                onChange={(e) => setGuideForm({ ...guideForm, bio: e.target.value })}
                placeholder="Tell tourists about your local background, favorite spots, and approach to hospitality..."
                className="w-full p-2.5 rounded-xl border border-slate-300"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-md transition-all text-xs"
            >
              Submit Guide Registration for Verification
            </button>
          </form>
        )}

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Already registered?{' '}
          <Link to="/login" className="text-teal-600 font-semibold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
