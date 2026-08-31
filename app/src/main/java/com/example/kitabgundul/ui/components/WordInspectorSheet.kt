package com.example.kitabgundul.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kitabgundul.data.model.WordAnalysis
import com.example.kitabgundul.ui.theme.GoldDark
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.SandBorder
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WordInspectorSheet(
    word: WordAnalysis?,
    onDismiss: () -> Unit,
    onSpeak: (String) -> Unit,
    onAskAiAboutWord: (String) -> Unit
) {
    if (word == null) return

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        containerColor = MaterialTheme.colorScheme.surface,
        shape = RoundedCornerShape(topStart = 16.dp, topEnd = 16.dp),
        modifier = Modifier.testTag("word_inspector_sheet")
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 12.dp)
        ) {
            // Header with Arabic Word & Pronounce
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = word.wordHarakat,
                        fontSize = 28.sp,
                        fontWeight = FontWeight.Bold,
                        color = TealDark
                    )
                    Text(
                        text = "Teks Gundul: ${word.wordGundul} • ${word.translationId}",
                        fontSize = 13.sp,
                        color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.7f)
                    )
                }

                Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    IconButton(
                        onClick = { onSpeak(word.wordHarakat) },
                        modifier = Modifier.testTag("word_speak_button")
                    ) {
                        Icon(Icons.Default.VolumeUp, contentDescription = "Dengarkan Kata", tint = TealPrimary)
                    }

                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "Tutup", tint = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f))
                    }
                }
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Makna Gandul Pesantren Badge
            Surface(
                color = GoldPrimary.copy(alpha = 0.15f),
                shape = RoundedCornerShape(8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(10.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(Icons.Default.Translate, contentDescription = null, tint = GoldDark, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text("Makna Gandul Pegon Pesantren:", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = GoldDark)
                        Text(word.maknaGandul, fontSize = 14.sp, fontWeight = FontWeight.Bold, color = TealDark)
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Nahwu & Shorof Grid Cards
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                // Nahwu Card
                Card(
                    modifier = Modifier.weight(1f),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text("Tarkib Nahwu", fontWeight = FontWeight.Bold, fontSize = 12.sp, color = TealDark)
                        Divider(color = SandBorder)
                        DetailRow("Jenis Kata", word.partOfSpeech)
                        DetailRow("Kedudukan", word.kedudukan)
                        DetailRow("Hukum I'rab", word.irab)
                        DetailRow("Tanda I'rab", word.tandaIrab)
                    }
                }

                // Shorof Card
                Card(
                    modifier = Modifier.weight(1f),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Column(modifier = Modifier.padding(10.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text("Mizan Shorof", fontWeight = FontWeight.Bold, fontSize = 12.sp, color = TealDark)
                        Divider(color = SandBorder)
                        DetailRow("Wazan", word.wazan)
                        DetailRow("Akar Kata", word.akarKata)
                        DetailRow("Bina'", word.bina)
                        DetailRow("Shighah", word.shighah)
                    }
                }
            }

            // Kaidah Notes if available
            if (!word.kaidahNahwuNote.isNullOrBlank() || !word.kaidahShorofNote.isNullOrBlank()) {
                Spacer(modifier = Modifier.height(10.dp))
                Surface(
                    color = MaterialTheme.colorScheme.background,
                    shape = RoundedCornerShape(8.dp),
                    border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(10.dp)) {
                        if (!word.kaidahNahwuNote.isNullOrBlank()) {
                            Text("Catatan Nahwu: ${word.kaidahNahwuNote}", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                        }
                        if (!word.kaidahShorofNote.isNullOrBlank()) {
                            Text("Catatan Shorof: ${word.kaidahShorofNote}", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface)
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Action Button to Ask AI about this word
            Button(
                onClick = {
                    onDismiss()
                    onAskAiAboutWord("Jelaskan secara mendalam i'rab, wazan, bina', serta kedudukan kalimat dari kata \"${word.wordHarakat}\" pada konteks matan ini.")
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("ask_ai_word_button"),
                colors = ButtonDefaults.buttonColors(containerColor = TealPrimary, contentColor = GoldPrimary),
                shape = RoundedCornerShape(10.dp)
            ) {
                Icon(Icons.Default.AutoAwesome, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text("Tanyakan Kata Ini ke Ustadz AI", fontWeight = FontWeight.Bold, fontSize = 13.sp)
            }

            Spacer(modifier = Modifier.height(16.dp))
        }
    }
}

@Composable
private fun DetailRow(label: String, value: String) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(label, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f))
        Text(value, fontSize = 11.sp, fontWeight = FontWeight.SemiBold, color = TealDark)
    }
}
