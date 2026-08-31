import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  X, 
  Bot, 
  User, 
  Loader2, 
  BookOpen, 
  RotateCcw, 
  Layers, 
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { SentenceAnalysis, WordAnalysis } from '../types';

interface TanyaUstadzAiDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSentence: SentenceAnalysis | null;
  currentWord: WordAnalysis | null;
  initialPrompt?: string;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  'Kenapa lafadz ini dibaca Rafa\' / Manshub?',
  'Jelaskan kaidah wazan dan proses I\'lal pada fi\'il ini!',
  'Bagaimana susunan Mauzu\' & Mahmul dalam ilmu Mantiq?',
  'Apa rahasia keindahan sastra (Balaghah) pada kalimat ini?',
  'Beri contoh bait Alfiyyah / kaidah terkait!',
];

export const TanyaUstadzAiDrawer: React.FC<TanyaUstadzAiDrawerProps> = ({
  isOpen,
  onClose,
  currentSentence,
  currentWord,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Ahlan wa Sahlan ya Akhi/Ukhti santri! Saya adalah Khadimul Ilmi AI, siap mendampingi antum membedah dan memahami kaidah Nahwu, Shorof, Mantiq, dan Balaghah pada kitab turats. Silakan tanyakan hal yang ingin diperdalam!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask-ustadz-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query.trim(),
          contextArabic: currentSentence?.textHarakat || currentWord?.wordHarakat || 'Teks Kitab Gundul',
          contextDetail: {
            sentence: currentSentence,
            selectedWord: currentWord,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Gagal memproses jawaban.');
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.answer || 'Mohon maaf, terjadi kendala saat merumuskan jawaban.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: `⚠️ Maaf: ${err.message || 'Terjadi kesalahan jaringan.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Drawer Panel */}
      <div className="relative z-50 flex h-full w-full max-w-lg flex-col border-l border-[#e8e2d6] bg-[#fcfaf7] shadow-2xl backdrop-blur-md dark:border-stone-800 dark:bg-stone-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#c5a059] bg-[#1a3a34] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c5a059] text-[#1a3a34] shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                Tanya Ustadz & Pakar Turats AI
              </h3>
              <p className="text-[11px] text-stone-300">
                Diskusi Nahwu, Shorof, Mantiq, dan Balaghah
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

        {/* Current Context Card */}
        {(currentSentence || currentWord) && (
          <div className="border-b border-[#e8e2d6] bg-[#f5f0e8] px-5 py-2.5 dark:border-stone-800 dark:bg-stone-800/50">
            <span className="text-[10px] font-bold uppercase text-[#1a3a34] dark:text-[#c5a059]">
              Konteks Teks yang Sedang Dikaji:
            </span>
            <p className="font-arabic mt-0.5 text-base font-bold text-[#1a3a34] dark:text-amber-100 line-clamp-2" dir="rtl">
              {currentWord ? currentWord.wordHarakat : currentSentence?.textHarakat}
            </p>
          </div>
        )}

        {/* Messages List */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1a3a34] text-[#c5a059] text-xs font-bold shadow-2xs">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-xs shadow-2xs leading-relaxed ${
                    isUser
                      ? 'bg-[#1a3a34] text-white rounded-br-none'
                      : 'bg-white text-[#1a3a34] border border-[#e8e2d6] rounded-bl-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100'
                  }`}
                >
                  <div className="whitespace-pre-line font-medium">{msg.text}</div>
                  <span
                    className={`block mt-1 text-[9px] ${
                      isUser ? 'text-[#c5a059]' : 'text-[#a0947d]'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-[#1a3a34] dark:text-[#c5a059] p-2">
              <Loader2 className="h-4 w-4 animate-spin text-[#c5a059]" />
              <span className="font-semibold">Ustadz AI sedang mengkaji kaidah...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompt chips */}
        <div className="border-t border-[#e8e2d6] bg-[#f8f5f0] p-2.5 dark:border-stone-800 dark:bg-stone-900/80">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                disabled={isLoading}
                className="shrink-0 rounded-full border border-[#e8e2d6] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1a3a34] transition hover:bg-[#c5a059]/20 disabled:opacity-50 dark:border-stone-700 dark:bg-stone-800 dark:text-amber-300"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="border-t border-[#e8e2d6] bg-white p-3.5 dark:border-stone-800 dark:bg-stone-900">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tanyakan kaidah tarkib, wazan, mantiq, balaghah..."
              disabled={isLoading}
              className="flex-1 rounded-xl border border-[#e8e2d6] bg-[#f5f0e8] px-3.5 py-2.5 text-xs text-[#1a3a34] placeholder-[#a0947d] focus:border-[#c5a059] focus:bg-white focus:outline-hidden dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c5a059] hover:bg-[#b08e4a] text-[#1a3a34] shadow-xs transition disabled:opacity-50 active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
