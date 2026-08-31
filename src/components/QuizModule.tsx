import React, { useState } from 'react';
import { 
  GraduationCap, 
  X, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  RotateCcw, 
  Award, 
  ArrowRight,
  HelpCircle,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuizQuestion, SentenceAnalysis } from '../types';
import { DEFAULT_QUIZ_QUESTIONS } from '../data/defaultQuiz';

interface QuizModuleProps {
  isOpen: boolean;
  onClose: () => void;
  currentSentence?: SentenceAnalysis | null;
}

export const QuizModule: React.FC<QuizModuleProps> = ({
  isOpen,
  onClose,
  currentSentence,
}) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>(DEFAULT_QUIZ_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  if (!isOpen) return null;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      if (score + (selectedOption === currentQ.correctAnswerIndex ? 1 : 0) >= questions.length * 0.7) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const handleGenerateAiQuiz = async () => {
    setIsGeneratingAi(true);
    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contextText: currentSentence?.textHarakat || 'الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
          category: 'Nahwu, Shorof, Mantiq, Balaghah',
        }),
      });

      const data = await response.json();
      if (data.success && data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        handleRestart();
      }
    } catch (err) {
      console.error('Failed to generate quiz:', err);
    } finally {
      setIsGeneratingAi(false);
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
      <div className="relative z-50 w-full max-w-xl overflow-hidden rounded-2xl border border-[#e8e2d6] bg-[#fdfbf7] shadow-2xl transition-all dark:border-stone-800 dark:bg-stone-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#c5a059] bg-[#1a3a34] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c5a059] text-[#1a3a34]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Kuis Kaidah Santri (اختبار القواعد)
              </h3>
              <p className="text-xs text-stone-300">
                Uji Pemahaman I'rab, Wazan, Mantiq, dan Balaghah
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

        {/* Body */}
        <div className="p-6">
          {!isFinished ? (
            <div>
              {/* Progress & Badge */}
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#1a3a34] px-3 py-1 text-xs font-bold text-[#c5a059] shadow-2xs">
                  {currentQ.kaidahBadge}
                </span>
                <span className="text-xs font-bold text-[#a0947d]">
                  Soal {currentIndex + 1} dari {questions.length} • Skor: {score}
                </span>
              </div>

              {/* Arabic Snippet Box */}
              {currentQ.arabicSnippet && (
                <div className="mt-4 rounded-xl border border-[#e8e2d6] bg-white p-4 text-center dark:border-stone-700 dark:bg-stone-800/60 shadow-2xs">
                  <p className="font-arabic text-2xl font-bold text-[#1a3a34] dark:text-amber-100" dir="rtl">
                    {currentQ.arabicSnippet}
                  </p>
                  {currentQ.targetWord && (
                    <span className="mt-2 inline-block rounded bg-[#f5f0e8] border border-[#e8e2d6] px-2 py-0.5 text-xs font-semibold text-[#1a3a34] dark:bg-stone-700 dark:text-[#c5a059]">
                      Target Kata: {currentQ.targetWord}
                    </span>
                  )}
                </div>
              )}

              {/* Question Text */}
              <h4 className="mt-4 text-sm font-bold text-[#1a3a34] dark:text-stone-100">
                {currentQ.question}
              </h4>

              {/* Options */}
              <div className="mt-4 space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctAnswerIndex;

                  let btnStyle = 'border-[#e8e2d6] bg-white text-[#1a3a34] hover:bg-[#f8f5f0] hover:border-[#c5a059] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200';

                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold dark:bg-emerald-950 dark:text-emerald-200';
                    } else if (isChosen && !isCorrect) {
                      btnStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-bold dark:bg-rose-950 dark:text-rose-200';
                    } else {
                      btnStyle = 'border-[#e8e2d6] bg-[#f5f0e8] text-[#a0947d] opacity-60 dark:border-stone-800 dark:bg-stone-900';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left text-xs transition ${btnStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5f0e8] border border-[#e8e2d6] text-[10px] font-bold text-[#1a3a34] shadow-2xs dark:bg-stone-700 dark:text-stone-300">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {isAnswered && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      {isAnswered && isChosen && !isCorrect && <XCircle className="h-4 w-4 text-rose-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation upon answer */}
              {isAnswered && (
                <div className="mt-4 rounded-xl border border-[#e8e2d6] bg-white p-3.5 text-xs text-[#1a3a34] dark:border-stone-700 dark:bg-stone-800/80 dark:text-stone-200">
                  <span className="font-bold text-[#1a3a34] dark:text-[#c5a059]">
                    💡 Pembahasan Kaidah Ilmiah:
                  </span>
                  <p className="mt-1 leading-relaxed text-[#5d6d7e] dark:text-stone-300">{currentQ.explanation}</p>
                </div>
              )}

              {/* Next Button */}
              {isAnswered && (
                <div className="mt-5 flex justify-end">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 rounded-xl bg-[#c5a059] hover:bg-[#b08e4a] px-5 py-2.5 text-xs font-bold text-[#1a3a34] shadow-sm transition active:scale-95"
                  >
                    <span>{currentIndex < questions.length - 1 ? 'Soal Selanjutnya' : 'Lihat Hasil Akhir'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Results Screen */
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f5f0e8] text-[#c5a059] border border-[#e8e2d6] shadow-xs">
                <Award className="h-8 w-8 text-[#c5a059]" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-[#1a3a34] dark:text-stone-100">
                Alhamdulillah! Kuis Selesai
              </h4>
              <p className="mt-1 text-sm text-[#5d6d7e] dark:text-stone-400">
                Skor Anda: <strong className="text-[#1a3a34] dark:text-emerald-400">{score}</strong> dari <strong>{questions.length}</strong> benar ({Math.round((score / questions.length) * 100)}%)
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="flex items-center gap-2 rounded-xl border border-[#e8e2d6] bg-white px-4 py-2.5 text-xs font-bold text-[#1a3a34] transition hover:bg-[#f5f0e8] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ulangi Kuis</span>
                </button>

                <button
                  onClick={handleGenerateAiQuiz}
                  disabled={isGeneratingAi}
                  className="flex items-center gap-2 rounded-xl bg-[#c5a059] hover:bg-[#b08e4a] px-5 py-2.5 text-xs font-bold text-[#1a3a34] shadow-sm transition disabled:opacity-50 active:scale-95"
                >
                  {isGeneratingAi ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#1a3a34]" />
                      <span>Membuat Soal Baru...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-[#1a3a34]" />
                      <span>Buat Kuis Baru dari Teks Ini (AI)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
