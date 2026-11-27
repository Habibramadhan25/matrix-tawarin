import { enrichIdea } from './calculations.js';

/**
 * Exports ideas to CSV format compatible with Microsoft Excel and Google Sheets
 * Uses UTF-8 BOM to prevent character encoding issues in Excel
 */
export function exportIdeasToCSV(ideas, filename = 'idea-matrix-export.csv') {
  if (!ideas || ideas.length === 0) {
    alert('Tidak ada data ide untuk diekspor.');
    return;
  }

  // Headers required: Nomor, Nama Ide, Feasibility, Impact, Total Skor, Kuadran
  const headers = ['Nomor', 'Nama Ide', 'Feasibility', 'Impact', 'Total Skor', 'Kuadran'];

  // Enrich ideas to make sure all calculations are accurate
  const enrichedIdeas = ideas.map((idea) => enrichIdea(idea));

  const rows = enrichedIdeas.map((idea) => {
    // Escape quotes in strings according to CSV RFC 4180
    const escapedName = `"${idea.name.replace(/"/g, '""')}"`;
    const quadrantName = `"${idea.quadrant.name}"`;

    return [
      idea.id,
      escapedName,
      idea.feasibility,
      idea.impact,
      idea.totalScore,
      quadrantName,
    ].join(',');
  });

  // UTF-8 BOM (\uFEFF) ensures Excel opens Indonesian/special characters properly
  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
