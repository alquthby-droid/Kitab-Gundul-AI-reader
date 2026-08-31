import { QuizQuestion } from '../types';

export const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    type: 'irab',
    question: 'Tentukan tanda I\'rab dan kedudukan kata "الْمُفِيدُ" pada kalimat berikut:',
    arabicSnippet: 'اَلْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
    targetWord: 'الْمُفِيدُ',
    options: [
      'Na\'at marfu\' dengan tanda Dhammah Zhahirah',
      'Khabar mubtada\' marfu\' dengan tanda Dhammah',
      'Maf\'ul bih manshub dengan tanda Fathah',
      'Mudhaf ilaih majrur dengan tanda Kasrah'
    ],
    correctAnswerIndex: 0,
    explanation: 'Kata "الْمُفِيدُ" berkedudukan sebagai Na\'at Tsani (sifat kedua) bagi "اللَّفْظُ", sehingga wajib mengikuti maushuf-nya dalam i\'rab Rafa\' dengan tanda Dhammah Zhahirah.',
    kaidahBadge: 'Nahwu: At-Tawabi\' (Na\'at)'
  },
  {
    id: 'q-2',
    type: 'wazan',
    question: 'Apa wazan shorof dan bina\' dari kata kerja "جَاءَ" ?',
    arabicSnippet: 'وَحَرْفٌ جَاءَ لِمَعْنًى',
    targetWord: 'جَاءَ',
    options: [
      'Wazan فَعَلَ dengan bina\' Ajwaf Ya\'i dan Mahmuz Lam (Asalnya جَيَأَ)',
      'Wazan فَعِلَ dengan bina\' Mithal Wawi (Asalnya وَجَأَ)',
      'Wazan أَفْعَلَ dengan bina\' Shahih Salim',
      'Wazan فَعَّلَ dengan bina\' Mudha\'af'
    ],
    correctAnswerIndex: 0,
    explanation: 'Kata "جَاءَ" berwazan فَعَلَ dari bab 2 (جَاءَ - يَجِيءُ). Memiliki dua illat: Ajwaf Ya\'i (karena \'ain fi\'ilnya huruf ya\' ج-ي-ء) dan Mahmuz Lam (karena lam fi\'ilnya hamzah). Asal katanya adalah جَيَأَ yang mengalami I\'lal qalb ya\' menjadi alif.',
    kaidahBadge: 'Shorof: Bina\' Ajwaf & I\'lal'
  },
  {
    id: 'q-3',
    type: 'mantiq',
    question: 'Dalam ilmu Mantiq, definisi kalimat "Al-Insanu hayawanun nathiq" (Manusia adalah hewan yang berpikir) diklasifikasikan sebagai:',
    arabicSnippet: 'الْإِنْسَانُ حَيَوَانٌ نَاطِقٌ',
    targetWord: 'حَيَوَانٌ نَاطِقٌ',
    options: [
      'Hadd Taam (Definisi Sempurna: Jins Qorib + Fashl Dhati)',
      'Rosm Taam (Definisi dengan Jins Qorib + Khashshah)',
      'Hadd Naqis (Hanya menyebut Fashl saja)',
      'Ta\'rif Lafzhi (Penjelasan sinonim kamus)'
    ],
    correctAnswerIndex: 0,
    explanation: 'Hadd Taam adalah definisi tertinggi dalam logika Mantiq yang memadukan Jins Qorib ("Hayawan / makhluk berjiwa perasa") dengan Fashl Dhati ("Nathiq / berakal budi") yang memisahkan manusia dari seluruh spesies hewan lainnya.',
    kaidahBadge: 'Mantiq: At-Ta\'rifat (Hadd Taam)'
  },
  {
    id: 'q-4',
    type: 'balaghah',
    question: 'Uslub apakah yang terkandung dalam firman Allah / lafadz: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ" ?',
    arabicSnippet: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    targetWord: 'إِنَّمَا',
    options: [
      'Uslub Al-Qashr wal Hashr (Pembatasan makna dengan Innama)',
      'Uslub At-Tashbih al-Baleigh',
      'Uslub Al-Isti\'arah al-Makniyyah',
      'Uslub At-Thibaq as-Salab'
    ],
    correctAnswerIndex: 0,
    explanation: 'Penggunaan kata "إِنَّمَا" dalam Ilmu Ma\'ani adalah salah satu sarana Qashr (Adawatul Qashr) terkuat yang menetapkan hukum sahnya amal hanya dengan niat dan menafikan keabsahannya tanpa niat.',
    kaidahBadge: 'Balaghah: Ilmu Ma\'ani (Al-Qashr)'
  },
  {
    id: 'q-5',
    type: 'kedudukan',
    question: 'Apakah kedudukan sintaksis kata "شَهَادَةُ" pada kutipan Safinatun Najah berikut?',
    arabicSnippet: 'أَرْكَانُ الْإِسْلَامِ خَمْسَةٌ: شَهَادَةُ أَنْ لَا إِلَهَ إِلَّا اللهُ',
    targetWord: 'شَهَادَةُ',
    options: [
      'Badal Ba\'dh min Kull dari kata "خَمْسَةٌ" (atau Khabar mubtada\' mahdzuf)',
      'Maf\'ul bih dari fi\'il mahdzuf',
      'Mudhaf ilaih bagi kata Arkan',
      'Hal manshub'
    ],
    correctAnswerIndex: 0,
    explanation: 'Kata "شَهَادَةُ" berkedudukan sebagai Badal Ba\'dh min Kull (Badal Tafshil) marfu\' yang merinci bilangan global "خَمْسَةٌ", atau berkedudukan sebagai Khabar bagi mubtada\' yang dibuang: "(Awwaluha) Syahaadatu...".',
    kaidahBadge: 'Nahwu: Al-Badal'
  },
  {
    id: 'q-6',
    type: 'balaghah',
    question: 'Di antara pilihan berikut, manakah contoh "Muhassinat Lafzhiyyah" berupa Jinas Taam?',
    arabicSnippet: 'وَيَوْمَ تَقُومُ السَّاعَةُ يُقْسِمُ الْمُجْرِمُونَ مَا لَبِثُوا غَيْرَ سَاعَةٍ',
    targetWord: 'السَّاعَةُ ... سَاعَةٍ',
    options: [
      'Kata "السَّاعَةُ" (Hari Kiamat) dan "سَاعَةٍ" (Kurun waktu sesaat)',
      'Kata "الْخَفْضِ" dan "التَّنْوِينِ"',
      'Kata "يَضْحَكُوا" dan "يَبْكُوا"',
      'Kata "الْإِدْرَاكُ" dan "التَّصْدِيقُ"'
    ],
    correctAnswerIndex: 0,
    explanation: 'Jinas Taam terjadi ketika dua kata persis sama susunan huruf, jenis huruf, harakat, dan urutan hurufnya namun berbeda arti total: As-Sa\'ah pertama bermakna Hari Kiamat, sedangkan Sa\'ah kedua bermakna sejenak waktu.',
    kaidahBadge: 'Balaghah: Ilmu Badi\' (Al-Jinas)'
  }
];
