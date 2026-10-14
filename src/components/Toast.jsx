import React from 'react';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast() {
  const { toastMessage } = useAuth();

  if (!toastMessage) return null;

  const { message, type } = toastMessage;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-sky-500 shrink-0" />;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/40 bg-emerald-950/95 text-emerald-100';
      case 'warning':
        return 'border-amber-500/40 bg-amber-950/95 text-amber-100';
      case 'error':
        return 'border-rose-500/40 bg-rose-950/95 text-rose-100';
      default:
        return 'border-sky-500/40 bg-slate-900/95 text-slate-100';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-fade-in pointer-events-auto">
      <div
        className={`flex items-start space-x-3 p-4 rounded-2xl border shadow-xl backdrop-blur-md ${getBorderColor()}`}
      >
        {getIcon()}
        <div className="flex-1 text-xs font-medium leading-relaxed">
          {message}
        </div>
      </div>
    </div>
  );
}
