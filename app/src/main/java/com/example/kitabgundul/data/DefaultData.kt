package com.example.kitabgundul.data

import com.example.kitabgundul.data.model.*

object DefaultData {

    val DEFAULT_KITABS: List<KitabChapter> = listOf(
        KitabChapter(
            id = "ajurrumiyyah-kalam",
            titleArabic = "مَتْنُ الآجُرُّومِيَّةِ - بَابُ الكَلَامِ وَالإِعْرَابِ",
            titleLatin = "Matan Al-Ajurrumiyyah - Bab Al-Kalam & Al-I'rab",
            author = "Syaikh Abu Abdillah Muhammad bin Dawud Ash-Shinhaji (Ibnu Ajurrum)",
            category = KitabCategory.NAHWU,
            tag = "Dasar Nahwu & I'rab",
            description = "Kitab rujukan primer nahwu pesantren yang menguraikan definisi kalam, pembagian kalimat (isim, fi'il, harf), dan bab I'rab.",
            sentences = listOf(
                SentenceAnalysis(
                    id = "aj-1",
                    textGundul = "الكلام هو اللفظ المركب المفيد بالوضع",
                    textHarakat = "اَلْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ",
                    translation = "Kalam (dalam istilah nahwu) adalah lafadz yang tersusun, berfaedah (memberikan kepahaman lengkap), dengan disengaja berbahasa Arab.",
                    words = listOf(
                        WordAnalysis(
                            id = "w-aj-1-1",
                            wordGundul = "الكلام",
                            wordHarakat = "اَلْكَلَامُ",
                            translationId = "Kalam (tuturan terstruktur)",
                            maknaGandul = "utawi kalam [مـ]",
                            partOfSpeech = "Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Mubtada'",
                            wazan = "فَعَالٌ",
                            akarKata = "ك-ل-م",
                            bina = "Shahih Salim",
                            shighah = "Isim Jins / Mashdar",
                            kaidahNahwuNote = "Mubtada' marfu' dengan tanda dhammah karena isim mufrad.",
                            kaidahShorofNote = "Berasal dari fi'il kallama - yukallimu - takliman."
                        ),
                        WordAnalysis(
                            id = "w-aj-1-2",
                            wordGundul = "هو",
                            wordHarakat = "هُوَ",
                            translationId = "ia / adalah",
                            maknaGandul = "iku [خـ / ضمير فصل]",
                            partOfSpeech = "Isim",
                            irab = "Mabni",
                            tandaIrab = "Mabni Fathah fi Mahalli Rafa'",
                            kedudukan = "Dhamir Fashl",
                            wazan = "-",
                            akarKata = "-",
                            bina = "Mabni",
                            shighah = "Dhamir Munfashil",
                            kaidahNahwuNote = "Dhamir fashl pemisah/penguat antara mubtada' dan khabar."
                        ),
                        WordAnalysis(
                            id = "w-aj-1-3",
                            wordGundul = "اللفظ",
                            wordHarakat = "اللَّفْظُ",
                            translationId = "lafadz (suara berhuruf)",
                            maknaGandul = "lafadz [خـ]",
                            partOfSpeech = "Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Khabar Mubtada'",
                            wazan = "فَعْلٌ",
                            akarKata = "ل-ف-ظ",
                            bina = "Shahih Salim",
                            shighah = "Mashdar / Isim",
                            kaidahNahwuNote = "Khabar bagi mubtada' marfu' dengan tanda dhammah."
                        ),
                        WordAnalysis(
                            id = "w-aj-1-4",
                            wordGundul = "المركب",
                            wordHarakat = "الْمُرَكَّبُ",
                            translationId = "yang tersusun (minimal 2 kata)",
                            maknaGandul = "kang den susun [نعت]",
                            partOfSpeech = "Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Na'at / Sifat",
                            wazan = "مُفَعَّلٌ",
                            akarKata = "ر-ك-ب",
                            bina = "Shahih Salim",
                            shighah = "Isim Maf'ul (dari Rakkaba)",
                            kaidahNahwuNote = "Sifat mengikuti maushuf (al-lafzh) dalam rafa' dan ma'rifat."
                        ),
                        WordAnalysis(
                            id = "w-aj-1-5",
                            wordGundul = "المفيد",
                            wordHarakat = "الْمُفِيدُ",
                            translationId = "yang memberi pemahaman sempurna",
                            maknaGandul = "kang maedahi [نعت ثاني]",
                            partOfSpeech = "Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Na'at Tsani",
                            wazan = "مُفْعِلٌ",
                            akarKata = "ف-ي-د",
                            bina = "Ajwaf Ya'i",
                            shighah = "Isim Fa'il (dari Afaada - Yufiidu)",
                            kaidahNahwuNote = "Sifat kedua dari al-lafzh marfu' tanda dhammah."
                        ),
                        WordAnalysis(
                            id = "w-aj-1-6",
                            wordGundul = "بالوضع",
                            wordHarakat = "بِالْوَضْعِ",
                            translationId = "dengan kesengajaan / kaidah Arab",
                            maknaGandul = "kelawan den seja [جار ومجرور]",
                            partOfSpeech = "Harf + Isim",
                            irab = "Khafdh/Jar",
                            tandaIrab = "Kasrah Zhahirah",
                            kedudukan = "Jar Majrur (Muta'alliq)",
                            wazan = "بِـ + فَعْلٌ",
                            akarKata = "و-ض-ع",
                            bina = "Mithal Wawi",
                            shighah = "Mashdar Sharih",
                            kaidahNahwuNote = "Huruf jar Ba' memajrurkan lafadz al-wadh'i."
                        )
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Kalimat pendefinisian kalam berpola Mubtada' (Al-Kalamu) dan Khabar (Al-Lafzhu) dengan pelengkap rangkaian Na'at (Al-Murakkabu, Al-Mufidu) dan Syibhul Jumlah (Bil-Wadh'i).",
                        kaidahUtama = listOf(
                            "Kaidah Mubtada' & Khabar: Kalam tersusun atas Musnad Ilaih (Mubtada') dan Musnad (Khabar).",
                            "Kaidah Tawabi' (Na'at): Sifat wajib mengikuti maushuf dalam 4 hal (I'rab, Mufrad/Tatsniyah/Jama', Mudzakkar/Muannats, Nakirah/Ma'rifah).",
                            "Kaidah Syibhul Jumlah: Huruf Ba' berfaedah lil-mushahabah / lil-isti'anah dan berta'alluq pada lafadz al-mufidu."
                        ),
                        tarkibDetail = listOf(
                            TarkibDetail("اَلْكَلَامُ", "Mubtada'", "Rafa'", "Dhammah Zhahirah", "Isim mufrad di awal kalam"),
                            TarkibDetail("هُوَ", "Dhamir Fashl", "Mabni Fathah", "Mahal Rafa'", "Pemutus kerancuan sifat/khabar"),
                            TarkibDetail("اللَّفْظُ", "Khabar", "Rafa'", "Dhammah Zhahirah", "Penyempurna faedah mubtada'"),
                            TarkibDetail("الْمُرَكَّبُ", "Na'at Awwal", "Rafa'", "Dhammah Zhahirah", "Mengikuti maushuf"),
                            TarkibDetail("الْمُفِيدُ", "Na'at Tsani", "Rafa'", "Dhammah Zhahirah", "Mengikuti maushuf"),
                            TarkibDetail("بِالْوَضْعِ", "Jar wa Majrur", "Khafdh/Jar", "Kasrah Zhahirah", "Didahului huruf jar Ba'")
                        )
                    ),
                    shorofAnalysis = ShorofAnalysis(
                        kalimatFiil = listOf(
                            KalimatFiil(
                                kalimah = "الْمُرَكَّبُ",
                                wazan = "مُفَعَّلٌ",
                                bab = "Tsulatsi Mazid bi Harfin (Taf'il)",
                                akar = "ر-ك-ب",
                                bina = "Shahih Salim",
                                shighah = "Isim Maf'ul",
                                faedahWazan = "Lit-Ta'diyah wal Mubalaghah (penyusunan terstruktur)",
                                tashrifIstilahi = TashrifTableItem(
                                    madhi = "رَكَّبَ",
                                    mudhari = "يُرَكِّبُ",
                                    mashdar = "تَرْكِيبًا",
                                    fail = "مُرَكِّبٌ",
                                    maful = "مُرَكَّبٌ",
                                    amr = "رَكِّبْ",
                                    nahyi = "لَا تُرَكِّبْ",
                                    makan = "مُرَكَّبٌ",
                                    zaman = "مُرَكَّبٌ",
                                    alat = "مِفْعَلٌ"
                                )
                            ),
                            KalimatFiil(
                                kalimah = "الْمُفِيدُ",
                                wazan = "مُفْعِلٌ",
                                bab = "Tsulatsi Mazid bi Harfin (If'al)",
                                akar = "ف-ي-د",
                                bina = "Ajwaf Ya'i",
                                shighah = "Isim Fa'il",
                                faedahWazan = "Lit-Ta'diyah (memberikan faedah kepahaman)",
                                tashrifIstilahi = TashrifTableItem(
                                    madhi = "أَفَادَ",
                                    mudhari = "يُفِيدُ",
                                    mashdar = "إِفَادَةً",
                                    fail = "مُفِيدٌ",
                                    maful = "مُفَادٌ",
                                    amr = "أَفِدْ",
                                    nahyi = "لَا تُفِدْ",
                                    makan = "مُفَادٌ",
                                    zaman = "مُفَادٌ",
                                    alat = "-"
                                )
                            )
                        ),
                        kaidahIlal = listOf(
                            "Kaidah I'lal pada lafadz 'الْمُفِيدُ': Asalnya 'مُفْيِدٌ' (wazan مُفْعِلٌ). Harakat kasrah pada Ya' dipindahkan ke huruf shahih sukun sebelumnya (Fa'), kemudian Ya' disukunkan menjadi 'مُفِيدٌ'."
                        )
                    ),
                    mantiqAnalysis = MantiqAnalysis(
                        jenisQadhiyyah = "Mu'arraf / Ta'rif",
                        mauzu = "Al-Kalam (الكلام)",
                        mahmul = "Al-Lafzh al-Murakkab al-Mufid bil-Wadh'i",
                        sur = "Kulliyyah Mujabah (Menghukumi seluruh kalam nahwiy)",
                        dalalah = "Dalalah Lafzhiyyah Wadh'iyyah Muthabaqah",
                        taarif = TaarifMantiq(
                            jenisTaarif = "Hadd Taam (Jins Qorib + Fashl Dhati)",
                            hadAuRosm = "Hadd",
                            syarah = "Penyebutan 'Al-Lafzhu' berkedudukan sebagai Jins Qorib, sedangkan 'Al-Murakkabu', 'Al-Mufidu', dan 'Bil-Wadh'i' berkedudukan sebagai Fashl yang membatasi hakikat kalam secara Jami' wa Mani'."
                        ),
                        syarahMantiq = "Dalam ilmu Mantiq, pendefinisian ini membedakan secara mutlak antara kalam (ucapan yang memberi kepahaman) dengan suara hewan, ucapan igauan, atau isyarat tanpa lafadz."
                    ),
                    balaghahAnalysis = BalaghahAnalysis(
                        ilmuMaani = IlmuMaani(
                            jenisKalam = "Kalam Khabari (Ibtida'i)",
                            tujuanKalam = "Faidatul Khabar (Menyampaikan hakikat terminologi ilmiah)",
                            uslub = "Uslub Ilmi Mu'jaz",
                            keterangan = "Disusun ringkas tanpa piranti tawkid karena mukhatab (pembelajar) berada dalam posisi thalib yang siap menerima ilmu."
                        ),
                        ilmuBayan = IlmuBayan(
                            jenisBayan = "Kalam Hakiki",
                            penjelasan = "Lafadz digunakan pada makna terminologi aslinya tanpa majaz demi ketelitian hukum gramatika."
                        ),
                        ilmuBadi = IlmuBadi(
                            muhassinat = listOf("At-Tawazun wal Muwazanah", "Fashahah As-Siyaq"),
                            penjelasan = "Rangkaian suku kata memiliki ritme fonetik yang seimbang dan mudah dihafal oleh para santri."
                        ),
                        fashahahDanIjaz = "Memenuhi derajat Ijaz al-Qashr (ringkas redaksi namun memuat empat rukun kalam sekaligus)."
                    )
                ),
                SentenceAnalysis(
                    id = "aj-2",
                    textGundul = "وأقسامه ثلاثة اسم وفعل وحرف جاء لمعنى",
                    textHarakat = "وَأَقْسَامُهُ ثَلَاثَةٌ: اِسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى",
                    translation = "Dan pembagian kalam itu ada tiga: isim (kata benda/nama), fi'il (kata kerja), dan harf (kata tugas/hubung) yang memiliki arti.",
                    words = listOf(
                        WordAnalysis(
                            id = "w-aj-2-1",
                            wordGundul = "وأقسامه",
                            wordHarakat = "وَأَقْسَامُهُ",
                            translationId = "dan pembagiannya",
                            maknaGandul = "utawi piro-piro bagiyane kalam [مـ]",
                            partOfSpeech = "Isim + Dhamir",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Mubtada'",
                            wazan = "أَفْعَالٌ + ـهُ",
                            akarKata = "ق-س-م",
                            bina = "Shahih Salim",
                            shighah = "Jama' Taksir (Qillah)",
                            kaidahNahwuNote = "Mubtada' marfu' bertanda dhammah, mudhaf kepada dhamir ha."
                        ),
                        WordAnalysis(
                            id = "w-aj-2-2",
                            wordGundul = "ثلاثة",
                            wordHarakat = "ثَلَاثَةٌ",
                            translationId = "ada tiga",
                            maknaGandul = "iku telu [خـ]",
                            partOfSpeech = "Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Khabar Mubtada'",
                            wazan = "فَعَالَةٌ",
                            akarKata = "ث-ل-ث",
                            bina = "Shahih Salim",
                            shighah = "Isim Adad",
                            kaidahNahwuNote = "Khabar marfu' bertanda dhammah."
                        ),
                        WordAnalysis(
                            id = "w-aj-2-3",
                            wordGundul = "اسم",
                            wordHarakat = "اِسْمٌ",
                            translationId = "isim (kata nama/benda)",
                            maknaGandul = "suwiji isim [بدل / خبر لمبتدأ محذوف]",
                            partOfSpeech = "Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Badal Ba'dh min Kul",
                            wazan = "إِفْعٌ (Asal: سِمْوٌ)",
                            akarKata = "س-م-و",
                            bina = "Naqish Wawi",
                            shighah = "Isim Jamid",
                            kaidahNahwuNote = "Badal perincian dari kata tsalatsatun."
                        ),
                        WordAnalysis(
                            id = "w-aj-2-4",
                            wordGundul = "وفعل",
                            wordHarakat = "وَفِعْلٌ",
                            translationId = "dan fi'il (kata kerja)",
                            maknaGandul = "lan fi'il [معطوف]",
                            partOfSpeech = "Harf + Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Ma'thuf",
                            wazan = "فِعْلٌ",
                            akarKata = "ف-ع-ل",
                            bina = "Shahih Salim",
                            shighah = "Mashdar",
                            kaidahNahwuNote = "Ma'thuf kepada Ismun dengan huruf Athaf Wawu."
                        ),
                        WordAnalysis(
                            id = "w-aj-2-5",
                            wordGundul = "وحرف",
                            wordHarakat = "وَحَرْفٌ",
                            translationId = "dan harf (kata sambung)",
                            maknaGandul = "lan huruf [معطوف]",
                            partOfSpeech = "Harf + Isim",
                            irab = "Rafa'",
                            tandaIrab = "Dhammah Zhahirah",
                            kedudukan = "Ma'thuf",
                            wazan = "فَعْلٌ",
                            akarKata = "ح-ر-ف",
                            bina = "Shahih Salim",
                            shighah = "Isim",
                            kaidahNahwuNote = "Ma'thuf kepada Ismun marfu'."
                        ),
                        WordAnalysis(
                            id = "w-aj-2-6",
                            wordGundul = "جاء",
                            wordHarakat = "جَاءَ",
                            translationId = "yang datang / memiliki",
                            maknaGandul = "kang teko opo huruf [نعت]",
                            partOfSpeech = "Fi'il",
                            irab = "Mabni",
                            tandaIrab = "Mabni Fathah",
                            kedudukan = "Fi'il Madhi (Jumlah Sifat)",
                            wazan = "فَعَلَ",
                            akarKata = "ج-ي-ء",
                            bina = "Ajwaf Ya'i & Mahmuz Lam",
                            shighah = "Fi'il Madhi",
                            kaidahNahwuNote = "Fi'il madhi mabni fathah, jumlah fi'liyyah menjadi na'at bagi harf."
                        ),
                        WordAnalysis(
                            id = "w-aj-2-7",
                            wordGundul = "لمعنى",
                            wordHarakat = "لِمَعْنًى",
                            translationId = "untuk suatu makna",
                            maknaGandul = "kerono anduweni ma'na [جار ومجرور]",
                            partOfSpeech = "Harf + Isim",
                            irab = "Khafdh/Jar",
                            tandaIrab = "Kasrah Muqaddarah",
                            kedudukan = "Jar wa Majrur",
                            wazan = "لِـ + مَفْعَلٌ",
                            akarKata = "ع-ن-ي",
                            bina = "Naqish Ya'i",
                            shighah = "Isim Maqshur",
                            kaidahNahwuNote = "Majrur dengan kasrah muqaddarah karena isim maqshur alif lazimah."
                        )
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Tersusun dari Mubtada' (Aqsamuhu) dan Khabar (Tsalatsatun) dilanjutkan rincian Badal Tafshil dan Athaf (Ismun wa Fi'lun wa Harfun) beserta Na'at (Jaa'a li-ma'nan).",
                        kaidahUtama = listOf(
                            "Kaidah Pembagian (Taqsim): Isim, Fi'il, dan Harf merupakan pembagian mutlak kalimah bahasa Arab berdasarkan istiqra' ulama nahwu.",
                            "Kaidah Badal Tafshil: Menyebutkan bagian-bagian setelah menyebutkan jumlah total.",
                            "Kaidah Harf Ma'ani: Pengecualian huruf mabani (huruf hijaiyah ejaan) dari huruf ma'ani (kata sambung bermakna)."
                        ),
                        tarkibDetail = listOf(
                            TarkibDetail("وَأَقْسَامُهُ", "Mubtada'", "Rafa'", "Dhammah Zhahirah", "Isim jama' taksir"),
                            TarkibDetail("ثَلَاثَةٌ", "Khabar", "Rafa'", "Dhammah Zhahirah", "Penyempurna mubtada'"),
                            TarkibDetail("اِسْمٌ", "Badal Ba'dh", "Rafa'", "Dhammah Zhahirah", "Rincian pertama"),
                            TarkibDetail("وَفِعْلٌ", "Ma'thuf", "Rafa'", "Dhammah Zhahirah", "Athaf bi wawu"),
                            TarkibDetail("وَحَرْفٌ", "Ma'thuf", "Rafa'", "Dhammah Zhahirah", "Athaf bi wawu"),
                            TarkibDetail("جَاءَ لِمَعْنًى", "Jumlah Na'at", "Mahal Rafa'", "Muqaddarah", "Sifat bagi kata Harfun")
                        )
                    ),
                    shorofAnalysis = ShorofAnalysis(
                        kalimatFiil = listOf(
                            KalimatFiil(
                                kalimah = "جَاءَ",
                                wazan = "فَعَلَ",
                                bab = "Tsulatsi Mujarrad Bab 2 (Fadhala - Yaf'ilu)",
                                akar = "ج-ي-ء",
                                bina = "Ajwaf Ya'i wa Mahmuz Lam",
                                shighah = "Fi'il Madhi",
                                faedahWazan = "Lil-Wushul wal Husyul (kedatangan makna)",
                                tashrifIstilahi = TashrifTableItem(
                                    madhi = "جَاءَ",
                                    mudhari = "يَجِيءُ",
                                    mashdar = "مَجِيئًا",
                                    fail = "جَاءٍ",
                                    maful = "مَجِيءٌ بِهِ",
                                    amr = "جِئْ",
                                    nahyi = "لَا تَجِئْ",
                                    makan = "مَجِيءٌ",
                                    zaman = "مَجِيءٌ",
                                    alat = "-"
                                )
                            )
                        ),
                        kaidahIlal = listOf(
                            "Kaidah I'lal pada kata 'جَاءَ': Asalnya adalah 'جَيَأَ' (berharakat). Karena huruf Ya' berharakat dan huruf sebelumnya (Jim) berharakat fathah, maka huruf Ya' diganti menjadi Alif menurut kaidah 1 I'lal sehingga menjadi 'جَاءَ'."
                        )
                    ),
                    mantiqAnalysis = MantiqAnalysis(
                        jenisQadhiyyah = "Qadhiyyah Hamliyyah",
                        mauzu = "Aqsamul Kalam (أقسام الكلام)",
                        mahmul = "Tsalatsah: Ism, Fi'il, Harf",
                        sur = "Kulliyyah Hashriyyah",
                        dalalah = "Dalalah Muthabaqah",
                        taarif = TaarifMantiq(
                            jenisTaarif = "Qismah Manthiqiyyah Hashriyyah (Pembagian Eksklusif)",
                            hadAuRosm = "Taqsim Aqli wa Istiqra'i",
                            syarah = "Pembagian kalimah menjadi 3 didasarkan pada logika penunjukan makna mandiri: (1) Menunjuk makna mandiri tanpa terikat waktu = Isim; (2) Menunjuk makna mandiri terikat waktu = Fi'il; (3) Tidak menunjuk makna mandiri kecuali bersama kata lain = Harf."
                        ),
                        syarahMantiq = "Klasifikasi ini merupakan pembagian manthiqi yang jami' wa mani' (tidak mungkin ada jenis keempat di luar tiga kelompok ini)."
                    ),
                    balaghahAnalysis = BalaghahAnalysis(
                        ilmuMaani = IlmuMaani(
                            jenisKalam = "Kalam Khabari",
                            tujuanKalam = "Al-Idhah ba'dal Ibham (Penjelasan rinci setelah pengenalan global)",
                            uslub = "Uslub Taqsim wa Hashr",
                            keterangan = "Menyebut angka 3 terlebih dahulu membangkitkan rasa ingin tahu pendengar sebelum mengurai ketiga komponennya."
                        ),
                        ilmuBayan = IlmuBayan(
                            jenisBayan = "Kalam Hakiki",
                            penjelasan = "Istilah teknis linguistik tanpa kiasan."
                        ),
                        ilmuBadi = IlmuBadi(
                            muhassinat = listOf("Husnut Taqsim (Keindahan Klasifikasi Rapi)"),
                            penjelasan = "Klasifikasi sistematis berjenjang dari kata terlengkap (isim) hingga terendah (harf)."
                        ),
                        fashahahDanIjaz = "Uslub padat dengan gaya tafshil ba'dal ijmal."
                    )
                )
            )
        ),
        KitabChapter(
            id = "imrithi-muqaddimah",
            titleArabic = "نَظْمُ العِمْرِيطِيِّ - بَابُ الكَلَامِ",
            titleLatin = "Nadzam Al-Imrithi - Bab Al-Kalam",
            author = "Syaikh Syarafuddin Yahya Al-Imrithi",
            category = KitabCategory.NAHWU,
            tag = "Nadzam Nahwu Klasik",
            description = "Gubahan nadzam bahar rojaz yang mensyarahkan matan Al-Ajurrumiyyah dengan bait-bait yang indah dan ritmis.",
            sentences = listOf(
                SentenceAnalysis(
                    id = "imr-1",
                    textGundul = "كلامهم لفظ مفيد مسند والكلمة اللفظ المفيد المفرد",
                    textHarakat = "كَلَامُهُمْ لَفْظٌ مُفِيدٌ مُسْنَدُ، وَالْكَلِمَةُ اللَّفْظُ الْمُفِيدُ الْمُفْرَدُ",
                    translation = "Kalam menurut ulama nahwu adalah lafadz yang berfaedah dan memiliki susunan isnad (musnad dan musnad ilaih). Sedangkan kalimah adalah lafadz berfaedah yang tunggal.",
                    words = listOf(
                        WordAnalysis(id = "w-imr-1", wordGundul = "كلامهم", wordHarakat = "كَلَامُهُمْ", translationId = "Kalam mereka (ahli nahwu)", maknaGandul = "utawi kalam ahli nahwu [مـ]", partOfSpeech = "Isim + Dhamir", irab = "Rafa'", tandaIrab = "Dhammah Zhahirah", kedudukan = "Mubtada'"),
                        WordAnalysis(id = "w-imr-2", wordGundul = "لفظ", wordHarakat = "لَفْظٌ", translationId = "suatu lafadz", maknaGandul = "iku lafadz [خـ]", partOfSpeech = "Isim", irab = "Rafa'", tandaIrab = "Dhammah Zhahirah", kedudukan = "Khabar"),
                        WordAnalysis(id = "w-imr-3", wordGundul = "مفيد", wordHarakat = "مُفِيدٌ", translationId = "yang memberi faedah", maknaGandul = "kang maedahi [نعت]", partOfSpeech = "Isim", irab = "Rafa'", tandaIrab = "Dhammah Zhahirah", kedudukan = "Na'at Awwal"),
                        WordAnalysis(id = "w-imr-4", wordGundul = "مسند", wordHarakat = "مُسْنَدُ", translationId = "yang bersandar / berisnad", maknaGandul = "kang den isnadake [نعت ثاني]", partOfSpeech = "Isim", irab = "Rafa'", tandaIrab = "Dhammah", kedudukan = "Na'at Tsani (Qafiyah)")
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Bait nadzam bahar rojaz terdiri dari dua syathr yang masing-masing mendefinisikan Kalam dan Kalimah.",
                        kaidahUtama = listOf(
                            "Syarat Isnad dalam Kalam: Tidak sah sebuah kalam tanpa keterikatan antara subjek (musnad ilaih) dan predikat (musnad).",
                            "Perbedaan Kalam dan Kalimah: Kalam berupa susunan murakkab mufid, sedangkan kalimah berstatus mufrad."
                        )
                    )
                )
            )
        ),
        KitabChapter(
            id = "alfiyyah-kalam",
            titleArabic = "أَلْفِيَّةُ ابْنِ مَالِكٍ - بَابُ الكَلَامِ وَمَا يَتَأَلَّفُ مِنْهُ",
            titleLatin = "Alfiyyah Ibnu Malik - Bab Al-Kalam wa Ma Yata'allafu Minhu",
            author = "Al-Imam Ibnu Malik Al-Andalusi",
            category = KitabCategory.NAHWU,
            tag = "Puncak Rujukan Nahwu & Shorof",
            description = "Karya agung 1000 bait nadzam gramatika Arab yang dipelajari di tingkat madrasah aliyah dan perguruan tinggi Islam.",
            sentences = listOf(
                SentenceAnalysis(
                    id = "alf-1",
                    textGundul = "كلامنا لفظ مفيد كاستقم واسم وفعل ثم حرف الكلم",
                    textHarakat = "كَلَامُنَا لَفْظٌ مُفِيدٌ كَـ«اسْتَقِمْ»، وَاسْمٌ وَفِعْلٌ ثُمَّ حَرْفٌ: الْكَلِمْ",
                    translation = "Kalam kami (pakar nahwu) adalah lafadz yang memberi faedah utuh seperti contoh 'Istaqim' (Istiqomahlah!). Dan isim, fi'il, lalu harf adalah komponen al-kalim.",
                    words = listOf(
                        WordAnalysis(id = "w-alf-1", wordGundul = "كلامنا", wordHarakat = "كَلَامُنَا", translationId = "Kalam kami (ahli nahwu)", maknaGandul = "utawi kalam kita [مـ]", kedudukan = "Mubtada'"),
                        WordAnalysis(id = "w-alf-2", wordGundul = "لفظ", wordHarakat = "لَفْظٌ", translationId = "lafadz", maknaGandul = "iku lafadz [خـ]", kedudukan = "Khabar"),
                        WordAnalysis(id = "w-alf-3", wordGundul = "مفيد", wordHarakat = "مُفِيدٌ", translationId = "berfaedah", maknaGandul = "kang maedahi [نعت]", kedudukan = "Na'at"),
                        WordAnalysis(id = "w-alf-4", wordGundul = "كاستقم", wordHarakat = "كَـ«اسْتَقِمْ»", translationId = "seperti kalimat 'Istaqim!'", maknaGandul = "koyo lafadz istaqim [جار ومجرور تمثيل]", kedudukan = "Jar Majrur Tamtsil"),
                        WordAnalysis(id = "w-alf-5", wordGundul = "واسم", wordHarakat = "وَاسْمٌ", translationId = "dan isim", maknaGandul = "lan isim [مبتدأ ثاني / معطوف]", kedudukan = "Mubtada' Mu'akhkhar"),
                        WordAnalysis(id = "w-alf-6", wordGundul = "وفعل", wordHarakat = "وَفِعْلٌ", translationId = "dan fi'il", maknaGandul = "lan fi'il [معطوف]", kedudukan = "Ma'thuf"),
                        WordAnalysis(id = "w-alf-7", wordGundul = "ثم", wordHarakat = "ثُمَّ", translationId = "kemudian", maknaGandul = "nuli [حرف عطف]", kedudukan = "Harf Athaf"),
                        WordAnalysis(id = "w-alf-8", wordGundul = "حرف", wordHarakat = "حَرْفٌ", translationId = "harf", maknaGandul = "huruf [معطوف]", kedudukan = "Ma'thuf"),
                        WordAnalysis(id = "w-alf-9", wordGundul = "الكلم", wordHarakat = "الْكَلِمْ", translationId = "adalah al-kalim", maknaGandul = "iku kalim [خبر مقدم]", kedudukan = "Khabar Muqaddam")
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Bait pembuka Alfiyyah yang mendefinisikan Kalam dengan contoh aplikatif 'Istaqim' yang tersusun dari fi'il amr dan dhamir mustatir.",
                        kaidahUtama = listOf(
                            "Kaidah 'Istaqim': Kalimat satu kata yang mengandung dhamir mustatir wujuban (anta) sah disebut kalam mufid.",
                            "Kaidah Isim Jins Jam'i (Al-Kalim): Al-Kalim adalah bentuk isim jins jam'i yang mufradnya adalah kalimah (dengan ta' marbuthah)."
                        )
                    )
                )
            )
        ),
        KitabChapter(
            id = "sullam-mantiq",
            titleArabic = "مَتْنُ السُّلَّمِ المُنَوْرَقِ - مَبَادِئُ عِلْمِ المَنْطِقِ",
            titleLatin = "Matan Sullamul Munawraq - Mabadi' Ilmu Mantiq",
            author = "Al-Imam Abdurrahman Al-Akhdhari",
            category = KitabCategory.MANTIQ,
            tag = "Logika Turats Formal",
            description = "Nadzam rujukan paling otoritatif dalam disiplin ilmu Mantiq aristotelian yang telah diselaraskan dengan akidah Ahlussunnah wal Jama'ah.",
            sentences = listOf(
                SentenceAnalysis(
                    id = "sul-1",
                    textGundul = "الحمد لله الذي قد أخرجا نتائج الفكر لأرباب الحجا",
                    textHarakat = "اَلْحَمْدُ لِلَّهِ الَّذِي قَدْ أَخْرَجَا، نَتَائِجَ الْفِكْرِ لِأَرْبَابِ الْحِجَا",
                    translation = "Segala puji bagi Allah yang telah mengeluarkan buah pemikiran (konklusi silogisme) bagi para pemilik akal yang jernih.",
                    words = listOf(
                        WordAnalysis(id = "w-sul-1", wordGundul = "الحمد", wordHarakat = "اَلْحَمْدُ", translationId = "Segala puji", maknaGandul = "utawi sekabehane puji [مـ]", kedudukan = "Mubtada'"),
                        WordAnalysis(id = "w-sul-2", wordGundul = "لله", wordHarakat = "لِلَّهِ", translationId = "hanya bagi Allah", maknaGandul = "iku tetep kagungane Gusti Allah [خـ]", kedudukan = "Khabar Jar Majrur"),
                        WordAnalysis(id = "w-sul-3", wordGundul = "الذي", wordHarakat = "الَّذِي", translationId = "Dzat yang", maknaGandul = "kang [نعت]", kedudukan = "Na'at Isim Maushul"),
                        WordAnalysis(id = "w-sul-4", wordGundul = "قد", wordHarakat = "قَدْ", translationId = "sungguh telah", maknaGandul = "temen-temen [حرف تحقيق]", kedudukan = "Harf Tahqiq"),
                        WordAnalysis(id = "w-sul-5", wordGundul = "أخرجا", wordHarakat = "أَخْرَجَا", translationId = "mengeluarkan / menerbitkan", maknaGandul = "ngendikakake / medharake sopo Allah [صلة الموصول]", kedudukan = "Fi'il Madhi"),
                        WordAnalysis(id = "w-sul-6", wordGundul = "نتائج", wordHarakat = "نَتَائِجَ", translationId = "hasil-hasil / konklusi", maknaGandul = "ing piro-piro buahe pikir [مفعول به]", kedudukan = "Maf'ul Bih Manshub"),
                        WordAnalysis(id = "w-sul-7", wordGundul = "الفكر", wordHarakat = "الْفِكْرِ", translationId = "pemikiran", maknaGandul = "pikir [مضاف إليه]", kedudukan = "Mudhaf Ilaih Majrur"),
                        WordAnalysis(id = "w-sul-8", wordGundul = "لأرباب", wordHarakat = "لِأَرْبَابِ", translationId = "bagi para pemilik", maknaGandul = "marang piro-piro wong kang anduweni [جار ومجرور]", kedudukan = "Jar wa Majrur"),
                        WordAnalysis(id = "w-sul-9", wordGundul = "الحجا", wordHarakat = "الْحِجَا", translationId = "akal yang cerdas", maknaGandul = "akal [مضاف إليه]", kedudukan = "Mudhaf Ilaih")
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Mubtada' Al-Hamdu dengan Khabar Lillahi yang disifati silatul maushul fi'liyyah.",
                        kaidahUtama = listOf(
                            "Kaidah Alif Ithlaq pada 'أخرجا': Alif di akhir bait nadzam berfungsi sebagai penyempurna timbangan bahar rojaz (ithlaqur rawiy).",
                            "Kaidah Nata'ijul Fikr: Berkedudukan sebagai maf'ul bih dari fi'il akhraja."
                        )
                    ),
                    mantiqAnalysis = MantiqAnalysis(
                        jenisQadhiyyah = "Qiyas & Istidlal",
                        mauzu = "Nata'ijul Fikr (Hasil Pemikiran)",
                        mahmul = "Al-Akhraj lil-Arbabil Hija",
                        sur = "Kulliyyah Mujabah",
                        dalalah = "Dalalah Muthabaqah",
                        taarif = TaarifMantiq(
                            jenisTaarif = "Bar'atul Istihlal fi Ilmil Mantiq",
                            hadAuRosm = "Istidlal Fikri",
                            syarah = "Bait ini secara jenius mengisyaratkan istilah kunci mantiq (Fikr, Nata'ij, Hija) pada mukaddimah pujian kepada Allah."
                        ),
                        syarahMantiq = "Natijah adalah konklusi yang lahir dari premis mayor (Muqaddimah Kubra) dan premis minor (Muqaddimah Sughra) melalui olah pikir yang shahih."
                    ),
                    balaghahAnalysis = BalaghahAnalysis(
                        ilmuBadi = IlmuBadi(
                            muhassinat = listOf("Bara'atul Istihlal (Keindahan Pembuka Tema)", "Saja' Mutharraf"),
                            penjelasan = "Penyebut kata 'Nata'ij' dan 'Fikr' memberikan isyarat halus kepada pembaca mengenai pokok bahasan kitab."
                        )
                    )
                )
            )
        ),
        KitabChapter(
            id = "jauhar-maknun",
            titleArabic = "الجَوْهَرُ المَكْنُونُ - بَابُ البَلَاغَةِ وَالفَصَاحَةِ",
            titleLatin = "Al-Jauharul Maknun - Bab Al-Balaghah wal Fashahah",
            author = "Syaikh Abdurrahman Al-Akhdhari",
            category = KitabCategory.BALAGHAH,
            tag = "Sastra & Retorika Arab",
            description = "Kitab matan balaghah komprehensif yang membedah tiga cabang utama: Ilmu Ma'ani, Ilmu Bayan, dan Ilmu Badi'.",
            sentences = listOf(
                SentenceAnalysis(
                    id = "jm-1",
                    textGundul = "علم البلاغة الذي به يرى إعجاز نظم الذكر في دهر الورى",
                    textHarakat = "عِلْمُ البَلَاغَةِ الَّذِي بِهِ يُرَى، إِعْجَازُ نَظْمِ الذِّكْرِ فِي دَهْرِ الوَرَى",
                    translation = "Ilmu Balaghah adalah ilmu yang melaluinya dapat disingkapkan kemukjizatan susunan Al-Qur'anul Karim di sepanjang masa kehidupan manusia.",
                    words = listOf(
                        WordAnalysis(id = "w-jm-1", wordGundul = "علم", wordHarakat = "عِلْمُ", translationId = "Ilmu", maknaGandul = "utawi ilmu [مـ]", kedudukan = "Mubtada'"),
                        WordAnalysis(id = "w-jm-2", wordGundul = "البلاغة", wordHarakat = "البَلَاغَةِ", translationId = "Balaghah (retorika sastra)", maknaGandul = "balaghah [مضاف إليه]", kedudukan = "Mudhaf Ilaih"),
                        WordAnalysis(id = "w-jm-3", wordGundul = "الذي", wordHarakat = "الَّذِي", translationId = "yang", maknaGandul = "kang [نعت]", kedudukan = "Na'at Maushul"),
                        WordAnalysis(id = "w-jm-4", wordGundul = "به", wordHarakat = "بِهِ", translationId = "dengannya", maknaGandul = "kelawan ilmu balaghah [جار ومجرور]", kedudukan = "Jar Majrur"),
                        WordAnalysis(id = "w-jm-5", wordGundul = "يرى", wordHarakat = "يُرَى", translationId = "dapat disaksikan", maknaGandul = "den tingali [فعل مضارع مبني مجهول]", kedudukan = "Fi'il Mudhari' Majhul"),
                        WordAnalysis(id = "w-jm-6", wordGundul = "إعجاز", wordHarakat = "إِعْجَازُ", translationId = "kemukjizatan", maknaGandul = "opo kemukjizatane [نائب الفاعل]", kedudukan = "Na'ibul Fa'il Marfu'"),
                        WordAnalysis(id = "w-jm-7", wordGundul = "نظم", wordHarakat = "نَظْمِ", translationId = "susunan indah", maknaGandul = "susunane [مضاف إليه]", kedudukan = "Mudhaf Ilaih"),
                        WordAnalysis(id = "w-jm-8", wordGundul = "الذكر", wordHarakat = "الذِّكْرِ", translationId = "Al-Qur'anul Karim", maknaGandul = "Al-Qur'an [مضاف إليه ثان]", kedudukan = "Mudhaf Ilaih Tsani")
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Mubtada' Ilmu Al-Balaghah dengan kalimat pasif fi'il mudhari' majhul (yura) yang merafa'kan na'ibul fa'il (i'jazu).",
                        kaidahUtama = listOf(
                            "Kaidah Na'ibul Fa'il: Setiap isim marfu' yang menggantikan posisi fa'il yang dibuang setelah fi'il majhul.",
                            "Kaidah Idhafah Bertingkat: I'jazu nazhmi adz-dzikri (susunan tiga isim ber-idhafah)."
                        )
                    ),
                    balaghahAnalysis = BalaghahAnalysis(
                        ilmuMaani = IlmuMaani(
                            jenisKalam = "Kalam Khabari",
                            tujuanKalam = "Bayan Fadhlil Ilmi (Menjelaskan keutamaan ilmu balaghah)",
                            uslub = "Uslub Madah wa Ta'zhim",
                            keterangan = "Menegaskan bahwa kunci memahami mukjizat sastra Al-Qur'an adalah dengan menguasai kaidah balaghah."
                        ),
                        ilmuBayan = IlmuBayan(
                            jenisBayan = "Kinayah 'an Shifah",
                            penjelasan = "Penyebutan 'Adz-Dzikr' merupakan kinayah bagi Al-Qur'anul Karim."
                        ),
                        ilmuBadi = IlmuBadi(
                            muhassinat = listOf("Saja' Mutawazi", "Husnul Khitam"),
                            penjelasan = "Keindahan rima huruf Ya' di akhir bait (Yura - Al-Wara)."
                        )
                    )
                )
            )
        ),
        KitabChapter(
            id = "hadits-arbain-1",
            titleArabic = "الأَرْبَعُونَ النَّوَوِيَّةُ - حَدِيثُ إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
            titleLatin = "Hadits Al-Arba'in An-Nawawiyyah - Hadits Niat",
            author = "Al-Imam Yahya bin Syaraf An-Nawawi",
            category = KitabCategory.HADITS,
            tag = "Pondasi Syariat Islam",
            description = "Hadits masyhur tentang keharusan niat dan keikhlasan yang menjadi sepertiga dari poros seluruh ilmu fiqih dan tasawuf.",
            sentences = listOf(
                SentenceAnalysis(
                    id = "had-1",
                    textGundul = "إنما الأعمال بالنيات وإنما لكل امرئ ما نوى",
                    textHarakat = "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
                    translation = "Hanyasanya segala amal perbuatan itu dinilai berdasarkan niatnya, dan sesungguhnya setiap orang hanya akan mendapatkan apa yang ia niatkan.",
                    words = listOf(
                        WordAnalysis(id = "w-had-1", wordGundul = "إنما", wordHarakat = "إِنَّمَا", translationId = "Hanyasanya / Sesungguhnya", maknaGandul = "anging pestine [أداة حصر]", kedudukan = "Adatul Hashr wal Qashr"),
                        WordAnalysis(id = "w-had-2", wordGundul = "الأعمال", wordHarakat = "الْأَعْمَالُ", translationId = "segala perbuatan", maknaGandul = "utawi sekabehane piro-piro amal [مـ]", kedudukan = "Mubtada' Marfu'"),
                        WordAnalysis(id = "w-had-3", wordGundul = "بالنيات", wordHarakat = "بِالنِّيَّاتِ", translationId = "bergantung pada niat", maknaGandul = "iku kelawan piro-piro niat [خـ / جار ومجرور]", kedudukan = "Khabar Syibhul Jumlah"),
                        WordAnalysis(id = "w-had-4", wordGundul = "وإنما", wordHarakat = "وَإِنَّمَا", translationId = "dan sesungguhnya", maknaGandul = "lan anging pestine [عطف + حصر]", kedudukan = "Harf Athaf + Hashr"),
                        WordAnalysis(id = "w-had-5", wordGundul = "لكل", wordHarakat = "لِكُلِّ", translationId = "bagi setiap", maknaGandul = "iku keduwe saben-saben [خبر مقدم]", kedudukan = "Khabar Muqaddam"),
                        WordAnalysis(id = "w-had-6", wordGundul = "امرئ", wordHarakat = "امْرِئٍ", translationId = "seorang insan", maknaGandul = "wong siji [مضاف إليه]", kedudukan = "Mudhaf Ilaih Majrur"),
                        WordAnalysis(id = "w-had-7", wordGundul = "ما", wordHarakat = "مَا", translationId = "apa yang", maknaGandul = "perkara [مبتدأ مؤخر / اسم موصول]", kedudukan = "Mubtada' Mu'akhkhar"),
                        WordAnalysis(id = "w-had-8", wordGundul = "نوى", wordHarakat = "نَوَى", translationId = "telah ia niatkan", maknaGandul = "kang wus niyat sopo wong [صلة الموصول]", kedudukan = "Fi'il Madhi Silah")
                    ),
                    nahwuAnalysis = NahwuAnalysis(
                        jumlahType = "Jumlah Ismiyyah",
                        ringkasanIrob = "Kalam masyhur berstruktur Hashr dengan Mubtada' dan Khabar Syibhul Jumlah berta'alluq pada lafadz mahdzuf (Tastaqirru / Tu'tabaru).",
                        kaidahUtama = listOf(
                            "Kaidah 'Kaffu wal Kaffah' pada Innama: Masuknya huruf Ma Zaidah Kaffah mencegah 'Inna' dari beramal menashabkan isim, sehingga Al-A'malu tetap marfu' sebagai Mubtada'.",
                            "Kaidah Ta'alluq Jar Majrur: Bi-an-niyyati berta'alluq pada khabar mahdzuf bermakna 'shahihatun' (sah) atau 'mu'tabaratun' (diterima)."
                        )
                    ),
                    mantiqAnalysis = MantiqAnalysis(
                        jenisQadhiyyah = "Qadhiyyah Hamliyyah Hashriyyah",
                        mauzu = "Al-A'mal (Semua amal kebaikan)",
                        mahmul = "Bi-an-Niyyat (Keberadaan pahala/keabsahannya)",
                        sur = "Kulliyyah Mujabah Muqayyadah",
                        dalalah = "Dalalah Muthabaqah",
                        syarahMantiq = "Secara kaidah logika proposisi, tidak ada amal tanpa niat, dan tidak ada keabsahan amal syar'i kecuali yang disertai niat yang benar."
                    ),
                    balaghahAnalysis = BalaghahAnalysis(
                        ilmuMaani = IlmuMaani(
                            jenisKalam = "Kalam Khabari Hashri",
                            tujuanKalam = "Qashrul Maushuf 'alas Shifah (Pembatasan amal hanya pada niatnya)",
                            uslub = "Uslub Qashr bi Innama",
                            keterangan = "Uslub Qashr paling kuat dalam balaghah untuk menafikan kemungkinan selain apa yang disebutkan."
                        ),
                        ilmuBayan = IlmuBayan(
                            jenisBayan = "Majaz Mursal",
                            penjelasan = "Penyebutan 'Al-A'mal' (perbuatan) dengan maksud hukum dan pahala perbuatan tersebut (Alaqah Mahaliyyah / Musabbabiyyah)."
                        ),
                        ilmuBadi = IlmuBadi(
                            muhassinat = listOf("Muqabalah Latifah", "Fashahah Nabawiyyah"),
                            penjelasan = "Keselarasan bunyi akhir frasa yang memukau dan mudah diresapi sanubari."
                        )
                    )
                )
            )
        )
    )

    val DEFAULT_QUIZ_QUESTIONS: List<QuizQuestion> = listOf(
        QuizQuestion(
            id = "q-1",
            type = "irab",
            question = "Tentukan tanda I'rab dan kedudukan kata \"الْمُفِيدُ\" pada kalimat berikut:",
            arabicSnippet: "اَلْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ",
            targetWord: "الْمُفِيدُ",
            options = listOf(
                "Na'at marfu' dengan tanda Dhammah Zhahirah",
                "Khabar mubtada' marfu' dengan tanda Dhammah",
                "Maf'ul bih manshub dengan tanda Fathah",
                "Mudhaf ilaih majrur dengan tanda Kasrah"
            ),
            correctAnswerIndex = 0,
            explanation = "Kata \"الْمُفِيدُ\" berkedudukan sebagai Na'at Tsani (sifat kedua) bagi \"اللَّفْظُ\", sehingga wajib mengikuti maushuf-nya dalam i'rab Rafa' dengan tanda Dhammah Zhahirah.",
            kaidahBadge = "Nahwu: At-Tawabi' (Na'at)"
        ),
        QuizQuestion(
            id = "q-2",
            type = "wazan",
            question = "Apa wazan shorof dan bina' dari kata kerja \"جَاءَ\" ?",
            arabicSnippet: "وَحَرْفٌ جَاءَ لِمَعْنًى",
            targetWord: "جَاءَ",
            options = listOf(
                "Wazan فَعَلَ dengan bina' Ajwaf Ya'i dan Mahmuz Lam (Asalnya جَيَأَ)",
                "Wazan فَعِلَ dengan bina' Mithal Wawi (Asalnya وَجَأَ)",
                "Wazan أَفْعَلَ dengan bina' Shahih Salim",
                "Wazan فَعَّلَ dengan bina' Mudha'af"
            ),
            correctAnswerIndex = 0,
            explanation = "Kata \"جَاءَ\" berwazan فَعَلَ dari bab 2 (جَاءَ - يَجِيءُ). Memiliki dua illat: Ajwaf Ya'i (karena 'ain fi'ilnya huruf ya' ج-ي-ء) dan Mahmuz Lam (karena lam fi'ilnya hamzah). Asal katanya adalah جَيَأَ yang mengalami I'lal qalb ya' menjadi alif.",
            kaidahBadge = "Shorof: Bina' Ajwaf & I'lal"
        ),
        QuizQuestion(
            id = "q-3",
            type = "mantiq",
            question = "Dalam ilmu Mantiq, pendefinisian kalam dengan \"اللفظ المركب المفيد بالوضع\" diklasifikasikan sebagai:",
            arabicSnippet: "اَلْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ",
            targetWord: "التعريف بالحد",
            options = listOf(
                "Hadd Taam (Definisi Sempurna: Jins Qorib + Fashl Dhati)",
                "Rosm Taam (Definisi dengan Jins Qorib + Khashshah)",
                "Hadd Naqis (Hanya menyebut Fashl saja)",
                "Ta'rif Lafzhi (Penjelasan sinonim kamus semata)"
            ),
            correctAnswerIndex = 0,
            explanation = "Penyebutan 'Al-Lafzhu' sebagai Jins Qorib dipadukan dengan 'Al-Murakkabu', 'Al-Mufidu', dan 'Bil-Wadh'i' sebagai Fashl pembeda hakikat menjadikannya Ta'rif bil Hadd Taam yang jami' wa mani'.",
            kaidahBadge = "Mantiq: At-Ta'rifat (Hadd Taam)"
        ),
        QuizQuestion(
            id = "q-4",
            type = "balaghah",
            question = "Uslub apakah yang terkandung dalam lafadz hadits: \"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ\" ?",
            arabicSnippet: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
            targetWord: "إِنَّمَا",
            options = listOf(
                "Uslub Al-Qashr wal Hashr (Pembatasan mutlak dengan Innama)",
                "Uslub At-Tashbih al-Baleigh",
                "Uslub Al-Isti'arah at-Tashrihiyyah",
                "Uslub At-Tauriyah wal Jinan"
            ),
            correctAnswerIndex = 0,
            explanation = "Kata 'Innama' tersusun dari 'Inna' dan 'Ma Kaffah' yang menghasilkan uslub Qashr (pembatasan penetapan hukum amal hanya pada keabsahan niatnya).",
            kaidahBadge = "Balaghah: Ilmu Ma'ani (Al-Qashr)"
        ),
        QuizQuestion(
            id = "q-5",
            type = "irab",
            question = "Mengapa kata \"الْأَعْمَالُ\" pada hadits 'Innamal A'malu' tetap dibaca Rafa' padahal didahului kata 'Inna'?",
            arabicSnippet: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
            targetWord: "الْأَعْمَالُ",
            options = listOf(
                "Karena 'Inna' telah dicegah beramal (dikaffkan) oleh huruf 'Ma' Zaidah",
                "Karena 'Inna' berubah fungsi menjadi huruf jar",
                "Karena 'Al-A'mal' adalah isim mabni",
                "Karena kedudukannya sebagai fa'il dari fi'il mahdzuf"
            ),
            correctAnswerIndex = 0,
            explanation = "Huruf 'Ma' yang menempel pada 'Inna' disebut 'Ma al-Kaffah' yang membatalkan fungsi amil nashab dari Inna, sehingga kalimah setelahnya kembali marfu' sebagai Mubtada'.",
            kaidahBadge = "Nahwu: Kaidah Ma al-Kaffah"
        )
    )

    val DEFAULT_ENCYCLOPEDIA: List<KaidahEncyclopediaItem> = listOf(
        KaidahEncyclopediaItem(
            id = "enc-1",
            category = "Nahwu",
            title = "Mubtada' & Khabar (المبتدأ والخبر)",
            arabicTerm = "المبتدأ والخبر",
            summary = "Pondasi utama Jumlah Ismiyyah yang terdiri dari isim marfu' di awal kalam dan keterangannya.",
            explanation = "Mubtada' adalah isim marfu' yang sunyi dari amil lafzhi (hanya memiliki amil ma'nawi berupa ibtida'). Khabar adalah isim marfu' yang disandarkan kepada mubtada' guna menyempurnakan makna kalimat.",
            rules = listOf(
                "Hukum asal Mubtada' wajib berupa Isim Ma'rifah.",
                "Khabar wajib mencocoki Mubtada' dalam hal bilangan (mufrad, tatsniyah, jama') dan gender (mudzakkar, muannats).",
                "Khabar terbagi menjadi dua: Khabar Mufrad (bukan jumlah/syibhul jumlah) dan Khabar Ghair Mufrad (Jumlah Fi'liyyah, Jumlah Ismiyyah, Jar-Majrur, Zharf)."
            ),
            examples = listOf(
                KaidahExample("زيد قائم", "زَيْدٌ قَائِمٌ", "Zaid berdiri", "Zaid = Mubtada' Marfu' (Dhammah), Qa'im = Khabar Marfu' (Dhammah)"),
                KaidahExample("العلم نور", "اَلْعِلْمُ نُورٌ", "Ilmu adalah cahaya", "Al-Ilmu = Mubtada' Ma'rifah, Nurun = Khabar Isim Nakirah")
            )
        ),
        KaidahEncyclopediaItem(
            id = "enc-2",
            category = "Shorof",
            title = "Mizan Shorfi & Wazan 6 Bab (الميزان الصرفي)",
            arabicTerm = "الميزان الصرفي والأبواب الستة",
            summary = "Timbangan morfologi dasar bahasa Arab (Fa', 'Ain, Lam) dan klasifikasi 6 bab Tsulatsi Mujarrad.",
            explanation = "Mizan Shorfi menggunakan huruf ف - ع - ل untuk mengukur struktur kata asal dan huruf tambahannya (Ziyadah). Tsulatsi Mujarrad terbagi menjadi 6 bab berdasarkan harakat 'ain fi'il pada madhi dan mudhari': (1) فَعَلَ يَفْعُلُ, (2) فَعَلَ يَفْعِلُ, (3) فَعَلَ يَفْعَلُ, (4) فَعِلَ يَفْعَلُ, (5) فَعُلَ يَفْعُلُ, (6) فَعِلَ يَفْعِلُ.",
            rules = listOf(
                "Bab 1 (فَتْحُ ضَمٍّ): فَعَلَ يَفْعُلُ contoh نَصَرَ يَنْصُرُ",
                "Bab 2 (فَتْحُ كَسْرٍ): فَعَلَ يَفْعِلُ contoh ضَرَبَ يَضْرِبُ",
                "Bab 3 (فَتْحَتَانِ): فَعَلَ يَفْعَلُ contoh فَتَحَ يَفْتَحُ (syarat: 'ain/lam huruf halaq)",
                "Bab 4 (كَسْرُ فَتْحٍ): فَعِلَ يَفْعَلُ contoh عَلِمَ يَعْلَمُ",
                "Bab 5 (ضَمُّ ضَمٍّ): فَعُلَ يَفْعُلُ contoh حَسُنَ يَحْسُنُ (lazim thabi'at)",
                "Bab 6 (كَسْرَتَانِ): فَعِلَ يَفْعِلُ contoh حَسِبَ يَحْسِبُ"
            ),
            examples = listOf(
                KaidahExample("كتب يكتب", "كَتَبَ يَكْتُبُ", "Menulis", "Bab 1 Tsulatsi Mujarrad, Shahih Salim"),
                KaidahExample("جلس يجلس", "جَلَسَ يَجْلِسُ", "Duduk", "Bab 2 Tsulatsi Mujarrad, Shahih Salim")
            )
        ),
        KaidahEncyclopediaItem(
            id = "enc-3",
            category = "Mantiq",
            title = "Ta'rifat & Pembagian Hadd/Rosm (التعريفات)",
            arabicTerm = "التعريف بالحد والرسم",
            summary = "Kaidah menyusun definisi konseptual yang jami' (komprehensif) wa mani' (eksklusif).",
            explanation = "Definisi (Mu'arrif) adalah proposisi yang menjelaskan esensi hakikat suatu konsep (Tashawwur). Terbagi menjadi: (1) Hadd Taam: Jins Qorib + Fashl Qorib (paling sempurna); (2) Hadd Naqis: Jins Ba'id + Fashl Qorib atau Fashl saja; (3) Rosm Taam: Jins Qorib + Khashshah; (4) Rosm Naqis: Jins Ba'id + Khashshah.",
            rules = listOf(
                "Syarat Ta'rif: Wajib Jami' (mencakup semua satuan entitas) dan Mani' (mencegah masuknya entitas lain).",
                "Ta'rif tidak boleh menggunakan kata yang lebih samar (Akhafa) dari kata yang didefinisikan.",
                "Tidak boleh terjadi Dauraan (lingkaran berputar) seperti mendefinisikan matahari dengan 'bintang yang muncul di siang hari' lalu mendefinisikan siang dengan 'waktu matahari terbit'."
            ),
            examples = listOf(
                KaidahExample("الإنسان حيوان ناطق", "الْإِنْسَانُ حَيَوَانٌ نَاطِقٌ", "Manusia adalah hewan yang berakal", "Hadd Taam (Hayawan = Jins Qorib, Nathiq = Fashl Qorib)"),
                KaidahExample("الإنسان حيوان ضاحك", "الْإِنْسَانُ حَيَوَانٌ ضَاحِكٌ", "Manusia adalah hewan yang tertawa", "Rosm Taam (Dhahik = Khashshah)")
            )
        ),
        KaidahEncyclopediaItem(
            id = "enc-4",
            category = "Balaghah",
            title = "Ilmu Bayan: Tashbih, Majaz, Isti'arah & Kinayah",
            arabicTerm = "علم البيان (التشبيه والمجاز والاستعارة والكناية)",
            summary = "Seni menyampaikan satu makna dengan berbagai ragam keindahan uslub imajinatif.",
            explanation = "Ilmu Bayan membedah 4 pilar sastra Arab: (1) Tashbih: Menyerupakan sesuatu dengan yang lain dalam satu sifat menggunakan piranti penyerupa; (2) Majaz: Lafadz yang digunakan di luar makna aslinya karena ada qarinah dan 'alaqah; (3) Isti'arah: Tashbih yang dibuang salah satu rukun utamanya (Musyabbah atau Musyabbah Bih); (4) Kinayah: Menyebutkan suatu konsekuensi makna untuk mengisyaratkan sifat/zat yang dimaksud.",
            rules = listOf(
                "Rukun Tashbih ada 4: Musyabbah, Musyabbah Bih, Adat Tashbih (Kaf, Ka'anna), dan Wajh Syibh.",
                "Isti'arah Tashrihiyyah: Musyabbah dibuang dan Musyabbah Bih ditegaskan.",
                "Isti'arah Makniyyah: Musyabbah Bih dibuang dan disisakan sifat lazimnya (Lawaazim)."
            ),
            examples = listOf(
                KaidahExample("زيد كالأسد في الشجاعة", "زَيْدٌ كَالْأَسَدِ فِي الشَّجَاعَةِ", "Zaid laksana singa dalam keberanian", "Tashbih Taam (Zaid=Musyabbah, Asad=Musyabbah Bih, Kaf=Adat, Syaja'ah=Wajh)"),
                KaidahExample("رأيت أسدا يخطب على المنبر", "رَأَيْتُ أَسَدًا يَخْطُبُ عَلَى الْمِنْبَرِ", "Aku melihat seekor singa berkhutbah di mimbar", "Isti'arah Tashrihiyyah (Asad = Prajurit/Ulama pemberani)")
            )
        )
    )
}
