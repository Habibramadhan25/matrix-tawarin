import React from 'react';
import { Settings, RotateCcw, Download, Database, Sparkles } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  totalIdeas,
  onResetData,
  onExportCSV
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] animate-fadeIn">
      <div 
        className="neo-card bg-white w-full max-w-lg p-5 sm:p-7 relative shadow-neo-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-[3px] border-[#171717]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FFE36E] border-2 border-[#171717] shadow-neo-sm rounded flex items-center justify-center font-black text-[#171717]">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-black uppercase text-neutral-500 block">Konfigurasi & Data</span>
              <h3 className="text-xl font-black uppercase tracking-tight text-[#171717]">
                Pengaturan Aplikasi
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white p-1.5 text-[#171717]"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {/* Storage Status */}
          <div className="p-3 border-2 border-[#171717] bg-[#E8F2FE] rounded-md">
            <div className="flex items-center justify-between text-xs font-black uppercase text-[#171717] mb-1">
              <span className="flex items-center gap-1.5">
                <Database className="w-4 h-4" />
                Status LocalStorage
              </span>
              <span className="px-2 py-0.5 bg-[#B8F04A] border border-[#171717] text-[10px] rounded text-[#171717]">
                Aktif & Tersinkronisasi
              </span>
            </div>
            <p className="text-xs font-semibold text-neutral-600">
              Total Ide Tersimpan: <strong className="text-[#171717]">{totalIdeas} ide</strong>. Seluruh penambahan, perubahan skor, dan penghapusan disimpan secara lokal di browser Anda.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-neutral-500">Aksi Cepat</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onExportCSV();
                  onClose();
                }}
                className="neo-btn bg-[#A5C7FF] text-[#171717] py-2.5 px-3 text-xs flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV File</span>
              </button>
              <button
                onClick={() => {
                  onClose();
                  onResetData();
                }}
                className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white text-[#171717] py-2.5 px-3 text-xs flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restore Data Awal</span>
              </button>
            </div>
          </div>

          {/* Specification Reference */}
          <div className="border-2 border-[#171717] p-3 text-xs bg-white rounded-md">
            <h4 className="font-black uppercase mb-1 flex items-center gap-1.5 text-[#171717]">
              <Sparkles className="w-4 h-4" />
              Formula & Klasifikasi Sistem:
            </h4>
            <ul className="space-y-1 font-semibold text-neutral-700 pl-4 list-disc">
              <li><strong>Skala Skor:</strong> 1 sampai 5 (Skor 4–5 = Tinggi, Skor 1–3 = Rendah)</li>
              <li><strong>Total Skor:</strong> Feasibility + Impact (Maksimal 10)</li>
              <li><strong>Quick Wins:</strong> Feasibility 4–5 × Impact 4–5 (Lime)</li>
              <li><strong>Major Projects:</strong> Feasibility 1–3 × Impact 4–5 (Blue)</li>
              <li><strong>Fill-Ins:</strong> Feasibility 4–5 × Impact 1–3 (Yellow)</li>
              <li><strong>Tunda / Hindari:</strong> Feasibility 1–3 × Impact 1–3 (Red)</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-3 border-t-2 border-[#171717] flex justify-end">
          <button
            onClick={onClose}
            className="neo-btn bg-[#171717] text-white text-xs px-4 py-2"
          >
            Tutup Pengaturan
          </button>
        </div>
      </div>
    </div>
  );
}
