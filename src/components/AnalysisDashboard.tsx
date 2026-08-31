import React, { useState } from 'react';
import { 
  Layers, 
  Compass, 
  Scale, 
  Feather, 
  BookOpen, 
  Sparkles, 
  Volume2, 
  Copy, 
  Check, 
  ChevronRight, 
  ArrowRight,
  GitFork,
  HelpCircle,
  Activity
} from 'lucide-react';
import { SentenceAnalysis, WordAnalysis } from '../types';
import { playArabicSpeech } from '../utils/audioHelper';

interface AnalysisDashboardProps {
  sentence: SentenceAnalysis | null;
  onSelectWord: (word: WordAnalysis) => void;
  onAskAiForSentence: (sentence: SentenceAnalysis, promptFocus: string) => void;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({
  sentence,
  onSelectWord,
  onAskAiForSentence,
}) => {
  const [activeTab, setActiveTab] = useState<'nahwu' | 'shorof' | 'mantiq' | 'balaghah' | 'terjemah'>('nahwu');
  const [copied, setCopied] = useState(false);

  if (!sentence) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-amber-200 bg-amber-50/50 p-6 text-center dark:border-stone-800 dark:bg-stone-900/40">
        <BookOpen className="h-8 w-8 text-amber-800/40 dark:text-amber-400/40" />
        <p className="mt-2 text-sm font-semibold text-stone-600 dark:text-stone-400">
          Pilih salah satu kalimat pada teks kitab di atas untuk melihat bedah 4 ilmu otomatis.
        </p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(`${sentence.textHarakat}\n\nTerjemahan:\n${sentence.translation}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAudio = () => {
    playArabicSpeech(sentence.textHarakat || sentence.textGundul, 0.85);
  };

  return (
    <div className="rounded-2xl border border-[#e8e2d6] bg-white shadow-xl backdrop-blur-md transition-all dark:border-stone-800 dark:bg-stone-900">
      {/* Top Banner: Active sentence snippet & quick tools */}
      <div className="border-b border-[#e8e2d6] bg-[#fcfaf7] p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#1a3a34] px-2.5 py-0.5 text-[10px] font-bold text-[#c5a059] shadow-2xs">
                Kalimat Aktif
              </span>
              <span className="text-xs font-semibold text-[#a0947d] dark:text-stone-400">
                {sentence.words.length} Kata
              </span>
            </div>
            <p className="font-arabic mt-1.5 text-xl font-bold leading-loose text-[#1a3a34] dark:text-amber-100 sm:text-2xl" dir="rtl">
              {sentence.textHarakat}
            </p>
            <p className="mt-1 text-xs text-[#5d6d7e] dark:text-stone-300">
              "{sentence.translation}"
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleAudio}
              className="flex items-center gap-1.5 rounded-lg border border-[#e8e2d6] bg-[#f8f5f0] px-3 py-1.5 text-xs font-semibold text-[#1a3a34] shadow-2xs transition hover:bg-[#c5a059]/20 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              title="Dengarkan Lafadz Kalimat"
            >
              <Volume2 className="h-4 w-4 text-[#c5a059]" />
              <span>Lafadz</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border border-[#e8e2d6] bg-[#f8f5f0] px-3 py-1.5 text-xs font-semibold text-[#1a3a34] shadow-2xs transition hover:bg-[#c5a059]/20 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              title="Salin Teks & Terjemah"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-[#a0947d]" />}
              <span>{copied ? 'Tersalin' : 'Salin'}</span>
            </button>

            <button
              onClick={() => onAskAiForSentence(sentence, 'Uraikan kaidah nahwu, shorof, mantiq, dan balaghah kalimat ini secara mendalam!')}
              className="flex items-center gap-1.5 rounded-lg bg-[#c5a059] hover:bg-[#b08e4a] px-3.5 py-1.5 text-xs font-bold text-[#1a3a34] shadow-sm transition-colors active:scale-95"
              title="Tanya Ustadz AI tentang kalimat ini"
            >
              <Sparkles className="h-4 w-4 text-[#1a3a34]" />
              <span>Tanya AI</span>
            </button>
          </div>
        </div>

        {/* Word Chips preview */}
        <div className="mt-3.5 flex flex-wrap gap-1.5 pt-2 border-t border-[#e8e2d6] dark:border-stone-800" dir="rtl">
          {sentence.words.map((w) => (
            <button
              key={w.id}
              onClick={() => onSelectWord(w)}
              className="group flex items-center gap-1.5 rounded-lg border border-[#e8e2d6] bg-white px-2.5 py-1 text-right shadow-2xs transition hover:border-[#c5a059] hover:bg-[#fff9c4]/40 dark:border-stone-700 dark:bg-stone-800 dark:hover:bg-stone-700"
            >
              <span className="font-arabic text-base font-bold text-[#1a3a34] dark:text-amber-100 group-hover:text-[#c5a059]">
                {w.wordHarakat}
              </span>
              <span className="rounded bg-[#f5f0e8] border border-[#e8e2d6] px-1 py-0.5 text-[9px] font-semibold text-[#1a3a34] dark:bg-stone-700 dark:text-[#c5a059]" dir="ltr">
                {w.kedudukan}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4 Sciences Navigation Tabs */}
      <div className="flex border-b border-[#e8e2d6] bg-[#f8f5f0] px-3 overflow-x-auto dark:border-stone-800 dark:bg-stone-900/60">
        <button
          onClick={() => setActiveTab('nahwu')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'nahwu'
              ? 'border-[#1a3a34] text-[#1a3a34] dark:border-[#c5a059] dark:text-[#c5a059]'
              : 'border-transparent text-[#5d6d7e] hover:text-[#1a3a34] dark:text-stone-400 dark:hover:text-stone-200'
          }`}
        >
          <Layers className="h-4 w-4 text-[#1a3a34] dark:text-[#c5a059]" />
          <span>1. Kaidah Nahwu & I'rab</span>
        </button>

        <button
          onClick={() => setActiveTab('shorof')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'shorof'
              ? 'border-emerald-700 text-emerald-900 dark:border-emerald-400 dark:text-emerald-200'
              : 'border-transparent text-[#5d6d7e] hover:text-emerald-800 dark:text-stone-400 dark:hover:text-emerald-300'
          }`}
        >
          <Compass className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          <span>2. Kaidah Shorof & Tashrif</span>
        </button>

        <button
          onClick={() => setActiveTab('mantiq')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'mantiq'
              ? 'border-purple-700 text-purple-900 dark:border-purple-400 dark:text-purple-200'
              : 'border-transparent text-[#5d6d7e] hover:text-purple-800 dark:text-stone-400 dark:hover:text-purple-300'
          }`}
        >
          <Scale className="h-4 w-4 text-purple-700 dark:text-purple-400" />
          <span>3. Kaidah Mantiq (Logika)</span>
        </button>

        <button
          onClick={() => setActiveTab('balaghah')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'balaghah'
              ? 'border-rose-700 text-rose-900 dark:border-rose-400 dark:text-rose-200'
              : 'border-transparent text-[#5d6d7e] hover:text-rose-800 dark:text-stone-400 dark:hover:text-rose-300'
          }`}
        >
          <Feather className="h-4 w-4 text-rose-700 dark:text-rose-400" />
          <span>4. Kaidah Balaghah (Sastra)</span>
        </button>

        <button
          onClick={() => setActiveTab('terjemah')}
          className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'terjemah'
              ? 'border-[#c5a059] text-[#1a3a34] dark:border-[#c5a059] dark:text-[#c5a059]'
              : 'border-transparent text-[#5d6d7e] hover:text-[#1a3a34] dark:text-stone-400 dark:hover:text-stone-200'
          }`}
        >
          <BookOpen className="h-4 w-4 text-[#c5a059]" />
          <span>Terjemahan & Makna Gandul</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="p-4 sm:p-6">
        {/* TAB 1: NAHWU & I'RAB */}
        {activeTab === 'nahwu' && (
          <div className="space-y-5 animate-fadeIn">
            {/* Header badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-blue-50/70 p-3.5 border border-blue-200/80 dark:border-blue-900/50 dark:bg-blue-950/30">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300">
                  Jenis Jumlah (Struktur Kalimat)
                </span>
                <h4 className="text-sm font-bold text-blue-950 dark:text-blue-100">
                  {sentence.nahwuAnalysis.jumlahType}
                </h4>
              </div>
              <button
                onClick={() => onAskAiForSentence(sentence, 'Jelaskan alasan i\'rab dan amil yang bekerja pada jumlah ini!')}
                className="flex items-center gap-1 rounded-md bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-800"
              >
                <Sparkles className="h-3 w-3" />
                <span>Tanya Detail I'rab</span>
              </button>
            </div>

            {/* Ringkasan I'rab */}
            <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40">
              <h5 className="text-xs font-bold text-stone-700 dark:text-stone-300">
                Ringkasan Tarkib & I'rab Keseluruhan:
              </h5>
              <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {sentence.nahwuAnalysis.ringkasanIrob}
              </p>
            </div>

            {/* Kaidah Utama checklist */}
            {sentence.nahwuAnalysis.kaidahUtama && sentence.nahwuAnalysis.kaidahUtama.length > 0 && (
              <div className="rounded-xl border border-blue-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
                <h5 className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300">
                  Kaidah Nahwu yang Terkandung:
                </h5>
                <ul className="mt-2 space-y-2">
                  {sentence.nahwuAnalysis.kaidahUtama.map((k, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {idx + 1}
                      </span>
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tarkib Detail Table */}
            <div className="overflow-hidden rounded-xl border border-stone-200 shadow-2xs dark:border-stone-800">
              <div className="bg-stone-100 px-4 py-2.5 dark:bg-stone-800">
                <h5 className="text-xs font-bold text-stone-800 dark:text-stone-200">
                  Tabel I'rab Kata Demi Kata (إِعْرَابُ الْمُفْرَدَاتِ)
                </h5>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
                    <tr>
                      <th className="py-2.5 px-3 text-right font-semibold">Lafadz</th>
                      <th className="py-2.5 px-3 font-semibold">Kedudukan (Tarkib)</th>
                      <th className="py-2.5 px-3 font-semibold">I'rab & Tanda</th>
                      <th className="py-2.5 px-3 font-semibold">Alasan Kaidah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                    {sentence.nahwuAnalysis.tarkibDetail.map((item, idx) => (
                      <tr 
                        key={idx} 
                        className="hover:bg-amber-50/50 cursor-pointer dark:hover:bg-stone-800/60"
                        onClick={() => {
                          const matchedWord = sentence.words.find(w => w.wordHarakat === item.lafadz || w.wordGundul === item.lafadz);
                          if (matchedWord) onSelectWord(matchedWord);
                        }}
                      >
                        <td className="py-2.5 px-3 font-arabic text-base font-bold text-amber-950 text-right dark:text-amber-200">
                          {item.lafadz}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-blue-900 dark:text-blue-300">
                          {item.kedudukan}
                        </td>
                        <td className="py-2.5 px-3 text-stone-800 dark:text-stone-200">
                          <span className="font-semibold">{item.irob}</span> ({item.tanda})
                        </td>
                        <td className="py-2.5 px-3 text-stone-600 dark:text-stone-400">
                          {item.alasan}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SHOROF & TASHRIF */}
        {activeTab === 'shorof' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between rounded-xl bg-emerald-50/70 p-3.5 border border-emerald-200/80 dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-300">
                  Morfologi & Timbangan Kata (علم الصرف)
                </span>
                <h4 className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  Analisis Fi'il, Wazan & Kaidah I'lal
                </h4>
              </div>
              <button
                onClick={() => onAskAiForSentence(sentence, 'Bagaimana kaidah shorof dan faedah wazan pada kalimat ini?')}
                className="flex items-center gap-1 rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Sparkles className="h-3 w-3" />
                <span>Tanya Shorof</span>
              </button>
            </div>

            {/* List Fi'il and their Tashrif */}
            {sentence.shorofAnalysis.kalimatFiil && sentence.shorofAnalysis.kalimatFiil.length > 0 ? (
              sentence.shorofAnalysis.kalimatFiil.map((fiil, idx) => (
                <div key={idx} className="rounded-xl border border-emerald-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-emerald-100 pb-3 dark:border-stone-700">
                    <div>
                      <h4 className="font-arabic text-xl font-bold text-emerald-950 dark:text-emerald-200">
                        {fiil.kalimah}
                      </h4>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        Bab: <strong>{fiil.bab}</strong> • Akar Kata: <strong className="font-arabic text-sm text-emerald-800 dark:text-emerald-300">{fiil.akar}</strong>
                      </p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex gap-2">
                      <span className="rounded-md bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200">
                        Wazan: {fiil.wazan}
                      </span>
                      <span className="rounded-md bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-700 dark:bg-stone-700 dark:text-stone-300">
                        Bina': {fiil.bina}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 text-xs text-stone-700 dark:text-stone-300">
                    <p><strong>Faedah Wazan:</strong> {fiil.faedahWazan}</p>
                  </div>

                  {/* Tashrif Istilahi Grid */}
                  {fiil.tashrifIstilahi && (
                    <div className="mt-4">
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400 mb-2">
                        Tabel Tashrif Istilahi (التَّصْرِيفُ الاِصْطِلَاحِيُّ):
                      </h5>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center" dir="rtl">
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Madhi (الماضي)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.madhi}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Mudhari' (المضارع)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.mudhari}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Mashdar (المصدر)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.mashdar}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Isim Fa'il (اسم الفاعل)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.fail}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Isim Maf'ul (اسم المفعول)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.maful}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Fi'il Amr (فعل الأمر)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.amr}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Fi'il Nahyi (فعل النهي)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.nahyi}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Isim Makan (اسم المكان)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.makan}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Isim Zaman (اسم الزمان)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.zaman}</p>
                        </div>
                        <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-2 dark:border-stone-700 dark:bg-stone-900">
                          <span className="text-[10px] text-stone-500 dark:text-stone-400" dir="ltr">Isim Alat (اسم الآلة)</span>
                          <p className="font-arabic text-sm font-bold text-emerald-950 dark:text-emerald-200 mt-1">{fiil.tashrifIstilahi.alat}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-stone-200 p-4 text-center text-xs text-stone-500">
                Kalimat ini didominasi oleh Isim dan Harf.
              </div>
            )}

            {/* Kaidah I'lal */}
            {sentence.shorofAnalysis.kaidahIlal && sentence.shorofAnalysis.kaidahIlal.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                  Proses Kaidah I'lal / Ibdal / Idgham:
                </h5>
                <ul className="mt-2 space-y-2">
                  {sentence.shorofAnalysis.kaidahIlal.map((ilal, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-200 text-[10px] font-bold text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                        {idx + 1}
                      </span>
                      <span>{ilal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MANTIQ */}
        {activeTab === 'mantiq' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between rounded-xl bg-purple-50/70 p-3.5 border border-purple-200/80 dark:border-purple-900/50 dark:bg-purple-950/30">
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-700 dark:text-purple-300">
                  Logika Aristotelian-Islami (علم المنطق)
                </span>
                <h4 className="text-sm font-bold text-purple-950 dark:text-purple-100">
                  Struktur Proposisi (Qadhiyyah), Mauzu', Mahmul & Dalalah
                </h4>
              </div>
              <button
                onClick={() => onAskAiForSentence(sentence, 'Bedah struktur proposisi mantiq, mauzu mahmul, dan silogismenya!')}
                className="flex items-center gap-1 rounded-md bg-purple-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-purple-800"
              >
                <Sparkles className="h-3 w-3" />
                <span>Tanya Mantiq</span>
              </button>
            </div>

            {/* Qadhiyyah Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-purple-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  Jenis Proposisi (القضية)
                </span>
                <p className="mt-1 text-sm font-bold text-stone-900 dark:text-stone-100">
                  {sentence.mantiqAnalysis.jenisQadhiyyah}
                </p>
                <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                  Kuantor (السور): <strong>{sentence.mantiqAnalysis.sur}</strong>
                </p>
              </div>

              <div className="rounded-xl border border-purple-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  Jenis Dalalah (الدلالة)
                </span>
                <p className="mt-1 text-sm font-bold text-stone-900 dark:text-stone-100">
                  {sentence.mantiqAnalysis.dalalah}
                </p>
                <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                  Muthabaqah / Tadhammun / Iltizam
                </p>
              </div>
            </div>

            {/* Mauzu' & Mahmul Diagram */}
            <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-4 dark:border-purple-900/50 dark:bg-purple-950/20">
              <h5 className="text-xs font-bold text-purple-950 dark:text-purple-200 mb-3">
                Komponen Proposisi (الموضوع والمحمول):
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-lg bg-white p-3 shadow-2xs dark:bg-stone-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-stone-400">Subjek (الموضوع / Mauzu')</span>
                    <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-800 dark:bg-purple-900 dark:text-purple-200">Mahkum 'Alaih</span>
                  </div>
                  <p className="font-arabic mt-1.5 text-base font-bold text-amber-950 dark:text-amber-200">
                    {sentence.mantiqAnalysis.mauzu}
                  </p>
                </div>

                <div className="rounded-lg bg-white p-3 shadow-2xs dark:bg-stone-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-stone-400">Predikat (المحمول / Mahmul)</span>
                    <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-800 dark:bg-purple-900 dark:text-purple-200">Mahkum Bihi</span>
                  </div>
                  <p className="font-arabic mt-1.5 text-base font-bold text-amber-950 dark:text-amber-200">
                    {sentence.mantiqAnalysis.mahmul}
                  </p>
                </div>
              </div>
            </div>

            {/* Ta'rif / Syarah Mantiq */}
            {sentence.mantiqAnalysis.taarif && (
              <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
                <span className="rounded bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-900 dark:bg-purple-900 dark:text-purple-200">
                  Bentuk Ta'rif: {sentence.mantiqAnalysis.taarif.jenisTaarif}
                </span>
                <p className="mt-2 text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {sentence.mantiqAnalysis.taarif.syarah}
                </p>
              </div>
            )}

            {/* Syarah Mantiq Keseluruhan */}
            <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40">
              <h5 className="text-xs font-bold text-stone-700 dark:text-stone-300">
                Uraian Logika menurut Kaidah Sullamul Munawraq:
              </h5>
              <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {sentence.mantiqAnalysis.syarahMantiq}
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: BALAGHAH */}
        {activeTab === 'balaghah' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between rounded-xl bg-rose-50/70 p-3.5 border border-rose-200/80 dark:border-rose-900/50 dark:bg-rose-950/30">
              <div>
                <span className="text-[10px] uppercase font-bold text-rose-700 dark:text-rose-300">
                  Retorika & Keindahan Bahasa (علم البلاغة)
                </span>
                <h4 className="text-sm font-bold text-rose-950 dark:text-rose-100">
                  Trilogi Sastra: Ilmu Ma'ani, Ilmu Bayan, dan Ilmu Badi'
                </h4>
              </div>
              <button
                onClick={() => onAskAiForSentence(sentence, 'Jelaskan sisi keindahan uslub balaghah (Ma\'ani, Bayan, Badi\') pada kalimat ini!')}
                className="flex items-center gap-1 rounded-md bg-rose-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-800"
              >
                <Sparkles className="h-3 w-3" />
                <span>Tanya Balaghah</span>
              </button>
            </div>

            {/* 1. Ilmu Ma'ani */}
            <div className="rounded-xl border border-rose-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
              <div className="flex items-center justify-between border-b border-rose-100 pb-2 dark:border-stone-700">
                <h5 className="text-xs font-bold uppercase tracking-wider text-rose-900 dark:text-rose-300">
                  1. Ilmu Ma'ani (Kesesuaian dengan Situasi / Muqtadhal Hal)
                </h5>
                <span className="rounded bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-900 dark:bg-rose-900 dark:text-rose-200">
                  {sentence.balaghahAnalysis.ilmuMaani.jenisKalam}
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                <p><strong>Tujuan Kalam:</strong> {sentence.balaghahAnalysis.ilmuMaani.tujuanKalam}</p>
                <p><strong>Uslub Retorika:</strong> {sentence.balaghahAnalysis.ilmuMaani.uslub}</p>
                <p className="text-stone-600 dark:text-stone-400">💡 {sentence.balaghahAnalysis.ilmuMaani.keterangan}</p>
              </div>
            </div>

            {/* 2. Ilmu Bayan */}
            <div className="rounded-xl border border-rose-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
              <div className="flex items-center justify-between border-b border-rose-100 pb-2 dark:border-stone-700">
                <h5 className="text-xs font-bold uppercase tracking-wider text-rose-900 dark:text-rose-300">
                  2. Ilmu Bayan (Gaya Bahasa / Tashbih & Majaz)
                </h5>
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                  {sentence.balaghahAnalysis.ilmuBayan.jenisBayan}
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                {sentence.balaghahAnalysis.ilmuBayan.rincian && (
                  <div className="rounded-lg bg-rose-50/50 p-2.5 text-xs dark:bg-stone-900">
                    {sentence.balaghahAnalysis.ilmuBayan.rincian.musyabbah && (
                      <p><strong>Musyabbah:</strong> {sentence.balaghahAnalysis.ilmuBayan.rincian.musyabbah}</p>
                    )}
                    {sentence.balaghahAnalysis.ilmuBayan.rincian.musyabbahBih && (
                      <p><strong>Musyabbah Bih:</strong> {sentence.balaghahAnalysis.ilmuBayan.rincian.musyabbahBih}</p>
                    )}
                    {sentence.balaghahAnalysis.ilmuBayan.rincian.alaqah && (
                      <p><strong>'Alaqah:</strong> {sentence.balaghahAnalysis.ilmuBayan.rincian.alaqah}</p>
                    )}
                  </div>
                )}
                <p className="leading-relaxed">{sentence.balaghahAnalysis.ilmuBayan.penjelasan}</p>
              </div>
            </div>

            {/* 3. Ilmu Badi' */}
            <div className="rounded-xl border border-rose-200 bg-white p-4 shadow-2xs dark:border-stone-800 dark:bg-stone-800/60">
              <div className="flex items-center justify-between border-b border-rose-100 pb-2 dark:border-stone-700">
                <h5 className="text-xs font-bold uppercase tracking-wider text-rose-900 dark:text-rose-300">
                  3. Ilmu Badi' (Hiasan Lafadz & Makna)
                </h5>
                <div className="flex flex-wrap gap-1">
                  {sentence.balaghahAnalysis.ilmuBadi.muhassinat.map((m, idx) => (
                    <span key={idx} className="rounded bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-900 dark:bg-rose-900 dark:text-rose-200">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-2.5 text-xs text-stone-700 dark:text-stone-300">
                {sentence.balaghahAnalysis.ilmuBadi.penjelasan}
              </p>
            </div>

            {/* Fashahah & Ijaz */}
            <div className="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-stone-800 dark:bg-stone-800/40">
              <h5 className="text-xs font-bold text-stone-700 dark:text-stone-300">
                Fashahah & Ijaz (Keringkasan Berbobot):
              </h5>
              <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {sentence.balaghahAnalysis.fashahahDanIjaz}
              </p>
            </div>
          </div>
        )}

        {/* TAB 5: TERJEMAHAN & MAKNA GANDUL */}
        {activeTab === 'terjemah' && (
          <div className="space-y-5 animate-fadeIn">
            {/* Terjemahan Utuh */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-stone-800 dark:bg-stone-800/60">
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Terjemahan Kontekstual Indonesia:
              </h5>
              <p className="mt-2 text-sm font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                "{sentence.translation}"
              </p>
            </div>

            {/* Grid Makna Gandul & Per Kata */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-3">
                Rincian Per Kata & Simbol Makna Gandul Tradisi Pesantren:
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3" dir="rtl">
                {sentence.words.map((w) => (
                  <div
                    key={w.id}
                    onClick={() => onSelectWord(w)}
                    className="rounded-xl border border-amber-200 bg-white p-3.5 shadow-2xs hover:border-amber-500 hover:shadow-md cursor-pointer transition text-right dark:border-stone-700 dark:bg-stone-800"
                  >
                    <div className="flex items-center justify-between border-b border-amber-100 pb-1.5 dark:border-stone-700">
                      <span className="font-arabic text-xl font-bold text-amber-950 dark:text-amber-100">
                        {w.wordHarakat}
                      </span>
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-stone-700 dark:text-amber-300" dir="ltr">
                        {w.kedudukan}
                      </span>
                    </div>

                    <div className="mt-2 space-y-1 text-xs" dir="ltr">
                      <p className="font-semibold text-stone-900 dark:text-stone-100">
                        "{w.translationId}"
                      </p>
                      {w.maknaGandul && (
                        <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300">
                          Makna Gandul: <strong>{w.maknaGandul}</strong>
                        </p>
                      )}
                      <p className="text-[10px] text-stone-500 dark:text-stone-400">
                        Wazan: <strong className="font-arabic">{w.wazan}</strong> • Akar: <strong className="font-arabic">{w.akarKata}</strong>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
