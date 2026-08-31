import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  X, 
  Layers, 
  Compass, 
  Scale, 
  Feather,
  ChevronRight,
  BookMarked
} from 'lucide-react';
import { KAIDAH_ENCYCLOPEDIA } from '../data/kaidahEncyclopedia';
import { KaidahEncyclopediaItem } from '../types';

interface KaidahDictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KaidahDictionaryModal: React.FC<KaidahDictionaryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | 'Nahwu' | 'Shorof' | 'Mantiq' | 'Balaghah'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<KaidahEncyclopediaItem>(KAIDAH_ENCYCLOPEDIA[0]);

  if (!isOpen) return null;

  const filteredItems = KAIDAH_ENCYCLOPEDIA.filter((item) => {
    const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.arabicTerm.includes(searchQuery) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Nahwu':
        return 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300';
      case 'Shorof':
        return 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300';
      case 'Mantiq':
        return 'bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-300';
      case 'Balaghah':
        return 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-300';
      default:
        return 'bg-stone-100 text-stone-900';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Dialog */}
      <div className="relative z-50 flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#e8e2d6] bg-[#fdfbf7] shadow-2xl transition-all dark:border-stone-800 dark:bg-stone-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#c5a059] bg-[#1a3a34] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c5a059] text-[#1a3a34]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Ensiklopedi Kaidah 4 Ilmu (قَوَاعِدُ اللُّغَةِ وَالْمَنْطِقِ)
              </h3>
              <p className="text-xs text-stone-300">
                Kompilasi Rumus, Kaidah Pokok, dan Matan Turats
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 2 Columns: List on left, Detail on right */}
        <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
          {/* Left Column: Search & List */}
          <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-[#e8e2d6] bg-[#f8f5f0] flex flex-col dark:border-stone-800 dark:bg-stone-900/60">
            {/* Search */}
            <div className="p-3 border-b border-[#e8e2d6] dark:border-stone-800">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#a0947d]" />
                <input
                  type="text"
                  placeholder="Cari kaidah, wazan, dalalah..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-[#e8e2d6] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1a3a34] placeholder-[#a0947d] focus:border-[#c5a059] focus:outline-hidden dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                />
              </div>

              {/* Category Pills */}
              <div className="mt-2 flex flex-wrap gap-1">
                {(['Semua', 'Nahwu', 'Shorof', 'Mantiq', 'Balaghah'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition ${
                      selectedCategory === cat
                        ? 'bg-[#1a3a34] text-[#c5a059] shadow-2xs'
                        : 'bg-white text-[#1a3a34] border border-[#e8e2d6] hover:bg-[#f5f0e8] dark:bg-stone-800 dark:text-stone-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
              {filteredItems.map((item) => {
                const isActive = activeItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveItem(item)}
                    className={`w-full rounded-xl p-2.5 text-left transition border ${
                      isActive
                        ? 'border-[#c5a059] bg-[#f5f0e8] shadow-2xs dark:border-amber-500 dark:bg-amber-950/40'
                        : 'border-transparent hover:bg-white/60 dark:hover:bg-stone-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${getCategoryBadgeClass(item.category)}`}>
                        {item.category}
                      </span>
                      <span className="font-arabic text-sm font-bold text-[#1a3a34] dark:text-amber-100" dir="rtl">
                        {item.arabicTerm}
                      </span>
                    </div>
                    <h4 className="mt-1 text-xs font-bold text-[#1a3a34] dark:text-stone-200 line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-[#5d6d7e] dark:text-stone-400 line-clamp-1">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed View */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 bg-[#fdfbf7] dark:bg-stone-900">
            {activeItem ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e8e2d6] pb-3 dark:border-stone-800">
                  <div>
                    <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${getCategoryBadgeClass(activeItem.category)}`}>
                      {activeItem.category}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#1a3a34] dark:text-stone-100">
                      {activeItem.title}
                    </h3>
                  </div>
                  <h2 className="font-arabic mt-2 sm:mt-0 text-2xl font-bold text-[#1a3a34] dark:text-amber-200" dir="rtl">
                    {activeItem.arabicTerm}
                  </h2>
                </div>

                {/* Summary */}
                <div className="rounded-xl border border-[#e8e2d6] bg-white p-3.5 text-xs font-medium text-[#1a3a34] shadow-2xs dark:border-stone-700 dark:bg-stone-800/60 dark:text-amber-200">
                  {activeItem.summary}
                </div>

                {/* Explanation */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#a0947d] dark:text-stone-400">
                    Penjelasan Ilmiah:
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2c3e50] dark:text-stone-200">
                    {activeItem.explanation}
                  </p>
                </div>

                {/* Rules List */}
                <div className="rounded-xl border border-[#e8e2d6] bg-[#f8f5f0] p-4 dark:border-stone-800 dark:bg-stone-800/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1a3a34] dark:text-stone-300">
                    Daftar Kaidah Pokok:
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {activeItem.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#2c3e50] dark:text-stone-300">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1a3a34] text-[10px] font-bold text-[#c5a059] shadow-2xs dark:bg-stone-700 dark:text-amber-300">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Examples */}
                {activeItem.examples && activeItem.examples.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#a0947d] dark:text-stone-400 mb-2">
                      Contoh Penerapan & I'rab:
                    </h4>
                    <div className="space-y-3">
                      {activeItem.examples.map((ex, idx) => (
                        <div key={idx} className="rounded-xl border border-[#e8e2d6] bg-white p-4 shadow-2xs dark:border-stone-700 dark:bg-stone-800">
                          <p className="font-arabic text-xl font-bold text-[#1a3a34] dark:text-amber-100 text-right" dir="rtl">
                            {ex.arabic}
                          </p>
                          <p className="mt-1.5 text-xs text-[#1a3a34] font-semibold dark:text-amber-300">
                            <strong>Harakat & Tarkib:</strong> {ex.harakat}
                          </p>
                          <p className="mt-1 text-xs text-[#2c3e50] dark:text-stone-300">
                            <strong>Arti:</strong> "{ex.meaning}"
                          </p>
                          <p className="mt-1 text-xs text-[#5d6d7e] dark:text-stone-400">
                            <strong>Analisis:</strong> {ex.analysis}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-[#a0947d]">
                Pilih kaidah pada daftar di samping untuk melihat rincian.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
