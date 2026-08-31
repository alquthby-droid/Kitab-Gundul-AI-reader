import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  BookPlus, 
  FileText, 
  Layers, 
  AlertCircle, 
  CheckCircle, 
  Loader2,
  Bookmark
} from 'lucide-react';
import { KitabChapter, SentenceAnalysis } from '../types';

interface CustomKitabModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCustomKitab: (chapter: KitabChapter) => void;
}

const PRESET_SAMPLES = [
  {
    title: 'Nadzam Alfiyyah Ibnu Malik (Bab Kalam)',
    text: 'كَلَامُنَا لَفْظٌ مُفِيدٌ كَاسْتَقِمْ وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ الْكَلِمْ',
    author: 'Ibnu Malik Al-Andalusi',
    category: 'Nahwu' as const,
  },
  {
    title: 'Mukaddimah Matan Sullamul Munawraq (Mantiq)',
    text: 'الْحَمْدُ لِلَّهِ الَّذِي قَدْ أَخْرَجَا نَتَائِجَ الْفِكْرِ لِأَرْبَابِ الْحِجَا',
    author: 'Al-Imam Al-Akhdhari',
    category: 'Mantiq' as const,
  },
  {
    title: 'Nadzam Al-Jauharul Maknun (Balaghah)',
    text: 'عِلْمُ البَلَاغَةِ الَّذِي بِهِ يُرَى إِعْجَازُ نَظْمِ الذِّكْرِ فِي دَهْرِ الوَرَى',
    author: 'Abdurrahman Al-Akhdhari',
    category: 'Balaghah' as const,
  },
  {
    title: 'Hadits Niat Arbain Nawawiyyah',
    text: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    author: 'Imam An-Nawawi',
    category: 'Hadits' as const,
  },
];

export const CustomKitabModal: React.FC<CustomKitabModalProps> = ({
  isOpen,
  onClose,
  onAddCustomKitab,
}) => {
  const [titleLatin, setTitleLatin] = useState('');
  const [titleArabic, setTitleArabic] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState<'Nahwu' | 'Shorof' | 'Mantiq' | 'Balaghah' | 'Fiqih' | 'Hadits' | 'Kustom'>('Kustom');
  const [arabicText, setArabicText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectPreset = (preset: typeof PRESET_SAMPLES[0]) => {
    setTitleLatin(preset.title);
    setTitleArabic(preset.text.slice(0, 30));
    setAuthor(preset.author);
    setCategory(preset.category);
    setArabicText(preset.text);
  };

  const handleAnalyzeAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!arabicText.trim()) {
      setErrorMessage('Teks Arab wajib diisi.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setLoadingStep('1. Membaca teks Arab gundul & menentukan harakat yang fasih...');

    try {
      // Split text into sentences (by newline or punctuation)
      const rawSentences = arabicText
        .split(/[\n،؛.]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 2);

      const sentencesToProcess = rawSentences.length > 0 ? rawSentences : [arabicText.trim()];
      const analyzedSentences: SentenceAnalysis[] = [];

      for (let i = 0; i < sentencesToProcess.length; i++) {
        const sentenceText = sentencesToProcess[i];
        setLoadingStep(`Membedah kalimat ${i + 1}/${sentencesToProcess.length} dengan 4 Ilmu (Nahwu, Shorof, Mantiq, Balaghah)...`);

        const response = await fetch('/api/analyze-sentence', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ textGundul: sentenceText }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error || 'Gagal menganalisis kalimat dari server.');
        }

        const resJson = await response.json();
        if (resJson.success && resJson.data) {
          analyzedSentences.push({
            id: `custom-s-${Date.now()}-${i}`,
            ...resJson.data,
          });
        }
      }

      if (analyzedSentences.length === 0) {
        throw new Error('Tidak ada kalimat yang berhasil dianalisis.');
      }

      const newChapter: KitabChapter = {
        id: `custom-${Date.now()}`,
        titleArabic: titleArabic.trim() || analyzedSentences[0].textGundul.slice(0, 35),
        titleLatin: titleLatin.trim() || 'Kajian Teks Kustom',
        author: author.trim() || 'Santri / Peneliti',
        category,
        description: `Analisis otomatis 4 ilmu untuk teks: "${arabicText.slice(0, 60)}..."`,
        sentences: analyzedSentences,
      };

      onAddCustomKitab(newChapter);
      onClose();
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Terjadi kesalahan saat memproses teks.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={!isLoading ? onClose : undefined} 
      />

      {/* Modal Dialog */}
      <div className="relative z-50 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#e8e2d6] bg-[#fdfbf7] shadow-2xl transition-all dark:border-stone-800 dark:bg-stone-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#c5a059] bg-[#1a3a34] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c5a059] text-[#1a3a34]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Bedah Teks Arab / Kitab Gundul Sendiri (AI)
              </h3>
              <p className="text-xs text-stone-300">
                Otomatisasi Harakat, I'rab Nahwu, Wazan Shorof, Logika Mantiq, dan Retorika Balaghah
              </p>
            </div>
          </div>
          {!isLoading && (
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Content Form */}
        <form onSubmit={handleAnalyzeAndSave} className="p-6 space-y-4">
          {/* Preset Chips */}
          <div>
            <span className="text-xs font-bold text-[#1a3a34] dark:text-stone-300">
              Coba Contoh Teks Cepat:
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESET_SAMPLES.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className="rounded-lg border border-[#e8e2d6] bg-[#f5f0e8] px-2.5 py-1 text-xs font-medium text-[#1a3a34] transition hover:bg-[#c5a059]/20 dark:border-stone-700 dark:bg-stone-800 dark:text-amber-300"
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          {/* Text Area for Arabic Gundul Text */}
          <div>
            <label className="block text-xs font-bold text-[#1a3a34] dark:text-stone-300">
              Masukkan Teks Arab (Gundul atau Berharakat) <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={4}
              value={arabicText}
              onChange={(e) => setArabicText(e.target.value)}
              placeholder="Contoh: الحمد لله رب العالمين أو الكلام هو اللفظ المركب المفيد بالوضع..."
              className="font-arabic mt-1.5 w-full rounded-xl border border-[#e8e2d6] bg-white p-3.5 text-right text-lg font-bold leading-relaxed text-[#1a3a34] placeholder-[#a0947d] focus:border-[#c5a059] focus:bg-white focus:outline-hidden dark:border-stone-700 dark:bg-stone-800/60 dark:text-amber-100"
              dir="rtl"
              required
            />
          </div>

          {/* Metadata Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#5d6d7e] dark:text-stone-400">
                Judul / Topik (Latin)
              </label>
              <input
                type="text"
                value={titleLatin}
                onChange={(e) => setTitleLatin(e.target.value)}
                placeholder="Contoh: Matan Bab Kalam"
                className="mt-1 w-full rounded-lg border border-[#e8e2d6] bg-white px-3 py-2 text-xs text-[#1a3a34] focus:border-[#c5a059] focus:outline-hidden dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#5d6d7e] dark:text-stone-400">
                Pengarang / Sumber
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Contoh: Syaikh Ahmad"
                className="mt-1 w-full rounded-lg border border-[#e8e2d6] bg-white px-3 py-2 text-xs text-[#1a3a34] focus:border-[#c5a059] focus:outline-hidden dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#5d6d7e] dark:text-stone-400">
                Kategori Utama
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="mt-1 w-full rounded-lg border border-[#e8e2d6] bg-white px-3 py-2 text-xs text-[#1a3a34] focus:border-[#c5a059] focus:outline-hidden dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              >
                <option value="Nahwu">Nahwu (Sintaksis)</option>
                <option value="Shorof">Shorof (Morfologi)</option>
                <option value="Mantiq">Mantiq (Logika)</option>
                <option value="Balaghah">Balaghah (Sastra)</option>
                <option value="Fiqih">Fiqih</option>
                <option value="Hadits">Hadits</option>
                <option value="Kustom">Kustom</option>
              </select>
            </div>
          </div>

          {/* Loading Indicator */}
          {isLoading && (
            <div className="rounded-xl border border-[#c5a059] bg-[#f8f5f0] p-4 text-center dark:border-amber-800 dark:bg-amber-950/40">
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#c5a059]" />
              <p className="mt-2 text-xs font-bold text-[#1a3a34] dark:text-amber-200">
                {loadingStep}
              </p>
              <p className="mt-1 text-[11px] text-[#5d6d7e] dark:text-stone-400">
                AI sedang melakukan analisis tarkib, wazan, mauzu-mahmul, dan uslub sastra secara simultan...
              </p>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#e8e2d6] dark:border-stone-800">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="rounded-lg border border-[#e8e2d6] bg-white px-4 py-2 text-xs font-semibold text-[#1a3a34] hover:bg-[#f5f0e8] disabled:opacity-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 rounded-lg bg-[#c5a059] hover:bg-[#b08e4a] px-5 py-2 text-xs font-bold text-[#1a3a34] shadow-md transition disabled:opacity-50 active:scale-95"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#1a3a34]" />
                  <span>Sedang Membedah...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-[#1a3a34]" />
                  <span>Bedah 4 Ilmu Sekarang</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
