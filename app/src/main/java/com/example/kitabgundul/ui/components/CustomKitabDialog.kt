package com.example.kitabgundul.ui.components

import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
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
import androidx.compose.ui.window.Dialog
import com.example.kitabgundul.data.model.KitabCategory
import com.example.kitabgundul.ui.theme.GoldDark
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.SandBorder
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CustomKitabDialog(
    isOpen: Boolean,
    isAnalyzing: Boolean,
    loadingStep: String,
    errorMessage: String?,
    onDismiss: () -> Unit,
    onSubmit: (titleLatin: String, titleArabic: String, author: String, category: KitabCategory, arabicText: String) -> Unit
) {
    if (!isOpen) return

    var arabicText by remember { mutableStateOf("") }
    var titleLatin by remember { mutableStateOf("") }
    var titleArabic by remember { mutableStateOf("") }
    var author by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf(KitabCategory.NAHWU) }

    val samplePresets = listOf(
        "Al-Ajurrumiyyah" to "وَالْإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الْكَلِمِ لِاخْتِلَافِ الْعَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا أَوْ تَقْدِيرًا",
        "Alfiyyah" to "وَالِاسْمُ مِنْهُ مُعْرَبٌ وَمَبْنِي، لِشَبَهٍ مِنَ الحُرُوفِ مُدْنِي",
        "Hadits Arbain" to "بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللهِ",
        "Fathul Qorib" to "كِتَابُ أَحْكَامِ الطَّهَارَةِ. الْمِيَاهُ الَّتِي يَجُوزُ التَّطْهِيرُ بِهَا سَبْعُ مِيَاهٍ"
    )

    Dialog(onDismissRequest = { if (!isAnalyzing) onDismiss() }) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 16.dp)
                .testTag("custom_kitab_dialog"),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
        ) {
            Column(
                modifier = Modifier
                    .padding(18.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                // Header
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Icon(Icons.Default.PostAdd, contentDescription = null, tint = GoldPrimary)
                        Text("Bedah Teks Arab Baru", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TealDark)
                    }
                    if (!isAnalyzing) {
                        IconButton(onClick = onDismiss) {
                            Icon(Icons.Default.Close, contentDescription = "Tutup")
                        }
                    }
                }

                Text(
                    text = "Masukkan bait nadzam, matan, atau cuplikan kitab gundul. Sistem AI akan otomatis membedah harakat, i'rab, wazan, mantiq, balaghah, dan makna gandul.",
                    fontSize = 11.sp,
                    color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.7f)
                )

                // Quick Presets Chips
                Text("Preset Contoh Cepat:", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = GoldDark)
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    samplePresets.forEach { (name, text) ->
                        OutlinedButton(
                            onClick = {
                                arabicText = text
                                titleLatin = "Matan $name"
                                titleArabic = name
                            },
                            contentPadding = PaddingValues(horizontal = 8.dp, vertical = 2.dp),
                            shape = RoundedCornerShape(8.dp),
                            modifier = Modifier.testTag("preset_${name.lowercase()}")
                        ) {
                            Text(name, fontSize = 11.sp)
                        }
                    }
                }

                // Arabic Text Input
                OutlinedTextField(
                    value = arabicText,
                    onValueChange = { arabicText = it },
                    label = { Text("Teks Arab (Gundul atau Berharakat) *") },
                    placeholder = { Text("مثال: الكلام هو اللفظ المركب...") },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(110.dp)
                        .testTag("custom_arabic_text_input"),
                    shape = RoundedCornerShape(10.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = TealPrimary,
                        focusedLabelColor = TealPrimary
                    )
                )

                // Metadata Fields
                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedTextField(
                        value = titleLatin,
                        onValueChange = { titleLatin = it },
                        label = { Text("Judul Latin") },
                        placeholder = { Text("Contoh: Bab I'rab") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(8.dp),
                        singleLine = true
                    )
                    OutlinedTextField(
                        value = author,
                        onValueChange = { author = it },
                        label = { Text("Pengarang") },
                        placeholder = { Text("Contoh: Ibnu Malik") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(8.dp),
                        singleLine = true
                    )
                }

                // Category selector
                Text("Kategori Ilmu:", fontSize = 11.sp, fontWeight = FontWeight.SemiBold, color = TealDark)
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    KitabCategory.values().forEach { cat ->
                        val isSelected = cat == selectedCategory
                        FilterChip(
                            selected = isSelected,
                            onClick = { selectedCategory = cat },
                            label = { Text(cat.displayName, fontSize = 11.sp) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = GoldPrimary,
                                selectedLabelColor = TealDark
                            ),
                            shape = RoundedCornerShape(8.dp)
                        )
                    }
                }

                // Error Message if any
                if (!errorMessage.isNullOrBlank()) {
                    Text(
                        text = errorMessage,
                        color = MaterialTheme.colorScheme.error,
                        fontSize = 12.sp
                    )
                }

                // Progress Indicator
                if (isAnalyzing) {
                    Spacer(modifier = Modifier.height(4.dp))
                    Column(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        LinearProgressIndicator(
                            modifier = Modifier.fillMaxWidth(),
                            color = GoldPrimary,
                            trackColor = SandBorder
                        )
                        Text(
                            text = loadingStep.ifBlank { "Sedang menganalisis teks 4 ilmu..." },
                            fontSize = 12.sp,
                            color = TealPrimary,
                            fontWeight = FontWeight.Medium
                        )
                    }
                }

                Spacer(modifier = Modifier.height(4.dp))

                // Submit Button
                Button(
                    onClick = {
                        onSubmit(titleLatin, titleArabic, author, selectedCategory, arabicText)
                    },
                    enabled = !isAnalyzing && arabicText.isNotBlank(),
                    modifier = Modifier
                        .fillMaxWidth()
                        .testTag("submit_custom_kitab_button"),
                    colors = ButtonDefaults.buttonColors(containerColor = TealPrimary, contentColor = GoldPrimary),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Icon(Icons.Default.AutoAwesome, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(if (isAnalyzing) "Sedang Membedah..." else "Mulai Analisis 4 Ilmu (AI)", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                }
            }
        }
    }
}
