import React from 'react';
import { 
  Volume2, 
  Sparkles, 
  Layers, 
  Info, 
  HelpCircle, 
  BookMarked,
  CheckCircle,
  Eye,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { KitabChapter, SentenceAnalysis, WordAnalysis, ReadingMode, ThemeMode, ArabicFont } from '../types';
import { playArabicSpeech } from '../utils/audioHelper';

interface KitabReaderProps {
  chapter: KitabChapter;
  selectedSentenceId: string;
  onSelectSentence: (sentence: SentenceAnalysis) => void;
  onSelectWord: (word: WordAnalysis) => void;
  readingMode: ReadingMode;
  themeMode: ThemeMode;
  arabicFont: ArabicFont;
  fontSize: number;
  onOpenAiTanya: () => void;
}

export const KitabReader: React.FC<KitabReaderProps> = ({
  chapter,
  selectedSentenceId,
  onSelectSentence,
  onSelectWord,
  readingMode,
  themeMode,
  arabicFont,
  fontSize,
  onOpenAiTanya,
}) => {
  const getArabicFontClass = (font: ArabicFont) => {
    switch (font) {
      case 'Amiri':
        return 'font-arabic';
      case 'Scheherazade New':
        return 'font-scheherazade';
      case 'Amiri Quran':
        return 'font-amiri-quran';
      default:
        return 'font-arabic';
    }
  };

  const getThemeClass = (theme: ThemeMode) => {
    switch (theme) {
      case 'kuning':
        return 'kitab-kuning-paper text-[#1a3a34] border-[#e8e2d6] shadow-xl';
      case 'cream':
        return 'kitab-cream-paper text-[#1a3a34] border-[#e8e2d6] shadow-xl';
      case 'night':
        return 'kitab-dark-paper text-stone-100 border-stone-800 shadow-black/40';
      case 'white':
        return 'bg-white text-[#1a3a34] border-[#e8e2d6] shadow-lg';
      default:
        return 'kitab-kuning-paper text-[#1a3a34] border-[#e8e2d6] shadow-xl';
    }
  };

  const currentSentenceIndex = chapter.sentences.findIndex((s) => s.id === selectedSentenceId);

  const handlePrevSentence = () => {
    if (currentSentenceIndex > 0) {
      onSelectSentence(chapter.sentences[currentSentenceIndex - 1]);
    }
  };

  const handleNextSentence = () => {
    if (currentSentenceIndex < chapter.sentences.length - 1) {
      onSelectSentence(chapter.sentences[currentSentenceIndex + 1]);
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Kitab Card Title & Metadata */}
      <div className="rounded-2xl border border-[#e8e2d6] bg-white p-4 sm:p-6 shadow-md transition-colors dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#1a3a34] px-2.5 py-0.5 text-[11px] font-bold text-[#c5a059] shadow-2xs">
                {chapter.category}
              </span>
              <span className="text-xs font-semibold text-[#a0947d] dark:text-stone-400">
                Pengarang: {chapter.author}
              </span>
            </div>
            <h1 className="font-arabic mt-2 text-2xl font-bold text-[#1a3a34] dark:text-amber-100 sm:text-3xl" dir="rtl">
              {chapter.titleArabic}
            </h1>
            <h2 className="text-base font-bold text-[#2c3e50] dark:text-stone-200">
              {chapter.titleLatin}
            </h2>
            <p className="mt-1 text-xs text-[#5d6d7e] dark:text-stone-400">
              {chapter.description}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrevSentence}
              disabled={currentSentenceIndex <= 0}
              className="flex items-center gap-1 rounded-lg border border-[#e8e2d6] bg-[#f8f5f0] px-3 py-1.5 text-xs font-semibold text-[#1a3a34] shadow-2xs disabled:opacity-40 hover:bg-[#c5a059]/20 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              title="Kalimat Sebelumnya"
            >
              <ChevronRight className="h-4 w-4 text-[#c5a059]" />
              <span>Sebelumnya</span>
            </button>
            <span className="text-xs font-bold text-[#1a3a34] dark:text-[#c5a059]">
              {currentSentenceIndex >= 0 ? currentSentenceIndex + 1 : 1} / {chapter.sentences.length}
            </span>
            <button
              onClick={handleNextSentence}
              disabled={currentSentenceIndex >= chapter.sentences.length - 1}
              className="flex items-center gap-1 rounded-lg border border-[#e8e2d6] bg-[#f8f5f0] px-3 py-1.5 text-xs font-semibold text-[#1a3a34] shadow-2xs disabled:opacity-40 hover:bg-[#c5a059]/20 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              title="Kalimat Selanjutnya"
            >
              <span>Selanjutnya</span>
              <ChevronLeft className="h-4 w-4 text-[#c5a059]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Parchment / Kitab Canvas */}
      <div className={`relative min-h-[300px] rounded-2xl border p-5 sm:p-8 shadow-xl transition-all ${getThemeClass(themeMode)}`}>
        {/* Decorative corner watermark */}
        <div className="pointer-events-none absolute right-4 top-4 font-arabic text-6xl font-black text-[#1a3a34]/5 select-none dark:text-amber-100/5">
          بِسْمِ اللَّهِ
        </div>

        {/* Instructions banner */}
        <div className="mb-6 flex items-center justify-between border-b border-[#e8e2d6] pb-3 text-xs text-[#5d6d7e] dark:border-stone-800 dark:text-stone-400">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-[#c5a059]" />
            <span>
              <strong>Petunjuk:</strong> Klik kalimat untuk melihat bedah 4 ilmu otomatis, atau klik kata manapun untuk membuka rincian I'rab & Shorof.
            </span>
          </div>
          <span className="hidden text-[11px] font-semibold text-[#1a3a34] dark:text-[#c5a059] md:inline">
            Mode Aktif: <strong className="capitalize">{readingMode}</strong>
          </span>
        </div>

        {/* Sentences Container */}
        <div className="space-y-6">
          {chapter.sentences.map((sentence, sIdx) => {
            const isSelected = sentence.id === selectedSentenceId;

            return (
              <div
                key={sentence.id}
                onClick={() => onSelectSentence(sentence)}
                className={`relative rounded-2xl p-4 sm:p-6 transition-all cursor-pointer border ${
                  isSelected
                    ? 'border-[#c5a059] bg-[#fff9c4]/30 ring-2 ring-[#c5a059]/40 shadow-md border-l-4 dark:border-[#c5a059] dark:bg-stone-900/60 dark:ring-[#c5a059]/20'
                    : 'border-transparent hover:border-[#e8e2d6] hover:bg-[#f8f5f0]/80 dark:hover:border-stone-700 dark:hover:bg-stone-800/30'
                }`}
              >
                {/* Sentence Number Badge */}
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      isSelected
                        ? 'bg-[#1a3a34] text-[#c5a059] dark:bg-[#c5a059] dark:text-[#1a3a34]'
                        : 'bg-[#e8e2d6] text-[#1a3a34] dark:bg-stone-700 dark:text-stone-200'
                    }`}>
                      {sIdx + 1}
                    </span>
                    <span className="rounded bg-[#f5f0e8] border border-[#e8e2d6] px-2 py-0.5 text-[10px] font-bold text-[#1a3a34] dark:bg-stone-800 dark:text-[#c5a059]">
                      {sentence.nahwuAnalysis.jumlahType}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playArabicSpeech(sentence.textHarakat || sentence.textGundul);
                      }}
                      className="rounded-full p-1 text-[#5d6d7e] hover:bg-[#c5a059]/20 hover:text-[#1a3a34] dark:text-stone-400 dark:hover:bg-stone-700"
                      title="Putar Audio Kalimat"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* ARABIC TEXT RENDERING (According to Reading Mode) */}
                <div
                  className={`w-full text-right leading-loose ${getArabicFontClass(arabicFont)}`}
                  dir="rtl"
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {/* 1. GUNDUL MODE */}
                  {readingMode === 'gundul' && (
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 justify-start">
                      {sentence.words.map((w) => (
                        <span
                          key={w.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectSentence(sentence);
                            onSelectWord(w);
                          }}
                          className="hover:text-[#c5a059] hover:bg-[#fff9c4] rounded px-1 dark:hover:text-[#c5a059] hover:underline underline-offset-8 decoration-[#c5a059] decoration-2 transition cursor-pointer font-bold"
                          title={`${w.wordHarakat} (${w.kedudukan}) - Klik untuk bedah kata`}
                        >
                          {w.wordGundul}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* 2. HARAKAT MODE */}
                  {readingMode === 'harakat' && (
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 justify-start">
                      {sentence.words.map((w) => (
                        <span
                          key={w.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectSentence(sentence);
                            onSelectWord(w);
                          }}
                          className="hover:text-[#c5a059] hover:bg-[#fff9c4] rounded px-1 dark:hover:text-[#c5a059] hover:underline underline-offset-8 decoration-[#c5a059] decoration-2 transition cursor-pointer font-bold"
                          title={`${w.translationId} • ${w.kedudukan} • Klik untuk bedah kata`}
                        >
                          {w.wordHarakat}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* 3. MAKNA GANDUL PESANTREN MODE */}
                  {readingMode === 'gandul' && (
                    <div className="flex flex-wrap items-end gap-x-4 gap-y-4 justify-start">
                      {sentence.words.map((w) => (
                        <div
                          key={w.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectSentence(sentence);
                            onSelectWord(w);
                          }}
                          className="group flex flex-col items-center rounded-lg border border-[#e8e2d6] bg-[#f8f5f0] px-2.5 py-1.5 shadow-2xs hover:border-[#c5a059] hover:bg-[#fff9c4]/50 dark:border-stone-700 dark:bg-stone-800/60 dark:hover:bg-stone-800 transition cursor-pointer"
                        >
                          <span className="font-bold text-[#1a3a34] dark:text-amber-100 group-hover:text-[#c5a059]">
                            {w.wordHarakat}
                          </span>
                          {w.maknaGandul && (
                            <span className="mt-1 text-[11px] font-sans font-bold text-[#1a3a34] bg-[#e8e2d6] px-1.5 py-0.5 rounded shadow-2xs dark:bg-stone-700 dark:text-[#c5a059]" dir="ltr">
                              {w.maknaGandul}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 4. INTERLINEAR (PER KATA) MODE */}
                  {readingMode === 'interlinear' && (
                    <div className="flex flex-wrap items-stretch gap-x-3 gap-y-3 justify-start">
                      {sentence.words.map((w) => (
                        <div
                          key={w.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectSentence(sentence);
                            onSelectWord(w);
                          }}
                          className="group flex flex-col justify-between rounded-xl border border-[#e8e2d6] bg-white p-2.5 shadow-2xs hover:border-[#c5a059] hover:shadow-md dark:border-stone-700 dark:bg-stone-800/90 transition cursor-pointer"
                        >
                          <div className="text-right">
                            <span className="font-bold text-[#1a3a34] dark:text-amber-100 group-hover:text-[#c5a059]">
                              {w.wordHarakat}
                            </span>
                          </div>
                          
                          <div className="mt-2 border-t border-[#f5f0e8] pt-1.5 text-center font-sans dark:border-stone-700" dir="ltr">
                            <p className="text-xs font-bold text-[#2c3e50] dark:text-stone-200 line-clamp-1">
                              {w.translationId}
                            </p>
                            <span className="mt-1 inline-block rounded bg-[#f5f0e8] border border-[#e8e2d6] px-1.5 py-0.5 text-[9px] font-bold text-[#1a3a34] dark:bg-stone-700 dark:text-[#c5a059]">
                              {w.kedudukan}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sentence Translation Footnote */}
                <div className="mt-4 border-t border-[#e8e2d6] pt-2.5 text-left dark:border-stone-800">
                  <p className="text-xs font-medium text-[#2c3e50] dark:text-stone-300">
                    <span className="font-bold text-[#1a3a34] dark:text-[#c5a059]">Terjemahan:</span> {sentence.translation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
