import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const bgColors = {
    success: 'bg-[#B8F04A]',
    error: 'bg-[#FF6B6B]',
    info: 'bg-[#A5C7FF]',
    warning: 'bg-[#FFE36E]',
  };

  const icons = {
    success: CheckCircle2,
    error: AlertCircle,
    info: Info,
    warning: AlertCircle,
  };

  const Icon = icons[toast.type || 'info'];
  const bg = bgColors[toast.type || 'info'];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 p-4 border-[3px] border-[#171717] rounded-md shadow-neo-lg bg-white max-w-sm animate-fadeIn">
      <div className={`w-8 h-8 ${bg} border-2 border-[#171717] rounded flex items-center justify-center flex-shrink-0 shadow-neo-sm`}>
        <Icon className="w-4 h-4 text-[#171717]" />
      </div>
      <div className="flex-1">
        <h4 className="text-xs font-black uppercase tracking-wide text-[#171717]">
          {toast.title || 'Notifikasi'}
        </h4>
        <p className="text-xs font-semibold text-neutral-700">
          {toast.message}
        </p>
      </div>
      <button
        onClick={onClose}
        className="neo-btn bg-white p-1 text-[#171717] flex-shrink-0"
        aria-label="Close Toast"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
