import React, { useState, useEffect } from 'react';
import { DEFAULT_KITABS } from './data/defaultKitabs';
import { 
  KitabChapter, 
  SentenceAnalysis, 
  WordAnalysis, 
  ReadingMode, 
  ThemeMode, 
  ArabicFont 
} from './types';
import { Header } from './components/Header';
import { KitabSidebar } from './components/KitabSidebar';
import { KitabReader } from './components/KitabReader';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { WordInspectorModal } from './components/WordInspectorModal';
import { CustomKitabModal } from './components/CustomKitabModal';
import { TanyaUstadzAiDrawer } from './components/TanyaUstadzAiDrawer';
import { QuizModule } from './components/QuizModule';
import { KaidahDictionaryModal } from './components/KaidahDictionaryModal';
import { playArabicSpeech, stopArabicSpeech } from './utils/audioHelper';

export default function App() {
  // State for Kitab library
  const [chapters, setChapters] = useState<KitabChapter[]>(() => {
    try {
      const saved = localStorage.getItem('kitab_gundul_custom_chapters');
      if (saved) {
        const custom = JSON.parse(saved);
        return [...DEFAULT_KITABS, ...custom];
      }
    } catch (e) {
      console.warn('Failed to load custom chapters from localStorage', e);
    }
    return DEFAULT_KITABS;
  });

  const [activeChapterId, setActiveChapterId] = useState<string>(DEFAULT_KITABS[0].id);
  const [selectedSentenceId, setSelectedSentenceId] = useState<string>(
    DEFAULT_KITABS[0].sentences[0]?.id || ''
  );
  const [selectedWord, setSelectedWord] = useState<WordAnalysis | null>(null);

  // Appearance & Reader Configuration
  const [readingMode, setReadingMode] = useState<ReadingMode>('gundul');
  const [themeMode, setThemeMode] = useState<ThemeMode>('kuning');
  const [arabicFont, setArabicFont] = useState<ArabicFont>('Amiri');
  const [fontSize, setFontSize] = useState<number>(28);

  // Modals and Drawers
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState<boolean>(false);
  const [isEncyclopediaOpen, setIsEncyclopediaOpen] = useState<boolean>(false);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isAiTanyaOpen, setIsAiTanyaOpen] = useState<boolean>(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string>('');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  // Find active chapter & active sentence
  const activeChapter = chapters.find((ch) => ch.id === activeChapterId) || chapters[0];
  const activeSentence =
    activeChapter?.sentences.find((s) => s.id === selectedSentenceId) ||
    activeChapter?.sentences[0] ||
    null;

  // Sync active sentence when chapter changes
  useEffect(() => {
    if (activeChapter && activeChapter.sentences.length > 0) {
      if (!activeChapter.sentences.some((s) => s.id === selectedSentenceId)) {
        setSelectedSentenceId(activeChapter.sentences[0].id);
      }
    }
  }, [activeChapterId, activeChapter, selectedSentenceId]);

  // Dark mode HTML class sync
  useEffect(() => {
    if (themeMode === 'night') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode]);

  // Handle adding custom analyzed kitab
  const handleAddCustomKitab = (newChapter: KitabChapter) => {
    setChapters((prev) => {
      const updated = [newChapter, ...prev];
      try {
        const customOnly = updated.filter((ch) => ch.category === 'Kustom' || ch.id.startsWith('custom-'));
        localStorage.setItem('kitab_gundul_custom_chapters', JSON.stringify(customOnly));
      } catch (e) {
        console.warn('Failed to save custom chapters to localStorage', e);
      }
      return updated;
    });
    setActiveChapterId(newChapter.id);
    if (newChapter.sentences.length > 0) {
      setSelectedSentenceId(newChapter.sentences[0].id);
    }
  };

  // Trigger AI inquiry for a specific sentence
  const handleAskAiForSentence = (sentence: SentenceAnalysis, promptFocus: string) => {
    setAiInitialPrompt(promptFocus);
    setIsAiTanyaOpen(true);
  };

  // Trigger AI inquiry for a specific word
  const handleAskAiForWord = (word: WordAnalysis) => {
    setAiInitialPrompt(
      `Tolong jelaskan secara mendalam i'rab, wazan, kedudukan tarkib, dan alasan kaidah untuk kata "${word.wordHarakat}" (${word.translationId}) pada teks ini!`
    );
    setIsAiTanyaOpen(true);
  };

  // Audio reader toggle for current sentence or entire chapter
  const handleToggleAudio = async () => {
    if (isAudioPlaying) {
      stopArabicSpeech();
      setIsAudioPlaying(false);
    } else if (activeSentence) {
      setIsAudioPlaying(true);
      await playArabicSpeech(activeSentence.textHarakat || activeSentence.textGundul, 0.85);
      setIsAudioPlaying(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      themeMode === 'night' ? 'bg-stone-950 text-stone-100' : 'bg-[#fdfbf7] text-[#1a3a34]'
    }`}>
      {/* Top Application Header */}
      <Header
        readingMode={readingMode}
        setReadingMode={setReadingMode}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        arabicFont={arabicFont}
        setArabicFont={setArabicFont}
        fontSize={fontSize}
        setFontSize={setFontSize}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        onOpenEncyclopedia={() => setIsEncyclopediaOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenAiTanya={() => {
          setAiInitialPrompt('');
          setIsAiTanyaOpen(true);
        }}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      {/* Main Workspace Layout */}
      <main className="mx-auto max-w-7xl px-3 py-6 sm:px-6 space-y-8">
        {/* Kitab Reader View */}
        {activeChapter && (
          <KitabReader
            chapter={activeChapter}
            selectedSentenceId={selectedSentenceId}
            onSelectSentence={(sentence) => setSelectedSentenceId(sentence.id)}
            onSelectWord={(word) => setSelectedWord(word)}
            readingMode={readingMode}
            themeMode={themeMode}
            arabicFont={arabicFont}
            fontSize={fontSize}
            onOpenAiTanya={() => setIsAiTanyaOpen(true)}
          />
        )}

        {/* 4-Sciences Analysis Dashboard for Active Sentence */}
        <section id="analysis-dashboard-section" className="scroll-mt-20">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1a3a34] dark:text-[#c5a059]">
              Pembedahan Komprehensif 4 Ilmu (Nahwu • Shorof • Mantiq • Balaghah)
            </h2>
            <span className="text-xs text-[#a0947d] dark:text-stone-400">
              Otomatis & Terjemahan Interlinear
            </span>
          </div>

          <AnalysisDashboard
            sentence={activeSentence}
            onSelectWord={(word) => setSelectedWord(word)}
            onAskAiForSentence={handleAskAiForSentence}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#e8e2d6] bg-[#f8f5f0] py-6 text-center text-xs text-[#5d6d7e] dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-400">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-semibold text-[#1a3a34] dark:text-[#c5a059]">
            Kitabi - Aplikasi Pembaca Kitab Gundul & Pembedah Kaidah 4 Ilmu Alat
          </p>
          <p className="mt-1 text-[11px] text-[#a0947d] dark:text-stone-400">
            Mempermudah pembelajaran Ilmu Nahwu, Shorof, Mantiq, dan Balaghah berbasis teks Turats klasik dengan dukungan kecerdasan buatan.
          </p>
        </div>
      </footer>

      {/* Modals and Drawers */}
      <KitabSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        chapters={chapters}
        activeChapterId={activeChapterId}
        onSelectChapter={(id) => setActiveChapterId(id)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
      />

      <WordInspectorModal
        word={selectedWord}
        onClose={() => setSelectedWord(null)}
        onAskAi={handleAskAiForWord}
      />

      <CustomKitabModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        onAddCustomKitab={handleAddCustomKitab}
      />

      <TanyaUstadzAiDrawer
        isOpen={isAiTanyaOpen}
        onClose={() => {
          setIsAiTanyaOpen(false);
          setAiInitialPrompt('');
        }}
        currentSentence={activeSentence}
        currentWord={selectedWord}
        initialPrompt={aiInitialPrompt}
      />

      <QuizModule
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        currentSentence={activeSentence}
      />

      <KaidahDictionaryModal
        isOpen={isEncyclopediaOpen}
        onClose={() => setIsEncyclopediaOpen(false)}
      />
    </div>
  );
}
