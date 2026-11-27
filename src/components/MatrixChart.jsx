import React, { useState, useMemo } from 'react';
import { QUADRANTS } from '../data/initialIdeas.js';
import { enrichIdea } from '../utils/calculations.js';
import { Info, Eye, Sparkles } from 'lucide-react';

export default function MatrixChart({
  ideas,
  selectedIdeaId,
  onSelectIdea,
  highlightQuadrant,
  onFilterQuadrant
}) {
  const [hoveredIdea, setHoveredIdea] = useState(null);

  // SVG Dimension constants
  const SVG_WIDTH = 640;
  const SVG_HEIGHT = 640;
  const PADDING = { top: 60, right: 60, bottom: 80, left: 80 };
  const CHART_WIDTH = SVG_WIDTH - PADDING.left - PADDING.right;
  const CHART_HEIGHT = SVG_HEIGHT - PADDING.top - PADDING.bottom;

  // Domain 0.5 to 5.5 so points 1 and 5 have pleasant padding inside chart
  const DOMAIN_MIN = 0.5;
  const DOMAIN_MAX = 5.5;

  const getX = (feasibility) => {
    return PADDING.left + ((feasibility - DOMAIN_MIN) / (DOMAIN_MAX - DOMAIN_MIN)) * CHART_WIDTH;
  };

  const getY = (impact) => {
    // Y increases downwards in SVG, so higher impact (5) should be near TOP
    return PADDING.top + ((DOMAIN_MAX - impact) / (DOMAIN_MAX - DOMAIN_MIN)) * CHART_HEIGHT;
  };

  // Quadrant divider line at 3.5 (1-3 is Rendah, 4-5 is Tinggi)
  const DIVIDER_X = getX(3.5);
  const DIVIDER_Y = getY(3.5);

  // Process ideas with enriched data and calculate collision offsets
  const plottedNodes = useMemo(() => {
    const enriched = ideas.map((item) => enrichIdea(item));

    // Group by coordinates (feasibility_impact)
    const groups = {};
    enriched.forEach((idea) => {
      const key = `${idea.feasibility}_${idea.impact}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(idea);
    });

    // Compute distinct pixel coordinates for each node
    const nodes = [];
    Object.values(groups).forEach((group) => {
      const count = group.length;
      const baseX = getX(group[0].feasibility);
      const baseY = getY(group[0].impact);

      if (count === 1) {
        nodes.push({
          ...group[0],
          plotX: baseX,
          plotY: baseY,
        });
      } else {
        // Distribute in a neat circle cluster around base coordinate
        const clusterRadius = 26; // px
        group.forEach((idea, index) => {
          const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
          const offsetX = Math.cos(angle) * clusterRadius;
          const offsetY = Math.sin(angle) * clusterRadius;
          nodes.push({
            ...idea,
            plotX: baseX + offsetX,
            plotY: baseY + offsetY,
          });
        });
      }
    });

    return nodes;
  }, [ideas]);

  const activeIdea = hoveredIdea || plottedNodes.find((n) => n.id === selectedIdeaId);

  return (
    <div className="neo-card p-4 sm:p-6 mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b-2 border-[#171717] gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 bg-[#171717] inline-block"></span>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#171717]">
              Matriks Prioritas Interaktif
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-neutral-600 mt-0.5">
            Sumbu X: Feasibility (1–5) × Sumbu Y: Impact (1–5). Klik titik untuk melihat detail.
          </p>
        </div>

        {/* Legend pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
          <button 
            onClick={() => onFilterQuadrant('QUICK_WINS')}
            className={`px-2 py-1 border-2 border-[#171717] bg-[#B8F04A] text-[#171717] rounded transition-transform ${highlightQuadrant === 'QUICK_WINS' ? 'ring-2 ring-black scale-105 shadow-neo-sm' : 'hover:scale-105'}`}
          >
            Quick Wins
          </button>
          <button 
            onClick={() => onFilterQuadrant('MAJOR_PROJECTS')}
            className={`px-2 py-1 border-2 border-[#171717] bg-[#A5C7FF] text-[#171717] rounded transition-transform ${highlightQuadrant === 'MAJOR_PROJECTS' ? 'ring-2 ring-black scale-105 shadow-neo-sm' : 'hover:scale-105'}`}
          >
            Major Projects
          </button>
          <button 
            onClick={() => onFilterQuadrant('FILL_INS')}
            className={`px-2 py-1 border-2 border-[#171717] bg-[#FFE36E] text-[#171717] rounded transition-transform ${highlightQuadrant === 'FILL_INS' ? 'ring-2 ring-black scale-105 shadow-neo-sm' : 'hover:scale-105'}`}
          >
            Fill-Ins
          </button>
          <button 
            onClick={() => onFilterQuadrant('TUNDA_HINDARI')}
            className={`px-2 py-1 border-2 border-[#171717] bg-[#FF6B6B] text-[#171717] rounded transition-transform ${highlightQuadrant === 'TUNDA_HINDARI' ? 'ring-2 ring-black scale-105 shadow-neo-sm' : 'hover:scale-105'}`}
          >
            Tunda/Hindari
          </button>
        </div>
      </div>

      {/* Main SVG Container */}
      <div className="relative w-full flex justify-center bg-[#E8F2FE] border-[3px] border-[#171717] rounded-md p-2 sm:p-4 overflow-hidden">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-full max-w-[620px] h-auto select-none font-sans"
        >
          <defs>
            {/* Pattern for background grid / neo-brutalist dots */}
            <pattern id="dot-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="#D5CFC5" />
            </pattern>
            {/* Neo-brutalist hard drop shadow filter */}
            <filter id="neo-drop" x="-20%" y="-20%" width="150%" height="150%">
              <feDropShadow dx="3" dy="3" stdDeviation="0" floodColor="#171717" floodOpacity="1" />
            </filter>
            <filter id="neo-drop-active" x="-30%" y="-30%" width="170%" height="170%">
              <feDropShadow dx="5" dy="5" stdDeviation="0" floodColor="#171717" floodOpacity="1" />
            </filter>
          </defs>

          {/* Background grid */}
          <rect
            x={PADDING.left}
            y={PADDING.top}
            width={CHART_WIDTH}
            height={CHART_HEIGHT}
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="3"
          />
          <rect
            x={PADDING.left}
            y={PADDING.top}
            width={CHART_WIDTH}
            height={CHART_HEIGHT}
            fill="url(#dot-grid)"
          />

          {/* --- QUADRANT TINTED ZONES --- */}
          {/* Top-Left: Major Projects (F 1-3, I 4-5) */}
          <rect
            x={PADDING.left}
            y={PADDING.top}
            width={DIVIDER_X - PADDING.left}
            height={DIVIDER_Y - PADDING.top}
            fill="#A5C7FF"
            fillOpacity={highlightQuadrant && highlightQuadrant !== 'MAJOR_PROJECTS' ? 0.08 : 0.22}
          />

          {/* Top-Right: Quick Wins (F 4-5, I 4-5) */}
          <rect
            x={DIVIDER_X}
            y={PADDING.top}
            width={SVG_WIDTH - PADDING.right - DIVIDER_X}
            height={DIVIDER_Y - PADDING.top}
            fill="#B8F04A"
            fillOpacity={highlightQuadrant && highlightQuadrant !== 'QUICK_WINS' ? 0.08 : 0.25}
          />

          {/* Bottom-Left: Tunda / Hindari (F 1-3, I 1-3) */}
          <rect
            x={PADDING.left}
            y={DIVIDER_Y}
            width={DIVIDER_X - PADDING.left}
            height={SVG_HEIGHT - PADDING.bottom - DIVIDER_Y}
            fill="#FF6B6B"
            fillOpacity={highlightQuadrant && highlightQuadrant !== 'TUNDA_HINDARI' ? 0.08 : 0.18}
          />

          {/* Bottom-Right: Fill-Ins (F 4-5, I 1-3) */}
          <rect
            x={DIVIDER_X}
            y={DIVIDER_Y}
            width={SVG_WIDTH - PADDING.right - DIVIDER_X}
            height={SVG_HEIGHT - PADDING.bottom - DIVIDER_Y}
            fill="#FFE36E"
            fillOpacity={highlightQuadrant && highlightQuadrant !== 'FILL_INS' ? 0.08 : 0.22}
          />

          {/* Quadrant Divider Lines (Thick dashed) */}
          <line
            x1={DIVIDER_X}
            y1={PADDING.top}
            x2={DIVIDER_X}
            y2={SVG_HEIGHT - PADDING.bottom}
            stroke="#171717"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <line
            x1={PADDING.left}
            y1={DIVIDER_Y}
            x2={SVG_WIDTH - PADDING.right}
            y2={DIVIDER_Y}
            stroke="#171717"
            strokeWidth="3"
            strokeDasharray="6 4"
          />

          {/* Axis Grid Ticks (1 to 5) */}
          {[1, 2, 3, 4, 5].map((val) => {
            const x = getX(val);
            const y = getY(val);
            return (
              <g key={`ticks-${val}`}>
                <line
                  x1={x}
                  y1={PADDING.top}
                  x2={x}
                  y2={SVG_HEIGHT - PADDING.bottom}
                  stroke="#E2DDD5"
                  strokeWidth="1.5"
                />
                <line
                  x1={PADDING.left}
                  y1={y}
                  x2={SVG_WIDTH - PADDING.right}
                  y2={y}
                  stroke="#E2DDD5"
                  strokeWidth="1.5"
                />
                {/* X Axis Value Label */}
                <text
                  x={x}
                  y={SVG_HEIGHT - PADDING.bottom + 22}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="900"
                  fill="#171717"
                >
                  {val}
                </text>
                {/* Y Axis Value Label */}
                <text
                  x={PADDING.left - 16}
                  y={y + 5}
                  textAnchor="end"
                  fontSize="13"
                  fontWeight="900"
                  fill="#171717"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* --- QUADRANT TEXT BADGES --- */}
          {/* Top-Right: Quick Wins */}
          <g transform={`translate(${SVG_WIDTH - PADDING.right - 12}, ${PADDING.top + 18})`}>
            <rect x="-140" y="0" width="140" height="34" rx="4" fill="#B8F04A" stroke="#171717" strokeWidth="2" filter="url(#neo-drop)" />
            <text x="-70" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#171717">★ QUICK WINS</text>
            <text x="-70" y="28" textAnchor="middle" fontSize="9" fontWeight="700" fill="#171717">Prioritas Utama (4–5 × 4–5)</text>
          </g>

          {/* Top-Left: Major Projects */}
          <g transform={`translate(${PADDING.left + 12}, ${PADDING.top + 18})`}>
            <rect x="0" y="0" width="145" height="34" rx="4" fill="#A5C7FF" stroke="#171717" strokeWidth="2" filter="url(#neo-drop)" />
            <text x="72" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#171717">⚡ MAJOR PROJECTS</text>
            <text x="72" y="28" textAnchor="middle" fontSize="9" fontWeight="700" fill="#171717">Riset & Rencana (1–3 × 4–5)</text>
          </g>

          {/* Bottom-Right: Fill-Ins */}
          <g transform={`translate(${SVG_WIDTH - PADDING.right - 12}, ${SVG_HEIGHT - PADDING.bottom - 46})`}>
            <rect x="-135" y="0" width="135" height="34" rx="4" fill="#FFE36E" stroke="#171717" strokeWidth="2" filter="url(#neo-drop)" />
            <text x="-67" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#171717">☕ FILL-INS</text>
            <text x="-67" y="28" textAnchor="middle" fontSize="9" fontWeight="700" fill="#171717">Pengembangan Celah (4–5 × 1–3)</text>
          </g>

          {/* Bottom-Left: Tunda / Hindari */}
          <g transform={`translate(${PADDING.left + 12}, ${SVG_HEIGHT - PADDING.bottom - 46})`}>
            <rect x="0" y="0" width="145" height="34" rx="4" fill="#FF6B6B" stroke="#171717" strokeWidth="2" filter="url(#neo-drop)" />
            <text x="72" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill="#171717">✕ TUNDA / HINDARI</text>
            <text x="72" y="28" textAnchor="middle" fontSize="9" fontWeight="700" fill="#171717">Prioritas Rendah (1–3 × 1–3)</text>
          </g>

          {/* Sumbu X Label */}
          <text
            x={PADDING.left + CHART_WIDTH / 2}
            y={SVG_HEIGHT - 18}
            textAnchor="middle"
            fontSize="14"
            fontWeight="900"
            letterSpacing="0.08em"
            fill="#171717"
            className="uppercase"
          >
            FEASIBILITY → (1 = Sangat Sulit, 5 = Sangat Mudah)
          </text>

          {/* Sumbu Y Label */}
          <text
            x={-(PADDING.top + CHART_HEIGHT / 2)}
            y="26"
            textAnchor="middle"
            transform="rotate(-90)"
            fontSize="14"
            fontWeight="900"
            letterSpacing="0.08em"
            fill="#171717"
            className="uppercase"
          >
            IMPACT → (1 = Rendah, 5 = Sangat Tinggi)
          </text>

          {/* Threshold marker */}
          <text
            x={DIVIDER_X}
            y={PADDING.top - 10}
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#737373"
          >
            Ambang Batas (3.5)
          </text>

          {/* --- DATA NODES (POINTS 1 to 10+) --- */}
          {plottedNodes.map((node) => {
            const isSelected = selectedIdeaId === node.id;
            const isHovered = hoveredIdea?.id === node.id;
            const isDimmed = highlightQuadrant && highlightQuadrant !== 'ALL' && node.quadrantKey !== highlightQuadrant;

            const radius = isSelected ? 22 : isHovered ? 20 : 16;
            const nodeFill = node.quadrant.color;

            return (
              <g
                key={`node-${node.id}`}
                className="cursor-pointer transition-all duration-150"
                onClick={() => onSelectIdea(node)}
                onMouseEnter={() => setHoveredIdea(node)}
                onMouseLeave={() => setHoveredIdea(null)}
                style={{ opacity: isDimmed ? 0.25 : 1 }}
              >
                {/* Outer focus halo when selected */}
                {isSelected && (
                  <circle
                    cx={node.plotX}
                    cy={node.plotY}
                    r={radius + 8}
                    fill="none"
                    stroke="#171717"
                    strokeWidth="3"
                    strokeDasharray="4 3"
                    className="animate-spin origin-center"
                    style={{ transformOrigin: `${node.plotX}px ${node.plotY}px` }}
                  />
                )}

                {/* Node Main Circle with Neo Brutalism Hard Shadow */}
                <circle
                  cx={node.plotX}
                  cy={node.plotY}
                  r={radius}
                  fill={nodeFill}
                  stroke="#171717"
                  strokeWidth="3"
                  filter={isSelected || isHovered ? 'url(#neo-drop-active)' : 'url(#neo-drop)'}
                />

                {/* Number inside point */}
                <text
                  x={node.plotX}
                  y={node.plotY + 5}
                  textAnchor="middle"
                  fontSize={isSelected ? '14' : '12'}
                  fontWeight="900"
                  fill="#171717"
                  pointerEvents="none"
                >
                  #{node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Active Card preview below chart */}
      {activeIdea ? (
        <div className="mt-4 p-3 sm:p-4 border-2 border-[#171717] bg-white shadow-neo rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-start gap-3">
            <span
              className="w-10 h-10 border-2 border-[#171717] shadow-neo-sm flex items-center justify-center font-black text-lg flex-shrink-0 text-[#171717] rounded"
              style={{ backgroundColor: activeIdea.quadrant.color }}
            >
              #{activeIdea.id}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-sm sm:text-base text-[#171717]">
                  {activeIdea.name}
                </span>
                <span
                  className="px-2 py-0.5 text-[11px] font-black uppercase border border-[#171717] text-[#171717] rounded"
                  style={{ backgroundColor: activeIdea.quadrant.color }}
                >
                  {activeIdea.quadrant.name}
                </span>
              </div>
              <p className="text-xs font-semibold text-neutral-600 mt-0.5">
                Feasibility: <strong className="text-[#171717]">{activeIdea.feasibility}/5 ({activeIdea.feasibilityLevel})</strong> • 
                Impact: <strong className="text-[#171717]">{activeIdea.impact}/5 ({activeIdea.impactLevel})</strong> • 
                Total Skor: <strong className="text-[#171717] text-sm">{activeIdea.totalScore}/10</strong>
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectIdea(activeIdea)}
            className="neo-btn bg-[#B8F04A] text-[#171717] text-xs px-3 py-1.5 self-end sm:self-center flex items-center gap-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Lihat Detail Lengkap</span>
          </button>
        </div>
      ) : (
        <div className="mt-4 p-3 border-2 border-dashed border-[#171717] bg-[#D4E7FE] rounded-md text-center text-xs font-bold text-neutral-600">
          Arahkan kursor atau klik salah satu titik bernomor di dalam matriks untuk memeriksa skor dan klasifikasi ide.
        </div>
      )}
    </div>
  );
}
