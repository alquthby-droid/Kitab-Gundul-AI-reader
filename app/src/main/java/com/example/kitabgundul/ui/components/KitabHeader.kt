package com.example.kitabgundul.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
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
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kitabgundul.data.model.ReadingMode
import com.example.kitabgundul.data.model.ThemeMode
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun KitabHeader(
    readingMode: ReadingMode,
    onSelectReadingMode: (ReadingMode) -> Unit,
    themeMode: ThemeMode,
    onSelectThemeMode: (ThemeMode) -> Unit,
    fontSize: Int,
    onFontSizeChange: (Int) -> Unit,
    isAudioPlaying: Boolean,
    onToggleAudio: () -> Unit,
    onOpenSidebar: () -> Unit,
    onOpenCustomModal: () -> Unit,
    onOpenEncyclopedia: () -> Unit,
    onOpenQuiz: () -> Unit,
    onOpenTanyaAi: () -> Unit
) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        color = TealPrimary,
        shadowElevation = 4.dp
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 8.dp)
        ) {
            // Row 1: Brand Title, Sidebar trigger, and Quick Action buttons
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    IconButton(
                        onClick = onOpenSidebar,
                        modifier = Modifier.testTag("menu_button")
                    ) {
                        Icon(
                            Icons.Default.Menu,
                            contentDescription = "Buka Daftar Kitab",
                            tint = GoldPrimary
                        )
                    }

                    Column {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            Text(
                                text = "Kitabi AI",
                                color = GoldPrimary,
                                fontWeight = FontWeight.Bold,
                                fontSize = 18.sp
                            )
                            Surface(
                                color = GoldPrimary.copy(alpha = 0.2f),
                                shape = RoundedCornerShape(4.dp)
                            ) {
                                Text(
                                    text = "4 Ilmu",
                                    color = GoldPrimary,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                        }
                        Text(
                            text = "Nahwu • Shorof • Mantiq • Balaghah",
                            color = Color.White.copy(alpha = 0.75f),
                            fontSize = 10.sp
                        )
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    IconButton(
                        onClick = onToggleAudio,
                        modifier = Modifier.testTag("audio_toggle_button")
                    ) {
                        Icon(
                            if (isAudioPlaying) Icons.Default.VolumeOff else Icons.Default.VolumeUp,
                            contentDescription = "Audio Lafadz",
                            tint = if (isAudioPlaying) GoldPrimary else Color.White
                        )
                    }

                    FilledTonalButton(
                        onClick = onOpenTanyaAi,
                        colors = ButtonDefaults.filledTonalButtonColors(
                            containerColor = GoldPrimary,
                            contentColor = TealDark
                        ),
                        shape = RoundedCornerShape(8.dp),
                        contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                        modifier = Modifier.testTag("tanya_ai_header_button")
                    ) {
                        Icon(Icons.Default.AutoAwesome, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Tanya AI", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Row 2: Scrollable toolbar for Reading Mode & Action Pills
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Reading mode selector chips
                ReadingMode.values().forEach { mode ->
                    val isSelected = mode == readingMode
                    FilterChip(
                        selected = isSelected,
                        onClick = { onSelectReadingMode(mode) },
                        label = { Text(mode.label, fontSize = 11.sp, fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = GoldPrimary,
                            selectedLabelColor = TealDark,
                            containerColor = TealDark.copy(alpha = 0.5f),
                            labelColor = Color.White
                        ),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.testTag("mode_${mode.name.lowercase()}")
                    )
                }

                Divider(
                    modifier = Modifier
                        .height(20.dp)
                        .width(1.dp),
                    color = Color.White.copy(alpha = 0.2f)
                )

                // Feature Action Chips
                OutlinedButton(
                    onClick = onOpenCustomModal,
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = GoldPrimary),
                    border = ButtonDefaults.outlinedButtonBorder.copy(brush = androidx.compose.ui.graphics.SolidColor(GoldPrimary.copy(alpha = 0.5f))),
                    shape = RoundedCornerShape(8.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 2.dp),
                    modifier = Modifier.testTag("add_custom_kitab_button")
                ) {
                    Icon(Icons.Default.PostAdd, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Bedah Teks Sendiri", fontSize = 11.sp)
                }

                OutlinedButton(
                    onClick = onOpenQuiz,
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White),
                    border = ButtonDefaults.outlinedButtonBorder.copy(brush = androidx.compose.ui.graphics.SolidColor(Color.White.copy(alpha = 0.3f))),
                    shape = RoundedCornerShape(8.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 2.dp),
                    modifier = Modifier.testTag("quiz_module_button")
                ) {
                    Icon(Icons.Default.Quiz, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Kuis Kaidah", fontSize = 11.sp)
                }

                OutlinedButton(
                    onClick = onOpenEncyclopedia,
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White),
                    border = ButtonDefaults.outlinedButtonBorder.copy(brush = androidx.compose.ui.graphics.SolidColor(Color.White.copy(alpha = 0.3f))),
                    shape = RoundedCornerShape(8.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 2.dp),
                    modifier = Modifier.testTag("encyclopedia_button")
                ) {
                    Icon(Icons.Default.MenuBook, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Ensiklopedia", fontSize = 11.sp)
                }

                // Font size buttons
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .background(TealDark.copy(alpha = 0.6f), RoundedCornerShape(8.dp))
                        .padding(horizontal = 4.dp, vertical = 2.dp)
                ) {
                    IconButton(
                        onClick = { onFontSizeChange(fontSize - 2) },
                        modifier = Modifier.size(28.dp)
                    ) {
                        Text("A-", color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    }
                    Text(
                        text = "${fontSize}px",
                        color = GoldPrimary,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 4.dp)
                    )
                    IconButton(
                        onClick = { onFontSizeChange(fontSize + 2) },
                        modifier = Modifier.size(28.dp)
                    ) {
                        Text("A+", color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }
}
