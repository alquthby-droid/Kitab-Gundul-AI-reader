import React from 'react';
import { 
  BookOpen, 
  Sparkles, 
  HelpCircle, 
  GraduationCap, 
  PlusCircle, 
  Volume2, 
  VolumeX, 
  BookMarked,
  Sun,
  Moon,
  Type,
  Maximize2
} from 'lucide-react';
import { ReadingMode, ThemeMode, ArabicFont } from '../types';

interface HeaderProps {
  readingMode: ReadingMode;
  setReadingMode: (mode: ReadingMode) => void;
  themeMode: ThemeMode;
  setThemeMode: (theme: ThemeMode) => void;
  arabicFont: ArabicFont;
  setArabicFont: (font: ArabicFont) => void;
  fontSize: number;
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
  onOpenCustomModal: () => void;
  onOpenEncyclopedia: () => void;
  onOpenQuiz: () => void;
  onOpenAiTanya: () => void;
  onToggleSidebar: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  readingMode,
  setReadingMode,
  themeMode,
  setThemeMode,
  arabicFont,
  setArabicFont,
  fontSize,
  setFontSize,
  onOpenCustomModal,
  onOpenEncyclopedia,
  onOpenQuiz,
  onOpenAiTanya,
  onToggleSidebar,
  isAudioPlaying,
  onToggleAudio,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#c5a059] bg-[#1a3a34] text-white shadow-lg backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 sm:px-6 sm:py-2.5">
        {/* Left: Brand & Sidebar toggle */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onToggleSidebar}
            id="sidebar-toggle-btn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffffff20] bg-[#112a25] text-[#c5a059] shadow-xs transition hover:bg-[#c5a059] hover:text-[#1a3a34]"
            title="Daftar Kitab"
            aria-label="Daftar Kitab"
          >
            <BookMarked className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c5a059] text-[#1a3a34] font-bold text-lg shadow-sm">
              <span className="font-arabic font-black leading-none">ع</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
                  Al-Fatih <span className="text-[#c5a059]">Kitabi</span>
                </span>
                <span className="hidden rounded-full bg-[#112a25] border border-[#ffffff20] px-2.5 py-0.5 text-[10px] font-bold text-[#c5a059] md:inline-block">
                  4 Ilmu Alat
                </span>
              </div>
              <p className="hidden text-[10px] text-[#a0947d] lg:block tracking-wide">
                Nahwu • Shorof • Mantiq • Balaghah
              </p>
            </div>
          </div>
        </div>

        {/* Center: Reading Mode Selector Tabs in Dark Teal Pill Container */}
        <div className="flex items-center rounded-full border border-[#ffffff20] bg-[#112a25] p-1 text-xs shadow-inner">
          <button
            onClick={() => setReadingMode('gundul')}
            id="mode-gundul-btn"
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              readingMode === 'gundul'
                ? 'bg-[#c5a059] text-[#1a3a34] shadow-xs'
                : 'text-stone-300 hover:text-[#c5a059]'
            }`}
            title="Teks Arab asli tanpa harakat (Kitab Gundul murni)"
          >
            Gundul
          </button>
          <button
            onClick={() => setReadingMode('harakat')}
            id="mode-harakat-btn"
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              readingMode === 'harakat'
                ? 'bg-[#c5a059] text-[#1a3a34] shadow-xs'
                : 'text-stone-300 hover:text-[#c5a059]'
            }`}
            title="Teks Arab dengan harakat & syakl lengkap"
          >
            Berharakat
          </button>
          <button
            onClick={() => setReadingMode('gandul')}
            id="mode-gandul-btn"
            className={`hidden rounded-full px-3 py-1 text-xs font-semibold transition sm:block ${
              readingMode === 'gandul'
                ? 'bg-[#c5a059] text-[#1a3a34] shadow-xs'
                : 'text-stone-300 hover:text-[#c5a059]'
            }`}
            title="Makna Gandul tradisi pesantren (utawi [مـ], iku [خـ], sopo [فـ], ing [مـ])"
          >
            Makna Gandul
          </button>
          <button
            onClick={() => setReadingMode('interlinear')}
            id="mode-interlinear-btn"
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              readingMode === 'interlinear'
                ? 'bg-[#c5a059] text-[#1a3a34] shadow-xs'
                : 'text-stone-300 hover:text-[#c5a059]'
            }`}
            title="Terjemah perkata langsung di bawah tiap lafadz"
          >
            Per Kata
          </button>
        </div>

        {/* Right: Tools, Theme, AI, Quiz */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Audio Pronunciation Button */}
          <button
            onClick={onToggleAudio}
            id="audio-read-btn"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition sm:h-9 sm:w-9 ${
              isAudioPlaying
                ? 'border-[#c5a059] bg-[#c5a059] text-[#1a3a34] animate-pulse font-bold'
                : 'border-[#ffffff20] bg-[#112a25] text-stone-200 hover:border-[#c5a059] hover:text-[#c5a059]'
            }`}
            title={isAudioPlaying ? 'Hentikan Audio' : 'Dengarkan Pelafalan Arab'}
            aria-label="Audio Reader"
          >
            {isAudioPlaying ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {/* Font Controls Dropdown / Buttons */}
          <div className="hidden items-center gap-0.5 rounded-lg border border-[#ffffff20] bg-[#112a25] p-0.5 md:flex">
            <button
              onClick={() => setFontSize((prev) => Math.max(20, prev - 2))}
              className="px-2 py-1 text-xs font-bold text-stone-300 hover:bg-[#1a3a34] hover:text-[#c5a059] rounded"
              title="Perkecil Huruf Arab"
            >
              A-
            </button>
            <span className="text-[11px] font-semibold text-[#a0947d] px-1">{fontSize}px</span>
            <button
              onClick={() => setFontSize((prev) => Math.min(48, prev + 2))}
              className="px-2 py-1 text-xs font-bold text-stone-300 hover:bg-[#1a3a34] hover:text-[#c5a059] rounded"
              title="Perbesar Huruf Arab"
            >
              A+
            </button>
          </div>

          {/* Theme Mode Toggle */}
          <button
            onClick={() => setThemeMode(themeMode === 'night' ? 'kuning' : 'night')}
            id="theme-toggle-btn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#ffffff20] bg-[#112a25] text-stone-200 hover:border-[#c5a059] hover:text-[#c5a059] sm:h-9 sm:w-9"
            title={themeMode === 'night' ? 'Mode Kertas Parchment' : 'Mode Malam'}
            aria-label="Toggle Theme"
          >
            {themeMode === 'night' ? <Sun className="h-4 w-4 text-[#c5a059]" /> : <Moon className="h-4 w-4 text-[#c5a059]" />}
          </button>

          {/* Ensiklopedi Kaidah */}
          <button
            onClick={onOpenEncyclopedia}
            id="encyclopedia-btn"
            className="hidden items-center gap-1.5 rounded-lg border border-[#ffffff20] bg-[#112a25] px-2.5 py-1.5 text-xs font-medium text-stone-200 transition hover:border-[#c5a059] hover:text-[#c5a059] sm:flex"
            title="Kamus & Rumus Kaidah 4 Ilmu"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#c5a059]" />
            <span>Kaidah</span>
          </button>

          {/* Kuis Santri */}
          <button
            onClick={onOpenQuiz}
            id="quiz-btn"
            className="flex items-center gap-1.5 rounded-lg border border-[#ffffff20] bg-[#112a25] px-2.5 py-1.5 text-xs font-medium text-stone-200 transition hover:border-[#c5a059] hover:text-[#c5a059]"
            title="Latihan & Kuis Kaidah I'rab, Wazan, Mantiq"
          >
            <GraduationCap className="h-3.5 w-3.5 text-[#c5a059]" />
            <span className="hidden sm:inline">Kuis</span>
          </button>

          {/* Bedah Teks Sendiri (Custom Kitab Input) */}
          <button
            onClick={onOpenCustomModal}
            id="custom-text-btn"
            className="flex items-center gap-1.5 rounded-lg border border-[#c5a059] bg-[#112a25] px-2.5 py-1.5 text-xs font-bold text-[#c5a059] shadow-xs transition hover:bg-[#c5a059] hover:text-[#1a3a34] active:scale-95 sm:px-3"
            title="Masukkan teks Arab gundul sendiri untuk dibedah AI"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Input Teks</span>
          </button>

          {/* Tanya Ustadz AI (Gold Accent Button) */}
          <button
            onClick={onOpenAiTanya}
            id="ask-ai-btn"
            className="flex items-center gap-1.5 rounded-lg bg-[#c5a059] hover:bg-[#b08e4a] px-3 py-1.5 text-xs font-bold text-[#1a3a34] uppercase tracking-wider shadow-sm transition-colors active:scale-95"
            title="Tanya Ustadz AI seputar kaidah teks ini"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#1a3a34]" />
            <span className="hidden sm:inline">Tanya AI</span>
          </button>
        </div>
      </div>
    </header>
  );
};
