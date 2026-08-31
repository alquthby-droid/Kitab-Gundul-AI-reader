package com.example.kitabgundul.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kitabgundul.data.model.SentenceAnalysis
import com.example.kitabgundul.ui.theme.GoldDark
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.SandBorder
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AnalysisDashboardView(
    sentence: SentenceAnalysis?,
    onOpenTanyaAi: (String) -> Unit
) {
    var selectedTabIndex by remember { mutableStateOf(0) }
    val tabTitles = listOf("Nahwu", "Shorof", "Mantiq", "Balaghah")

    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp)
            .testTag("analysis_dashboard"),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        shape = RoundedCornerShape(12.dp),
        border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder))
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            // Header with 4-science tabs
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    Icon(Icons.Default.Analytics, contentDescription = null, tint = GoldPrimary)
                    Text(
                        text = "Analisis 4 Cabang Ilmu Turats",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = TealDark
                    )
                }

                Button(
                    onClick = {
                        val activeScience = tabTitles[selectedTabIndex]
                        onOpenTanyaAi("Tolong jelaskan lebih rinci analisis $activeScience untuk kalimat \"${sentence?.textHarakat ?: ""}\"")
                    },
                    colors = ButtonDefaults.buttonColors(
                        containerColor = TealPrimary,
                        contentColor = GoldPrimary
                    ),
                    shape = RoundedCornerShape(8.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                    modifier = Modifier.testTag("ask_science_ai_button")
                ) {
                    Icon(Icons.Default.AutoAwesome, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Tanya Ustadz AI", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                }
            }

            Spacer(modifier = Modifier.height(10.dp))

            // Science Tabs
            TabRow(
                selectedTabIndex = selectedTabIndex,
                containerColor = MaterialTheme.colorScheme.surfaceVariant,
                contentColor = TealDark,
                modifier = Modifier.border(1.dp, SandBorder, RoundedCornerShape(8.dp))
            ) {
                tabTitles.forEachIndexed { index, title ->
                    Tab(
                        selected = selectedTabIndex == index,
                        onClick = { selectedTabIndex = index },
                        text = {
                            Text(
                                text = title,
                                fontWeight = if (selectedTabIndex == index) FontWeight.Bold else FontWeight.Medium,
                                fontSize = 13.sp,
                                color = if (selectedTabIndex == index) TealPrimary else MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
                            )
                        },
                        modifier = Modifier.testTag("tab_${title.lowercase()}")
                    )
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            if (sentence == null) {
                Text(
                    text = "Pilih kalimat di atas untuk melihat rincian analisis.",
                    fontSize = 13.sp,
                    color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
                )
                return@Column
            }

            when (selectedTabIndex) {
                0 -> NahwuTabContent(sentence)
                1 -> ShorofTabContent(sentence)
                2 -> MantiqTabContent(sentence)
                3 -> BalaghahTabContent(sentence)
            }
        }
    }
}

@Composable
private fun NahwuTabContent(sentence: SentenceAnalysis) {
    val nahwu = sentence.nahwuAnalysis

    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        // Jumlah Type & Summary Box
        Surface(
            color = TealPrimary.copy(alpha = 0.08f),
            shape = RoundedCornerShape(8.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(10.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Susunan Sintaksis:", fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = TealDark)
                    Surface(color = TealPrimary, shape = RoundedCornerShape(4.dp)) {
                        Text(
                            text = nahwu.jumlahType,
                            color = Color.White,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = nahwu.ringkasanIrob,
                    fontSize = 12.sp,
                    color = MaterialTheme.colorScheme.onSurface
                )
            }
        }

        // Tarkib Details Table
        Text("Tabel Rincian Tarkib & I'rab:", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)

        nahwu.tarkibDetail.forEach { tarkib ->
            Card(
                modifier = Modifier.fillMaxWidth(),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
                shape = RoundedCornerShape(8.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(10.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = tarkib.lafadz,
                            fontWeight = FontWeight.Bold,
                            fontSize = 16.sp,
                            color = TealDark
                        )
                        Text(
                            text = "Kedudukan: ${tarkib.kedudukan}",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = GoldDark
                        )
                        Text(
                            text = "Alasan: ${tarkib.alasan}",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.7f)
                        )
                    }

                    Column(horizontalAlignment = Alignment.End) {
                        Surface(color = GoldPrimary.copy(alpha = 0.2f), shape = RoundedCornerShape(4.dp)) {
                            Text(
                                text = tarkib.irob,
                                color = TealDark,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                            )
                        }
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = tarkib.tanda,
                            fontSize = 11.sp,
                            color = TealPrimary,
                            fontWeight = FontWeight.Medium
                        )
                    }
                }
            }
        }

        // Kaidah Utama
        if (nahwu.kaidahUtama.isNotEmpty()) {
            Surface(
                color = MaterialTheme.colorScheme.surfaceVariant,
                shape = RoundedCornerShape(8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(10.dp)) {
                    Text("Kaidah & Syarah Nahwiyyah:", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    Spacer(modifier = Modifier.height(4.dp))
                    nahwu.kaidahUtama.forEach { rule ->
                        Row(modifier = Modifier.padding(vertical = 2.dp)) {
                            Text("• ", color = GoldPrimary, fontWeight = FontWeight.Bold)
                            Text(rule, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ShorofTabContent(sentence: SentenceAnalysis) {
    val shorof = sentence.shorofAnalysis

    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        if (shorof.kalimatFiil.isEmpty()) {
            Text(
                text = "Kalimat ini tersusun dari isim dan harf. Tidak ditemukan kalimah fi'il aktif yang memerlukan tashrif istilahi.",
                fontSize = 12.sp,
                color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.7f)
            )
        } else {
            shorof.kalimatFiil.forEach { fiil ->
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
                    shape = RoundedCornerShape(8.dp)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = fiil.kalimah,
                                fontWeight = FontWeight.Bold,
                                fontSize = 18.sp,
                                color = TealDark
                            )
                            Surface(color = GoldPrimary, shape = RoundedCornerShape(4.dp)) {
                                Text(
                                    text = fiil.wazan,
                                    color = TealDark,
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(6.dp))

                        Text(
                            text = "Bab: ${fiil.bab} | Akar: ${fiil.akar} | Bina': ${fiil.bina}",
                            fontSize = 12.sp,
                            color = TealPrimary,
                            fontWeight = FontWeight.Medium
                        )

                        Text(
                            text = "Faedah Wazan: ${fiil.faedahWazan}",
                            fontSize = 11.sp,
                            color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.8f)
                        )

                        // Tashrif Table (if present)
                        if (fiil.tashrifIstilahi != null) {
                            Spacer(modifier = Modifier.height(8.dp))
                            Text("Tabel Tashrif Istilahi:", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = GoldDark)
                            Spacer(modifier = Modifier.height(4.dp))
                            val t = fiil.tashrifIstilahi
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .horizontalScroll(rememberScrollState())
                                    .background(TealDark, RoundedCornerShape(6.dp))
                                    .padding(8.dp),
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                TashrifCell("Madhi", t.madhi)
                                TashrifCell("Mudhari'", t.mudhari)
                                TashrifCell("Mashdar", t.mashdar)
                                TashrifCell("Fa'il", t.fail)
                                TashrifCell("Maf'ul", t.maful)
                                TashrifCell("Amr", t.amr)
                                TashrifCell("Nahyi", t.nahyi)
                                TashrifCell("Makan", t.makan)
                            }
                        }
                    }
                }
            }
        }

        // Kaidah I'lal
        if (shorof.kaidahIlal.isNotEmpty()) {
            Surface(
                color = MaterialTheme.colorScheme.surfaceVariant,
                shape = RoundedCornerShape(8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(10.dp)) {
                    Text("Kaidah I'lal & Morfologi:", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    Spacer(modifier = Modifier.height(4.dp))
                    shorof.kaidahIlal.forEach { rule ->
                        Row(modifier = Modifier.padding(vertical = 2.dp)) {
                            Text("• ", color = GoldPrimary, fontWeight = FontWeight.Bold)
                            Text(rule, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun TashrifCell(label: String, arabic: String) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(label, color = GoldPrimary, fontSize = 10.sp, fontWeight = FontWeight.Medium)
        Text(arabic, color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun MantiqTabContent(sentence: SentenceAnalysis) {
    val mantiq = sentence.mantiqAnalysis

    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
            shape = RoundedCornerShape(8.dp)
        ) {
            Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Klasifikasi Qadhiyyah / Proposisi:", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    Surface(color = TealPrimary, shape = RoundedCornerShape(4.dp)) {
                        Text(
                            text = mantiq.jenisQadhiyyah,
                            color = Color.White,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                        )
                    }
                }

                Divider(color = SandBorder)

                Row(modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Subjek (Maudhu'):", fontSize = 11.sp, color = GoldDark, fontWeight = FontWeight.SemiBold)
                        Text(mantiq.mauzu, fontSize = 13.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Predikat (Mahmul):", fontSize = 11.sp, color = GoldDark, fontWeight = FontWeight.SemiBold)
                        Text(mantiq.mahmul, fontSize = 13.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    }
                }

                if (mantiq.sur.isNotBlank()) {
                    Text("Sur Qadhiyyah: ${mantiq.sur}", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                }

                if (mantiq.dalalah.isNotBlank()) {
                    Text("Dalalah Lafzhiyyah: ${mantiq.dalalah}", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                }

                if (mantiq.taarif != null) {
                    Spacer(modifier = Modifier.height(4.dp))
                    Surface(color = GoldPrimary.copy(alpha = 0.1f), shape = RoundedCornerShape(6.dp), modifier = Modifier.fillMaxWidth()) {
                        Column(modifier = Modifier.padding(8.dp)) {
                            Text("Kategori Ta'rif: ${mantiq.taarif.jenisTaarif}", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = TealDark)
                            Text(mantiq.taarif.syarah, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                        }
                    }
                }

                if (mantiq.syarahMantiq.isNotBlank()) {
                    Spacer(modifier = Modifier.height(4.dp))
                    Text("Syarah Logika Mantiq:", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    Text(mantiq.syarahMantiq, fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurface)
                }
            }
        }
    }
}

@Composable
private fun BalaghahTabContent(sentence: SentenceAnalysis) {
    val balaghah = sentence.balaghahAnalysis

    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        // Ilmu Ma'ani Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
            shape = RoundedCornerShape(8.dp)
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("1. Ilmu Ma'ani (Sintaksis Makna)", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    Surface(color = TealPrimary.copy(alpha = 0.1f), shape = RoundedCornerShape(4.dp)) {
                        Text(
                            text = balaghah.ilmuMaani.jenisKalam,
                            color = TealPrimary,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(4.dp))
                Text("Tujuan Kalam: ${balaghah.ilmuMaani.tujuanKalam}", fontSize = 11.sp, color = GoldDark, fontWeight = FontWeight.Medium)
                Text("Uslub: ${balaghah.ilmuMaani.uslub}", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                if (balaghah.ilmuMaani.keterangan.isNotBlank()) {
                    Text(balaghah.ilmuMaani.keterangan, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.8f))
                }
            }
        }

        // Ilmu Bayan Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
            shape = RoundedCornerShape(8.dp)
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("2. Ilmu Bayan (Imajinasi & Gaya Bahasa)", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    Surface(color = GoldPrimary.copy(alpha = 0.2f), shape = RoundedCornerShape(4.dp)) {
                        Text(
                            text = balaghah.ilmuBayan.jenisBayan,
                            color = TealDark,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(4.dp))
                Text(balaghah.ilmuBayan.penjelasan, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
            }
        }

        // Ilmu Badi' Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
            shape = RoundedCornerShape(8.dp)
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Text("3. Ilmu Badi' (Ornamen & Estetika Lafadz)", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                Spacer(modifier = Modifier.height(4.dp))
                if (balaghah.ilmuBadi.muhassinat.isNotEmpty()) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        balaghah.ilmuBadi.muhassinat.forEach { muh ->
                            Surface(color = TealPrimary, shape = RoundedCornerShape(4.dp)) {
                                Text(
                                    text = muh,
                                    color = Color.White,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                        }
                    }
                }
                Spacer(modifier = Modifier.height(4.dp))
                Text(balaghah.ilmuBadi.penjelasan, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
            }
        }
    }
}
