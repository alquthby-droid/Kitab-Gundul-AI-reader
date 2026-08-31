export type KitabCategory = 
  | 'Nahwu' 
  | 'Shorof' 
  | 'Mantiq' 
  | 'Balaghah' 
  | 'Fiqih' 
  | 'Akhlaq' 
  | 'Hadits' 
  | 'Kustom';

export type ReadingMode = 'gundul' | 'harakat' | 'gandul' | 'interlinear';
export type ThemeMode = 'kuning' | 'cream' | 'night' | 'white';
export type ArabicFont = 'Amiri' | 'Scheherazade New' | 'Amiri Quran';

export interface WordAnalysis {
  id: string;
  wordGundul: string;
  wordHarakat: string;
  translationId: string;
  maknaGandul: string; // e.g. "utawi [مـ]", "iku [خـ]", "sopo [فـ]", "ing [مـ]", "kalawan [بـ]"
  partOfSpeech: 'Isim' | 'Fi\'il' | 'Harf' | 'Harf + Isim' | 'Harf + Dhomir' | string;
  irab: 'Rafa\'' | 'Nashab' | 'Khafdh/Jar' | 'Jazm' | 'Mabni' | string;
  tandaIrab: string; // e.g. "Dhammah Zhahirah", "Fathah", "Kasrah", "Sukun", "Mabni Fathah"
  kedudukan: string; // e.g. "Mubtada'", "Khabar", "Fa'il", "Maf'ul Bih", "Mudhaf Ilaih", "Isim Majrur", "Fi'il Madhi"
  wazan: string; // e.g. "فَاعِلٌ", "فَعَلَ", "مَفْعُولٌ", "تَفْعِيلٌ"
  akarKata: string; // 3 huruf asal e.g. "ك-ت-ب"
  bina: string; // e.g. "Shahih Salim", "Mahmuz", "Mudha'af", "Mithal Wawi", "Ajwaf", "Naqish", "Lafif"
  shighah: string; // e.g. "Fi'il Madhi", "Fi'il Mudhari'", "Isim Fa'il", "Mashdar Sharih", "Isim Makan"
  kaidahNahwuNote?: string;
  kaidahShorofNote?: string;
}

export interface TarkibTreeNode {
  id: string;
  label: string;
  lafadz: string;
  role: string;
  color?: string;
  children?: TarkibTreeNode[];
}

export interface TashrifTableItem {
  madhi: string;
  mudhari: string;
  mashdar: string;
  fail: string;
  maful: string;
  amr: string;
  nahyi: string;
  makan: string;
  zaman: string;
  alat: string;
}

export interface SentenceAnalysis {
  id: string;
  textGundul: string;
  textHarakat: string;
  translation: string;
  words: WordAnalysis[];
  tarkibTree?: TarkibTreeNode[];
  nahwuAnalysis: {
    jumlahType: 'Jumlah Ismiyyah' | 'Jumlah Fi\'liyyah' | 'Syibhul Jumlah';
    ringkasanIrob: string;
    kaidahUtama: string[];
    tarkibDetail: {
      lafadz: string;
      kedudukan: string;
      irob: string;
      tanda: string;
      alasan: string;
    }[];
  };
  shorofAnalysis: {
    kalimatFiil: {
      kalimah: string;
      wazan: string;
      bab: string;
      akar: string;
      bina: string;
      shighah: string;
      faedahWazan: string;
      tashrifIstilahi?: TashrifTableItem;
    }[];
    kaidahIlal?: string[];
  };
  mantiqAnalysis: {
    jenisQadhiyyah: 'Qadhiyyah Hamliyyah' | 'Qadhiyyah Syarthiyyah Muttashilah' | 'Qadhiyyah Syarthiyyah Munfashilah' | 'Mu\'arraf / Ta\'rif' | 'Qiyas & Istidlal';
    mauzu: string; // Subjek (الموضوع)
    mahmul: string; // Predikat (المحمول)
    sur: string; // Kuantor e.g. "Kulliyyah Mujabah (كل...)", "Juz'iyyah", "Muhmalah"
    dalalah: string; // e.g. "Dalalah Lafzhiyyah Wadh'iyyah Muthabaqah"
    taarif?: {
      jenisTaarif: string; // e.g. "Hadd Taam", "Hadd Naqis", "Rosm Taam", "Rosm Naqis"
      hadAuRosm: string;
      syarah: string;
    };
    syarahMantiq: string;
  };
  balaghahAnalysis: {
    ilmuMaani: {
      jenisKalam: string; // "Kalam Khabari (Ibtida'i / Thalabi / Inkari)" / "Kalam Insya'i Thalabi"
      tujuanKalam: string; // e.g. "Faidatul Khabar", "Lazimul Faidah", "Al-Amr", "At-Tamanni"
      uslub: string;
      keterangan: string;
    };
    ilmuBayan: {
      jenisBayan: 'Tashbih' | 'Majaz Mursal' | 'Majaz Aqli' | 'Isti\'arah' | 'Kinayah' | 'Kalam Hakiki' | string;
      rincian?: {
        musyabbah?: string;
        musyabbahBih?: string;
        adat?: string;
        wajhSyibh?: string;
        qarinah?: string;
        alaqah?: string;
      };
      penjelasan: string;
    };
    ilmuBadi: {
      muhassinat: string[]; // e.g. ["Jinas Ghair Taam", "Thibaq Ijab", "Saja'"]
      penjelasan: string;
    };
    fashahahDanIjaz: string;
  };
}

export interface KitabChapter {
  id: string;
  titleArabic: string;
  titleLatin: string;
  author: string;
  category: KitabCategory;
  description: string;
  tag?: string;
  sentences: SentenceAnalysis[];
}

export interface QuizQuestion {
  id: string;
  type: 'irab' | 'kedudukan' | 'wazan' | 'mantiq' | 'balaghah';
  question: string;
  arabicSnippet: string;
  targetWord?: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  kaidahBadge: string;
}

export interface KaidahEncyclopediaItem {
  id: string;
  category: 'Nahwu' | 'Shorof' | 'Mantiq' | 'Balaghah';
  title: string;
  arabicTerm: string;
  summary: string;
  explanation: string;
  rules: string[];
  examples: {
    arabic: string;
    harakat: string;
    meaning: string;
    analysis: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  contextSnippet?: string;
}
