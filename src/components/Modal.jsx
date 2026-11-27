import React from 'react';
import { X } from 'lucide-react';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-md'
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] animate-fadeIn">
      <div 
        className={`neo-card bg-white w-full ${maxWidth} p-5 sm:p-6 relative shadow-neo-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#171717]">
          <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#171717]">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white p-1 text-[#171717]"
            aria-label="Tutup Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
}
