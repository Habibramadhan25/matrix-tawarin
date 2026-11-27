import React from 'react';
import { 
  X, 
  Edit3, 
  Trash2, 
  Zap, 
  Sliders, 
  TrendingUp, 
  Sparkles
} from 'lucide-react';
import { enrichIdea } from '../utils/calculations.js';

export default function IdeaDetail({
  idea,
  onClose,
  onEdit,
  onDelete,
}) {
  if (!idea) {
    return (
      <div className="neo-card p-6 flex flex-col items-center justify-center text-center h-full min-h-[380px] bg-white">
        <div className="w-16 h-16 bg-[#FFE36E] border-[3px] border-[#171717] shadow-neo rounded-lg flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-[#171717]" />
        </div>
        <h3 className="text-xl font-black uppercase tracking-tight text-[#171717] mb-2">
          Detail Prioritas Ide
        </h3>
        <p className="text-sm font-semibold text-neutral-600 max-w-xs mb-4">
          Pilih salah satu ide dari tabel ranking atau klik titik pada matriks di samping untuk menginspeksi metrik dan saran eksekusi.
        </p>
        <div className="text-xs font-bold bg-[#E8F2FE] border-2 border-[#171717] rounded-md p-3 text-left w-full max-w-sm text-[#171717]">
          <p className="font-black mb-1">💡 Tips Penilaian:</p>
          <ul className="list-disc pl-4 space-y-1 text-neutral-700">
            <li><strong>Skor 4–5:</strong> Kategori Tinggi</li>
            <li><strong>Skor 1–3:</strong> Kategori Rendah</li>
            <li>Prioritaskan kuadran <strong>Quick Wins</strong> terlebih dahulu!</li>
          </ul>
        </div>
      </div>
    );
  }

  const enriched = enrichIdea(idea);

  // Extract SCAMPER info if available in parentheses e.g. (S - Substitute)
  const scamperMatch = enriched.name.match(/\(([A-Z]\s*-[^)]+)\)/);
  const scamperTag = scamperMatch ? scamperMatch[1] : null;

  return (
    <div className="neo-card p-5 sm:p-6 bg-white relative flex flex-col justify-between h-full">
      {/* Top Bar */}
      <div>
        <div className="flex items-start justify-between gap-2 pb-3 mb-4 border-b-2 border-[#171717]">
          <div className="flex items-center gap-2">
            <span
              className="w-9 h-9 border-2 border-[#171717] shadow-neo-sm rounded flex items-center justify-center font-black text-base text-[#171717]"
              style={{ backgroundColor: enriched.quadrant.color }}
            >
              #{enriched.id}
            </span>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-neutral-500 block">
                Detail Ideasi
              </span>
              <div className="text-xs font-bold text-neutral-800">
                ID #{enriched.id}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(enriched)}
              className="neo-btn bg-[#FFE36E] p-1.5 text-[#171717]"
              title="Edit Ide"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(enriched)}
              className="neo-btn bg-[#FF6B6B] p-1.5 text-[#171717]"
              title="Hapus Ide"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="neo-btn bg-white p-1.5 text-[#171717]"
              title="Tutup Panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title & Quadrant Tag */}
        <div className="mb-4">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className="px-2.5 py-1 text-xs font-black uppercase border-2 border-[#171717] shadow-neo-sm text-[#171717] rounded"
              style={{ backgroundColor: enriched.quadrant.color }}
            >
              Kuadran: {enriched.quadrant.name}
            </span>
            {scamperTag && (
              <span className="px-2 py-0.5 text-xs font-extrabold uppercase bg-neutral-100 border border-[#171717] text-[#171717] rounded">
                SCAMPER: {scamperTag}
              </span>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-black text-[#171717] leading-snug">
            {enriched.name}
          </h3>

          {enriched.notes && (
            <p className="text-xs font-medium text-neutral-600 mt-2 bg-[#E8F2FE] p-2.5 border border-[#171717] rounded">
              {enriched.notes}
            </p>
          )}
        </div>

        {/* Score Cards Breakdown */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Feasibility Metric */}
          <div className="border-2 border-[#171717] p-3 bg-white shadow-neo-sm rounded-md">
            <div className="flex items-center justify-between text-xs font-bold text-neutral-600 mb-1">
              <span className="flex items-center gap-1 text-[#171717]">
                <Sliders className="w-3.5 h-3.5" />
                Feasibility
              </span>
              <span className={`px-1.5 py-0.2 text-[10px] font-black uppercase border border-[#171717] rounded text-[#171717] ${
                enriched.feasibility >= 4 ? 'bg-[#B8F04A]' : 'bg-[#FF8A65]'
              }`}>
                {enriched.feasibilityLevel}
              </span>
            </div>
            <div className="text-2xl font-black text-[#171717]">
              {enriched.feasibility} <span className="text-xs text-neutral-500 font-bold">/ 5</span>
            </div>
            {/* Visual Bar (1-5) */}
            <div className="flex gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <div
                  key={`feas-${lvl}`}
                  className={`h-2 flex-1 border border-[#171717] rounded-sm ${
                    lvl <= enriched.feasibility ? 'bg-[#171717]' : 'bg-neutral-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Impact Metric */}
          <div className="border-2 border-[#171717] p-3 bg-white shadow-neo-sm rounded-md">
            <div className="flex items-center justify-between text-xs font-bold text-neutral-600 mb-1">
              <span className="flex items-center gap-1 text-[#171717]">
                <TrendingUp className="w-3.5 h-3.5" />
                Impact
              </span>
              <span className={`px-1.5 py-0.2 text-[10px] font-black uppercase border border-[#171717] rounded text-[#171717] ${
                enriched.impact >= 4 ? 'bg-[#B8F04A]' : 'bg-[#FF8A65]'
              }`}>
                {enriched.impactLevel}
              </span>
            </div>
            <div className="text-2xl font-black text-[#171717]">
              {enriched.impact} <span className="text-xs text-neutral-500 font-bold">/ 5</span>
            </div>
            {/* Visual Bar (1-5) */}
            <div className="flex gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <div
                  key={`imp-${lvl}`}
                  className={`h-2 flex-1 border border-[#171717] rounded-sm ${
                    lvl <= enriched.impact ? 'bg-[#171717]' : 'bg-neutral-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Total Score Banner */}
        <div className="p-3 border-2 border-[#171717] bg-[#E8F2FE] rounded-md flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-black uppercase text-neutral-700 block">
              Total Skor (Feasibility + Impact)
            </span>
            <span className="text-xs text-neutral-500 font-semibold">
              Skala gabungan 2 hingga 10 poin
            </span>
          </div>
          <div className="text-3xl font-black px-3 py-1 bg-white border-2 border-[#171717] shadow-neo-sm rounded text-[#171717]">
            {enriched.totalScore}
            <span className="text-xs font-bold text-neutral-500">/10</span>
          </div>
        </div>

        {/* Strategic Guidance based on Quadrant */}
        <div className="border-2 border-[#171717] p-3 text-xs bg-white rounded-md">
          <div className="font-black uppercase mb-1 flex items-center gap-1.5 text-[#171717]">
            <Zap className="w-4 h-4" />
            Panduan Strategis Kuadran:
          </div>
          <p className="font-semibold text-neutral-700 leading-relaxed">
            {enriched.quadrant.description}
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 mt-4 border-t-2 border-[#171717] flex items-center justify-between gap-2">
        <button
          onClick={() => onEdit(enriched)}
          className="neo-btn bg-[#B8F04A] text-[#171717] text-xs px-4 py-2 flex-1 flex items-center justify-center gap-1.5"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Skor & Nama</span>
        </button>
        <button
          onClick={() => onDelete(enriched)}
          className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white text-xs px-3 py-2 flex items-center justify-center gap-1.5 text-[#171717]"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Hapus</span>
        </button>
      </div>
    </div>
  );
}
