import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ArrowUpDown, 
  Eye, 
  Edit3, 
  Trash2, 
  Filter, 
  PlusCircle
} from 'lucide-react';
import { enrichIdea } from '../utils/calculations.js';
import { QUADRANTS } from '../data/initialIdeas.js';

export default function IdeaTable({
  ideas,
  selectedIdeaId,
  onSelectIdea,
  onEditIdea,
  onDeleteIdea,
  onOpenAddModal,
  activeQuadrantFilter,
  setActiveQuadrantFilter,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('score-desc'); // 'score-desc', 'score-asc', 'id-asc'

  // Process, filter, and sort ideas
  const processedIdeas = useMemo(() => {
    let list = ideas.map((item) => enrichIdea(item));

    if (activeQuadrantFilter && activeQuadrantFilter !== 'ALL') {
      list = list.filter((item) => item.quadrantKey === activeQuadrantFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((item) => item.name.toLowerCase().includes(q));
    }

    return list.sort((a, b) => {
      if (sortOption === 'score-desc') {
        if (b.totalScore !== a.totalScore) {
          return b.totalScore - a.totalScore;
        }
        return a.id - b.id; // preserve original order on tie
      } else if (sortOption === 'score-asc') {
        if (a.totalScore !== b.totalScore) {
          return a.totalScore - b.totalScore;
        }
        return a.id - b.id;
      } else if (sortOption === 'id-asc') {
        return a.id - b.id;
      }
      return 0;
    });
  }, [ideas, activeQuadrantFilter, searchQuery, sortOption]);

  // Overall rank mapping
  const rankMap = useMemo(() => {
    const sortedAll = [...ideas]
      .map((item) => enrichIdea(item))
      .sort((a, b) => {
        if (b.totalScore !== a.totalScore) {
          return b.totalScore - a.totalScore;
        }
        return a.id - b.id;
      });

    const mapping = {};
    sortedAll.forEach((idea, index) => {
      mapping[idea.id] = index + 1;
    });
    return mapping;
  }, [ideas]);

  return (
    <section id="ideas" className="neo-card p-4 sm:p-6 mb-12">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 mb-4 border-b-2 border-[#171717] gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 bg-[#B8F04A] border border-[#171717] inline-block"></span>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#171717]">
              Daftar Ide & Ranking Prioritas
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-neutral-600 mt-0.5">
            Diurutkan berdasarkan skor tertinggi. Skor sama mempertahankan urutan awal data.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="neo-btn bg-[#B8F04A] text-sm px-4 py-2 self-start lg:self-center flex items-center gap-2 text-[#171717]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Tambah Ide Baru</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-4">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama ide atau SCAMPER tag..."
            className="neo-input w-full pl-9 pr-3 py-2 text-xs sm:text-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-neutral-400 hover:text-black"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quadrant Filter */}
        <div className="md:col-span-4 flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-[#171717] flex-shrink-0 hidden sm:block" />
          <select
            value={activeQuadrantFilter}
            onChange={(e) => setActiveQuadrantFilter(e.target.value)}
            className="neo-input w-full py-2 px-3 text-xs sm:text-sm bg-white font-bold cursor-pointer text-[#171717]"
          >
            <option value="ALL">Semua Kuadran ({ideas.length})</option>
            <option value="QUICK_WINS">Quick Wins (Lime)</option>
            <option value="MAJOR_PROJECTS">Major Projects (Blue)</option>
            <option value="FILL_INS">Fill-Ins (Yellow)</option>
            <option value="TUNDA_HINDARI">Tunda / Hindari (Red)</option>
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div className="md:col-span-3 flex items-center gap-1.5">
          <ArrowUpDown className="w-4 h-4 text-[#171717] flex-shrink-0 hidden sm:block" />
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="neo-input w-full py-2 px-3 text-xs sm:text-sm bg-white font-bold cursor-pointer text-[#171717]"
          >
            <option value="score-desc">Skor Tertinggi (Default)</option>
            <option value="score-asc">Skor Terendah</option>
            <option value="id-asc">Urutan Nomor Asli (#1–#10)</option>
          </select>
        </div>
      </div>

      {/* Table responsive container */}
      <div className="overflow-x-auto border-2 border-[#171717] bg-white shadow-neo-sm rounded-md">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-[#171717] text-white text-xs uppercase tracking-wider font-black">
              <th className="py-3 px-3 text-center w-16">Rank</th>
              <th className="py-3 px-3 text-center w-14">No</th>
              <th className="py-3 px-4">Nama Ide Pengembangan</th>
              <th className="py-3 px-3 text-center w-28">Feasibility</th>
              <th className="py-3 px-3 text-center w-24">Impact</th>
              <th className="py-3 px-3 text-center w-24">Total</th>
              <th className="py-3 px-3 text-center w-36">Kuadran</th>
              <th className="py-3 px-3 text-center w-36">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-[#171717] text-xs sm:text-sm">
            {processedIdeas.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-neutral-500 font-bold bg-[#E8F2FE]">
                  Tidak ada ide yang cocok dengan filter atau kata kunci "{searchQuery}".
                </td>
              </tr>
            ) : (
              processedIdeas.map((idea) => {
                const isSelected = selectedIdeaId === idea.id;
                const rankNumber = rankMap[idea.id];

                return (
                  <tr
                    key={`table-row-${idea.id}`}
                    className={`transition-colors ${
                      isSelected ? 'bg-[#FFE36E]' : 'hover:bg-[#E8F2FE]'
                    }`}
                  >
                    {/* Rank */}
                    <td className="py-3 px-3 text-center font-black">
                      <span className={`inline-flex items-center justify-center w-7 h-7 text-xs border-2 border-[#171717] rounded font-black text-[#171717] ${
                        rankNumber === 1 
                          ? 'bg-[#B8F04A] shadow-[1px_1px_0px_#171717]' 
                          : rankNumber <= 3 
                          ? 'bg-[#FFE36E] shadow-[1px_1px_0px_#171717]' 
                          : 'bg-white'
                      }`}>
                        #{rankNumber}
                      </span>
                    </td>

                    {/* Original No */}
                    <td className="py-3 px-3 text-center font-bold text-neutral-600">
                      #{idea.id}
                    </td>

                    {/* Name */}
                    <td className="py-3 px-4 font-bold text-[#171717]">
                      <div className="font-extrabold text-sm">{idea.name}</div>
                      {idea.notes && (
                        <div className="text-[11px] font-medium text-neutral-500 line-clamp-1 mt-0.5">
                          {idea.notes}
                        </div>
                      )}
                    </td>

                    {/* Feasibility */}
                    <td className="py-3 px-3 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="font-black text-sm text-[#171717]">{idea.feasibility}/5</span>
                        <span className={`text-[10px] font-black uppercase px-1.5 py-0.2 border border-[#171717] rounded text-[#171717] ${
                          idea.feasibility >= 4 ? 'bg-[#B8F04A]' : 'bg-[#FF8A65]'
                        }`}>
                          {idea.feasibilityLevel}
                        </span>
                      </div>
                    </td>

                    {/* Impact */}
                    <td className="py-3 px-3 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="font-black text-sm text-[#171717]">{idea.impact}/5</span>
                        <span className={`text-[10px] font-black uppercase px-1.5 py-0.2 border border-[#171717] rounded text-[#171717] ${
                          idea.impact >= 4 ? 'bg-[#B8F04A]' : 'bg-[#FF8A65]'
                        }`}>
                          {idea.impactLevel}
                        </span>
                      </div>
                    </td>

                    {/* Total Score */}
                    <td className="py-3 px-3 text-center">
                      <span className="inline-block px-2.5 py-1 text-sm font-black bg-white border-2 border-[#171717] shadow-[1px_1px_0px_#171717] rounded text-[#171717]">
                        {idea.totalScore}
                      </span>
                    </td>

                    {/* Quadrant Badge */}
                    <td className="py-3 px-3 text-center">
                      <span
                        className="inline-block px-2.5 py-1 text-[11px] font-black uppercase border-2 border-[#171717] whitespace-nowrap shadow-[1px_1px_0px_#171717] text-[#171717] rounded"
                        style={{ backgroundColor: idea.quadrant.color }}
                      >
                        {idea.quadrant.name}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => {
                            onSelectIdea(idea);
                            const matrixEl = document.getElementById('matrix');
                            if (matrixEl) matrixEl.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="neo-btn bg-white hover:bg-[#B8F04A] p-1.5 text-[#171717]"
                          title="Sorot di Matriks"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onEditIdea(idea)}
                          className="neo-btn bg-white hover:bg-[#FFE36E] p-1.5 text-[#171717]"
                          title="Edit Skor atau Nama"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteIdea(idea)}
                          className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white p-1.5 text-[#171717]"
                          title="Hapus Ide"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer count stats */}
      <div className="mt-3 flex flex-col sm:flex-row items-center justify-between text-xs font-bold text-neutral-600 gap-2">
        <span>
          Menampilkan <strong>{processedIdeas.length}</strong> dari <strong>{ideas.length}</strong> ide terdaftar.
        </span>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#B8F04A] border border-[#171717] inline-block rounded-sm"></span> Quick Wins
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#A5C7FF] border border-[#171717] inline-block rounded-sm"></span> Major Projects
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#FFE36E] border border-[#171717] inline-block rounded-sm"></span> Fill-Ins
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-[#FF6B6B] border border-[#171717] inline-block rounded-sm"></span> Tunda
          </span>
        </div>
      </div>
    </section>
  );
}
