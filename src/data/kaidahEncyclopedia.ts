import { KaidahEncyclopediaItem } from '../types';

export const KAIDAH_ENCYCLOPEDIA: KaidahEncyclopediaItem[] = [
  // NAHWU
  {
    id: 'k-nahwu-1',
    category: 'Nahwu',
    title: 'Pembagian Kalimat (Isim, Fi\'il, Harf)',
    arabicTerm: 'أَقْسَامُ الْكَلِمَةِ',
    summary: 'Setiap kata dalam bahasa Arab hanya terbagi menjadi 3 jenis: Isim, Fi\'il, dan Harf.',
    explanation: 'Kalimat dalam bahasa Arab adalah satuan kata. Isim adalah kata yang memiliki makna mandiri tanpa terikat waktu. Fi\'il adalah kata kerja yang terikat waktu (Madhi = lampau, Mudhari\' = sekarang/akan datang, Amr = perintah). Harf adalah kata tugas yang baru bermakna jelas saat bersambung dengan kata lain.',
    rules: [
      'Tanda Isim: Khofadh (kasrah/jar), Tanwin, kemasukan Alif Lam (Al-), kemasukan huruf Jar (Min, Ila, \'An, \'Ala, Fi, Rubba, Ba, Kaf, Lam), dan huruf Qasam (Wawu, Ba, Ta).',
      'Tanda Fi\'il: Kemasukan Qad (قد), Sin (سـ), Saufa (سوف), dan Ta\' Ta\'nits Sakinah (ـتْ).',
      'Tanda Harf: Tidak menerima tanda-tanda isim maupun tanda-tanda fi\'il.'
    ],
    examples: [
      {
        arabic: 'كَتَبَ الطَّالِبُ بِالْقَلَمِ',
        harakat: 'كَتَبَ (Fi\'il) - الطَّالِبُ (Isim ber-Al) - بِـ (Harf Jar) - الْقَلَمِ (Isim Majrur)',
        meaning: 'Siswa itu telah menulis dengan menggunakan pena.',
        analysis: 'Kataba adalah fi\'il madhi, At-Thalibu isim fa\'il marfu\', Bi harf jar, Al-Qalami isim majrur.'
      }
    ]
  },
  {
    id: 'k-nahwu-2',
    category: 'Nahwu',
    title: 'Tanda-tanda I\'rab (Rafa\', Nashab, Khafdh, Jazm)',
    arabicTerm: 'عَلَامَاتُ الإِعْرَابِ',
    summary: 'I\'rab adalah perubahan akhir kata karena perbedaan amil yang masuk.',
    explanation: 'Ada 4 macam I\'rab: Rafa\' (pokok: Dhammah), Nashab (pokok: Fathah), Khafdh/Jar (pokok: Kasrah - khusus isim), dan Jazm (pokok: Sukun - khusus fi\'il mudhari\').',
    rules: [
      'Tanda Rafa\': Dhammah (isim mufrad, jamak taksir, jamak mu\'annats salim, fi\'il mudhari\' shahih akhir), Wawu (jamak mudzakkar salim, asma\'ul khamsah), Alif (isim tatsniyah), Nun (af\'alul khamsah).',
      'Tanda Nashab: Fathah (mufrad, jamak taksir, fi\'il mudhari\' manshub), Alif (asma\'ul khamsah), Kasrah (jamak mu\'annats salim), Ya\' (tatsniyah, jamak mudzakkar salim), Hadzfun Nun (af\'alul khamsah manshubah).',
      'Tanda Khafdh/Jar: Kasrah (mufrad munsharif, jamak taksir, jamak muannats salim), Ya\' (asma\'ul khamsah, tatsniyah, jamak mudzakkar salim), Fathah (isim ghair munsharif).',
      'Tanda Jazm: Sukun (fi\'il mudhari\' shahih akhir), Hadzful Harfi (fi\'il mu\'tall akhir), Hadzfun Nun (af\'alul khamsah).'
    ],
    examples: [
      {
        arabic: 'جَاءَ أَبُوكَ الْعَالِمُ',
        harakat: 'جَاءَ (Mabni) - أَبُو (Rafa\' bil Wawu) - كَ (Mudhaf Ilaih) - الْعَالِمُ (Na\'at Dhammah)',
        meaning: 'Ayahmu yang alim itu telah datang.',
        analysis: 'Abuu marfu\' dengan wawu karena termasuk Asma\'ul Khamsah (Abun, Akhun, Hamun, Fuu, Dzu).'
      }
    ]
  },
  {
    id: 'k-nahwu-3',
    category: 'Nahwu',
    title: 'Marfu\'atul Asma\' (Mubtada\', Khabar, Fa\'il, Naibul Fa\'il)',
    arabicTerm: 'مَرْفُوعَاتُ الأَسْمَاءِ',
    summary: 'Isim-isim yang wajib dibaca rafa\' dalam struktur sintaksis Arab.',
    explanation: 'Meliputi 7 bab: Fa\'il, Naibul Fa\'il, Mubtada\', Khabar, Isim Kaana wa akhawatuha, Khabar Inna wa akhawatuha, dan Tawabi\' lil marfu\' (Na\'at, \'Athaf, Taukid, Badal).',
    rules: [
      'Mubtada\': Isim marfu\' yang sunyi dari amil lafzhi (terletak di awal jumlah ismiyyah).',
      'Khabar: Isim marfu\' yang disandarkan kepada mubtada\' untuk menyempurnakan makna kalimat.',
      'Fa\'il: Isim marfu\' yang terletak setelah fi\'il ma\'lum yang menunjukkan pelaku perbuatan.',
      'Naibul Fa\'il: Isim marfu\' pengganti fa\'il setelah fi\'ilnya diubah menjadi mabni majhul.'
    ],
    examples: [
      {
        arabic: 'ضُرِبَ زَيْدٌ فِي الْمَسْجِدِ',
        harakat: 'ضُرِبَ (Fi\'il Majhul) - زَيْدٌ (Naibul Fa\'il Marfu\') - فِي الْمَسْجِدِ (Jar Majrur)',
        meaning: 'Zaid telah dipukul di dalam masjid.',
        analysis: 'Zaidun dibaca rafa\' sebagai Naibul Fa\'il karena pelakunya tidak disebutkan.'
      }
    ]
  },

  // SHOROF
  {
    id: 'k-shorof-1',
    category: 'Shorof',
    title: '6 Bab Tsulatsi Mujarrad (Wazan Pokok)',
    arabicTerm: 'أَبْوَابُ الثُّلَاثِيِّ المُجَرَّدِ',
    summary: 'Pondasi perubahan kata kerja asal 3 huruf tanpa imbuhan.',
    explanation: 'Dirangkum dalam rumus syair masyhur santri: "Fathu Dhammin (فَعَلَ يَفْعُلُ), Fathu Kasrin (فَعَلَ يَفْعِلُ), Fathataani (فَعَلَ يَفْعَلُ), Kasru Fathin (فَعِلَ يَفْعَلُ), Dhammu Dhammin (فَعُلَ يَفْعُلُ), Kasrataani (فَعِلَ يَفْعِلُ)".',
    rules: [
      'Bab 1: فَعَلَ - يَفْعُلُ (Contoh: نَصَرَ - يَنْصُرُ)',
      'Bab 2: فَعَلَ - يَفْعِلُ (Contoh: ضَرَبَ - يَضْرِبُ)',
      'Bab 3: فَعَلَ - يَفْعَلُ (Contoh: فَتَحَ - يَفْتَحُ)',
      'Bab 4: فَعِلَ - يَفْعَلُ (Contoh: عَلِمَ - يَعْلَمُ)',
      'Bab 5: فَعُلَ - يَفْعُلُ (Contoh: حَسُنَ - يَحْسُنُ - khusus sifat lazimah)',
      'Bab 6: فَعِلَ - يَفْعِلُ (Contoh: حَسِبَ - يَحْسِبُ)'
    ],
    examples: [
      {
        arabic: 'نَصَرَ يَنْصُرُ نَصْرًا فَهُوَ نَاصِرٌ وَذَاكَ مَنْصُورٌ',
        harakat: 'نَصَرَ (Madhi) - يَنْصُرُ (Mudhari\') - نَصْرًا (Mashdar) - نَاصِرٌ (Isim Fa\'il) - مَنْصُورٌ (Isim Maf\'ul)',
        meaning: 'Dia telah menolong, sedang menolong, pertolongan, maka dia adalah penolong dan yang ditolong.',
        analysis: 'Tashrif istilahi lengkap bab 1 tsulatsi mujarrad.'
      }
    ]
  },
  {
    id: 'k-shorof-2',
    category: 'Shorof',
    title: '7 Macam Bina\' (Bina\' As-Sab\'ah)',
    arabicTerm: 'أَقْسَامُ البِنَاءِ السَّبْعَةِ',
    summary: 'Klasifikasi kata berdasarkan kondisi huruf asli (\'illat, hamzah, atau tadl\'if).',
    explanation: 'Bina\' menentukan apakah suatu kata mengalami perubahan I\'lal atau tetap utuh.',
    rules: [
      '1. Shahih Salim: Huruf aslinya selamat dari huruf \'illat (و-ا-ي), hamzah, dan tadl\'if (contoh: نَصَرَ, ضَرَبَ).',
      '2. Mahmuz: Salah satu huruf aslinya berupa hamzah (Fa: أَخَذَ, \'Ain: سَأَلَ, Lam: قَرَأَ).',
      '3. Mudha\'af: Huruf \'ain dan lam fi\'ilnya sama kembar lalu diidghamkan (contoh: مَدَّ asalnya مَدَدَ).',
      '4. Mithal: Huruf fa\' fi\'ilnya berupa huruf \'illat (Wawi: وَعَدَ, Ya\'i: يَسَرَ).',
      '5. Ajwaf: Huruf \'ain fi\'ilnya berupa huruf \'illat (Wawi: قَالَ asalnya قَوَلَ, Ya\'i: بَاعَ asalnya بَيَعَ).',
      '6. Naqish: Huruf lam fi\'ilnya berupa huruf \'illat (Wawi: غَزَا asalnya غَزَوَ, Ya\'i: رَمَى asalnya رَمَيَ).',
      '7. Lafif: Memiliki 2 huruf \'illat (Mafruq: وَقَى dipisah huruf shahih, Maqrun: طَوَى berjejer).'
    ],
    examples: [
      {
        arabic: 'قَالَ يَقُولُ قَوْلًا',
        harakat: 'قَالَ (Ajwaf Wawi asalnya قَوَلَ)',
        meaning: 'Dia telah berkata, sedang berkata, perkataan.',
        analysis: 'Mengalami I\'lal: Wawu berharakat fathah jatuh setelah fathah diganti menjadi alif (Qawala -> Qaala).'
      }
    ]
  },

  // MANTIQ
  {
    id: 'k-mantiq-1',
    category: 'Mantiq',
    title: 'Tashawwur, Tashdiq & Dalalah',
    arabicTerm: 'التَّصَوُّرُ وَالتَّصْدِيقُ وَالدَّلَالَاتُ',
    summary: 'Dua kutub dasar pengetahuan manusia dan cara lafadz menunjukkan makna.',
    explanation: 'Tashawwur adalah konsepsi murni tanpa penetapan hukum (misal: "Buku", "Langit"). Tashdiq adalah penetapan hukum antara subjek dan predikat yang memiliki nilai benar atau salah (misal: "Buku itu tebal"). Dalalah adalah pemahaman suatu makna dari lafadz.',
    rules: [
      'Dalalah Wadh\'iyyah Lafzhiyyah terbagi 3: Muthabaqah (menunjukkan seluruh makna kamus), Tadhammun (menunjukkan sebagian makna yang tercakup di dalamnya), dan Iltizam (menunjukkan konsekuensi logis di luar zatnya).',
      'Kulliyyatul Khamsah (5 Predikabel Universal): Jins (genus), Nau\' (spesies), Fashl (pembeda esensial), Khashshah (karakteristik unik), dan \'Aradh \'Aam (sifat aksidental umum).'
    ],
    examples: [
      {
        arabic: 'الْإِنْسَانُ حَيَوَانٌ نَاطِقٌ',
        harakat: 'الْإِنْسَانُ (Nau\') - حَيَوَانٌ (Jins) - نَاطِقٌ (Fashl)',
        meaning: 'Manusia adalah hewan (makhluk bernyawa) yang berpikir/berakal.',
        analysis: 'Contoh Hadd Taam (definisi hakiki sempurna) dalam ilmu Mantiq.'
      }
    ]
  },
  {
    id: 'k-mantiq-2',
    category: 'Mantiq',
    title: 'Al-Qadhiyyah (Proposisi) & Al-Qiyas (Silogisme)',
    arabicTerm: 'القَضَايَا وَالقِيَاسُ',
    summary: 'Struktur kalimat pernyataan logika dan cara menarik kesimpulan konklusif.',
    explanation: 'Qadhiyyah Hamliyyah tersusun dari Mauzu\' (Subjek), Mahmul (Predikat), dan Sur (Kuantor: Kulliyyah / Juz\'iyyah). Qiyas adalah susunan dua proposisi (Muqaddimah Sughra + Muqaddimah Kubra) yang melahirkan Natijah (kesimpulan pasti).',
    rules: [
      'Struktur Qiyas Formal: (1) Muqaddimah Sughra memuat Hadd Asghar (Term Minor), (2) Muqaddimah Kubra memuat Hadd Akbar (Term Mayor), (3) Hadd Ausath (Term Penengah) yang menghubungkan keduanya dan dieliminasi di Natijah.',
      'Contoh 4 Bentuk Asykalul Qiyas: Bentuk 1 (Ausath jadi Mahmul di Sughra dan Mauzu\' di Kubra - paling produktif).'
    ],
    examples: [
      {
        arabic: 'الْعَالَمُ مُتَغَيِّرٌ (صُغْرَى)، وَكُلُّ مُتَغَيِّرٍ حَادِثٌ (كُبْرَى) ⇐ فَالْعَالَمُ حَادِثٌ (نَتِيجَةٌ)',
        harakat: 'Al-\'Aalamu mutaghayyirun + Kullu mutaghayyirin haaditsun => Fal-\'Aalamu haaditsun.',
        meaning: 'Alam ini berubah-ubah (Premis Minor). Setiap yang berubah-ubah pasti baru/diciptakan (Premis Mayor). Maka: Alam semesta ini baru/ada penciptanya (Kesimpulan).',
        analysis: 'Silogisme Qiyas Iqtirani yang menjadi dalil teologis wujudnya Allah dalam ilmu Tauhid & Mantiq.'
      }
    ]
  },

  // BALAGHAH
  {
    id: 'k-balaghah-1',
    category: 'Balaghah',
    title: 'Ilmu Ma\'ani (Kalam Khabari & Insya\'i)',
    arabicTerm: 'عِلْمُ المَعَانِي - الخَبَرُ وَالإِنْشَاءُ',
    summary: 'Ilmu untuk mencocokkan susunan kalimat dengan tuntutan situasi dan psikologi mukhatab.',
    explanation: 'Kalam terbagi dua: Kalam Khabari (kalimat berita yang mengandung nilai benar/dusta) dan Kalam Insya\'i (kalimat yang maknanya baru tercipta saat diucapkan, tidak mengandung benar/dusta, seperti perintah, larangan, pertanyaan, angan-angan, dan seruan).',
    rules: [
      'Tingkatan Khabar: Ibtida\'i (tanpa taukid untuk mukhatab polos), Thalabi (1 taukid untuk mukhatab ragu), Inkari (lebih dari 1 taukid untuk mukhatab ingkar).',
      'Insya\' Thalabi: Amr (perintah), Nahyi (larangan), Istifham (tanya), Tamanni (angan-angan), Nida\' (panggilan).',
      'Uslub Qashr: Pembatasan makna dengan Innama, Nafyi + Istitsna\' (La... Illa), \'Athaf (La, Bal, Lakin), atau Taqdim ma haqqahu at-ta\'khir (Mendahulukan objek).'
    ],
    examples: [
      {
        arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        harakat: 'إِيَّاكَ (Maf\'ul Muqaddam) - نَعْبُدُ (Fi\'il Mudhari\')',
        meaning: 'Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan.',
        analysis: 'Uslub Qashr: Mendahulukan maf\'ul bih (Iyyaka) sebelum kata kerja (Na\'budu) berfaedah lil hashri wal ikhtishas (pengkhususan mutlak bahwa ibadah hanya untuk Allah semata).'
      }
    ]
  },
  {
    id: 'k-balaghah-2',
    category: 'Balaghah',
    title: 'Ilmu Bayan (Tashbih, Majaz, Isti\'arah, Kinayah)',
    arabicTerm: 'عِلْمُ البَيَانِ - التَّشْبِيهُ وَالمَجَازُ وَالكِنَايَةُ',
    summary: 'Ilmu menyampaikan satu makna dengan berbagai gaya ilustrasi imajinatif yang menawan.',
    explanation: 'Membahas perumpamaan (Tashbih), pinjaman kata metaforis (Isti\'arah), makna kiasan relasional (Majaz Mursal & Aqli), dan sindiran halus elegan (Kinayah).',
    rules: [
      '4 Rukun Tashbih: Musyabbah (yang diserupakan), Musyabbah Bih (pembanding), Adat Tashbih (seperti Kaf, Ka\'anna, Mitslu), Wajh Syibh (titik kesamaan).',
      'Tashbih Baligh: Tashbih yang dibuang adat dan wajh syibh-nya (contoh: Zaidun Asadun / Zaid adalah Singa).',
      'Isti\'arah Tashrihiyyah: Ditegaskan musyabbah bih-nya dan dibuang musyabbah-nya.',
      'Isti\'arah Makniyyah: Dibuang musyabbah bih-nya dan disisakan sifat lazimnya (Lawaazim).'
    ],
    examples: [
      {
        arabic: 'الْعِلْمُ كَالنُّورِ فِي الْهِدَايَةِ',
        harakat: 'الْعِلْمُ (Musyabbah) - كَـ (Adat) - النُّورِ (Musyabbah Bih) - فِي الْهِدَايَةِ (Wajh Syibh)',
        meaning: 'Ilmu itu laksana cahaya dalam hal memberi petunjuk.',
        analysis: 'Tashbih Mursal Mufashshal (Lengkap 4 rukun).'
      }
    ]
  },
  {
    id: 'k-balaghah-3',
    category: 'Balaghah',
    title: 'Ilmu Badi\' (Muhassinat Lafzhiyyah & Ma\'nawiyyah)',
    arabicTerm: 'عِلْمُ البَدِيعِ - المُحَسِّنَاتُ',
    summary: 'Seni mempercantik dan menghias kata serta makna setelah terpenuhinya syarat Ma\'ani dan Bayan.',
    explanation: 'Terbagi menjadi: Muhassinat Lafzhiyyah (keindahan bunyi/akustik lafadz) dan Muhassinat Ma\'nawiyyah (keindahan keteraturan makna dan kontras gagasan).',
    rules: [
      'Muhassinat Lafzhiyyah: Jinas (dua kata mirip lafadz beda makna: Jinas Taam & Ghair Taam), Saja\' (rima akhir kalimat yang selaras), Husnut Tashri\'.',
      'Muhassinat Ma\'nawiyyah: Thibaq (mempertemukan dua kata antonim/lawan kata: Thibaq Ijab & Salab), Muqabalah (mempertemukan dua kalimat yang masing-masing berlawanan secara runtut), Tauriyah (kata bermakna ganda: makna dekat & makna jauh yang dimaksud).'
    ],
    examples: [
      {
        arabic: 'فَلْيَضْحَكُوا قَلِيلًا وَلْيَبْكُوا كَثِيرًا',
        harakat: 'فَلْيَضْحَكُوا قَلِيلًا (Tertawa sedikit) vs وَلْيَبْكُوا كَثِيرًا (Menangis banyak)',
        meaning: 'Maka hendaklah mereka tertawa sedikit dan menangis banyak (QS. At-Taubah: 82).',
        analysis: 'Muqabalah: Yadhhakuu lawannya Yabkuu, dan Qaliilan lawannya Katsiiran secara simetris ganda.'
      }
    ]
  }
];
