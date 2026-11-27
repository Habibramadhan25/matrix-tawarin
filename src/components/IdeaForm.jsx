import React, { useState, useEffect } from 'react';
import { X, Check, Sliders, TrendingUp } from 'lucide-react';
import { getQuadrant, clampScore } from '../utils/calculations.js';

export default function IdeaForm({
  isOpen,
  onClose,
  onSave,
  initialData = null,
  existingIdeas = []
}) {
  const [name, setName] = useState('');
  const [feasibility, setFeasibility] = useState(3);
  const [impact, setImpact] = useState(3);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const isEditMode = !!initialData;

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setFeasibility(clampScore(initialData.feasibility));
      setImpact(clampScore(initialData.impact));
      setNotes(initialData.notes || '');
    } else {
      setName('');
      setFeasibility(3);
      setImpact(3);
      setNotes('');
    }
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  // Live calculations for preview
  const currentTotal = feasibility + impact;
  const currentQuadrant = getQuadrant(feasibility, impact);
  const feasLevel = feasibility >= 4 ? 'Tinggi' : 'Rendah';
  const impactLevel = impact >= 4 ? 'Tinggi' : 'Rendah';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama ide tidak boleh kosong.');
      return;
    }

    const payload = {
      id: initialData ? initialData.id : (existingIdeas.length > 0 ? Math.max(...existingIdeas.map(i => i.id)) + 1 : 1),
      name: name.trim(),
      feasibility: clampScore(feasibility),
      impact: clampScore(impact),
      notes: notes.trim(),
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] animate-fadeIn">
      <div 
        className="neo-card bg-white w-full max-w-lg p-5 sm:p-7 relative shadow-neo-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b-[3px] border-[#171717]">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-neutral-500 block">
              {isEditMode ? `Edit Data #${initialData.id}` : 'Input Ideasi Baru'}
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#171717]">
              {isEditMode ? 'Perbarui Ide Matrix' : 'Tambah Ide Pengembangan'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white p-1.5 text-[#171717]"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-[#FF6B6B] border-2 border-[#171717] text-white text-xs font-bold shadow-neo-sm rounded-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Idea Name */}
          <div>
            <label className="block text-xs font-black uppercase text-[#171717] mb-1">
              Nama Ide Pengembangan <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Fitur Takaran Cepat / Presets..."
              className="neo-input w-full p-2.5 text-sm"
              autoFocus
            />
          </div>

          {/* Feasibility Slider & Input */}
          <div className="p-3.5 border-2 border-[#171717] bg-[#E8F2FE] rounded-md">
            <div className="flex items-center justify-between mb-2">
              <label className="flex items-center gap-1.5 text-xs font-black uppercase text-[#171717]">
                <Sliders className="w-4 h-4" />
                Skor Feasibility (Kemudahan Eksekusi)
              </label>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 border border-[#171717] rounded text-[#171717] ${
                  feasibility >= 4 ? 'bg-[#B8F04A]' : 'bg-[#FF8A65]'
                }`}>
                  {feasLevel} ({feasibility}/5)
                </span>
                <span className="text-lg font-black w-6 text-center text-[#171717]">{feasibility}</span>
              </div>
            </div>
            
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={feasibility}
              onChange={(e) => setFeasibility(Number(e.target.value))}
              className="w-full h-3 bg-neutral-200 border-2 border-[#171717] rounded-none accent-[#171717] cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-bold text-neutral-500 mt-1">
              <span>1 - Sangat Sulit</span>
              <span>2 - Sulit</span>
              <span>3 - Sedang</span>
              <span>4 - Mudah</span>
              <span>5 - Sangat Mudah</span>
            </div>
          </div>

          {/* Impact Slider & Input */}
          <div className="p-3.5 border-2 border-[#171717] bg-[#E8F2FE] rounded-md">
            <div className="flex items-center justify-between mb-2">
              <label className="flex items-center gap-1.5 text-xs font-black uppercase text-[#171717]">
                <TrendingUp className="w-4 h-4" />
                Skor Impact (Dampak Nilai Bisnis)
              </label>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 border border-[#171717] rounded text-[#171717] ${
                  impact >= 4 ? 'bg-[#B8F04A]' : 'bg-[#FF8A65]'
                }`}>
                  {impactLevel} ({impact}/5)
                </span>
                <span className="text-lg font-black w-6 text-center text-[#171717]">{impact}</span>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={impact}
              onChange={(e) => setImpact(Number(e.target.value))}
              className="w-full h-3 bg-neutral-200 border-2 border-[#171717] rounded-none accent-[#171717] cursor-pointer"
            />

            <div className="flex justify-between text-[10px] font-bold text-neutral-500 mt-1">
              <span>1 - Minimal</span>
              <span>2 - Rendah</span>
              <span>3 - Sedang</span>
              <span>4 - Signifikan</span>
              <span>5 - Sangat Tinggi</span>
            </div>
          </div>

          {/* Live Calculated Preview */}
          <div className="p-3 border-2 border-[#171717] bg-white rounded-md flex items-center justify-between shadow-neo-sm">
            <div>
              <span className="text-[11px] font-bold uppercase text-neutral-500 block">
                Hasil Otomatis Kalkulasi:
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-black text-[#171717]">
                  Total Skor: <strong>{currentTotal}/10</strong>
                </span>
                <span>•</span>
                <span
                  className="px-2 py-0.5 text-xs font-black uppercase border border-[#171717] text-[#171717] rounded"
                  style={{ backgroundColor: currentQuadrant.color }}
                >
                  {currentQuadrant.name}
                </span>
              </div>
            </div>
            <div
              className="w-10 h-10 border-2 border-[#171717] shadow-neo-sm rounded flex items-center justify-center font-black text-sm text-[#171717]"
              style={{ backgroundColor: currentQuadrant.color }}
            >
              {currentTotal}
            </div>
          </div>

          {/* Optional Notes */}
          <div>
            <label className="block text-xs font-black uppercase text-[#171717] mb-1">
              Catatan Eksekusi / SCAMPER Details (Opsional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Deskripsi singkat, catatan teknis, atau pertimbangan tim..."
              rows="2"
              className="neo-input w-full p-2.5 text-xs sm:text-sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t-2 border-[#171717] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="neo-btn bg-white hover:bg-neutral-100 text-xs sm:text-sm px-4 py-2 text-[#171717]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="neo-btn bg-[#B8F04A] text-xs sm:text-sm px-5 py-2 text-[#171717] flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{isEditMode ? 'Simpan Perubahan' : 'Tambahkan Ide'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
