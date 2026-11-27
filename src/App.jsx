import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar.jsx';
import DashboardStats from './components/DashboardStats.jsx';
import MatrixChart from './components/MatrixChart.jsx';
import IdeaDetail from './components/IdeaDetail.jsx';
import IdeaTable from './components/IdeaTable.jsx';
import IdeaForm from './components/IdeaForm.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import Modal from './components/Modal.jsx';
import Toast from './components/Toast.jsx';

import { INITIAL_IDEAS, QUADRANTS } from './data/initialIdeas.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { calculateStats, enrichIdea } from './utils/calculations.js';
import { exportIdeasToCSV } from './utils/exportCSV.js';
import { AlertTriangle } from 'lucide-react';

export default function App() {
  // LocalStorage state for ideas
  const [ideas, setIdeas] = useLocalStorage('idea_matrix_items_v1', INITIAL_IDEAS);

  // Active section for navigation
  const [activeSection, setActiveSection] = useState('dashboard');

  // Active filter for quadrants: 'ALL' | 'QUICK_WINS' | 'MAJOR_PROJECTS' | 'FILL_INS' | 'TUNDA_HINDARI'
  const [activeQuadrantFilter, setActiveQuadrantFilter] = useState('ALL');

  // Currently selected idea (for matrix focus and detail view)
  const [selectedIdeaId, setSelectedIdeaId] = useState(1);

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [deletingIdea, setDeletingIdea] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Enriched ideas and dashboard stats
  const enrichedIdeas = useMemo(() => {
    return ideas.map((i) => enrichIdea(i));
  }, [ideas]);

  const stats = useMemo(() => {
    return calculateStats(ideas);
  }, [ideas]);

  const selectedIdea = useMemo(() => {
    return enrichedIdeas.find((i) => i.id === selectedIdeaId) || enrichedIdeas[0] || null;
  }, [enrichedIdeas, selectedIdeaId]);

  // CRUD Handlers
  const handleSaveIdea = (ideaData) => {
    if (editingIdea) {
      // Update existing
      setIdeas((prev) =>
        prev.map((item) => (item.id === ideaData.id ? { ...item, ...ideaData } : item))
      );
      showToast('success', 'Ide Diperbarui', `Ide "${ideaData.name}" berhasil diperbarui.`);
    } else {
      // Add new
      setIdeas((prev) => [...prev, ideaData]);
      setSelectedIdeaId(ideaData.id);
      showToast('success', 'Ide Ditambahkan', `Ide baru "${ideaData.name}" berhasil ditambahkan.`);
    }
    setEditingIdea(null);
  };

  const handleOpenAddModal = () => {
    setEditingIdea(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (idea) => {
    setEditingIdea(idea);
    setIsFormOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deletingIdea) return;
    setIdeas((prev) => prev.filter((item) => item.id !== deletingIdea.id));
    if (selectedIdeaId === deletingIdea.id) {
      setSelectedIdeaId(null);
    }
    showToast('error', 'Ide Dihapus', `Ide "${deletingIdea.name}" telah dihapus.`);
    setDeletingIdea(null);
  };

  const handleResetData = () => {
    setIdeas(INITIAL_IDEAS);
    setSelectedIdeaId(1);
    setActiveQuadrantFilter('ALL');
    setIsResetConfirmOpen(false);
    showToast('info', 'Data Direset', 'Seluruh data telah dikembalikan ke 10 ide asli default.');
  };

  const handleExportCSV = () => {
    exportIdeasToCSV(ideas, `idea-matrix-priorities-${new Date().toISOString().slice(0, 10)}.csv`);
    showToast('success', 'Export Berhasil', 'File CSV berhasil diunduh ke komputer Anda.');
  };

  return (
    <div className="min-h-screen bg-[#D4E7FE] text-[#171717] flex flex-col font-sans">
      {/* Neo-Brutalist Navbar */}
      <Navbar
        onExportCSV={handleExportCSV}
        onResetData={() => setIsResetConfirmOpen(true)}
        onOpenAddModal={handleOpenAddModal}
        onOpenSettings={() => setIsSettingsOpen(true)}
        totalIdeas={ideas.length}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Banner / Intro Note */}
        <div className="mb-6 p-4 bg-[#FFE36E] border-[3px] border-[#171717] rounded-lg shadow-neo flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 bg-white border-2 border-[#171717] rounded shadow-neo-sm flex items-center justify-center font-black flex-shrink-0 text-lg">
              ⚡
            </span>
            <div>
              <h1 className="text-sm sm:text-base font-black uppercase tracking-tight text-[#171717]">
                Sistem Matriks Prioritas Ideation — Feasibility × Impact
              </h1>
              <p className="text-xs font-semibold text-neutral-800">
                Skala 1–5 (4–5: Tinggi, 1–3: Rendah). Data tersimpan otomatis di LocalStorage.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenAddModal}
              className="neo-btn bg-[#B8F04A] text-[#171717] text-xs px-3 py-1.5 whitespace-nowrap"
            >
              + Ide Baru
            </button>
            <button
              onClick={handleExportCSV}
              className="neo-btn bg-white text-[#171717] text-xs px-3 py-1.5 whitespace-nowrap"
            >
              Unduh CSV
            </button>
          </div>
        </div>

        {/* 1. Dashboard Statistics Cards */}
        <DashboardStats
          stats={stats}
          activeFilter={activeQuadrantFilter}
          onSelectQuadrant={(qKey) => setActiveQuadrantFilter(qKey)}
        />

        {/* 2. Interactive Matrix & Selected Idea Detail (Two Columns on Desktop) */}
        <section id="matrix" className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-start">
          {/* Matrix Visualizer (7 cols on lg) */}
          <div className="lg:col-span-7 xl:col-span-8">
            <MatrixChart
              ideas={ideas}
              selectedIdeaId={selectedIdeaId}
              onSelectIdea={(idea) => setSelectedIdeaId(idea.id)}
              highlightQuadrant={activeQuadrantFilter}
              onFilterQuadrant={(qKey) => setActiveQuadrantFilter(qKey)}
            />
          </div>

          {/* Idea Detail Panel (5 cols on lg) */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <IdeaDetail
              idea={selectedIdea}
              onClose={() => setSelectedIdeaId(null)}
              onEdit={(idea) => handleOpenEditModal(idea)}
              onDelete={(idea) => setDeletingIdea(idea)}
            />
          </div>
        </section>

        {/* 3. Ranking Table with Search, Filter, Sort, and CRUD Actions */}
        <IdeaTable
          ideas={ideas}
          selectedIdeaId={selectedIdeaId}
          onSelectIdea={(idea) => setSelectedIdeaId(idea.id)}
          onEditIdea={(idea) => handleOpenEditModal(idea)}
          onDeleteIdea={(idea) => setDeletingIdea(idea)}
          onOpenAddModal={handleOpenAddModal}
          activeQuadrantFilter={activeQuadrantFilter}
          setActiveQuadrantFilter={setActiveQuadrantFilter}
        />

      </main>

      {/* Neo-Brutalist Footer */}
      <footer className="border-t-[3px] border-[#171717] bg-[#E8F2FE] py-8 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#B8F04A] border-2 border-[#171717] rounded shadow-neo-sm flex items-center justify-center font-black text-sm text-[#171717]">
              IM
            </div>
            <div className="text-left">
              <span className="font-black text-sm uppercase tracking-tight block text-[#171717]">
                IDEA MATRIX
              </span>
              <span className="text-[11px] font-semibold text-neutral-600 block">
                Feasibility × Impact Prioritization Framework
              </span>
            </div>
          </div>

          <div className="text-xs font-bold text-neutral-600">
            Didesain dengan <span className="font-black text-[#171717]">Neo-Brutalism UI</span> • 100% Client-side LocalStorage
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsResetConfirmOpen(true)}
              className="text-xs font-black underline hover:text-red-600 cursor-pointer text-[#171717]"
            >
              Reset Data Awal
            </button>
            <span className="text-neutral-400">•</span>
            <button
              onClick={handleExportCSV}
              className="text-xs font-black underline hover:text-blue-600 cursor-pointer text-[#171717]"
            >
              Export CSV
            </button>
          </div>
        </div>
      </footer>

      {/* Add / Edit Idea Modal */}
      <IdeaForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingIdea(null);
        }}
        onSave={handleSaveIdea}
        initialData={editingIdea}
        existingIdeas={ideas}
      />

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        title="Konfirmasi Reset Data"
      >
        <div className="space-y-4">
          <div className="p-3 bg-[#FFE36E] border-2 border-[#171717] rounded text-xs font-bold text-[#171717] flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>
              Tindakan ini akan mengembalikan data ke <strong>10 ide awal default</strong>. Semua ide tambahan dan pengeditan skor kustom akan digantikan.
            </span>
          </div>
          <p className="text-sm font-semibold text-neutral-700">
            Apakah Anda yakin ingin mengatur ulang data?
          </p>
          <div className="flex items-center justify-end gap-2 pt-2 border-t-2 border-[#171717]">
            <button
              onClick={() => setIsResetConfirmOpen(false)}
              className="neo-btn bg-white text-xs px-4 py-2 text-[#171717]"
            >
              Batal
            </button>
            <button
              onClick={handleResetData}
              className="neo-btn bg-[#FF6B6B] text-white text-xs px-4 py-2"
            >
              Ya, Reset ke Data Awal
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Idea Confirmation Modal */}
      <Modal
        isOpen={!!deletingIdea}
        onClose={() => setDeletingIdea(null)}
        title="Hapus Ide"
      >
        {deletingIdea && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-neutral-800">
              Apakah Anda yakin ingin menghapus ide berikut?
            </p>
            <div className="p-3 border-2 border-[#171717] bg-[#E8F2FE] rounded">
              <span className="text-xs font-black uppercase text-neutral-500 block">
                ID #{deletingIdea.id} • Kuadran {enrichIdea(deletingIdea).quadrant.name}
              </span>
              <span className="text-sm font-black text-[#171717] block mt-1">
                {deletingIdea.name}
              </span>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2 border-t-2 border-[#171717]">
              <button
                onClick={() => setDeletingIdea(null)}
                className="neo-btn bg-white text-xs px-4 py-2 text-[#171717]"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                className="neo-btn bg-[#FF6B6B] text-white text-xs px-4 py-2"
              >
                Hapus Sekarang
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        totalIdeas={ideas.length}
        onResetData={() => {
          setIsSettingsOpen(false);
          setIsResetConfirmOpen(true);
        }}
        onExportCSV={handleExportCSV}
      />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
