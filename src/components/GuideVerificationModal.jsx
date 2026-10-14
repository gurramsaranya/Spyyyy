import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import {
  X,
  ShieldCheck,
  ShieldAlert,
  CheckCircle,
  XCircle,
  FileText,
  User,
  MapPin,
  Calendar,
  Globe,
  IndianRupee
} from 'lucide-react';

export default function GuideVerificationModal({ guide, onClose }) {
  const { showToast } = useAuth();
  const { updateGuideVerification } = useAppData();

  const handleApprove = () => {
    updateGuideVerification(guide.id, 'approved');
    showToast(`Guide ${guide.name} has been verified and approved!`, 'success');
    onClose();
  };

  const handleReject = () => {
    updateGuideVerification(guide.id, 'rejected');
    showToast(`Verification for ${guide.name} was rejected.`, 'warning');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-fade-in my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold uppercase mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Verification Console</span>
          </div>
          <h3 className="text-xl font-bold font-serif">Review Guide Credentials</h3>
          <p className="text-xs text-slate-300">
            Verify official licensing documents before granting verified badge
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Guide Summary */}
          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <img
              src={guide.avatar}
              alt={guide.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-200"
            />
            <div>
              <h4 className="font-bold text-slate-900 text-base">{guide.name}</h4>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" /> {guide.location}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Fee: <strong>₹{guide.pricePerDay}/day</strong> &bull; Experience: <strong>{guide.experienceYears} Years</strong>
              </p>
            </div>
          </div>

          {/* Submitted Document Information */}
          <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Submitted Verification Documents</span>
            </div>

            <div className="space-y-1 text-xs text-slate-700">
              <div className="flex justify-between py-1 border-b border-amber-200/50">
                <span className="text-slate-500">Document Type:</span>
                <span className="font-semibold text-slate-900">{guide.idProofType || 'Government Tourist License'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-amber-200/50">
                <span className="text-slate-500">License / Reg Number:</span>
                <span className="font-mono font-semibold text-slate-900">{guide.idProofNumber || 'AP-TOUR-2024-9988'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Current Status:</span>
                <span
                  className={`font-bold uppercase text-[10px] px-2 py-0.5 rounded ${
                    guide.verificationStatus === 'approved'
                      ? 'bg-teal-100 text-teal-800'
                      : guide.verificationStatus === 'rejected'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {guide.verificationStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Guide Biography & Languages */}
          <div className="text-xs space-y-1.5 text-slate-600">
            <p>
              <strong>Languages:</strong> {guide.languages?.join(', ')}
            </p>
            <p className="line-clamp-3 italic">
              "{guide.bio}"
            </p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleReject}
              className="py-2.5 px-4 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              <span>Reject Request</span>
            </button>
            <button
              onClick={handleApprove}
              className="py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-1.5 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Approve & Verify Guide</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
