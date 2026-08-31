package com.example.kitabgundul.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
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
import androidx.compose.ui.window.Dialog
import com.example.kitabgundul.data.model.QuizQuestion
import com.example.kitabgundul.ui.theme.GoldDark
import com.example.kitabgundul.ui.theme.GoldPrimary
import com.example.kitabgundul.ui.theme.SandBorder
import com.example.kitabgundul.ui.theme.TealDark
import com.example.kitabgundul.ui.theme.TealPrimary

@Composable
fun QuizDialog(
    isOpen: Boolean,
    questions: List<QuizQuestion>,
    currentIndex: Int,
    score: Int,
    selectedAnswer: Int?,
    isAnswerSubmitted: Boolean,
    onDismiss: () -> Unit,
    onSelectAnswer: (Int) -> Unit,
    onSubmitAnswer: () -> Unit,
    onNextQuestion: () -> Unit,
    onResetQuiz: () -> Unit
) {
    if (!isOpen) return

    val question = questions.getOrNull(currentIndex)

    Dialog(onDismissRequest = onDismiss) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 16.dp)
                .testTag("quiz_dialog"),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
        ) {
            Column(
                modifier = Modifier
                    .padding(18.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                // Header
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Icon(Icons.Default.Quiz, contentDescription = null, tint = GoldPrimary)
                        Text("Kuis Kaidah 4 Ilmu", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TealDark)
                    }

                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "Tutup")
                    }
                }

                if (question == null) {
                    // Quiz completed summary
                    Column(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Icon(Icons.Default.EmojiEvents, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(54.dp))
                        Text("Alhamdulillah! Kuis Selesai", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = TealDark)
                        Text("Skor Anda: $score dari ${questions.size} Soal", fontSize = 14.sp, color = TealPrimary, fontWeight = FontWeight.SemiBold)

                        Spacer(modifier = Modifier.height(10.dp))
                        Button(
                            onClick = onResetQuiz,
                            colors = ButtonDefaults.buttonColors(containerColor = TealPrimary, contentColor = GoldPrimary),
                            shape = RoundedCornerShape(8.dp)
                        ) {
                            Text("Ulangi Kuis")
                        }
                    }
                    return@Card
                }

                // Progress and score bar
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Soal ${currentIndex + 1} dari ${questions.size}",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
                    )

                    Surface(color = GoldPrimary.copy(alpha = 0.2f), shape = RoundedCornerShape(4.dp)) {
                        Text(
                            text = "Skor: $score",
                            color = TealDark,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
                        )
                    }
                }

                LinearProgressIndicator(
                    progress = { (currentIndex + 1).toFloat() / questions.size },
                    modifier = Modifier.fillMaxWidth(),
                    color = GoldPrimary,
                    trackColor = SandBorder
                )

                // Kaidah badge
                Surface(
                    color = TealPrimary.copy(alpha = 0.1f),
                    shape = RoundedCornerShape(4.dp)
                ) {
                    Text(
                        text = question.kaidahBadge,
                        color = TealPrimary,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                    )
                }

                // Arabic snippet card
                if (question.arabicSnippet.isNotBlank()) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(TealDark, RoundedCornerShape(8.dp))
                            .padding(12.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = question.arabicSnippet,
                            color = GoldPrimary,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold,
                            textAlign = TextAlign.Center
                        )
                    }
                }

                // Question Text
                Text(
                    text = question.question,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = TealDark
                )

                // Options list
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    question.options.forEachIndexed { optIndex, optionText ->
                        val isSelected = selectedAnswer == optIndex
                        val isCorrect = optIndex == question.correctAnswerIndex

                        val containerColor = when {
                            isAnswerSubmitted && isCorrect -> Color(0xFFE8F8F5)
                            isAnswerSubmitted && isSelected && !isCorrect -> Color(0xFFFDEDEC)
                            isSelected -> GoldPrimary.copy(alpha = 0.25f)
                            else -> MaterialTheme.colorScheme.surfaceVariant
                        }

                        val borderColor = when {
                            isAnswerSubmitted && isCorrect -> Color(0xFF27AE60)
                            isAnswerSubmitted && isSelected && !isCorrect -> Color(0xFFE74C3C)
                            isSelected -> GoldPrimary
                            else -> Color.Transparent
                        }

                        Surface(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable(enabled = !isAnswerSubmitted) {
                                    onSelectAnswer(optIndex)
                                }
                                .border(1.dp, borderColor, RoundedCornerShape(8.dp))
                                .testTag("quiz_option_$optIndex"),
                            color = containerColor,
                            shape = RoundedCornerShape(8.dp)
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Surface(
                                    color = if (isSelected) GoldPrimary else SandBorder,
                                    shape = RoundedCornerShape(4.dp),
                                    modifier = Modifier.size(24.dp)
                                ) {
                                    Box(contentAlignment = Alignment.Center) {
                                        Text(
                                            text = ('A' + optIndex).toString(),
                                            fontSize = 12.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = if (isSelected) TealDark else MaterialTheme.colorScheme.onSurface
                                        )
                                    }
                                }

                                Text(
                                    text = optionText,
                                    fontSize = 13.sp,
                                    color = TealDark,
                                    modifier = Modifier.weight(1f)
                                )

                                if (isAnswerSubmitted) {
                                    if (isCorrect) {
                                        Icon(Icons.Default.CheckCircle, contentDescription = null, tint = Color(0xFF27AE60), modifier = Modifier.size(20.dp))
                                    } else if (isSelected) {
                                        Icon(Icons.Default.Cancel, contentDescription = null, tint = Color(0xFFE74C3C), modifier = Modifier.size(20.dp))
                                    }
                                }
                            }
                        }
                    }
                }

                // Explanation Box after submission
                if (isAnswerSubmitted) {
                    Surface(
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(10.dp)) {
                            Text("Penjelasan Kaidah:", fontSize = 12.sp, fontWeight = FontWeight.Bold, color = TealDark)
                            Spacer(modifier = Modifier.height(2.dp))
                            Text(question.explanation, fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurface)
                        }
                    }
                }

                // Bottom Action Buttons
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End
                ) {
                    if (!isAnswerSubmitted) {
                        Button(
                            onClick = onSubmitAnswer,
                            enabled = selectedAnswer != null,
                            colors = ButtonDefaults.buttonColors(containerColor = TealPrimary, contentColor = GoldPrimary),
                            shape = RoundedCornerShape(8.dp),
                            modifier = Modifier.testTag("submit_quiz_answer_button")
                        ) {
                            Text("Periksa Jawaban", fontWeight = FontWeight.Bold)
                        }
                    } else {
                        Button(
                            onClick = onNextQuestion,
                            colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = TealDark),
                            shape = RoundedCornerShape(8.dp),
                            modifier = Modifier.testTag("next_quiz_question_button")
                        ) {
                            Text(if (currentIndex < questions.size - 1) "Soal Selanjutnya" else "Lihat Hasil Akhir", fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
    }
}
