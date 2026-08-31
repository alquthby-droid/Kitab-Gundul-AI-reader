package com.example.kitabgundul

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.kitabgundul.ui.KitabViewModel
import com.example.kitabgundul.ui.components.*
import com.example.kitabgundul.ui.theme.KitabGundulTheme

class MainActivity : ComponentActivity() {

    private val viewModel: KitabViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            val state by viewModel.uiState.collectAsState()
            val activeChapter = viewModel.activeChapter
            val activeSentence = viewModel.activeSentence

            KitabGundulTheme(themeMode = state.themeMode) {
                ModalNavigationDrawer(
                    drawerState = rememberDrawerState(
                        initialValue = if (state.isSidebarOpen) DrawerValue.Open else DrawerValue.Closed,
                        confirmValueChange = { drawerValue ->
                            viewModel.toggleSidebar(drawerValue == DrawerValue.Open)
                            true
                        }
                    ),
                    drawerContent = {
                        KitabSidebarDrawer(
                            chapters = state.chapters,
                            activeChapterId = state.activeChapterId,
                            onSelectChapter = { chapterId ->
                                viewModel.selectChapter(chapterId)
                            },
                            onOpenCustomModal = {
                                viewModel.toggleCustomModal(true)
                            },
                            onClose = {
                                viewModel.toggleSidebar(false)
                            }
                        )
                    },
                    gesturesEnabled = true
                ) {
                    Scaffold(
                        topBar = {
                            KitabHeader(
                                readingMode = state.readingMode,
                                onSelectReadingMode = { viewModel.setReadingMode(it) },
                                themeMode = state.themeMode,
                                onSelectThemeMode = { viewModel.setThemeMode(it) },
                                fontSize = state.fontSize,
                                onFontSizeChange = { viewModel.setFontSize(it) },
                                isAudioPlaying = state.isAudioPlaying,
                                onToggleAudio = {
                                    if (state.isAudioPlaying) {
                                        viewModel.stopAudio()
                                    } else {
                                        activeSentence?.let { viewModel.speakText(it.textHarakat) }
                                    }
                                },
                                onOpenSidebar = { viewModel.toggleSidebar(true) },
                                onOpenCustomModal = { viewModel.toggleCustomModal(true) },
                                onOpenEncyclopedia = { viewModel.toggleEncyclopedia(true) },
                                onOpenQuiz = { viewModel.toggleQuiz(true) },
                                onOpenTanyaAi = { viewModel.toggleTanyaAi(true) }
                            )
                        }
                    ) { innerPadding ->
                        LazyColumn(
                            modifier = Modifier
                                .fillMaxSize()
                                .padding(innerPadding)
                                .background(MaterialTheme.colorScheme.background),
                            contentPadding = PaddingValues(vertical = 8.dp)
                        ) {
                            // Section 1: Kitab Reading Card
                            item {
                                KitabReaderCard(
                                    chapter = activeChapter,
                                    activeSentence = activeSentence,
                                    selectedSentenceId = state.selectedSentenceId,
                                    onSelectSentence = { viewModel.selectSentence(it) },
                                    readingMode = state.readingMode,
                                    fontSize = state.fontSize,
                                    onWordClick = { viewModel.selectWord(it) },
                                    onSpeakSentence = { viewModel.speakText(it) },
                                    onOpenTanyaAiWithContext = { initialPrompt ->
                                        viewModel.toggleTanyaAi(true, initialPrompt)
                                    }
                                )
                            }

                            // Section 2: 4-Science Analysis Dashboard
                            item {
                                AnalysisDashboardView(
                                    sentence = activeSentence,
                                    onOpenTanyaAi = { prompt ->
                                        viewModel.toggleTanyaAi(true, prompt)
                                    }
                                )
                            }

                            // Extra bottom padding for comfortable reading
                            item {
                                Spacer(modifier = Modifier.height(24.dp))
                            }
                        }
                    }

                    // Word Inspector Sheet
                    if (state.isWordInspectorOpen && state.selectedWord != null) {
                        WordInspectorSheet(
                            word = state.selectedWord,
                            onDismiss = { viewModel.closeWordInspector() },
                            onSpeak = { viewModel.speakText(it) },
                            onAskAiAboutWord = { prompt ->
                                viewModel.toggleTanyaAi(true, prompt)
                            }
                        )
                    }

                    // Tanya Ustadz AI Sheet
                    if (state.isTanyaAiOpen) {
                        TanyaUstadzAiSheet(
                            isOpen = state.isTanyaAiOpen,
                            initialPrompt = state.aiInitialPrompt,
                            messages = state.chatMessages,
                            isLoading = state.isChatLoading,
                            contextSentence = activeSentence?.textHarakat,
                            onDismiss = { viewModel.toggleTanyaAi(false) },
                            onSendMessage = { viewModel.sendChatMessage(it) },
                            onSpeak = { viewModel.speakText(it) }
                        )
                    }

                    // Custom Kitab Dialog
                    if (state.isCustomModalOpen) {
                        CustomKitabDialog(
                            isOpen = state.isCustomModalOpen,
                            isAnalyzing = state.isCustomKitabAnalyzing,
                            loadingStep = state.customKitabLoadingStep,
                            errorMessage = state.customKitabError,
                            onDismiss = { viewModel.toggleCustomModal(false) },
                            onSubmit = { titleLatin, titleArabic, author, category, arabicText ->
                                viewModel.analyzeAndAddCustomKitab(
                                    titleLatin = titleLatin,
                                    titleArabic = titleArabic,
                                    author = author,
                                    category = category,
                                    arabicText = arabicText
                                )
                            }
                        )
                    }

                    // Quiz Dialog
                    if (state.isQuizOpen) {
                        QuizDialog(
                            isOpen = state.isQuizOpen,
                            questions = state.quizQuestions,
                            currentIndex = state.currentQuizIndex,
                            score = state.quizScore,
                            selectedAnswer = state.selectedQuizAnswer,
                            isAnswerSubmitted = state.isQuizAnswerSubmitted,
                            onDismiss = { viewModel.toggleQuiz(false) },
                            onSelectAnswer = { viewModel.selectQuizAnswer(it) },
                            onSubmitAnswer = { viewModel.submitQuizAnswer() },
                            onNextQuestion = { viewModel.nextQuizQuestion() },
                            onResetQuiz = { viewModel.resetQuiz() }
                        )
                    }

                    // Encyclopedia Dialog
                    if (state.isEncyclopediaOpen) {
                        EncyclopediaDialog(
                            isOpen = state.isEncyclopediaOpen,
                            items = state.encyclopediaItems,
                            searchQuery = state.encyclopediaSearchQuery,
                            selectedCategory = state.selectedEncyclopediaCategory,
                            onSearchChange = { viewModel.setEncyclopediaSearch(it) },
                            onCategoryChange = { viewModel.setEncyclopediaCategory(it) },
                            onDismiss = { viewModel.toggleEncyclopedia(false) }
                        )
                    }
                }
            }
        }
    }
}
