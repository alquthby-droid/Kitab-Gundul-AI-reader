package com.example.kitabgundul.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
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
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kitabgundul.data.model.KitabChapter
import com.example.kitabgundul.data.model.ReadingMode
import com.example.kitabgundul.data.model.SentenceAnalysis
import com.example.kitabgundul.data.model.WordAnalysis
import com.example.kitabgundul.ui.theme.GoldDark
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.SandBorder
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun KitabReaderCard(
    chapter: KitabChapter,
    activeSentence: SentenceAnalysis?,
    selectedSentenceId: String,
    onSelectSentence: (String) -> Unit,
    readingMode: ReadingMode,
    fontSize: Int,
    onWordClick: (WordAnalysis) -> Unit,
    onSpeakSentence: (String) -> Unit,
    onOpenTanyaAiWithContext: (String) -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp, vertical = 6.dp)
            .testTag("kitab_reader_card"),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surface
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        shape = RoundedCornerShape(12.dp),
        border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder))
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            // Chapter Title Bar
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = chapter.titleArabic,
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold,
                        color = TealDark
                    )
                    Text(
                        text = "${chapter.titleLatin} • ${chapter.author}",
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.7f)
                    )
                }

                Surface(
                    color = TealPrimary.copy(alpha = 0.1f),
                    shape = RoundedCornerShape(6.dp)
                ) {
                    Text(
                        text = chapter.category.displayName,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = TealPrimary,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(10.dp))

            // Sentences Selector Tabs (if more than 1)
            if (chapter.sentences.size > 1) {
                Text(
                    text = "Pilih Bait / Kalimat (${chapter.sentences.size}):",
                    fontSize = 11.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
                )
                Spacer(modifier = Modifier.height(4.dp))
                LazyRow(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    items(chapter.sentences) { sent ->
                        val isSelected = sent.id == selectedSentenceId
                        FilterChip(
                            selected = isSelected,
                            onClick = { onSelectSentence(sent.id) },
                            label = {
                                Text(
                                    text = sent.textGundul.take(18) + (if (sent.textGundul.length > 18) "..." else ""),
                                    fontSize = 11.sp
                                )
                            },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = GoldPrimary,
                                selectedLabelColor = TealDark,
                                containerColor = MaterialTheme.colorScheme.surfaceVariant
                            ),
                            shape = RoundedCornerShape(8.dp)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(10.dp))
            }

            // Main Reader Box
            if (activeSentence != null) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(
                            color = MaterialTheme.colorScheme.background,
                            shape = RoundedCornerShape(10.dp)
                        )
                        .border(1.dp, SandBorder, RoundedCornerShape(10.dp))
                        .padding(14.dp)
                ) {
                    when (readingMode) {
                        ReadingMode.GUNDUL -> {
                            // Flow of clickable Arabic words
                            FlowRow(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.End,
                                verticalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                activeSentence.words.forEach { word ->
                                    Surface(
                                        modifier = Modifier
                                            .clickable { onWordClick(word) }
                                            .padding(horizontal = 4.dp, vertical = 2.dp)
                                            .testTag("word_${word.id}"),
                                        color = Color.Transparent,
                                        shape = RoundedCornerShape(4.dp)
                                    ) {
                                        Text(
                                            text = word.wordGundul,
                                            fontSize = fontSize.sp,
                                            fontWeight = FontWeight.Medium,
                                            color = TealDark,
                                            textAlign = TextAlign.Right,
                                            lineHeight = (fontSize * 1.5).sp
                                        )
                                    }
                                }
                            }
                        }

                        ReadingMode.HARAKAT -> {
                            // Vocalized Arabic text
                            FlowRow(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.End,
                                verticalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                activeSentence.words.forEach { word ->
                                    Surface(
                                        modifier = Modifier
                                            .clickable { onWordClick(word) }
                                            .padding(horizontal = 4.dp, vertical = 2.dp),
                                        color = Color.Transparent,
                                        shape = RoundedCornerShape(4.dp)
                                    ) {
                                        Text(
                                            text = word.wordHarakat,
                                            fontSize = fontSize.sp,
                                            fontWeight = FontWeight.Medium,
                                            color = TealPrimary,
                                            textAlign = TextAlign.Right,
                                            lineHeight = (fontSize * 1.6).sp
                                        )
                                    }
                                }
                            }
                        }

                        ReadingMode.GANDUL -> {
                            // Makna Gandul Pesantren Style (Arabic on top, Pegon gloss below)
                            FlowRow(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.End,
                                verticalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                activeSentence.words.forEach { word ->
                                    Column(
                                        horizontalAlignment = Alignment.CenterHorizontally,
                                        modifier = Modifier
                                            .clickable { onWordClick(word) }
                                            .background(MaterialTheme.colorScheme.surface, RoundedCornerShape(6.dp))
                                            .border(0.5.dp, SandBorder, RoundedCornerShape(6.dp))
                                            .padding(horizontal = 6.dp, vertical = 4.dp)
                                    ) {
                                        Text(
                                            text = word.wordHarakat,
                                            fontSize = (fontSize - 4).sp,
                                            fontWeight = FontWeight.Bold,
                                            color = TealDark,
                                            textAlign = TextAlign.Center
                                        )
                                        Text(
                                            text = word.maknaGandul,
                                            fontSize = 11.sp,
                                            color = GoldDark,
                                            fontWeight = FontWeight.Medium,
                                            textAlign = TextAlign.Center
                                        )
                                    }
                                }
                            }
                        }

                        ReadingMode.INTERLINEAR -> {
                            // Word by word column cards
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .horizontalScroll(rememberScrollState()),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                activeSentence.words.forEach { word ->
                                    Card(
                                        modifier = Modifier
                                            .widthIn(min = 90.dp)
                                            .clickable { onWordClick(word) },
                                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                                        border = CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(SandBorder)),
                                        shape = RoundedCornerShape(8.dp)
                                    ) {
                                        Column(
                                            modifier = Modifier.padding(8.dp),
                                            horizontalAlignment = Alignment.CenterHorizontally
                                        ) {
                                            Text(
                                                text = word.wordHarakat,
                                                fontSize = 18.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = TealDark
                                            )
                                            Spacer(modifier = Modifier.height(2.dp))
                                            Surface(
                                                color = TealPrimary.copy(alpha = 0.1f),
                                                shape = RoundedCornerShape(4.dp)
                                            ) {
                                                Text(
                                                    text = word.kedudukan,
                                                    fontSize = 10.sp,
                                                    color = TealPrimary,
                                                    fontWeight = FontWeight.Bold,
                                                    modifier = Modifier.padding(horizontal = 4.dp, vertical = 1.dp)
                                                )
                                            }
                                            Spacer(modifier = Modifier.height(4.dp))
                                            Text(
                                                text = word.translationId,
                                                fontSize = 11.sp,
                                                color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.8f),
                                                textAlign = TextAlign.Center
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                // Translation bar & Action buttons
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Terjemah: \"${activeSentence.translation}\"",
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.85f),
                        modifier = Modifier.weight(1f)
                    )

                    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        IconButton(
                            onClick = { onSpeakSentence(activeSentence.textHarakat) },
                            modifier = Modifier.size(32.dp)
                        ) {
                            Icon(Icons.Default.VolumeUp, contentDescription = "Dengarkan Lafadz", tint = TealPrimary, modifier = Modifier.size(20.dp))
                        }

                        IconButton(
                            onClick = { onOpenTanyaAiWithContext("Tolong syarahkan kalimat \"${activeSentence.textHarakat}\" secara mendalam menurut kitab syarah turats.") },
                            modifier = Modifier.size(32.dp)
                        ) {
                            Icon(Icons.Default.QuestionAnswer, contentDescription = "Tanya AI kalimat ini", tint = GoldPrimary, modifier = Modifier.size(20.dp))
                        }
                    }
                }
            }
        }
    }
}
