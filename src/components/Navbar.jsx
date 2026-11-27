import React, { useState } from 'react';
import { 
  Download, 
  RotateCcw, 
  PlusCircle, 
  Menu, 
  X, 
  Layers, 
  BarChart3, 
  Grid3X3, 
  Settings
} from 'lucide-react';

export default function Navbar({ 
  onExportCSV, 
  onResetData, 
  onOpenAddModal, 
  onOpenSettings,
  totalIdeas,
  activeSection,
  setActiveSection
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, href: '#dashboard' },
    { id: 'matrix', label: 'Matriks', icon: Grid3X3, href: '#matrix' },
    { id: 'ideas', label: 'Data Ide', icon: Layers, href: '#ideas' },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings, onClick: onOpenSettings },
  ];

  const handleNavClick = (item) => {
    if (item.onClick) {
      item.onClick();
    } else {
      setActiveSection(item.id);
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#D4E7FE] border-b-[3px] border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & App Title */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#B8F04A] border-[3px] border-[#171717] shadow-neo-sm flex items-center justify-center font-black text-2xl tracking-tighter text-[#171717]">
              IM
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl sm:text-2xl tracking-tight uppercase text-[#171717]">
                  IDEA MATRIX
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-black uppercase bg-[#FFE36E] border-2 border-[#171717] shadow-[1px_1px_0px_#171717] text-[#171717]">
                  F × I v1.0
                </span>
              </div>
              <p className="text-xs font-semibold text-neutral-600 hidden xs:block">
                Ideation & Project Priority Dashboard
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-bold border-2 transition-all ${
                    isActive
                      ? 'bg-[#171717] text-white border-[#171717] shadow-neo-sm'
                      : 'bg-white text-[#171717] border-transparent hover:border-[#171717] hover:bg-[#FFE36E]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={onOpenAddModal}
              className="neo-btn bg-[#B8F04A] text-[#171717] px-3.5 py-2 text-sm flex items-center gap-1.5"
              title="Tambah ide baru"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Tambah Ide</span>
            </button>

            <button
              onClick={onExportCSV}
              className="neo-btn bg-[#A5C7FF] text-[#171717] px-3 py-2 text-sm flex items-center gap-1.5"
              title="Unduh seluruh data sebagai CSV"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={onResetData}
              className="neo-btn bg-white text-[#171717] px-3 py-2 text-sm flex items-center gap-1.5 hover:bg-[#FF6B6B] hover:text-white"
              title="Kembalikan data ke 10 ide awal"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Data</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenAddModal}
              className="neo-btn bg-[#B8F04A] p-2 text-[#171717]"
              title="Tambah Ide"
            >
              <PlusCircle className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="neo-btn bg-white p-2 text-[#171717]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-[3px] border-[#171717] bg-[#D4E7FE] p-4 shadow-neo-lg">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center gap-2 px-4 py-3 text-left font-bold border-2 ${
                    isActive
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-white text-[#171717] border-[#171717]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-3 border-t-2 border-[#171717] grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onExportCSV();
                  setMobileMenuOpen(false);
                }}
                className="neo-btn bg-[#A5C7FF] text-[#171717] py-2.5 text-xs flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>

              <button
                onClick={() => {
                  onResetData();
                  setMobileMenuOpen(false);
                }}
                className="neo-btn bg-white hover:bg-[#FF6B6B] hover:text-white py-2.5 text-xs flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Data</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
