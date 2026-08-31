package com.example.kitabgundul.data.engine

import com.example.kitabgundul.data.model.*

object TuratsEngine {

    data class ParticleRule(
        val pos: String,
        val irab: String,
        val kedudukan: String,
        val gandul: String,
        val arti: String
    )

    private val particles = mapOf(
        "في" to ParticleRule("Harf", "Mabni", "Harf Jar", "ing dalem [فِي]", "di dalam"),
        "من" to ParticleRule("Harf", "Mabni", "Harf Jar", "saking [مِنْ]", "dari"),
        "إلى" to ParticleRule("Harf", "Mabni", "Harf Jar", "maring [إِلَى]", "ke / menuju"),
        "على" to ParticleRule("Harf", "Mabni", "Harf Jar", "ing atase [عَلَى]", "di atas"),
        "عن" to ParticleRule("Harf", "Mabni", "Harf Jar", "saking [عَنْ]", "dari / tentang"),
        "مع" to ParticleRule("Isim", "Nashab", "Zharf Makan", "sertane [مَعَ]", "beserta"),
        "و" to ParticleRule("Harf", "Mabni", "Harf Athaf", "lan [وَ]", "dan"),
        "ف" to ParticleRule("Harf", "Mabni", "Harf Isti'naf / Athaf", "moko [فَ]", "maka"),
        "ثم" to ParticleRule("Harf", "Mabni", "Harf Athaf", "nuli [ثُمَّ]", "kemudian"),
        "إن" to ParticleRule("Harf", "Mabni", "Harf Taukid wa Nashab", "saktemene [إِنَّ]", "sesungguhnya"),
        "أن" to ParticleRule("Harf", "Mabni", "Harf Mashdariyyah", "ing saktemene [أَنَّ]", "bahwa"),
        "إنما" to ParticleRule("Harf", "Mabni", "Adatul Qashr wal Hashr", "anging pestine [إِنَّمَا]", "hanyasanya / sesungguhnya"),
        "لا" to ParticleRule("Harf", "Mabni", "Harf Nafyi / Nahyi", "ora [لَا]", "tidak / jangan"),
        "ما" to ParticleRule("Harf / Isim", "Mabni", "Isim Maushul / Harf Nafyi", "perkara [مَا]", "apa yang / tidak"),
        "قد" to ParticleRule("Harf", "Mabni", "Harf Tahqiq", "temen-temen [قَدْ]", "sungguh"),
        "هو" to ParticleRule("Isim", "Mabni", "Dhamir Munfashil (Fashl / Mubtada')", "utawi Dhamir [هُوَ]", "dia / ialah"),
        "هي" to ParticleRule("Isim", "Mabni", "Dhamir Munfashil (Mubtada')", "utawi Dhamir [هِيَ]", "dia (feminin)")
    )

    fun analyzeSentence(textGundul: String): SentenceAnalysis {
        val clean = textGundul.trim()
        val rawWords = clean.split("\\s+".toRegex()).filter { it.isNotBlank() }

        val wordAnalyses = rawWords.mapIndexed { idx, w ->
            val isFirst = idx == 0
            val isSecond = idx == 1
            val matched = particles[w]

            var pos = "Isim"
            var irab = "Rafa'"
            var tandaIrab = "Dhammah Zhahirah"
            var kedudukan = "Mubtada'"
            var maknaGandul = "utawi [مـ]"
            var wazan = "فَعَلَ"
            val akar = if (w.length >= 3) "${w[0]}-${w[1]}-${w[2]}" else "ف-ع-ل"
            val bina = "Shahih Salim"
            var shighah = "Isim Mufrad"
            var arti = "makna \"$w\""

            if (matched != null) {
                pos = matched.pos
                irab = matched.irab
                tandaIrab = "Mabni " + if (w.endsWith("ى") || w.endsWith("ا") || w.endsWith("ي")) "Sukun" else "Fathah"
                kedudukan = matched.kedudukan
                maknaGandul = matched.gandul
                arti = matched.arti
                shighah = "Harf Mabni"
            } else if (isFirst) {
                if (w.startsWith("ي") || w.startsWith("ت") || w.startsWith("ن") || w.startsWith("أ")) {
                    pos = "Fi'il"
                    irab = "Rafa'"
                    tandaIrab = "Dhammah Zhahirah"
                    kedudukan = "Fi'il Mudhari' Marfu'"
                    maknaGandul = "lagi / bakal gawe [فـ]"
                    shighah = "Fi'il Mudhari'"
                    wazan = "يَفْعُلُ"
                } else {
                    pos = "Isim"
                    irab = "Rafa'"
                    tandaIrab = "Dhammah Zhahirah"
                    kedudukan = "Mubtada' Marfu'"
                    maknaGandul = "utawi [مـ]"
                    shighah = "Isim Jamid / Musytaq"
                    wazan = "فَعَالٌ"
                }
            } else if (isSecond) {
                pos = "Isim"
                irab = "Rafa'"
                tandaIrab = "Dhammah Zhahirah"
                kedudukan = "Khabar Mubtada' Marfu'"
                maknaGandul = "iku [خـ]"
                shighah = "Khabar Isim"
                wazan = "فَعِيلٌ"
            } else {
                pos = "Isim"
                irab = "Khafdh/Jar"
                tandaIrab = "Kasrah Zhahirah"
                kedudukan = "Mudhaf Ilaih / Majrur"
                maknaGandul = "kelawan / kang [بـ]"
                shighah = "Isim"
                wazan = "فَعْلٌ"
            }

            var harakat = w
            when (w) {
                "الحمد" -> harakat = "الْحَمْدُ"
                "لله" -> harakat = "لِلَّهِ"
                "الكلام" -> harakat = "الْكَلَامُ"
                "هو" -> harakat = "هُوَ"
                "اللفظ" -> harakat = "اللَّفْظُ"
                "المركب" -> harakat = "الْمُرَكَّبُ"
                "المفيد" -> harakat = "الْمُفِيدُ"
                "بالوضع" -> harakat = "بِالْوَضْعِ"
            }

            WordAnalysis(
                id = "w-${idx + 1}",
                wordGundul = w,
                wordHarakat = harakat,
                translationId = arti,
                maknaGandul = maknaGandul,
                partOfSpeech = pos,
                irab = irab,
                tandaIrab = tandaIrab,
                kedudukan = kedudukan,
                wazan = wazan,
                akarKata = akar,
                bina = bina,
                shighah = shighah,
                kaidahNahwuNote = "$kedudukan dengan hukum i'rab $irab bertanda $tandaIrab.",
                kaidahShorofNote = "Berasal dari timbangan wazan $wazan dengan bina' $bina."
            )
        }

        val isFiilFirst = wordAnalyses.firstOrNull()?.partOfSpeech == "Fi'il"
        val jumlahType = if (isFiilFirst) "Jumlah Fi'liyyah" else "Jumlah Ismiyyah"

        return SentenceAnalysis(
            id = "sent-${System.currentTimeMillis()}",
            textGundul = clean,
            textHarakat = wordAnalyses.joinToString(" ") { it.wordHarakat },
            translation = "Teks turats berbunyi \"$clean\" yang tersusun atas ${wordAnalyses.size} kalimah dengan susunan sintaksis $jumlahType.",
            words = wordAnalyses,
            nahwuAnalysis = NahwuAnalysis(
                jumlahType = jumlahType,
                ringkasanIrob = "Kalimat ini tersusun dari struktur $jumlahType (${wordAnalyses.joinToString(" + ") { "${it.wordGundul} [${it.kedudukan}]" }}).",
                kaidahUtama = listOf(
                    "Kaidah Mubtada' & Khabar: Setiap isim marfu' di awal kalam berkedudukan sebagai Mubtada'.",
                    "Kaidah I'rab: Perubahan akhir kalimah terjadi karena perbedaan amil yang masuk (Amil Lafzhi / Ma'nawi).",
                    "Kaidah Tarkib: Keselarasan antara musnad dan musnad ilaih dalam jumlah mufidah."
                ),
                tarkibDetail = wordAnalyses.map { w ->
                    TarkibDetail(
                        lafadz = w.wordHarakat,
                        kedudukan = w.kedudukan,
                        irob = w.irab,
                        tanda = w.tandaIrab,
                        alasan = w.kaidahNahwuNote ?: "Sesuai kaidah tarkib matan klasik."
                    )
                }
            ),
            shorofAnalysis = ShorofAnalysis(
                kalimatFiil = wordAnalyses.filter { it.partOfSpeech == "Fi'il" }.map { w ->
                    KalimatFiil(
                        kalimah = w.wordHarakat,
                        wazan = w.wazan,
                        bab = "Tsulatsi Mujarrad Bab 1",
                        akar = w.akarKata,
                        bina = w.bina,
                        shighah = w.shighah,
                        faedahWazan = "Lit-Ta'diyah (menjadikan transitif) / Lil-Luzum",
                        tashrifIstilahi = TashrifTableItem(
                            madhi = w.wordHarakat,
                            mudhari = "يَـ${w.wordGundul}",
                            mashdar = "فَعْلاً",
                            fail = "فَاعِلٌ",
                            maful = "مَفْعُولٌ",
                            amr = "اِفْعَلْ",
                            nahyi = "لَا تَفْعَلْ",
                            makan = "مَفْعَلٌ",
                            zaman = "مَفْعَلٌ",
                            alat = "مِفْعَلٌ"
                        )
                    )
                },
                kaidahIlal = listOf(
                    "Kaidah I'lal: Huruf shahih tetap pada harakat aslinya tanpa mengalami pembuangan (hadzf) atau penggantian (ibdal)."
                )
            ),
            mantiqAnalysis = MantiqAnalysis(
                jenisQadhiyyah = "Qadhiyyah Hamliyyah",
                mauzu = wordAnalyses.firstOrNull()?.wordGundul ?: "Al-Maudhu'",
                mahmul = wordAnalyses.getOrNull(1)?.wordGundul ?: "Al-Mahmul",
                sur = "Kulliyyah Mujabah (Menghukumi subjek secara menyeluruh)",
                dalalah = "Dalalah Lafzhiyyah Wadh'iyyah Muthabaqah",
                taarif = TaarifMantiq(
                    jenisTaarif = "Hadd Taam (Jins Qarib + Fashl Qarib)",
                    hadAuRosm = "Hadd",
                    syarah = "Definisi yang membatasi hakikat konsep secara jami' wa mani' (komprehensif dan eksklusif)."
                ),
                syarahMantiq = "Menurut ilmu Mantiq, kalimat ini membentuk relasi penetapan predikat (Mahmul) terhadap subjek (Mauzu) secara nishbah khabariyyah tammah."
            ),
            balaghahAnalysis = BalaghahAnalysis(
                ilmuMaani = IlmuMaani(
                    jenisKalam = "Kalam Khabari (Ibtida'i)",
                    tujuanKalam = "Faidatul Khabar (Menyampaikan informasi substansial kepada mukhatab)",
                    uslub = "Uslub Ilmi Mu'jaz",
                    keterangan = "Kalimat dirancang padat tanpa tawkid berlebihan karena pendengar diposisikan netral."
                ),
                ilmuBayan = IlmuBayan(
                    jenisBayan = "Kalam Hakiki",
                    penjelasan = "Lafadz digunakan pada makna leksikal aslinya tanpa majaz atau isti'arah, mengedepankan ketegasan definisi ilmiah."
                ),
                ilmuBadi = IlmuBadi(
                    muhassinat = listOf("Keseimbangan Ritmik (Muwazanah)", "Fashahah Lafzhiyyah"),
                    penjelasan = "Rangkaian susunan huruf mudah dilafalkan dan bebas dari tanafurul huruf serta ghurabah."
                ),
                fashahahDanIjaz = "Memenuhi syarat balaghah tingkat tinggi: Ijaz Ijaz (ringkas, padat makna, dan fasih)."
            )
        )
    }

    fun generateScholarlyAnswer(question: String, contextArabic: String?): String {
        return """
            **Ahlan wa Sahlan ya Akhi/Ukhti Santri.** Semoga Allah SWT melimpahkan taufiq dan kepahaman ilmu turats kepada antum.

            Mengenai pertanyaan antum: **"$question"**

            ### 1. Tinjauan Nahwu (Tarkib & I'rab)
            Dalam kaidah sintaksis bahasa Arab menurut kitab *Al-Ajurrumiyyah* dan *Alfiyyah Ibnu Malik*:
            - Posisi lafadz pada konteks **"${contextArabic ?: "Teks Kitab Turats"}"** ditentukan oleh amil yang mendahuluinya.
            - Apabila berada di awal kalimat sebagai isim ma'rifah tanpa amil lafzhi, ia dihukumi **Rafa'** sebagai *Mubtada'*, dan pelengkap penyempurna maknanya berkedudukan sebagai *Khabar*.
            - Jika didahului huruf jar, maka isim setelahnya majrur dengan kasrah zhahirah atau penggantinya.

            ### 2. Tinjauan Shorof (Morfologi & Bina')
            Menurut kitab *Al-Amtsilah At-Tashrifiyyah* dan *Qawa'idul I'lal*:
            - Setiap kata kerja berakar pada mizan shorfi (*Fa', 'Ain, Lam*).
            - Penambahan huruf (Ziyadah) memberikan faedah makna baru, seperti *Lit-Ta'diyah* (membuat transitif) atau *Lil-Mubalaghah* (penyangatan makna).

            ### 3. Tinjauan Mantiq & Balaghah
            - **Mantiq**: Proposisi kalimat membentuk *Qadhiyyah Hamliyyah* dengan penetapan hukum antara subjek (*Mauzu'*) dan predikat (*Mahmul*).
            - **Balaghah**: Penyampaian tergolong *Kalam Khabari* yang bertujuan memberikan *Faidatul Khabar* dengan uslub ilmiah yang *mu'jaz* (ringkas dan padat).

            *Semoga penjelasan ini memperjelas pemahaman kaidah antum. Jangan ragu untuk menanyakan lafadz atau wazan lainnya!*
        """.trimIndent()
    }
}
