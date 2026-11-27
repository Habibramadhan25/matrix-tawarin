import React from 'react';
import { Zap, Target, Coffee, AlertOctagon, ArrowUpRight } from 'lucide-react';
import { QUADRANTS } from '../data/initialIdeas.js';

export default function DashboardStats({ stats, activeFilter, onSelectQuadrant }) {
  const cards = [
    {
      key: 'QUICK_WINS',
      title: 'QUICK WINS',
      subtitle: 'Feasibility Tinggi × Impact Tinggi',
      desc: 'Prioritas Utama — Eksekusi Cepat',
      range: 'F: 4–5 | I: 4–5',
      count: stats.QUICK_WINS,
      color: '#B8F04A',
      bgClass: 'bg-[#B8F04A]',
      icon: Zap,
      actionText: 'Prioritas #1',
    },
    {
      key: 'MAJOR_PROJECTS',
      title: 'MAJOR PROJECTS',
      subtitle: 'Feasibility Rendah × Impact Tinggi',
      desc: 'Dampak Besar — Butuh Riset & Waktu',
      range: 'F: 1–3 | I: 4–5',
      count: stats.MAJOR_PROJECTS,
      color: '#A5C7FF',
      bgClass: 'bg-[#A5C7FF]',
      icon: Target,
      actionText: 'Riset & Rencana',
    },
    {
      key: 'FILL_INS',
      title: 'FILL-INS',
      subtitle: 'Feasibility Tinggi × Impact Rendah',
      desc: 'Pengembangan Tambahan / Low Effort',
      range: 'F: 4–5 | I: 1–3',
      count: stats.FILL_INS,
      color: '#FFE36E',
      bgClass: 'bg-[#FFE36E]',
      icon: Coffee,
      actionText: 'Celah Peluang',
    },
    {
      key: 'TUNDA_HINDARI',
      title: 'TUNDA / HINDARI',
      subtitle: 'Feasibility Rendah × Impact Rendah',
      desc: 'Prioritas Rendah — Tunda atau Evaluasi',
      range: 'F: 1–3 | I: 1–3',
      count: stats.TUNDA_HINDARI,
      color: '#FF6B6B',
      bgClass: 'bg-[#FF6B6B]',
      icon: AlertOctagon,
      actionText: 'Deprioritaskan',
    },
  ];

  const total = stats.total || 1;

  return (
    <section id="dashboard" className="mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 gap-2">
        <div>
          <div className="inline-block px-2.5 py-1 text-xs font-black uppercase tracking-wider bg-white border-2 border-[#171717] shadow-neo-sm mb-1.5 text-[#171717]">
            Ringkasan Kuadran Prioritas
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#171717]">
            Dashboard Statistik
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-semibold text-neutral-700">
          Total Ide Terdaftar: <span className="font-black text-base px-2 py-0.5 bg-white border-2 border-[#171717] shadow-[2px_2px_0px_#171717] ml-1 text-[#171717]">{stats.total}</span>
        </p>
      </div>

      {/* 4 Neo-Brutalist Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          const isSelected = activeFilter === card.key;
          const percentage = Math.round((card.count / total) * 100);

          return (
            <div
              key={card.key}
              onClick={() => onSelectQuadrant(card.key === activeFilter ? 'ALL' : card.key)}
              className={`relative cursor-pointer transition-all border-[3px] border-[#171717] p-5 rounded-lg ${
                card.bgClass
              } ${
                isSelected 
                  ? 'translate-x-1 translate-y-1 shadow-[2px_2px_0px_0px_#171717] ring-4 ring-[#171717]' 
                  : 'shadow-neo hover:shadow-neo-lg hover:-translate-x-0.5 hover:-translate-y-0.5'
              }`}
            >
              {/* Top Row: Icon & Tag */}
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-white border-2 border-[#171717] shadow-neo-sm flex items-center justify-center rounded">
                  <Icon className="w-5 h-5 text-[#171717]" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-wider px-2 py-0.5 bg-white border-2 border-[#171717] shadow-[1px_1px_0px_#171717] text-[#171717] rounded">
                  {card.range}
                </span>
              </div>

              {/* Title & Count */}
              <div className="mb-3">
                <h3 className="font-black text-lg tracking-tight uppercase text-[#171717]">
                  {card.title}
                </h3>
                <p className="text-xs font-bold text-neutral-800 line-clamp-1">
                  {card.subtitle}
                </p>
              </div>

              {/* Big Number & Percentage */}
              <div className="flex items-baseline justify-between border-t-2 border-[#171717] pt-3 mt-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-black tracking-tighter text-[#171717]">
                    {card.count}
                  </span>
                  <span className="text-xs font-extrabold uppercase text-neutral-800">
                    Ide
                  </span>
                </div>
                <span className="text-xs font-black px-2 py-1 bg-white border-2 border-[#171717] shadow-neo-sm text-[#171717] rounded">
                  {percentage}%
                </span>
              </div>

              {/* Bottom Note */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-[#171717] bg-white/70 px-2 py-1 border border-[#171717] rounded">
                <span>{card.desc}</span>
                <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
              </div>
            </div>
          );
        })}
      </div>

      {activeFilter !== 'ALL' && (
        <div className="mt-3 flex items-center justify-between p-2.5 bg-white border-2 border-[#171717] shadow-neo-sm rounded-md">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-[#171717]">Filter Aktif:</span>
            <span className="px-2 py-0.5 text-xs font-black uppercase border border-[#171717] bg-[#FFE36E] text-[#171717] rounded">
              {QUADRANTS[activeFilter]?.name || activeFilter}
            </span>
          </div>
          <button
            onClick={() => onSelectQuadrant('ALL')}
            className="text-xs font-bold underline hover:text-red-600 cursor-pointer text-[#171717]"
          >
            Hapus Filter (Tampilkan Semua)
          </button>
        </div>
      )}
    </section>
  );
}
