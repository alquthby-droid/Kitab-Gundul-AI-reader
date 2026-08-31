package com.example.kitabgundul.data.model

import kotlinx.serialization.Serializable

enum class KitabCategory(val displayName: String) {
    NAHWU("Nahwu"),
    SHOROF("Shorof"),
    MANTIQ("Mantiq"),
    BALAGHAH("Balaghah"),
    FIQIH("Fiqih"),
    AKHLAQ("Akhlaq"),
    HADITS("Hadits"),
    KUSTOM("Kustom")
}

enum class ReadingMode(val label: String) {
    GUNDUL("Gundul"),
    HARAKAT("Harakat"),
    GANDUL("Makna Gandul"),
    INTERLINEAR("Interlinear")
}

enum class ThemeMode(val label: String) {
    KUNING("Kitab Kuning"),
    CREAM("Parchment Cream"),
    NIGHT("Malam (Dark)"),
    WHITE("Putih Bersih")
}

@Serializable
data class WordAnalysis(
    val id: String = "",
    val wordGundul: String = "",
    val wordHarakat: String = "",
    val translationId: String = "",
    val maknaGandul: String = "",
    val partOfSpeech: String = "Isim",
    val irab: String = "Rafa'",
    val tandaIrab: String = "Dhammah",
    val kedudukan: String = "Mubtada'",
    val wazan: String = "فَعَلَ",
    val akarKata: String = "ف-ع-ل",
    val bina: String = "Shahih Salim",
    val shighah: String = "Isim",
    val kaidahNahwuNote: String? = null,
    val kaidahShorofNote: String? = null
)

@Serializable
data class TarkibDetail(
    val lafadz: String = "",
    val kedudukan: String = "",
    val irob: String = "",
    val tanda: String = "",
    val alasan: String = ""
)

@Serializable
data class NahwuAnalysis(
    val jumlahType: String = "Jumlah Ismiyyah",
    val ringkasanIrob: String = "",
    val kaidahUtama: List<String> = emptyList(),
    val tarkibDetail: List<TarkibDetail> = emptyList()
)

@Serializable
data class TashrifTableItem(
    val madhi: String = "",
    val mudhari: String = "",
    val mashdar: String = "",
    val fail: String = "",
    val maful: String = "",
    val amr: String = "",
    val nahyi: String = "",
    val makan: String = "",
    val zaman: String = "",
    val alat: String = ""
)

@Serializable
data class KalimatFiil(
    val kalimah: String = "",
    val wazan: String = "",
    val bab: String = "",
    val akar: String = "",
    val bina: String = "",
    val shighah: String = "",
    val faedahWazan: String = "",
    val tashrifIstilahi: TashrifTableItem? = null
)

@Serializable
data class ShorofAnalysis(
    val kalimatFiil: List<KalimatFiil> = emptyList(),
    val kaidahIlal: List<String> = emptyList()
)

@Serializable
data class TaarifMantiq(
    val jenisTaarif: String = "",
    val hadAuRosm: String = "",
    val syarah: String = ""
)

@Serializable
data class MantiqAnalysis(
    val jenisQadhiyyah: String = "Qadhiyyah Hamliyyah",
    val mauzu: String = "",
    val mahmul: String = "",
    val sur: String = "",
    val dalalah: String = "",
    val taarif: TaarifMantiq? = null,
    val syarahMantiq: String = ""
)

@Serializable
data class IlmuMaani(
    val jenisKalam: String = "",
    val tujuanKalam: String = "",
    val uslub: String = "",
    val keterangan: String = ""
)

@Serializable
data class RincianBayan(
    val musyabbah: String? = null,
    val musyabbahBih: String? = null,
    val adat: String? = null,
    val wajhSyibh: String? = null,
    val qarinah: String? = null,
    val alaqah: String? = null
)

@Serializable
data class IlmuBayan(
    val jenisBayan: String = "Kalam Hakiki",
    val rincian: RincianBayan? = null,
    val penjelasan: String = ""
)

@Serializable
data class IlmuBadi(
    val muhassinat: List<String> = emptyList(),
    val penjelasan: String = ""
)

@Serializable
data class BalaghahAnalysis(
    val ilmuMaani: IlmuMaani = IlmuMaani(),
    val ilmuBayan: IlmuBayan = IlmuBayan(),
    val ilmuBadi: IlmuBadi = IlmuBadi(),
    val fashahahDanIjaz: String = ""
)

@Serializable
data class SentenceAnalysis(
    val id: String = "",
    val textGundul: String = "",
    val textHarakat: String = "",
    val translation: String = "",
    val words: List<WordAnalysis> = emptyList(),
    val nahwuAnalysis: NahwuAnalysis = NahwuAnalysis(),
    val shorofAnalysis: ShorofAnalysis = ShorofAnalysis(),
    val mantiqAnalysis: MantiqAnalysis = MantiqAnalysis(),
    val balaghahAnalysis: BalaghahAnalysis = BalaghahAnalysis()
)

@Serializable
data class KitabChapter(
    val id: String = "",
    val titleArabic: String = "",
    val titleLatin: String = "",
    val author: String = "",
    val category: KitabCategory = KitabCategory.NAHWU,
    val description: String = "",
    val tag: String? = null,
    val sentences: List<SentenceAnalysis> = emptyList()
)

@Serializable
data class QuizQuestion(
    val id: String = "",
    val type: String = "irab",
    val question: String = "",
    val arabicSnippet: String = "",
    val targetWord: String? = null,
    val options: List<String> = emptyList(),
    val correctAnswerIndex: Int = 0,
    val explanation: String = "",
    val kaidahBadge: String = ""
)

@Serializable
data class KaidahExample(
    val arabic: String = "",
    val harakat: String = "",
    val meaning: String = "",
    val analysis: String = ""
)

@Serializable
data class KaidahEncyclopediaItem(
    val id: String = "",
    val category: String = "Nahwu",
    val title: String = "",
    val arabicTerm: String = "",
    val summary: String = "",
    val explanation: String = "",
    val rules: List<String> = emptyList(),
    val examples: List<KaidahExample> = emptyList()
)

@Serializable
data class ChatMessage(
    val id: String = "",
    val sender: String = "assistant", // "user" or "assistant"
    val text: String = "",
    val timestamp: Long = System.currentTimeMillis(),
    val contextSnippet: String? = null
)
