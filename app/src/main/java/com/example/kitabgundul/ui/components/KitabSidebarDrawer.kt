package com.example.kitabgundul.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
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
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.kitabgundul.data.model.KitabCategory
import com.example.kitabgundul.data.model.KitabChapter
import com.example.kitabgundul.ui.theme.GoldDark
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.SandBorder
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@Composable
fun KitabSidebarDrawer(
    chapters: List<KitabChapter>,
    activeChapterId: String,
    onSelectChapter: (String) -> Unit,
    onOpenCustomModal: () -> Unit,
    onClose: () -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf<KitabCategory?>(null) }

    val filteredChapters = chapters.filter { chapter ->
        val matchesSearch = chapter.titleLatin.contains(searchQuery, ignoreCase = true) ||
                chapter.titleArabic.contains(searchQuery, ignoreCase = true) ||
                chapter.author.contains(searchQuery, ignoreCase = true)
        val matchesCategory = selectedCategory == null || chapter.category == selectedCategory
        matchesSearch && matchesCategory
    }

    ModalDrawerSheet(
        modifier = Modifier.width(320.dp),
        drawerContainerColor = TealDark,
        drawerContentColor = Color.White
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(16.dp)
        ) {
            // Header
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Icon(Icons.Default.MenuBook, contentDescription = null, tint = GoldPrimary)
                    Text("Perpustakaan Kitab", fontWeight = FontWeight.Bold, fontSize = 18.sp, color = GoldPrimary)
                }
                IconButton(onClick = onClose) {
                    Icon(Icons.Default.Close, contentDescription = "Tutup", tint = Color.White)
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Search Bar
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = { Text("Cari judul kitab/pengarang...", fontSize = 12.sp, color = Color.White.copy(alpha = 0.5f)) },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null, tint = GoldPrimary) },
                trailingIcon = if (searchQuery.isNotEmpty()) {
                    { IconButton(onClick = { searchQuery = "" }) { Icon(Icons.Default.Clear, contentDescription = null, tint = Color.White) } }
                } else null,
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("search_kitab_input"),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = GoldPrimary,
                    unfocusedBorderColor = SandBorder.copy(alpha = 0.3f),
                    focusedContainerColor = TealPrimary,
                    unfocusedContainerColor = TealPrimary,
                    focusedTextColor = Color.White,
                    unfocusedTextColor = Color.White
                ),
                shape = RoundedCornerShape(10.dp),
                singleLine = true
            )

            Spacer(modifier = Modifier.height(12.dp))

            // Add Custom Kitab Action Button
            Button(
                onClick = {
                    onClose()
                    onOpenCustomModal()
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .testTag("drawer_add_custom_button"),
                colors = ButtonDefaults.buttonColors(
                    containerColor = GoldPrimary,
                    contentColor = TealDark
                ),
                shape = RoundedCornerShape(8.dp)
            ) {
                Icon(Icons.Default.PostAdd, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text("Bedah Teks Mandiri (AI)", fontWeight = FontWeight.Bold, fontSize = 13.sp)
            }

            Spacer(modifier = Modifier.height(12.dp))

            Text(
                text = "Daftar Matan & Nadzam Turats (${filteredChapters.size})",
                fontSize = 12.sp,
                fontWeight = FontWeight.SemiBold,
                color = GoldPrimary.copy(alpha = 0.8f)
            )

            Spacer(modifier = Modifier.height(8.dp))

            // Chapter list
            LazyColumn(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                items(filteredChapters) { chapter ->
                    val isActive = chapter.id == activeChapterId

                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable {
                                onSelectChapter(chapter.id)
                            }
                            .testTag("chapter_item_${chapter.id}"),
                        colors = CardDefaults.cardColors(
                            containerColor = if (isActive) GoldPrimary.copy(alpha = 0.25f) else TealPrimary.copy(alpha = 0.6f)
                        ),
                        border = if (isActive) CardDefaults.outlinedCardBorder().copy(brush = androidx.compose.ui.graphics.SolidColor(GoldPrimary)) else null,
                        shape = RoundedCornerShape(10.dp)
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Surface(
                                    color = if (isActive) GoldPrimary else TealDark,
                                    shape = RoundedCornerShape(4.dp)
                                ) {
                                    Text(
                                        text = chapter.category.displayName,
                                        color = if (isActive) TealDark else GoldPrimary,
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.Bold,
                                        modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                    )
                                }

                                if (chapter.tag != null) {
                                    Text(
                                        text = chapter.tag,
                                        color = Color.White.copy(alpha = 0.6f),
                                        fontSize = 10.sp
                                    )
                                }
                            }

                            Spacer(modifier = Modifier.height(6.dp))

                            Text(
                                text = chapter.titleArabic,
                                fontWeight = FontWeight.Bold,
                                fontSize = 14.sp,
                                color = GoldPrimary,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )

                            Text(
                                text = chapter.titleLatin,
                                fontWeight = FontWeight.Medium,
                                fontSize = 13.sp,
                                color = Color.White,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )

                            Spacer(modifier = Modifier.height(4.dp))

                            Text(
                                text = "Pengarang: ${chapter.author}",
                                fontSize = 11.sp,
                                color = Color.White.copy(alpha = 0.6f),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }
        }
    }
}
