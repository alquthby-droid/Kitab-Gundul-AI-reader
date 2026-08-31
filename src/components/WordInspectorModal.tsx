import React from 'react';
import { 
  Volume2, 
  Sparkles, 
  X, 
  Layers, 
  Compass, 
  BookOpen, 
  Tag, 
  HelpCircle,
  Hash,
  CheckCircle2
} from 'lucide-react';
import { WordAnalysis } from '../types';
import { playArabicSpeech } from '../utils/audioHelper';

interface WordInspectorModalProps {
  word: WordAnalysis | null;
  onClose: () => void;
  onAskAi: (word: WordAnalysis) => void;
}

export const WordInspectorModal: React.FC<WordInspectorModalProps> = ({
  word,
  onClose,
  onAskAi,
}) => {
  if (!word) return null;

  const handleAudio = () => {
    playArabicSpeech(word.wordHarakat || word.wordGundul, 0.8);
  };

  const getIrabBadgeColor = (irab: string) => {
    switch (irab) {
      case 'Rafa\'':
        return 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800';
      case 'Nashab':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800';
      case 'Khafdh/Jar':
        return 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800';
      case 'Jazm':
        return 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-800';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-300 dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700';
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
      <div className="relative z-50 w-full max-w-lg overflow-hidden rounded-2xl border border-[#e8e2d6] bg-[#fdfbf7] shadow-2xl transition-all dark:border-stone-800 dark:bg-stone-900">
        {/* Header with Arabic word */}
        <div className="relative border-b border-[#c5a059] bg-[#1a3a34] p-5 text-white">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col items-center text-center">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#c5a059]">
              Analisis Per Kata (مُفْرَدَات)
            </span>

            <div className="mt-2 flex items-center gap-3">
              <span className="font-arabic text-3xl font-bold text-white sm:text-4xl">
                {word.wordHarakat}
              </span>
              <button
                onClick={handleAudio}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c5a059] text-[#1a3a34] shadow-sm transition hover:bg-[#b08e4a] active:scale-95"
                title="Dengarkan Lafadz"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-1 flex items-center gap-2 text-xs text-stone-300">
              <span>Bentuk Gundul: <strong className="font-arabic text-sm text-white">{word.wordGundul}</strong></span>
              <span>•</span>
              <span>Jenis: <strong className="text-[#c5a059]">{word.partOfSpeech}</strong></span>
            </div>

            {/* Terjemahan & Makna Gandul */}
            <div className="mt-3 w-full rounded-xl border border-[#e8e2d6] bg-white p-2.5 text-center shadow-2xs dark:border-stone-700 dark:bg-stone-800">
              <p className="text-sm font-bold text-[#1a3a34] dark:text-stone-100">
                "{word.translationId}"
              </p>
              {word.maknaGandul && (
                <p className="mt-1 text-xs font-semibold text-[#1a3a34] dark:text-amber-300">
                  <span className="text-[10px] text-[#a0947d]">Makna Gandul (Pesantren):</span>{' '}
                  <span className="rounded-md bg-[#f5f0e8] border border-[#e8e2d6] px-1.5 py-0.5 dark:bg-stone-700">{word.maknaGandul}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Content Body: 2 Columns for Nahwu & Shorof */}
        <div className="max-h-[60vh] space-y-4 overflow-y-auto p-5">
          {/* Section 1: NAHWU (I'rab & Kedudukan) */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5 dark:border-blue-900/50 dark:bg-blue-950/20">
            <div className="flex items-center gap-2 border-b border-blue-200/60 pb-2 dark:border-blue-900/50">
              <Layers className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <h3 className="text-xs font-bold uppercase tracking-wide text-blue-950 dark:text-blue-200">
                1. Kaidah Ilmu Nahwu (I'rab & Tarkib)
              </h3>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-white p-2 border border-blue-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Kedudukan Tarkib:</span>
                <p className="font-bold text-blue-950 dark:text-blue-200">{word.kedudukan}</p>
              </div>

              <div className="rounded-lg bg-white p-2 border border-blue-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Status I'rab:</span>
                <span className={`inline-block mt-0.5 rounded border px-2 py-0.5 text-[11px] font-bold ${getIrabBadgeColor(word.irab)}`}>
                  {word.irab}
                </span>
              </div>

              <div className="col-span-2 rounded-lg bg-white p-2 border border-blue-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Tanda I'rab:</span>
                <p className="font-semibold text-stone-800 dark:text-stone-200">{word.tandaIrab}</p>
              </div>
            </div>

            {word.kaidahNahwuNote && (
              <div className="mt-2.5 rounded-lg bg-blue-100/60 p-2 text-xs text-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
                <p className="font-medium">💡 {word.kaidahNahwuNote}</p>
              </div>
            )}
          </div>

          {/* Section 2: SHOROF (Wazan, Bina', Shighah, Akar Kata) */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2 border-b border-emerald-200/60 pb-2 dark:border-emerald-900/50">
              <Compass className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <h3 className="text-xs font-bold uppercase tracking-wide text-emerald-950 dark:text-emerald-200">
                2. Kaidah Ilmu Shorof (Morfologi & Tashrif)
              </h3>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-white p-2 border border-emerald-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Wazan (Timbangan):</span>
                <p className="font-arabic text-base font-bold text-emerald-900 dark:text-emerald-300">{word.wazan}</p>
              </div>

              <div className="rounded-lg bg-white p-2 border border-emerald-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Akar Kata (Huruf Asal):</span>
                <p className="font-arabic text-base font-bold text-emerald-900 dark:text-emerald-300">{word.akarKata}</p>
              </div>

              <div className="rounded-lg bg-white p-2 border border-emerald-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Jenis Bina':</span>
                <p className="font-semibold text-stone-800 dark:text-stone-200">{word.bina}</p>
              </div>

              <div className="rounded-lg bg-white p-2 border border-emerald-100 dark:border-stone-700 dark:bg-stone-800/60">
                <span className="text-[10px] text-stone-500 dark:text-stone-400">Shighah (Bentuk):</span>
                <p className="font-semibold text-stone-800 dark:text-stone-200">{word.shighah}</p>
              </div>
            </div>

            {word.kaidahShorofNote && (
              <div className="mt-2.5 rounded-lg bg-emerald-100/60 p-2 text-xs text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
                <p className="font-medium">💡 {word.kaidahShorofNote}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-[#e8e2d6] bg-[#f8f5f0] p-4 dark:border-stone-800 dark:bg-stone-900">
          <button
            onClick={() => {
              onClose();
              onAskAi(word);
            }}
            className="flex items-center gap-1.5 rounded-lg bg-[#c5a059] hover:bg-[#b08e4a] px-3.5 py-2 text-xs font-bold text-[#1a3a34] shadow-sm transition active:scale-95"
          >
            <Sparkles className="h-4 w-4 text-[#1a3a34]" />
            <span>Tanya Ustadz AI tentang kata ini</span>
          </button>

          <button
            onClick={onClose}
            className="rounded-lg border border-[#e8e2d6] bg-white px-3.5 py-2 text-xs font-semibold text-[#1a3a34] hover:bg-[#f5f0e8] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
