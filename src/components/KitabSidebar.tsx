import React, { useState } from 'react';
import { 
  Search, 
  BookMarked, 
  Sparkles, 
  X, 
  Layers, 
  Compass, 
  Feather, 
  Scale, 
  HeartHandshake, 
  Scroll,
  Plus
} from 'lucide-react';
import { KitabChapter, KitabCategory } from '../types';

interface KitabSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  chapters: KitabChapter[];
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  onOpenCustomModal: () => void;
}

export const KitabSidebar: React.FC<KitabSidebarProps> = ({
  isOpen,
  onClose,
  chapters,
  activeChapterId,
  onSelectChapter,
  onOpenCustomModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<KitabCategory | 'Semua'>('Semua');

  const categories: (KitabCategory | 'Semua')[] = [
    'Semua',
    'Nahwu',
    'Shorof',
    'Mantiq',
    'Balaghah',
    'Fiqih',
    'Hadits',
    'Kustom',
  ];

  const filteredChapters = chapters.filter((ch) => {
    const matchesCategory = selectedCategory === 'Semua' || ch.category === selectedCategory;
    const matchesSearch =
      ch.titleLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.titleArabic.includes(searchQuery) ||
      ch.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: KitabCategory) => {
    switch (category) {
      case 'Nahwu':
        return <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />;
      case 'Shorof':
        return <Compass className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'Mantiq':
        return <Scale className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />;
      case 'Balaghah':
        return <Feather className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />;
      case 'Fiqih':
        return <Scroll className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />;
      case 'Hadits':
        return <HeartHandshake className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />;
      default:
        return <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />;
    }
  };

  const getCategoryBadgeClass = (category: KitabCategory) => {
    switch (category) {
      case 'Nahwu':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
      case 'Shorof':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
      case 'Mantiq':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300';
      case 'Balaghah':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
      case 'Fiqih':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
      case 'Hadits':
        return 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300';
      default:
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Sidebar Panel */}
      <aside className="relative z-50 flex h-full w-full max-w-sm flex-col border-r border-[#e8e2d6] bg-[#fcfaf7] p-4 shadow-2xl backdrop-blur-md dark:border-stone-800 dark:bg-stone-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e8e2d6] pb-3 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-[#c5a059]" />
            <h2 className="text-base font-bold text-[#1a3a34] dark:text-amber-100">
              Perpustakaan Kitab & Matan
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[#5d6d7e] hover:bg-[#e8e2d6] hover:text-[#1a3a34] dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200"
            aria-label="Tutup Sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search input */}
        <div className="relative mt-3">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#a0947d]" />
          <input
            type="text"
            placeholder="Cari judul kitab, bab, pengarang..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-[#e8e2d6] bg-[#f5f0e8] py-2 pl-9 pr-3 text-xs text-[#1a3a34] placeholder-[#a0947d] focus:border-[#c5a059] focus:bg-white focus:outline-hidden dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          />
        </div>

        {/* Category filter pills */}
        <div className="mt-3 flex flex-wrap gap-1 border-b border-[#e8e2d6] pb-3 dark:border-stone-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#1a3a34] text-[#c5a059] shadow-xs'
                  : 'bg-[#f5f0e8] border border-[#e8e2d6] text-[#5d6d7e] hover:bg-[#e8e2d6] dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Add Custom Kitab Button */}
        <div className="mt-3">
          <button
            onClick={() => {
              onClose();
              onOpenCustomModal();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#c5a059] bg-[#f5f0e8] py-2 text-xs font-bold text-[#1a3a34] transition hover:bg-[#c5a059]/20 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-200"
          >
            <Plus className="h-4 w-4 text-[#c5a059]" />
            <span>Bedah Teks Arab / Kitab Sendiri (AI)</span>
          </button>
        </div>

        {/* Kitab list */}
        <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
          {filteredChapters.length === 0 ? (
            <div className="py-8 text-center text-xs text-[#a0947d]">
              Tidak ada kitab yang cocok dengan pencarian.
            </div>
          ) : (
            filteredChapters.map((ch) => {
              const isActive = ch.id === activeChapterId;
              return (
                <button
                  key={ch.id}
                  onClick={() => {
                    onSelectChapter(ch.id);
                    onClose();
                  }}
                  className={`w-full rounded-xl p-3 text-left transition border ${
                    isActive
                      ? 'border-[#c5a059] bg-[#f8f5f0] border-l-4 shadow-sm dark:border-amber-500 dark:bg-amber-950/40'
                      : 'border-[#e8e2d6] bg-white hover:border-[#c5a059] hover:bg-[#f8f5f0] dark:border-stone-800 dark:bg-stone-800/60 dark:hover:bg-stone-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ${getCategoryBadgeClass(
                        ch.category
                      )}`}
                    >
                      {getCategoryIcon(ch.category)}
                      {ch.category}
                    </span>
                    <span className="text-[10px] text-[#a0947d]">
                      {ch.sentences.length} Kalimat
                    </span>
                  </div>

                  <h3 className="font-arabic mt-1.5 text-right text-base font-bold text-[#1a3a34] dark:text-amber-100">
                    {ch.titleArabic}
                  </h3>
                  <h4 className="text-xs font-semibold text-[#2c3e50] dark:text-stone-200">
                    {ch.titleLatin}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-[11px] text-[#5d6d7e] dark:text-stone-400">
                    {ch.description}
                  </p>
                  <p className="mt-1 text-[10px] italic text-[#a0947d] dark:text-amber-400">
                    Karya: {ch.author}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
