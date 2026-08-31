import { KitabChapter } from '../types';

export const DEFAULT_KITABS: KitabChapter[] = [
  {
    id: 'ajurrumiyyah-kalam',
    titleArabic: 'مَتْنُ الآجُرُّومِيَّةِ - بَابُ الكَلَامِ وَالإِعْرَابِ',
    titleLatin: 'Matan Al-Ajurrumiyyah - Bab Al-Kalam & Al-I\'rab',
    author: 'Syaikh Abu Abdillah Muhammad bin Dawud Ash-Shinhaji (Ibnu Ajurrum)',
    category: 'Nahwu',
    tag: 'Dasar Nahwu & I\'rab',
    description: 'Kitab rujukan primer nahwu pesantren yang menguraikan definisi kalam, pembagian kalimat (isim, fi\'il, harf), dan bab I\'rab.',
    sentences: [
      {
        id: 'aj-1',
        textGundul: 'الكلام هو اللفظ المركب المفيد بالوضع وأقسامه ثلاثة اسم وفعل وحرف جاء لمعنى',
        textHarakat: 'اَلْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ، وَأَقْسَامُهُ ثَلَاثَةٌ: اِسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى',
        translation: 'Kalam (dalam istilah nahwu) adalah lafadz yang tersusun, berfaedah (memberikan kepahaman lengkap), dengan disengaja berbahasa Arab. Dan pembagian kalam itu ada tiga: isim (kata benda/nama), fi\'il (kata kerja), dan harf (kata tugas/hubung) yang memiliki makna.',
        words: [
          {
            id: 'w-aj-1-1',
            wordGundul: 'الكلام',
            wordHarakat: 'اَلْكَلَامُ',
            translationId: 'Kalam (ucapan terstruktur)',
            maknaGandul: 'utawi kalam [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\'',
            wazan: 'فَعَالٌ',
            akarKata: 'ك-ل-م',
            bina: 'Shahih Salim',
            shighah: 'Isim Jins / Mashdar',
            kaidahNahwuNote: 'Mubtada\' marfu\' dengan tanda dhammah karena isim mufrad.',
            kaidahShorofNote: 'Berasal dari fi\'il kalama - yukallimu - takliman / kalam.'
          },
          {
            id: 'w-aj-1-2',
            wordGundul: 'هو',
            wordHarakat: 'هُوَ',
            translationId: 'ia / adalah',
            maknaGandul: 'iku [خـ / ضمير فصل]',
            partOfSpeech: 'Isim',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah fi Mahalli Rafa\'',
            kedudukan: 'Dhamir Fashl / Mubtada Tsani',
            wazan: '-',
            akarKata: '-',
            bina: 'Mabni',
            shighah: 'Dhamir Munfashil',
            kaidahNahwuNote: 'Dhamir fashl penguat antara mubtada\' dan khabar ma\'rifat.'
          },
          {
            id: 'w-aj-1-3',
            wordGundul: 'اللفظ',
            wordHarakat: 'اللَّفْظُ',
            translationId: 'lafadz (suara berhuruf)',
            maknaGandul: 'lafadz [خـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Khabar Mubtada\'',
            wazan: 'فَعْلٌ',
            akarKata: 'ل-ف-ظ',
            bina: 'Shahih Salim',
            shighah: 'Mashdar / Isim',
            kaidahNahwuNote: 'Khabar lil mubtada\' marfu\' tanda dhammah.'
          },
          {
            id: 'w-aj-1-4',
            wordGundul: 'المركب',
            wordHarakat: 'الْمُرَكَّبُ',
            translationId: 'yang tersusun',
            maknaGandul: 'kang den susun [نعت]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Na\'at / Sifat Awwal',
            wazan: 'مُفَعَّلٌ',
            akarKata: 'ر-ك-ب',
            bina: 'Shahih Salim',
            shighah: 'Isim Maf\'ul (dari Rakkaba)',
            kaidahNahwuNote: 'Sifat mengikuti maushuf dalam i\'rab rafa\' dan ta\'rif.'
          },
          {
            id: 'w-aj-1-5',
            wordGundul: 'المفيد',
            wordHarakat: 'الْمُفِيدُ',
            translationId: 'yang memberi faedah/pemahaman',
            maknaGandul: 'kang maedahi [نعت ثاني]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Na\'at Tsani',
            wazan: 'مُفْعِلٌ',
            akarKata: 'ف-ي-د',
            bina: 'Ajwaf Ya\'i',
            shighah: 'Isim Fa\'il (dari Afaada - Yufiidu)',
            kaidahNahwuNote: 'Sifat kedua dari al-lafzhu.'
          },
          {
            id: 'w-aj-1-6',
            wordGundul: 'بالوضع',
            wordHarakat: 'بِالْوَضْعِ',
            translationId: 'dengan disengaja / wadh\'ul \'Arabi',
            maknaGandul: 'kelawan sengaja / wadh\'i [جار ومجرور]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Jar wa Majrur Muta\'alliq bil Mufid',
            wazan: 'فَعْلٌ',
            akarKata: 'و-ض-ع',
            bina: 'Mithal Wawi',
            shighah: 'Mashdar',
            kaidahNahwuNote: 'Ba harf jar, al-wadh\'i isim majrur.'
          },
          {
            id: 'w-aj-1-7',
            wordGundul: 'وأقسامه',
            wordHarakat: 'وَأَقْسَامُهُ',
            translationId: 'dan pembagiannya',
            maknaGandul: 'lan utawi piro-piro bageane kalam [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\' Ma\'tuf / Musta\'naf',
            wazan: 'أَفْعَالٌ',
            akarKata: 'ق-س-م',
            bina: 'Shahih Salim',
            shighah: 'Jamak Taksir (Qismun -> Aqsaamun)',
            kaidahNahwuNote: 'Mubtada\', ha dhamir muttashil fi mahalli jar mudhaf ilaih.'
          },
          {
            id: 'w-aj-1-8',
            wordGundul: 'ثلاثة',
            wordHarakat: 'ثَلَاثَةٌ',
            translationId: 'tiga macam',
            maknaGandul: 'iku telu [خـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Khabar Mubtada\'',
            wazan: 'فَعَالَةٌ',
            akarKata: 'ث-ل-ث',
            bina: 'Shahih Salim',
            shighah: '\'Adad Asli',
            kaidahNahwuNote: 'Khabar marfu\' tanda dhammah.'
          },
          {
            id: 'w-aj-1-9',
            wordGundul: 'اسم',
            wordHarakat: 'اِسْمٌ',
            translationId: 'isim (kata benda)',
            maknaGandul: 'siji isim [بدل / خبر لمبتدأ محذوف]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Badal Ba\'dh / Khabar Mubtada\' Mahdzuf',
            wazan: 'إِفْعٌ (أصله سِمْوٌ)',
            akarKata: 'س-م-و',
            bina: 'Naqish Wawi',
            shighah: 'Isim',
            kaidahNahwuNote: 'Badal tafshil dari tsalatsah.'
          },
          {
            id: 'w-aj-1-10',
            wordGundul: 'وفعل',
            wordHarakat: 'وَفِعْلٌ',
            translationId: 'dan fi\'il (kata kerja)',
            maknaGandul: 'lan fi\'il [معطوف]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Ma\'tuf',
            wazan: 'فِعْلٌ',
            akarKata: 'ف-ع-ل',
            bina: 'Shahih Salim',
            shighah: 'Mashdar / Isim Jins',
            kaidahNahwuNote: 'Ma\'tuf \'ala Ism marfu\'.'
          },
          {
            id: 'w-aj-1-11',
            wordGundul: 'وحرف',
            wordHarakat: 'وَحَرْفٌ',
            translationId: 'dan harf (kata tugas/sambung)',
            maknaGandul: 'lan huruf [معطوف]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Ma\'tuf',
            wazan: 'فَعْلٌ',
            akarKata: 'ح-ر-ف',
            bina: 'Shahih Salim',
            shighah: 'Isim Jins',
            kaidahNahwuNote: 'Ma\'tuf \'ala Ism.'
          },
          {
            id: 'w-aj-1-12',
            wordGundul: 'جاء',
            wordHarakat: 'جَاءَ',
            translationId: 'ia datang / ada',
            maknaGandul: 'kang teko opo huruf [نعت]',
            partOfSpeech: 'Fi\'il',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah',
            kedudukan: 'Fi\'il Madhi (Jumlah Na\'at)',
            wazan: 'فَعَلَ',
            akarKata: 'ج-ي-ء',
            bina: 'Ajwaf Ya\'i & Mahmuz Lam',
            shighah: 'Fi\'il Madhi',
            kaidahNahwuNote: 'Fi\'il madhi, fa\'il dhamir mustatir, jumlah fi\'liyyah fi mahalli rafa\' na\'at li harf.'
          },
          {
            id: 'w-aj-1-13',
            wordGundul: 'لمعنى',
            wordHarakat: 'لِمَعْنًى',
            translationId: 'untuk suatu makna',
            maknaGandul: 'kerono makna [جار ومجرور]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Muqaddarah \'alal Alif (Li at-Ta\'adzur)',
            kedudukan: 'Jar wa Majrur Muta\'alliq bi Jaa\'a',
            wazan: 'مَفْعَلٌ',
            akarKata: 'ع-ن-ي',
            bina: 'Naqish Ya\'i',
            shighah: 'Mashdar Mimi / Isim Maqshur',
            kaidahNahwuNote: 'Majrur li karena isim maqshur tanda kasrah muqaddarah.'
          }
        ],
        nahwuAnalysis: {
          jumlahType: 'Jumlah Ismiyyah',
          ringkasanIrob: 'Kalimat ini tersusun dari dua jumlah ismiyyah beruntun yang dihubungkan oleh wawu \'athaf: (1) "Al-Kalamu huwa al-lafzhu..." (Mubtada\' + Dhamir Fashl + Khabar + 2 Sifat + Syibhul Jumlah), dan (2) "Wa aqsaamuhu tsalaatsatun..." (Mubtada\' Mudhaf + Khabar + Badal Tafshil).',
          kaidahUtama: [
            'Arkanul Kalam: Lafadz (suara), Murakkab (tarkib minimal 2 kata), Mufid (faedah sempurna yang mendiamkan pendengar), Bil Wadh\'i (disengaja/bahasa Arab).',
            'Kaidah Mubtada\' & Khabar: Keduanya wajib marfu\'. Bila ma\'rifat bertemu ma\'rifat dapat diselingi dhamir fashl (هُوَ) untuk menegaskan predikat.',
            'Kaidah Badal Tafshil: "Ismun wa fi\'lun wa harfun" adalah badal ba\'dh min kull dari "tsalaatsah".'
          ],
          tarkibDetail: [
            { lafadz: 'الْكَلَامُ', kedudukan: 'Mubtada\' Awwal', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim Mufrad Ma\'rifat di awal jumlah' },
            { lafadz: 'اللَّفْظُ', kedudukan: 'Khabar Mubtada\'', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Penyempurna makna mubtada\'' },
            { lafadz: 'الْمُرَكَّبُ', kedudukan: 'Na\'at Awwal', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Mengikuti maushuf (al-lafzhu) dalam rafa\'' },
            { lafadz: 'الْمُفِيدُ', kedudukan: 'Na\'at Tsani', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Sifat kedua dari al-lafzhu' },
            { lafadz: 'أَقْسَامُهُ', kedudukan: 'Mubtada\' Tsani', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim mufrad idhofah dhamir' },
            { lafadz: 'ثَلَاثَةٌ', kedudukan: 'Khabar', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: '\'Adad yang melengkapi mubtada\'' }
          ]
        },
        shorofAnalysis: {
          kalimatFiil: [
            {
              kalimah: 'جَاءَ (يَجِيءُ - جَيْئَةً)',
              wazan: 'فَعَلَ - يَفْعِلُ',
              bab: 'Bab 2 (Tsulatsi Mujarrad Fa\'ala - Yaf\'ilu)',
              akar: 'ج-ي-ء',
              bina: 'Ajwaf Ya\'i wa Mahmuz Lam',
              shighah: 'Fi\'il Madhi Mabni Fathah',
              faedahWazan: 'Li ad-Dalalati \'alal Hushul (Menunjukkan terjadinya peristiwa kedatangan makna)',
              tashrifIstilahi: {
                madhi: 'جَاءَ',
                mudhari: 'يَجِيءُ',
                mashdar: 'جَيْئَةً / مَجِيئًا',
                fail: 'جَاءٍ (الْجَائِي)',
                maful: 'مَجِيءٌ عَلَيْهِ',
                amr: 'جِئْ',
                nahyi: 'لَا تَجِئْ',
                makan: 'مَجِيءٌ',
                zaman: 'مَجِيءٌ',
                alat: 'مِجْيَاءٌ'
              }
            }
          ],
          kaidahIlal: [
            'Kaidah I\'lal pada جَاءَ: Asalnya جَيَأَ (dengan ya\' berharakat jatuh setelah fathah). Maka huruf ya\' diganti (i\'lal bin naql wal qalb) menjadi alif sehingga berbunyi جَاءَ.',
            'Kaidah I\'lal pada الْمُفِيدُ: Asalnya الْمُفْيِدُ (dari أَفْيَدَ - يُفْيِدُ). Harakat kasrah dari ya\' dipindah ke huruf fa\' sukun sebelumnya, lalu ya\' disukunkan menjadi الْمُفِيدُ.',
            'Kaidah I\'lal pada مَعْنًى: Isim Maqshur asalnya مَعْنَيٌ (mashdar mimi). Ya\' berharakat jatuh setelah fathah diubah menjadi alif layyinah.'
          ]
        },
        mantiqAnalysis: {
          jenisQadhiyyah: 'Mu\'arraf / Ta\'rif',
          mauzu: 'الْكَلَامُ (Kalam nahwu)',
          mahmul: 'اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ',
          sur: 'Kulliyyah Mujabah (Definisi menyeluruh & mencakup / Jami\' Mani\')',
          dalalah: 'Dalalah Lafzhiyyah Wadh\'iyyah Muthabaqah (Lafadz Kalam mencakup utuh 4 rukun: Lafazh, Murakkab, Mufid, Bil Wadh\'i)',
          taarif: {
            jenisTaarif: 'Hadd Taam (Definisi Hakiki Lengkap)',
            hadAuRosm: 'Jins Qorib (اللَّفْظُ) + Fashl Dhati (الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ)',
            syarah: 'Dalam kaidah Mantiq (Ar-Riyadhah fil Mantiq), mendefinisikan Kalam dengan "Lafadz" sebagai Jins (mencakup segala ucapan), lalu disaring oleh "Murakkab" (mengeluarkan mufrad), "Al-Mufid" (mengeluarkan murakkab ghair mufid), dan "Bil Wadh\'i" (mengeluarkan suara hewan atau ucapan tak bermakna) merupakan contoh Hadd Taam yang Jami\' (mencakup) dan Mani\' (mencegah unsur lain masuk).'
          },
          syarahMantiq: 'Pembagian (Al-Qismah): "Aqsamuhu tsalatsah" merupakan Qismah Aqliyyah Hashirah (Klasifikasi logis tripartit: Isim mandiri tanpa terikat waktu, Fi\'il mandiri terikat waktu, Harf butuh kalimah lain untuk memunculkan makna).'
        },
        balaghahAnalysis: {
          ilmuMaani: {
            jenisKalam: 'Kalam Khabari Ibtida\'i',
            tujuanKalam: 'Faidatul Khabar (Memberikan informasi ilmiah kaidah tanpa keraguan mukhatab)',
            uslub: 'Uslub Ta\'rif bil Jins wal Fashl (Gaya bahasa definisi akademis yang ringkas dan padat)',
            keterangan: 'Penyebutan Dhamir Fashl (هُوَ) memberikan faidah ta\'kid (penguat) dan hashr/takhshish bahwa kalam menurut kaum nahwiyyin hanyalah yang memenuhi 4 kriteria tersebut.'
          },
          ilmuBayan: {
            jenisBayan: 'Kalam Hakiki',
            penjelasan: 'Penggunaan kata dalam makna aslinya (Lafadz, Murakkab, Isim, Fi\'il, Harf) tanpa majaz, sangat presisi untuk teks matan kaidah hukum bahasa.'
          },
          ilmuBadi: {
            muhassinat: ['Al-Muqabalah al-Khafiyyah', 'Al-I\'tilaf fil Alfazh'],
            penjelasan: 'Runtutan pembagian tiga (Isim, Fi\'il, Harf) teratur simetris dengan penutup fashilah yang seirama.'
          },
          fashahahDanIjaz: 'Ijaz Ijaz (ringkas padat): Satu kalimat pendek merangkum seluruh fondasi gramatika bahasa Arab.'
        }
      },
      {
        id: 'aj-2',
        textGundul: 'فالاسم يعرف بالخفض والتنوين ودخول الألف واللام وحروف الخفض',
        textHarakat: 'فَالِاسْمُ يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ وَدُخُولِ الْأَلِفِ وَاللَّامِ وَحُرُوفِ الْخَفْضِ',
        translation: 'Maka isim itu dapat dikenali dengan adanya tanda khofadh (kasrah/jar), tanwin, kemasukan alif dan lam (al-), serta kemasukan huruf-huruf khofadh.',
        words: [
          {
            id: 'w-aj-2-1',
            wordGundul: 'فالاسم',
            wordHarakat: 'فَالِاسْمُ',
            translationId: 'Maka isim itu',
            maknaGandul: 'moko utawi isim [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\'',
            wazan: 'إِفْعٌ',
            akarKata: 'س-م-و',
            bina: 'Naqish',
            shighah: 'Isim',
            kaidahNahwuNote: 'Fa\' fashihah / isti\'nafiyah, al-ismu mubtada\' marfu\'.'
          },
          {
            id: 'w-aj-2-2',
            wordGundul: 'يعرف',
            wordHarakat: 'يُعْرَفُ',
            translationId: 'dikenali / diketahui',
            maknaGandul: 'iku den weruhi opo isim [خـ / فعل مضارع مبني للمجهول]',
            partOfSpeech: 'Fi\'il',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Fi\'il Mudhari\' Majhul (Jumlah Khabar)',
            wazan: 'يُفْعَلُ',
            akarKata: 'ع-ر-ف',
            bina: 'Shahih Salim',
            shighah: 'Fi\'il Mudhari\' Mabni lil Majhul',
            kaidahNahwuNote: 'Naibul fa\'il dhamir mustatir jawazan taqdiruhu huwa.'
          },
          {
            id: 'w-aj-2-3',
            wordGundul: 'بالخفض',
            wordHarakat: 'بِالْخَفْضِ',
            translationId: 'dengan i\'rab jar/kasrah',
            maknaGandul: 'kelawan i\'rab khofadh [جار ومجرور]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Jar wa Majrur Muta\'alliq bi Yu\'rafu',
            wazan: 'فَعْلٌ',
            akarKata: 'خ-ف-ض',
            bina: 'Shahih Salim',
            shighah: 'Mashdar',
            kaidahNahwuNote: 'Ba harf jar, al-khafadh majrur.'
          },
          {
            id: 'w-aj-2-4',
            wordGundul: 'والتنوين',
            wordHarakat: 'وَالتَّنْوِينِ',
            translationId: 'dan tanwin',
            maknaGandul: 'lan tanwin [معطوف]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Ma\'tuf \'alal Khafdh',
            wazan: 'تَفْعِيلٌ',
            akarKata: 'ن-و-ن',
            bina: 'Shahih Mudha\'af / Ajwaf',
            shighah: 'Mashdar Bab Taf\'il (Nawwana - Yunawwinu)',
            kaidahNahwuNote: 'Ma\'tuf bil wawu majrur.'
          },
          {
            id: 'w-aj-2-5',
            wordGundul: 'ودخول',
            wordHarakat: 'وَدُخُولِ',
            translationId: 'dan masuknya',
            maknaGandul: 'lan manjingé [معطوف]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Ma\'tuf Mudhaf',
            wazan: 'فُعُولٌ',
            akarKata: 'د-خ-ل',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Tsulatsi',
            kaidahNahwuNote: 'Majrur bil \'athaf, mudhaf.'
          },
          {
            id: 'w-aj-2-6',
            wordGundul: 'الألف',
            wordHarakat: 'الْأَلِفِ',
            translationId: 'alif',
            maknaGandul: 'alif [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'فَعِلٌ',
            akarKata: 'أ-ل-ف',
            bina: 'Mahmuz Fa',
            shighah: 'Isim',
            kaidahNahwuNote: 'Mudhaf ilaih majrur kasrah.'
          },
          {
            id: 'w-aj-2-7',
            wordGundul: 'واللام',
            wordHarakat: 'وَاللَّامِ',
            translationId: 'dan lam',
            maknaGandul: 'lan lam [معطوف]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Ma\'tuf',
            wazan: 'فَعْلٌ',
            akarKata: 'ل-و-م',
            bina: 'Isim Harf',
            shighah: 'Isim Harf Hija\'i',
            kaidahNahwuNote: 'Ma\'tuf \'ala al-alif.'
          },
          {
            id: 'w-aj-2-8',
            wordGundul: 'وحروف',
            wordHarakat: 'وَحُرُوفِ',
            translationId: 'dan huruf-huruf',
            maknaGandul: 'lan piro-piro huruf [معطوف]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Ma\'tuf Mudhaf',
            wazan: 'فُعُولٌ',
            akarKata: 'ح-ر-ف',
            bina: 'Shahih Salim',
            shighah: 'Jamak Taksir',
            kaidahNahwuNote: 'Majrur mudhaf.'
          },
          {
            id: 'w-aj-2-9',
            wordGundul: 'الخفض',
            wordHarakat: 'الْخَفْضِ',
            translationId: 'khofadh / jar',
            maknaGandul: 'khofadh [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'فَعْلٌ',
            akarKata: 'خ-ف-ض',
            bina: 'Shahih Salim',
            shighah: 'Mashdar',
            kaidahNahwuNote: 'Mudhaf ilaih majrur.'
          }
        ],
        nahwuAnalysis: {
          jumlahType: 'Jumlah Ismiyyah',
          ringkasanIrob: 'Al-Ismu (Mubtada\') + Jumlah Fi\'liyyah Majhul (yu\'rafu + naibul fa\'il) sebagai Khabar + Ma\'tufat jar beruntun.',
          kaidahUtama: [
            'Ciri-ciri Khusus Isim (Alamaatul Ismi): Khofadh (jar), Tanwin, Alif-Lam, dan Harf Jar. Ciri-ciri ini tidak pernah masuk pada Fi\'il maupun Harf.',
            'Penggunaan Fi\'il Majhul (يُعْرَفُ): Dihilangkan fa\'ilnya karena fokus pembahasan pada cara mengenali isim (maf\'ul yang dijadikan naibul fa\'il).'
          ],
          tarkibDetail: [
            { lafadz: 'فَالِاسْمُ', kedudukan: 'Mubtada\'', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim di awal jumlah mufidah' },
            { lafadz: 'يُعْرَفُ', kedudukan: 'Khabar (Jumlah Fi\'liyyah)', irob: 'Fi Mahalli Rafa\'', tanda: 'Dhammah pada mudhari\'', alasan: 'Melengkapi informasi mubtada\'' },
            { lafadz: 'بِالْخَفْضِ', kedudukan: 'Jar Majrur', irob: 'Majrur', tanda: 'Kasrah Zhahirah', alasan: 'Diawali harf jar ba\'' }
          ]
        },
        shorofAnalysis: {
          kalimatFiil: [
            {
              kalimah: 'يُعْرَفُ (عُرِفَ - يُعْرَفُ)',
              wazan: 'فُعِلَ - يُفْعَلُ',
              bab: 'Mabni Majhul dari Bab 2 (Fa\'ala - Yaf\'ilu: \'Arafa - Ya\'rifu)',
              akar: 'ع-ر-ف',
              bina: 'Shahih Salim',
              shighah: 'Fi\'il Mudhari\' Mabni Majhul',
              faedahWazan: 'Li Binaan lil Maf\'ul (Fokus pada pengenalan objek)',
              tashrifIstilahi: {
                madhi: 'عَرَفَ',
                mudhari: 'يَعْرِفُ',
                mashdar: 'مَعْرِفَةً / عِرْفَانًا',
                fail: 'عَارِفٌ',
                maful: 'مَعْرُوفٌ',
                amr: 'اِعْرِفْ',
                nahyi: 'لَا تَعْرِفْ',
                makan: 'مَعْرِفٌ',
                zaman: 'مَعْرِفٌ',
                alat: 'مِعْرَفٌ'
              }
            }
          ]
        },
        mantiqAnalysis: {
          jenisQadhiyyah: 'Mu\'arraf / Ta\'rif',
          mauzu: 'الْاِسْمُ',
          mahmul: 'مَا يُعْرَفُ بِالْخَفْضِ وَالتَّنْوِينِ...',
          sur: 'Kulliyyah Mujabah (Tanda-tanda pembeda ekstrinsik)',
          dalalah: 'Dalalah \'Aqliyyah Ilzamiyyah (Keberadaan tanwin secara niscaya melazimkan bahwa kata tersebut adalah Isim)',
          taarif: {
            jenisTaarif: 'Rosm Taam (Definisi dengan Khashshah/Karakteristik Khas)',
            hadAuRosm: 'Ta\'rif bil \'Alamat (Khashshah lafzhiyyah)',
            syarah: 'Dalam kaidah Mantiq, definisi yang menggunakan tanda-tanda khusus (Al-Khashshah) disebut Ta\'rif bi Ar-Rosm, yang bertujuan membedakan objek yang didefinisikan dari selainnya secara praktis empiris.'
          },
          syarahMantiq: 'Karakteristik isim (Tanwin, Alif-Lam, Khofadh) berkedudukan sebagai \'Aradh Khas (sifat aksidental khusus) bagi entitas Isim.'
        },
        balaghahAnalysis: {
          ilmuMaani: {
            jenisKalam: 'Kalam Khabari Ibtida\'i',
            tujuanKalam: 'Faidatul Khabar (Penyampaian tanda identifikasi)',
            uslub: 'Uslub Al-\'Athf at-Tafsili (Pemerincian ciri secara tertib)',
            keterangan: 'Penggunaan fa\' fashihah mengaitkan bab klasifikasi sebelumnya dengan cara praktis mengenalinya.'
          },
          ilmuBayan: {
            jenisBayan: 'Kalam Hakiki',
            penjelasan: 'Setiap tanda diungkapkan secara literal terminologis.'
          },
          ilmuBadi: {
            muhassinat: ['Husnut Taqsim (Pembagian yang rapi)', 'Saja\' Mursahha'],
            penjelasan: 'Penyebutan empat tanda isim secara berurutan dan berimbang memudahkan hafalan santri.'
          },
          fashahahDanIjaz: 'Fashahah lafzhiyyah yang sangat jernih dan bebas dari ta\'qid ma\'nawi.'
        }
      }
    ]
  },
  {
    id: 'sullam-mantiq',
    titleArabic: 'مَتْنُ السُّلَّمِ المُنَوْرَقِ فِي عِلْمِ المَنْطِقِ',
    titleLatin: 'Matan Sullamul Munawraq - Ilmu Mantiq (Logika Klasik)',
    author: 'Syaikh Abdurrahman Al-Akhdhari',
    category: 'Mantiq',
    tag: 'Tashawwur, Qadhiyyah & Qiyas',
    description: 'Nadzam agung kaidah logika Islam (Mantiq Aristotelian yang diislamisasi) yang menjelaskan Tashawwur, Tashdiq, Dalalah, Qadhiyyah, dan Qiyas.',
    sentences: [
      {
        id: 'sul-1',
        textGundul: 'إدراك مفرد تصورا علم ودرك نسبة بتصديق وسم',
        textHarakat: 'إِدْرَاكُ مُفْرَدٍ تَصَوُّرًا عُلِمْ * وَدَرْكُ نِسْبَةٍ بِتَصْدِيقٍ وُسِمْ',
        translation: 'Menangkap gambaran suatu makna tunggal (tanpa penetapan hukum benar/salah) dikenal sebagai Tashawwur, sedangkan menangkap adanya penisbatan/hubungan hukum (subjek-predikat) dinamai sebagai Tashdiq.',
        words: [
          {
            id: 'w-sul-1-1',
            wordGundul: 'إدراك',
            wordHarakat: 'إِدْرَاكُ',
            translationId: 'Menangkap / memahami',
            maknaGandul: 'utawi nemu / mangerteni [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\' Mudhaf',
            wazan: 'إِفْعَالٌ',
            akarKata: 'د-ر-ك',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Bab If\'al (Adraka - Yudriku)',
            kaidahNahwuNote: 'Mubtada\' marfu\' mudhaf.',
            kaidahShorofNote: 'Wazan if\'al bermakna li at-ta\'diyah (menjadikan pemahaman masuk ke akal).'
          },
          {
            id: 'w-sul-1-2',
            wordGundul: 'مفرد',
            wordHarakat: 'مُفْرَدٍ',
            translationId: 'makna tunggal (konsep)',
            maknaGandul: 'ing makna mufrad [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'مُفْعَلٌ',
            akarKata: 'ف-ر-د',
            bina: 'Shahih Salim',
            shighah: 'Isim Maf\'ul',
            kaidahNahwuNote: 'Mudhaf ilaih majrur kasrah.'
          },
          {
            id: 'w-sul-1-3',
            wordGundul: 'تصورا',
            wordHarakat: 'تَصَوُّرًا',
            translationId: 'sebagai Tashawwur',
            maknaGandul: 'hale dadi tashawwur [حال / تمييز]',
            partOfSpeech: 'Isim',
            irab: 'Nashab',
            tandaIrab: 'Fathah Zhahirah',
            kedudukan: 'Hal / Maf\'ul Tsani Li \'Ulima',
            wazan: 'تَفَعُّلٌ',
            akarKata: 'ص-و-ر',
            bina: 'Ajwaf Wawi',
            shighah: 'Mashdar Bab Tafa\'ala (Tasawwara)',
            kaidahNahwuNote: 'Nashab fathah.'
          },
          {
            id: 'w-sul-1-4',
            wordGundul: 'علم',
            wordHarakat: 'عُلِمْ',
            translationId: 'ia diketahui',
            maknaGandul: 'iku den weruhi opo idrak [خـ]',
            partOfSpeech: 'Fi\'il',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah Sukun lin Nazham',
            kedudukan: 'Fi\'il Madhi Majhul (Jumlah Khabar)',
            wazan: 'فُعِلَ',
            akarKata: 'ع-ل-م',
            bina: 'Shahih Salim',
            shighah: 'Fi\'il Madhi Majhul',
            kaidahNahwuNote: 'Naibul fa\'il dhamir mustatir taqdiruhu huwa (kembali ke idrak).'
          },
          {
            id: 'w-sul-1-5',
            wordGundul: 'ودرك',
            wordHarakat: 'وَدَرْكُ',
            translationId: 'dan memahami',
            maknaGandul: 'lan utawi nemu [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\' Ma\'tuf Mudhaf',
            wazan: 'فَعْلٌ',
            akarKata: 'د-ر-ك',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Tsulatsi',
            kaidahNahwuNote: 'Mubtada\' marfu\'.'
          },
          {
            id: 'w-sul-1-6',
            wordGundul: 'نسبة',
            wordHarakat: 'نِسْبَةٍ',
            translationId: 'suatu penisbatan hukum',
            maknaGandul: 'ing penisbatan [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'فِعْلَةٌ',
            akarKata: 'ن-س-ب',
            bina: 'Shahih Salim',
            shighah: 'Mashdar',
            kaidahNahwuNote: 'Mudhaf ilaih majrur.'
          },
          {
            id: 'w-sul-1-7',
            wordGundul: 'بتصديق',
            wordHarakat: 'بِتَصْدِيقٍ',
            translationId: 'dengan nama Tashdiq',
            maknaGandul: 'kelawan aran tashdiq [جار ومجرور]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Jar Majrur Muta\'alliq bi Wusima',
            wazan: 'تَفْعِيلٌ',
            akarKata: 'ص-د-ق',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Bab Taf\'il',
            kaidahNahwuNote: 'Majrur bi harf ba\'.'
          },
          {
            id: 'w-sul-1-8',
            wordGundul: 'وسم',
            wordHarakat: 'وُسِمْ',
            translationId: 'ia dinamai / dicap',
            maknaGandul: 'iku den cap / den arani opo darku nisbah [خـ]',
            partOfSpeech: 'Fi\'il',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah Sukun lin Nazham',
            kedudukan: 'Fi\'il Madhi Majhul (Jumlah Khabar)',
            wazan: 'فُعِلَ',
            akarKata: 'و-س-م',
            bina: 'Mithal Wawi',
            shighah: 'Fi\'il Madhi Majhul',
            kaidahNahwuNote: 'Naibul fa\'il mustatir.'
          }
        ],
        nahwuAnalysis: {
          jumlahType: 'Jumlah Ismiyyah',
          ringkasanIrob: 'Bait nadzam ini terdiri dari dua syathr (belahan bait), masing-masing berupa Jumlah Ismiyyah sempurna (Mubtada\' Mudhaf + Khabar Fi\'liyyah Majhul).',
          kaidahUtama: [
            'Nadzam I\'rab: Pengurangan harakat di akhir bait (عُلِمْ dan وُسِمْ dengan sukun) karena darurat syi\'ir/qafiyah.',
            'Idhafah Mashdar ila Maf\'ulihi: "Idraaku mufradin" (menangkap konsep mufrad) dan "Darku nisbatin" (menangkap nisbah hukum).'
          ],
          tarkibDetail: [
            { lafadz: 'إِدْرَاكُ', kedudukan: 'Mubtada\'', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim ma\'rifat bil idhofah di awal syathr' },
            { lafadz: 'عُلِمْ', kedudukan: 'Khabar (Jumlah Fi\'liyyah)', irob: 'Fi Mahalli Rafa\'', tanda: 'Mabni Majhul', alasan: 'Penyempurna makna mubtada\'' },
            { lafadz: 'دَرْكُ', kedudukan: 'Mubtada\' Syathr Tsani', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim ma\'tuf musta\'naf' },
            { lafadz: 'وُسِمْ', kedudukan: 'Khabar Syathr Tsani', irob: 'Fi Mahalli Rafa\'', tanda: 'Mabni Majhul', alasan: 'Penyempurna mubtada\' kedua' }
          ]
        },
        shorofAnalysis: {
          kalimatFiil: [
            {
              kalimah: 'وُسِمَ (وَسَمَ - يَسِمُ)',
              wazan: 'فُعِلَ (Mabni Majhul dari Fa\'ala - Yaf\'ilu)',
              bab: 'Bab 2 Mitsal Wawi',
              akar: 'و-س-م',
              bina: 'Mithal Wawi',
              shighah: 'Fi\'il Madhi Mabni Majhul',
              faedahWazan: 'Pemberian nama atau tanda (Al-Wasm)',
              tashrifIstilahi: {
                madhi: 'وَسَمَ',
                mudhari: 'يَسِمُ',
                mashdar: 'وَسْمًا / سِمَةً',
                fail: 'وَاسِمٌ',
                maful: 'مَوْسُومٌ',
                amr: 'سِمْ',
                nahyi: 'لَا تَسِمْ',
                makan: 'مَوْسِمٌ',
                zaman: 'مَوْسِمٌ',
                alat: 'مِيسَمٌ'
              }
            }
          ],
          kaidahIlal: [
            'Kaidah I\'lal pada يَسِمُ: Huruf wawu fa\' fi\'il dibuang pada fi\'il mudhari\' karena terjepit di antara ya\' fathah dan kasrah (Waqo\'at bayna ya\'in maftuhatin wa kasrah).'
          ]
        },
        mantiqAnalysis: {
          jenisQadhiyyah: 'Mu\'arraf / Ta\'rif',
          mauzu: 'الْعِلْمُ الْحَادِثُ (Pengetahuan Manusia)',
          mahmul: 'مُنْقَسِمٌ إِلَى تَصَوُّرٍ وَتَصْدِيقٍ (Terbagi menjadi Tashawwur dan Tashdiq)',
          sur: 'Kulliyyah Hashirah (Pembagian dikotomis mutlak)',
          dalalah: 'Dalalah Lafzhiyyah Wadh\'iyyah Muthabaqah',
          taarif: {
            jenisTaarif: 'Ta\'rif bil Qismah (Definisi Logis lewat Pembagian Klasifikasi)',
            hadAuRosm: 'Dua Cabang Pengetahuan (Al-Idrak)',
            syarah: '1. Tashawwur (التصور): Mengetahui hakikat suatu entitas tunggal tanpa menghukumi benar atau salah (misal: membayangkan konsep "Kuda", "Manusia", "Pena"). 2. Tashdiq (التصديق): Mengetahui keterikatan hukum antara subjek dan predikat yang mengandung kemungkinan benar atau dusta (misal: "Zaid berdiri", "Matahari bersinar").'
          },
          syarahMantiq: 'Ini adalah fondasi ilmu Mantiq: Tashawwur dicapai melalui Mabadi\' (Kulliyatul Khamsah) dan disempurnakan oleh Maqashid (At-Ta\'rifat/Al-Aqwal Asy-Syarihah). Sedangkan Tashdiq dicapai melalui Mabadi\' (Al-Qadhaya) dan disempurnakan oleh Maqashid (Al-Qiyas wal Barahin).'
        },
        balaghahAnalysis: {
          ilmuMaani: {
            jenisKalam: 'Kalam Khabari Ibtida\'i',
            tujuanKalam: 'Faidatul Khabar Ta\'limi',
            uslub: 'Uslub at-Taqsim al-Mantiqi (Gaya klasifikasi biner presisi)',
            keterangan: 'Menyandingkan dua kutub persepsi kognitif secara berdampingan.'
          },
          ilmuBayan: {
            jenisBayan: 'Kalam Hakiki Terminologis',
            penjelasan: 'Penggunaan istilah teknis ilmu mantiq secara murni.'
          },
          ilmuBadi: {
            muhassinat: ['At-Tashri\' (Persamaan wazan dan qafiyah bait)', 'Al-Muqabalah (Idrak Mufrad vs Dark Nisbah, Tashawwur vs Tashdiq, \'Ulima vs Wusima)'],
            penjelasan: 'Simetri sempurna 3 lawan 3 antara syathr pertama dan syathr kedua.'
          },
          fashahahDanIjaz: 'Ijaz Syi\'ri yang merangkum bab besar epistemologi filsafat Islam dalam satu baris bait.'
        }
      }
    ]
  },
  {
    id: 'jauhar-balaghah',
    titleArabic: 'مَتْنُ الجَوْهَرِ المَكْنُونِ فِي عِلْمِ البَلَاغَةِ',
    titleLatin: 'Matan Jauharul Maknun - Ilmu Balaghah (Retorika & Sastra)',
    author: 'Syaikh Abdurrahman Al-Akhdhari',
    category: 'Balaghah',
    tag: 'Ma\'ani, Bayan & Badi\'',
    description: 'Matan legendaris pesantren yang mengurai 3 cabang utama Balaghah: Ilmu Ma\'ani (makna kontekstual), Ilmu Bayan (metafora/tashbih), dan Ilmu Badi\' (keindahan lafadz & makna).',
    sentences: [
      {
        id: 'jau-1',
        textGundul: 'مطابقة الكلام للمقتضى مع فصاحة بلاغة بدت',
        textHarakat: 'مُطَابَقَةُ الْكَلَامِ لِلْمُقْتَضَى * مَعْ فَصَاحَةٍ بَلَاغَةٌ بَدَتْ',
        translation: 'Kesesuaian suatu pembicaraan dengan tuntutan situasi dan kondisi (Muqtadhal Hal), disertai kefasihan lafadz, itulah hakikat Balaghah yang nyata.',
        words: [
          {
            id: 'w-jau-1-1',
            wordGundul: 'مطابقة',
            wordHarakat: 'مُطَابَقَةُ',
            translationId: 'Kesesuaian / kecocokan',
            maknaGandul: 'utawi nyocoki / cocoke [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\' Mudhaf',
            wazan: 'مُفَاعَلَةٌ',
            akarKata: 'ط-ب-ق',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Bab Mufa\'alah (Thabaqa - Yuthabiqu)',
            kaidahNahwuNote: 'Mubtada\' marfu\' mudhaf.'
          },
          {
            id: 'w-jau-1-2',
            wordGundul: 'الكلام',
            wordHarakat: 'الْكَلَامِ',
            translationId: 'perkataan / tuturan',
            maknaGandul: 'ing omongan [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'فَعَالٌ',
            akarKata: 'ك-ل-م',
            bina: 'Shahih Salim',
            shighah: 'Isim Jins',
            kaidahNahwuNote: 'Mudhaf ilaih majrur.'
          },
          {
            id: 'w-jau-1-3',
            wordGundul: 'للمقتضى',
            wordHarakat: 'لِلْمُقْتَضَى',
            translationId: 'bagi tuntutan situasi (kondisi lawan bicara)',
            maknaGandul: 'marang tuntutan kahanan [جار ومجرور]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Muqaddarah \'alal Alif (Ta\'adzur)',
            kedudukan: 'Jar Majrur Muta\'alliq bi Muthabaqah',
            wazan: 'مُفْتَعَلٌ',
            akarKata: 'ق-ض-ي',
            bina: 'Naqish Ya\'i',
            shighah: 'Isim Maf\'ul / Isim Makan Bab Ifta\'ala',
            kaidahNahwuNote: 'Majrur li, isim maqshur.'
          },
          {
            id: 'w-jau-1-4',
            wordGundul: 'مع',
            wordHarakat: 'مَعْ',
            translationId: 'beserta',
            maknaGandul: 'sartane [ظرف]',
            partOfSpeech: 'Isim',
            irab: 'Mabni',
            tandaIrab: 'Mabni Sukun lin Nazham (Asalnya Ma\'a)',
            kedudukan: 'Zharf Mudhaf',
            wazan: 'فَعْلٌ',
            akarKata: 'م-ع-ي',
            bina: 'Shibh Harf',
            shighah: 'Zharf Makan / Musyahabah',
            kaidahNahwuNote: 'Zharf muta\'alliq bil hal.'
          },
          {
            id: 'w-jau-1-5',
            wordGundul: 'فصاحة',
            wordHarakat: 'فَصَاحَةٍ',
            translationId: 'kefasihan tutur kata',
            maknaGandul: 'fasih [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'فَعَالَةٌ',
            akarKata: 'ف-ص-ح',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Bab 5 (Fashuha - Yafshuhu)',
            kaidahNahwuNote: 'Mudhaf ilaih majrur.'
          },
          {
            id: 'w-jau-1-6',
            wordGundul: 'بلاغة',
            wordHarakat: 'بَلَاغَةٌ',
            translationId: 'itulah balaghah',
            maknaGandul: 'iku arane balaghah [خـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Khabar Mubtada\'',
            wazan: 'فَعَالَةٌ',
            akarKata: 'ب-ل-غ',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Bab 5 (Balagha - Yablukhu)',
            kaidahNahwuNote: 'Khabar marfu\' tanda dhammah.'
          },
          {
            id: 'w-jau-1-7',
            wordGundul: 'بدت',
            wordHarakat: 'بَدَتْ',
            translationId: 'yang nampak jelas',
            maknaGandul: 'kang pertelo opo balaghah [نعت / صلة]',
            partOfSpeech: 'Fi\'il',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah Muqaddarah',
            kedudukan: 'Fi\'il Madhi (Jumlah Sifat li Balaghah)',
            wazan: 'فَعَلَتْ',
            akarKata: 'ب-د-و',
            bina: 'Naqish Wawi',
            shighah: 'Fi\'il Madhi Mu\'annats',
            kaidahNahwuNote: 'Ta\' ta\'nits sakinah, fa\'il dhamir mustatir hiya.'
          }
        ],
        nahwuAnalysis: {
          jumlahType: 'Jumlah Ismiyyah',
          ringkasanIrob: 'Muthabaqatu al-kalami (Mubtada\' Mudhaf) + Khabar Balaghatun + Jumlah Fi\'liyyah Badat sebagai Na\'at.',
          kaidahUtama: [
            'Khabar Muakhor: "Balaghatun" adalah khabar dari "Muthabaqatu".',
            'Zharfiyah: "Ma\' fashahatin" memberikan syarat lazim bahwa balaghah tidak bisa tercapai tanpa adanya fashahah.'
          ],
          tarkibDetail: [
            { lafadz: 'مُطَابَقَةُ', kedudukan: 'Mubtada\'', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim di awal syathr' },
            { lafadz: 'بَلَاغَةٌ', kedudukan: 'Khabar', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Penyempurna mubtada\'' }
          ]
        },
        shorofAnalysis: {
          kalimatFiil: [
            {
              kalimah: 'بَدَتْ (بَدَا - يَبْدُو)',
              wazan: 'فَعَلَتْ',
              bab: 'Bab 1 Naqish Wawi (Fa\'ala - Yaf\'ulu: Badaa - Yabduu)',
              akar: 'ب-د-و',
              bina: 'Naqish Wawi',
              shighah: 'Fi\'il Madhi Mu\'annats',
              faedahWazan: 'Menunjukkan tampak nyatanya suatu sifat (Az-Zhuhur)',
              tashrifIstilahi: {
                madhi: 'بَدَا',
                mudhari: 'يَبْدُو',
                mashdar: 'بُدُوًّا / بَدَاءً',
                fail: 'بَادٍ (الْبَادِي)',
                maful: 'مَبْدُوٌّ لَهُ',
                amr: 'اُبْدُ',
                nahyi: 'لَا تَبْدُ',
                makan: 'مَبْدًى',
                zaman: 'مَبْدًى',
                alat: 'مِبْدَاةٌ'
              }
            }
          ],
          kaidahIlal: [
            'Kaidah I\'lal pada بَدَتْ: Asalnya بَدَوَتْ. Huruf wawu berharakat jatuh setelah fathah diganti menjadi alif (بَدَاتْ), lalu bertemulah dua sukun (alif sukun dan ta\' sukun), maka alif dibuang menjadi بَدَتْ (Ilqa\'us Sakinain).'
          ]
        },
        mantiqAnalysis: {
          jenisQadhiyyah: 'Mu\'arraf / Ta\'rif',
          mauzu: 'بَلَاغَةُ الْكَلَامِ (Retorika Tuturan)',
          mahmul: 'مُطَابَقَتُهُ لِمُقْتَضَى الْحَالِ مَعَ فَصَاحَتِهِ',
          sur: 'Kulliyyah Mujabah (Definisi Hakiki Balaghah)',
          dalalah: 'Dalalah Muthabaqah (Kesesuaian konteks + kefasihan = esensi balaghah)',
          taarif: {
            jenisTaarif: 'Hadd Taam',
            hadAuRosm: 'Syarat & Rukun Balaghah',
            syarah: 'Balaghah kalam mensyaratkan dua unsur: (1) Unsur substantif internal: Fashahah (terbebas dari tanafur huruf, ghurabah, dan mukhalafatul qiyas), dan (2) Unsur pragmatis eksternal: Muthabaqah li muqtadhal hal (tepat sasaran sesuai kadar kecerdasan dan emosi mukhatab).'
          },
          syarahMantiq: 'Hubungan antara Fashahah dan Balaghah dalam Mantiq adalah \'Umum wa Khushush Muthlaq: "Kullu balighin fashihun, wa laisa kullu fashihin balighan" (Setiap yang baligh pasti fasih, namun tidak semua yang fasih itu baligh jika tidak cocok situasi).'
        },
        balaghahAnalysis: {
          ilmuMaani: {
            jenisKalam: 'Kalam Khabari Ibtida\'i',
            tujuanKalam: 'Faidatul Khabar / Bayanul Hadd',
            uslub: 'Uslub At-Ta\'rif Al-Balaghi Al-Mujaz',
            keterangan: 'Puncak definisi sastra Arab: "Li kulli maqamin maqal, wa li kulli maqaalin maqam" (Tiap tempat ada perkataannya, dan tiap perkataan ada tempatnya).'
          },
          ilmuBayan: {
            jenisBayan: 'Isti\'arah Tashrihiyyah / Kalam Baligh',
            rincian: {
              musyabbah: 'Balaghah yang begitu terang benderang kefahamannya',
              musyabbahBih: 'Bintang atau fajar yang menyingsing nampak (Badat)',
              qarinah: 'Lafadz badat yang biasanya dipakai untuk kemunculan benda visual'
            },
            penjelasan: 'Penggunaan fi\'il "Badat" mengibaratkan balaghah seolah-olah cahaya terang benderang yang menampakkan diri di hadapan mata hati.'
          },
          ilmuBadi: {
            muhassinat: ['Al-Jinas an-Naqish (Badaa - Balaghah)', 'Al-Ijaz fil Ibarah'],
            penjelasan: 'Harmonisasi rima akhir (Muqtadha - Fashahah - Balaghah - Badat) mengalir merdu saat dilantunkan santri.'
          },
          fashahahDanIjaz: 'Tingkat fashahah tertinggi yang memadukan keindahan bunyi dan kedalaman makna.'
        }
      }
    ]
  },
  {
    id: 'safinah-fiqih',
    titleArabic: 'مَتْنُ سَفِينَةِ النَّجَاةِ - بَابُ أَرْكَانِ الإِسْلَامِ',
    titleLatin: 'Safinatun Najah - Bab Rukun Islam & Syarat Shalat',
    author: 'Syaikh Salim bin Sumair Al-Hadhrami',
    category: 'Fiqih',
    tag: 'Fiqih Ibadah Dasar',
    description: 'Kitab fiqih madzhab Syafi\'i paling populer di tanah Nusantara, sangat kental dengan struktur tarkib nahwu sederhana dan makna gandul khas pesantren.',
    sentences: [
      {
        id: 'saf-1',
        textGundul: 'أركان الإسلام خمسة شهادة أن لا إله إلا الله وأن محمدا رسول الله وإقام الصلاة وإيتاء الزكاة وصوم رمضان وحج البيت من استطاع إليه سبيلا',
        textHarakat: 'أَرْكَانُ الْإِسْلَامِ خَمْسَةٌ: شَهَادَةُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللهِ، وَإِقَامُ الصَّلَاةِ، وَإِيتَاءُ الزَّكَاةِ، وَصَوْمُ رَمَضَانَ، وَحَجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا',
        translation: 'Rukun-rukun Islam itu ada lima: (1) Bersaksi bahwa tiada Tuhan yang berhak disembah selain Allah dan bahwa Muhammad adalah utusan Allah, (2) Mendirikan shalat, (3) Menunaikan zakat, (4) Berpuasa di bulan Ramadhan, dan (5) Menunaikan ibadah haji ke Baitullah bagi orang yang mampu menempuh perjalanan ke sana.',
        words: [
          {
            id: 'w-saf-1-1',
            wordGundul: 'أركان',
            wordHarakat: 'أَرْكَانُ',
            translationId: 'Rukun-rukun / tiang-tiang',
            maknaGandul: 'utawi piro-piro rukune [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\' Mudhaf',
            wazan: 'أَفْعَالٌ',
            akarKata: 'ر-ك-ن',
            bina: 'Shahih Salim',
            shighah: 'Jamak Taksir Qillah (Ruknun -> Arkaanun)',
            kaidahNahwuNote: 'Mubtada\' marfu\' tanda dhammah karena jamak taksir.',
            kaidahShorofNote: 'Wazan af\'aal adalah salah satu wazan jamak taksir qillah.'
          },
          {
            id: 'w-saf-1-2',
            wordGundul: 'الإسلام',
            wordHarakat: 'الْإِسْلَامِ',
            translationId: 'agama Islam',
            maknaGandul: 'agama Islam [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'إِفْعَالٌ',
            akarKata: 'س-ل-م',
            bina: 'Shahih Salim',
            shighah: 'Mashdar Bab If\'al (Aslama - Yuslimu)',
            kaidahNahwuNote: 'Mudhaf ilaih majrur tanda kasrah.'
          },
          {
            id: 'w-saf-1-3',
            wordGundul: 'خمسة',
            wordHarakat: 'خَمْسَةٌ',
            translationId: 'lima perkara',
            maknaGandul: 'iku ono limo [خـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Khabar Mubtada\'',
            wazan: 'فَعْلَةٌ',
            akarKata: 'خ-م-س',
            bina: 'Shahih Salim',
            shighah: '\'Adad Asli',
            kaidahNahwuNote: 'Khabar lil mubtada\' marfu\' tanda dhammah.'
          },
          {
            id: 'w-saf-1-4',
            wordGundul: 'شهادة',
            wordHarakat: 'شَهَادَةُ',
            translationId: 'bersaksi / persaksian',
            maknaGandul: 'siji nekseni [بدل / خبر لمبتدأ محذوف]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Badal Ba\'dh min Khamsah / Khabar Mahdzuf',
            wazan: 'فَعَالَةٌ',
            akarKata: 'ش-ه-د',
            bina: 'Shahih Salim',
            shighah: 'Mashdar (Syahida - Yasyhadu)',
            kaidahNahwuNote: 'Badal tafshil marfu\'.'
          },
          {
            id: 'w-saf-1-5',
            wordGundul: 'أن',
            wordHarakat: 'أَنْ',
            translationId: 'bahwasanya',
            maknaGandul: 'ing saktemene kelakuan [مخففة من الثقيلة]',
            partOfSpeech: 'Harf',
            irab: 'Mabni',
            tandaIrab: 'Mabni Sukun',
            kedudukan: 'Harf Mashdari wa Tawqid Mukhaffafah minats Tsaqilah',
            wazan: '-',
            akarKata: '-',
            bina: 'Mabni',
            shighah: 'Harf',
            kaidahNahwuNote: 'Isimnya adalah dhamir sya\'an mahdzuf taqdiruhu annahu.'
          },
          {
            id: 'w-saf-1-6',
            wordGundul: 'لا',
            wordHarakat: 'لَا',
            translationId: 'tidak ada sama sekali',
            maknaGandul: 'ora ono [لا نافية للجنس]',
            partOfSpeech: 'Harf',
            irab: 'Mabni',
            tandaIrab: 'Mabni Sukun',
            kedudukan: 'La Nafiyah lil Jins (Beramal seperti Inna)',
            wazan: '-',
            akarKata: '-',
            bina: 'Mabni',
            shighah: 'Harf Nafyi',
            kaidahNahwuNote: 'Menashabkan isim nakirah tanpa tanwin.'
          },
          {
            id: 'w-saf-1-7',
            wordGundul: 'إله',
            wordHarakat: 'إِلَهَ',
            translationId: 'Tuhan yang berhak disembah',
            maknaGandul: 'pangeran kang haq den sembah [اسم لا]',
            partOfSpeech: 'Isim',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah fi Mahalli Nashab',
            kedudukan: 'Isim La Nafiyah lil Jins',
            wazan: 'فِعَالٌ',
            akarKata: 'أ-ل-ه',
            bina: 'Mahmuz Fa',
            shighah: 'Isim Bi Ma\'na Maf\'ul (Ma\'luh)',
            kaidahNahwuNote: 'Mabni fathah karena isim mufrad nakirah langsung bersambung dengan La.'
          },
          {
            id: 'w-saf-1-8',
            wordGundul: 'إلا',
            wordHarakat: 'إِلَّا',
            translationId: 'kecuali / selain',
            maknaGandul: 'anging [أداة استثناء / حصر]',
            partOfSpeech: 'Harf',
            irab: 'Mabni',
            tandaIrab: 'Mabni Sukun',
            kedudukan: 'Adat Hashr / Istitsna\' Mulghah',
            wazan: '-',
            akarKata: '-',
            bina: 'Mabni',
            shighah: 'Harf Istitsna\'',
            kaidahNahwuNote: 'Adat hashr karena kalam manfi tam.'
          },
          {
            id: 'w-saf-1-9',
            wordGundul: 'الله',
            wordHarakat: 'اللهُ',
            translationId: 'Allah SWT',
            maknaGandul: 'Gusti Allah [بدل من الضمير المستكن في خبر لا المحذوف]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Lafzhul Jalalah Badal min Khabar La Mahdzuf (Mawjuudun)',
            wazan: '-',
            akarKata: 'أ-ل-ه',
            bina: 'Alamul A\'zham',
            shighah: '\'Alam Jalaalah',
            kaidahNahwuNote: 'Badal dari dhamir mustatir pada khabar La yang ditaksir "Mawjuudun bihaqqin".'
          }
        ],
        nahwuAnalysis: {
          jumlahType: 'Jumlah Ismiyyah',
          ringkasanIrob: 'Arkaanul Islaami (Mubtada\' Mudhaf) + Khamsatun (Khabar) + Badal Tafshil beruntun dengan ma\'tufatnya.',
          kaidahUtama: [
            'I\'rab Kalimah Tauhid (Laa Ilaaha Illallah): "La" naafiyah lil jins, "Ilaaha" isim laa mabni fathah, khabar laa mahdzuf taqdiruhu "Haqqun / Mawjuudun bihaqqin", "Illallah" lafzhul jalalah badal min khabar mahdzuf marfu\'.',
            'Badal Ba\'dh min Kull: "Syahaadatu..." adalah rincian badal dari "Khamsatun".'
          ],
          tarkibDetail: [
            { lafadz: 'أَرْكَانُ', kedudukan: 'Mubtada\'', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Jamak taksir ma\'rifat idhofah' },
            { lafadz: 'خَمْسَةٌ', kedudukan: 'Khabar', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: '\'Adad pelengkap mubtada\'' },
            { lafadz: 'شَهَادَةُ', kedudukan: 'Badal Tafshil', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Rincian pertama dari khamsah' }
          ]
        },
        shorofAnalysis: {
          kalimatFiil: [
            {
              kalimah: 'اِسْتَطَاعَ (يَسْتَطِيعُ - اِسْتِطَاعَةً)',
              wazan: 'اِسْتَفْعَلَ - يَسْتَفْعِلُ',
              bab: 'Tsulatsi Mazid Bitsalatsati Ahruf (Sudasi)',
              akar: 'ط-و-ع',
              bina: 'Ajwaf Wawi',
              shighah: 'Fi\'il Madhi',
              faedahWazan: 'Li Ath-Thalab wal Qudrah (Menuntut / memiliki kemampuan)',
              tashrifIstilahi: {
                madhi: 'اِسْتَطَاعَ',
                mudhari: 'يَسْتَطِيعُ',
                mashdar: 'اِسْتِطَاعَةً',
                fail: 'مُسْتَطِيعٌ',
                maful: 'مُسْتَطَاعٌ',
                amr: 'اِسْتَطِعْ',
                nahyi: 'لَا تَسْتَطِعْ',
                makan: 'مُسْتَطَاعٌ',
                zaman: 'مُسْتَطَاعٌ',
                alat: 'مُسْتَطَاعٌ'
              }
            }
          ],
          kaidahIlal: [
            'Kaidah I\'lal pada اِسْتَطَاعَ: Asalnya اِسْتَطْوَعَ. Harakat fathah dari wawu dipindahkan ke tha\' yang sukun sebelumnya (Naqlul Harakah), lalu wawu diubah menjadi alif karena jatuh setelah fathah menjadi اِسْتَطَاعَ.',
            'Kaidah I\'lal pada إِقَامُ: Asalnya إِقْوَامٌ (mashdar af\'ala). Wawu diganti alif karena berharakat jatuh setelah fathah (Naql), lalu ditambah ta\' ta\'nits di akhir menjadi إِقَامَةٌ, namun ta\' dibuang saat idhofah menjadi إِقَامُ الصَّلَاةِ.'
          ]
        },
        mantiqAnalysis: {
          jenisQadhiyyah: 'Qadhiyyah Hamliyyah',
          mauzu: 'أَرْكَانُ الْإِسْلَامِ',
          mahmul: 'مَحْصُورَةٌ فِي الْخَمْسَةِ الْمَذْكُورَةِ',
          sur: 'Kulliyyah Mujabah Hashirah (Batasan lima fondasi niscaya)',
          dalalah: 'Dalalah Tadhammun (Keberadaan iman dan amal shalih tercakup dalam kesempurnaan Islam)',
          taarif: {
            jenisTaarif: 'Ta\'rif bil Arkan (Definisi Berdasarkan Bagian-Bagian Esensial)',
            hadAuRosm: 'Dzatul Murakkab',
            syarah: 'Rukun dalam Mantiq dan Ushul Fiqih adalah Juz\'un min Dzatil Syai\' (bagian internal yang tanpanya hakikat sesuatu tersebut runtuh secara logika dan hukum).'
          },
          syarahMantiq: 'Kalimat Syahadat (La Ilaha Illallah) adalah contoh Qadhiyyah Salibah (Nafyi uluhiyyah dari selain Allah) yang diikuti oleh Istitsna\' Mujab (Itsbat uluhiyyah mutlak hanya bagi Allah SWT).'
        },
        balaghahAnalysis: {
          ilmuMaani: {
            jenisKalam: 'Kalam Khabari',
            tujuanKalam: 'Taqrirul Ahkam asy-Syar\'iyyah',
            uslub: 'Uslubul Qashr wal Hashr bil Nafyi wal Istitsna\' (لَا ... إِلَّا)',
            keterangan: 'Uslub Qashr pada La Ilaha Illallah adalah tingkatan Qashr tertinggi untuk menafikan segala sesembahan dan menetapkan hanya bagi Allah (Qashr Sifat \'alal Maushuf).'
          },
          ilmuBayan: {
            jenisBayan: 'Isti\'arah Tashrihiyyah Asliyyah',
            rincian: {
              musyabbah: 'Kewajiban-kewajiban fundamental agama',
              musyabbahBih: 'Arkan / Tiang-tiang penyangga bangunan megah',
              qarinah: 'Penyandaran kepada kata Al-Islam'
            },
            penjelasan: 'Mengibaratkan agama Islam laksana bangunan megah berkubah yang ditopang oleh 5 pilar tiang (arkan).'
          },
          ilmuBadi: {
            muhassinat: ['Husnut Tartib', 'As-Saja\' al-Mutawazi (Ash-Shalah, Az-Zakah)'],
            penjelasan: 'Rima dan urutan prioritas yang mengalir rapi antara ibadah lisan, badan, dan harta.'
          },
          fashahahDanIjaz: 'Fashahah yang mengagumkan, memuat pokok teologi dan ibadah Islam dalam kalimat yang mudah dihafal anak-anak pesantren.'
        }
      }
    ]
  },
  {
    id: 'arbain-hadits1',
    titleArabic: 'الأَرْبَعُونَ النَّوَوِيَّةُ - الحَدِيثُ الأَوَّلُ (إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ)',
    titleLatin: 'Arbain An-Nawawiyyah - Hadits 1 (Niat & Keikhlasan)',
    author: 'Al-Imam Yahya bin Syaraf An-Nawawi',
    category: 'Hadits',
    tag: 'Ushuluddin & Niat',
    description: 'Hadits induk dari sepertiga atau separuh ilmu Islam yang memuat kaidah balaghah uslub hashr (Innama) dan tarkib nahwu i\'rab yang mendalam.',
    sentences: [
      {
        id: 'arb-1',
        textGundul: 'إنما الأعمال بالنيات وإنما لكل امرئ ما نوى فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله',
        textHarakat: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ',
        translation: 'Sesungguhnya sah/sempurnanya segala amal perbuatan itu hanyalah bergantung pada niatnya, dan sesungguhnya setiap orang hanya akan mendapatkan apa yang ia niatkan. Maka barangsiapa yang hijrahnya tertuju kepada Allah dan Rasul-Nya, maka nilai pahala hijrahnya sampai kepada ridha Allah dan Rasul-Nya.',
        words: [
          {
            id: 'w-arb-1-1',
            wordGundul: 'إنما',
            wordHarakat: 'إِنَّمَا',
            translationId: 'Hanyalah / sesungguhnya',
            maknaGandul: 'angsal amung / saktemene [أداة حصر]',
            partOfSpeech: 'Harf',
            irab: 'Mabni',
            tandaIrab: 'Mabni Sukun',
            kedudukan: 'Kaffah wa Makfufah (Adat Hashr)',
            wazan: '-',
            akarKata: '-',
            bina: 'Mabni',
            shighah: 'Harf Taukid Kaffah',
            kaidahNahwuNote: 'Inna terhalang amalnya oleh Ma kaffah sehingga isim setelahnya tetap marfu\'.'
          },
          {
            id: 'w-arb-1-2',
            wordGundul: 'الأعمال',
            wordHarakat: 'الْأَعْمَالُ',
            translationId: 'segala amal perbuatan',
            maknaGandul: 'utawi piro-piro amal [مـ]',
            partOfSpeech: 'Isim',
            irab: 'Rafa\'',
            tandaIrab: 'Dhammah Zhahirah',
            kedudukan: 'Mubtada\'',
            wazan: 'أَفْعَالٌ',
            akarKata: 'ع-م-ل',
            bina: 'Shahih Salim',
            shighah: 'Jamak Taksir (\'Amalun -> A\'maalun)',
            kaidahNahwuNote: 'Mubtada\' marfu\' tanda dhammah.'
          },
          {
            id: 'w-arb-1-3',
            wordGundul: 'بالنيات',
            wordHarakat: 'بِالنِّيَّاتِ',
            translationId: 'bergantung pada niat',
            maknaGandul: 'kelawan piro-piro niat [جار ومجرور]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Jar Majrur Muta\'alliq bi Khabar Mahdzuf (Mu\'tabaratun / Sahiihatun)',
            wazan: 'فِعْلَاتٌ',
            akarKata: 'ن-و-ي',
            bina: 'Lafif Mafruq / Naqish',
            shighah: 'Jamak Mu\'annats Salim (Niyyatun -> Niyyaatun)',
            kaidahNahwuNote: 'Jar majrur syibhul jumlah fi mahalli rafa\' khabar mubtada\'.'
          },
          {
            id: 'w-arb-1-4',
            wordGundul: 'لكل',
            wordHarakat: 'لِكُلِّ',
            translationId: 'bagi setiap',
            maknaGandul: 'iku tetep keduwe saben-saben [جار ومجرور خبر مقدم]',
            partOfSpeech: 'Harf + Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Khabar Muqaddam Mudhaf',
            wazan: 'فُعْلٌ',
            akarKata: 'ك-ل-ل',
            bina: 'Mudha\'af',
            shighah: 'Isim Kulli',
            kaidahNahwuNote: 'Syibhul jumlah khabar muqaddam.'
          },
          {
            id: 'w-arb-1-5',
            wordGundul: 'امرئ',
            wordHarakat: 'امْرِئٍ',
            translationId: 'seseorang',
            maknaGandul: 'wong suwiji [مضاف إليه]',
            partOfSpeech: 'Isim',
            irab: 'Khafdh/Jar',
            tandaIrab: 'Kasrah Zhahirah',
            kedudukan: 'Mudhaf Ilaih',
            wazan: 'إِفْعِلٌ',
            akarKata: 'م-ر-ء',
            bina: 'Mahmuz Lam',
            shighah: 'Isim',
            kaidahNahwuNote: 'I\'rab harakat huruf ro\' mengikuti hamzah (imru\'un, imra\'an, imri\'in).'
          },
          {
            id: 'w-arb-1-6',
            wordGundul: 'ما',
            wordHarakat: 'مَا',
            translationId: 'apa yang',
            maknaGandul: 'opo perkoro [مبتدأ مؤخر]',
            partOfSpeech: 'Isim',
            irab: 'Mabni',
            tandaIrab: 'Mabni Sukun fi Mahalli Rafa\'',
            kedudukan: 'Mubtada\' Muakhor (Isim Maushul)',
            wazan: '-',
            akarKata: '-',
            bina: 'Mabni',
            shighah: 'Isim Maushul',
            kaidahNahwuNote: 'Isim maushul fi mahalli rafa\' mubtada\' muakhor.'
          },
          {
            id: 'w-arb-1-7',
            wordGundul: 'نوى',
            wordHarakat: 'نَوَى',
            translationId: 'ia niatkan',
            maknaGandul: 'kang wus niyat sopo wong [صلة الموصول]',
            partOfSpeech: 'Fi\'il',
            irab: 'Mabni',
            tandaIrab: 'Mabni Fathah Muqaddarah \'alal Alif',
            kedudukan: 'Fi\'il Madhi (Shilat al-Maushul La Mahalla Laha minal I\'rab)',
            wazan: 'فَعَلَ',
            akarKata: 'ن-و-ي',
            bina: 'Lafif Maqrun',
            shighah: 'Fi\'il Madhi',
            kaidahNahwuNote: 'Fa\'il dhamir mustatir taqdiruhu huwa kembali ke imri\'.'
          }
        ],
        nahwuAnalysis: {
          jumlahType: 'Jumlah Ismiyyah',
          ringkasanIrob: 'Dua kalimat ber-Adat Hashr (Innama) yang diikuti oleh syarat wa jaza\' ("Fa-man kaanat hijratuhu...").',
          kaidahUtama: [
            'Amal "Innama": Tersusun dari "Inna" (huruf taukid) + "Ma" (kaffah pencegah amal). Karena dicegah, kata "Al-A\'maalu" tetap marfu\' sebagai mubtada\'.',
            'Jumlah Syarthiyyah: "Man" isim syarat jazim, "Kaanat" fi\'il syarat, "Fahijratuhu..." jumlah ismiyyah jaza\' syarat yang bersambung dengan fa\' rabithah.'
          ],
          tarkibDetail: [
            { lafadz: 'إِنَّمَا', kedudukan: 'Kaffah wa Makfufah', irob: 'Mabni', tanda: 'Sukun', alasan: 'Adat hashr pembatas makna' },
            { lafadz: 'الْأَعْمَالُ', kedudukan: 'Mubtada\'', irob: 'Marfu\'', tanda: 'Dhammah Zhahirah', alasan: 'Isim ma\'rifat marfu\'' },
            { lafadz: 'بِالنِّيَّاتِ', kedudukan: 'Syibhul Jumlah (Khabar)', irob: 'Fi Mahalli Rafa\'', tanda: 'Kasrah pada isim majrur', alasan: 'Khabar muta\'alliq bi mahdzuf' }
          ]
        },
        shorofAnalysis: {
          kalimatFiil: [
            {
              kalimah: 'نَوَى (يَنْوِي - نِيَّةً)',
              wazan: 'فَعَلَ - يَفْعِلُ',
              bab: 'Bab 2 Lafif Maqrun (Wawu dan Ya\' berkumpul di \'ain dan lam fi\'il)',
              akar: 'ن-و-ي',
              bina: 'Lafif Maqrun',
              shighah: 'Fi\'il Madhi',
              faedahWazan: 'Qashdul Fi\'li Muqtarinan bihi (Bermaksud melakukan sesuatu)',
              tashrifIstilahi: {
                madhi: 'نَوَى',
                mudhari: 'يَنْوِي',
                mashdar: 'نِيَّةً / نَوَاةً',
                fail: 'نَاوٍ (النَّاوِي)',
                maful: 'مَنْوِيٌّ',
                amr: 'اِنْوِ',
                nahyi: 'لَا تَنْوِ',
                makan: 'مَنْوًى',
                zaman: 'مَنْوًى',
                alat: 'مِنْوَاةٌ'
              }
            }
          ],
          kaidahIlal: [
            'Kaidah I\'lal pada نَوَى: Asalnya نَوَيَ. Huruf ya\' berharakat jatuh setelah huruf berharakat fathah (wawu fathah), maka huruf ya\' diubah menjadi alif layyinah sehingga menjadi نَوَى.'
          ]
        },
        mantiqAnalysis: {
          jenisQadhiyyah: 'Qadhiyyah Syarthiyyah Muttashilah',
          mauzu: 'الْأَعْمَالُ الصَّادِرَةُ مِنَ الْمُكَلَّفِ',
          mahmul: 'مُعْتَبَرَةٌ وَمَقْبُولَةٌ شَرْعًا بِحَسَبِ النِّيَّةِ',
          sur: 'Kulliyyah Mujabah Mu\'allaqah \'ala Syarth',
          dalalah: 'Dalalah Iltizam (Keabsahan amal melazimkan adanya niat yang benar dan ikhlas)',
          taarif: {
            jenisTaarif: 'Hadd Syar\'i lil A\'mal',
            hadAuRosm: 'Syarat Sah Ibadah',
            syarah: 'Niat adalah Qashdus syai\'i muqtarinan bi fi\'lihi. Nilai ontologis dan eskatologis suatu amal dalam logika hukum Islam tidak berdiri sendiri pada bentuk lahiriahnya, melainkan terikat pada variabel niat sang pelaku.'
          },
          syarahMantiq: 'Qiyas Syarthiyyah Muttashilah: Muqaddam ("Man kaanat hijratuhu ilallah wa rasulih") berkonsekuensi logis langsung terhadap Tali ("Fahijratuhu ilallah wa rasulih").'
        },
        balaghahAnalysis: {
          ilmuMaani: {
            jenisKalam: 'Kalam Khabari',
            tujuanKalam: 'Taqrirul Qawa\'id al-Kulliyyah',
            uslub: 'Uslubul Qashr bi "Innama" (Peringkasan & Pembatasan Maksimal)',
            keterangan: 'Kata "Innama" memberikan faidah itsbat bagi apa yang disebutkan (sah amal karena niat) dan nafyi bagi selainnya (tidak sah amal tanpa niat). Ini adalah uslub Balaghah kenabian (Jawami\'ul Kalim).'
          },
          ilmuBayan: {
            jenisBayan: 'Majaz Mursal / Majaz Hukmi',
            rincian: {
              musyabbah: 'Keberadaan pahala dan ridha Allah atas hijrah',
              musyabbahBih: 'Penyebutan ulang lafadz Allah wa Rasulih pada jawab syarat',
              alaqah: 'Musabbabiyyah (Menyebut sebab untuk hasil kemuliaan yang tiada tara)'
            },
            penjelasan: 'Penyebutan ulang "Fahijratuhu ilallah wa rasulih" tanpa menyebutkan pahala duniawi secara spesifik adalah bentuk Ta\'zhim (Pengagungan luar biasa terhadap nilai balasan dari Allah).'
          },
          ilmuBadi: {
            muhassinat: ['Raddul \'Ajuz \'alas Shadr (Mengulang frasa awal di akhir kalimat)', 'At-Tarsyi\' al-Balaghi'],
            penjelasan: 'Pengulangan frasa "Ilallahi wa rasulihi" menciptakan resonansi spiritual yang sangat mendalam bagi pendengar.'
          },
          fashahahDanIjaz: 'Jawami\'ul Kalim: Mengumpulkan seluruh lautan hukum ibadah dan muamalah dalam dua patah kata pertama: "Innamal a\'maalu bin niyyaat".'
        }
      }
    ]
  }
];
