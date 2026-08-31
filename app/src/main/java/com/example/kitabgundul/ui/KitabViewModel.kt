package com.example.kitabgundul.ui

import android.app.Application
import android.speech.tts.TextToSpeech
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.kitabgundul.data.DefaultData
import com.example.kitabgundul.data.engine.TuratsEngine
import com.example.kitabgundul.data.local.AppDatabase
import com.example.kitabgundul.data.local.CustomKitabEntity
import com.example.kitabgundul.data.model.*
import com.example.kitabgundul.data.remote.GeminiClient
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import java.util.Locale

data class KitabUiState(
    val chapters: List<KitabChapter> = DefaultData.DEFAULT_KITABS,
    val activeChapterId: String = DefaultData.DEFAULT_KITABS[0].id,
    val selectedSentenceId: String = DefaultData.DEFAULT_KITABS[0].sentences.firstOrNull()?.id ?: "",
    val selectedWord: WordAnalysis? = null,
    val readingMode: ReadingMode = ReadingMode.GUNDUL,
    val themeMode: ThemeMode = ThemeMode.KUNING,
    val fontSize: Int = 26,
    val isAudioPlaying: Boolean = false,
    val isSidebarOpen: Boolean = false,
    val isCustomModalOpen: Boolean = false,
    val isWordInspectorOpen: Boolean = false,
    val isTanyaAiOpen: Boolean = false,
    val isQuizOpen: Boolean = false,
    val isEncyclopediaOpen: Boolean = false,
    val aiInitialPrompt: String = "",
    val chatMessages: List<ChatMessage> = listOf(
        ChatMessage(
            id = "msg-welcome",
            sender = "assistant",
            text = "Ahlan wa Sahlan ya Akhi/Ukhti Santri. Saya adalah Khadimul Ilmi AI Turats. Silakan tanyakan hal apa pun terkait kaidah Nahwu, wazan Shorof, logika Mantiq, maupun retorika Balaghah pada kitab yang sedang antum kaji!"
        )
    ),
    val isChatLoading: Boolean = false,
    val isCustomKitabAnalyzing: Boolean = false,
    val customKitabLoadingStep: String = "",
    val customKitabError: String? = null,
    val quizQuestions: List<QuizQuestion> = DefaultData.DEFAULT_QUIZ_QUESTIONS,
    val currentQuizIndex: Int = 0,
    val quizScore: Int = 0,
    val selectedQuizAnswer: Int? = null,
    val isQuizAnswerSubmitted: Boolean = false,
    val isQuizGenerating: Boolean = false,
    val encyclopediaItems: List<KaidahEncyclopediaItem> = DefaultData.DEFAULT_ENCYCLOPEDIA,
    val encyclopediaSearchQuery: String = "",
    val selectedEncyclopediaCategory: String = "Semua"
)

class KitabViewModel(application: Application) : AndroidViewModel(application), TextToSpeech.OnInitListener {

    private val db = AppDatabase.getDatabase(application)
    private val dao = db.kitabDao()
    private val json = Json { ignoreUnknownKeys = true; isLenient = true }

    private var tts: TextToSpeech? = null
    private var isTtsReady = false

    private val _uiState = MutableStateFlow(KitabUiState())
    val uiState: StateFlow<KitabUiState> = _uiState.asStateFlow()

    init {
        tts = TextToSpeech(application, this)
        loadCustomKitabsFromDb()
    }

    override fun onInit(status: Int) {
        if (status == TextToSpeech.SUCCESS) {
            val result = tts?.setLanguage(Locale("ar"))
            if (result != TextToSpeech.LANG_MISSING_DATA && result != TextToSpeech.LANG_NOT_SUPPORTED) {
                isTtsReady = true
            }
        }
    }

    private fun loadCustomKitabsFromDb() {
        viewModelScope.launch {
            dao.getAllCustomKitabs().collect { customEntities ->
                val parsedCustom = customEntities.mapNotNull { entity ->
                    try {
                        val sentences = json.decodeFromString<List<SentenceAnalysis>>(entity.sentencesJson)
                        KitabChapter(
                            id = entity.id,
                            titleArabic = entity.titleArabic,
                            titleLatin = entity.titleLatin,
                            author = entity.author,
                            category = try { KitabCategory.valueOf(entity.category) } catch (e: Exception) { KitabCategory.KUSTOM },
                            description = entity.description,
                            tag = entity.tag,
                            sentences = sentences
                        )
                    } catch (e: Exception) {
                        null
                    }
                }
                _uiState.update { current ->
                    current.copy(chapters = DefaultData.DEFAULT_KITABS + parsedCustom)
                }
            }
        }
    }

    val activeChapter: KitabChapter
        get() {
            val current = _uiState.value
            return current.chapters.find { it.id == current.activeChapterId } ?: current.chapters.firstOrNull() ?: DefaultData.DEFAULT_KITABS[0]
        }

    val activeSentence: SentenceAnalysis?
        get() {
            val current = _uiState.value
            val chapter = activeChapter
            return chapter.sentences.find { it.id == current.selectedSentenceId } ?: chapter.sentences.firstOrNull()
        }

    fun selectChapter(chapterId: String) {
        val chapter = _uiState.value.chapters.find { it.id == chapterId }
        val firstSentenceId = chapter?.sentences?.firstOrNull()?.id ?: ""
        _uiState.update {
            it.copy(
                activeChapterId = chapterId,
                selectedSentenceId = firstSentenceId,
                selectedWord = null,
                isSidebarOpen = false
            )
        }
    }

    fun selectSentence(sentenceId: String) {
        _uiState.update { it.copy(selectedSentenceId = sentenceId) }
    }

    fun selectWord(word: WordAnalysis) {
        _uiState.update { it.copy(selectedWord = word, isWordInspectorOpen = true) }
    }

    fun closeWordInspector() {
        _uiState.update { it.copy(isWordInspectorOpen = false) }
    }

    fun setReadingMode(mode: ReadingMode) {
        _uiState.update { it.copy(readingMode = mode) }
    }

    fun setThemeMode(mode: ThemeMode) {
        _uiState.update { it.copy(themeMode = mode) }
    }

    fun setFontSize(size: Int) {
        _uiState.update { it.copy(fontSize = size.coerceIn(18, 42)) }
    }

    fun toggleSidebar(open: Boolean? = null) {
        _uiState.update { it.copy(isSidebarOpen = open ?: !it.isSidebarOpen) }
    }

    fun toggleCustomModal(open: Boolean? = null) {
        _uiState.update { it.copy(isCustomModalOpen = open ?: !it.isCustomModalOpen, customKitabError = null) }
    }

    fun toggleTanyaAi(open: Boolean? = null, initialPrompt: String = "") {
        _uiState.update { it.copy(isTanyaAiOpen = open ?: !it.isTanyaAiOpen, aiInitialPrompt = initialPrompt) }
    }

    fun toggleQuiz(open: Boolean? = null) {
        _uiState.update { it.copy(isQuizOpen = open ?: !it.isQuizOpen) }
    }

    fun toggleEncyclopedia(open: Boolean? = null) {
        _uiState.update { it.copy(isEncyclopediaOpen = open ?: !it.isEncyclopediaOpen) }
    }

    fun speakText(text: String) {
        if (isTtsReady) {
            tts?.stop()
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "kitab_tts_${System.currentTimeMillis()}")
            _uiState.update { it.copy(isAudioPlaying = true) }
        }
    }

    fun stopAudio() {
        tts?.stop()
        _uiState.update { it.copy(isAudioPlaying = false) }
    }

    fun sendChatMessage(userText: String) {
        if (userText.isBlank()) return

        val userMessage = ChatMessage(
            id = "msg-${System.currentTimeMillis()}",
            sender = "user",
            text = userText,
            contextSnippet = activeSentence?.textHarakat
        )

        _uiState.update {
            it.copy(
                chatMessages = it.chatMessages + userMessage,
                isChatLoading = true
            )
        }

        viewModelScope.launch {
            try {
                val currentSentence = activeSentence
                val promptContext = "Teks Arab konteks: \"${currentSentence?.textHarakat ?: "Matan Kitab"}\"\n\nPertanyaan Santri: $userText"
                val systemInstruction = """
                    Anda adalah Khadimul Ilmi / Ustadz Pakar Turats, guru besar ilmu Nahwu, Shorof, Mantiq, dan Balaghah tradisi pesantren.
                    Berikan jawaban yang santun, ramah beradab ("Ahlan ya Akhi/Ukhti santri..."), terstruktur dengan poin tebal, kutipan kaidah nadzam jika relevan, serta uraian alasan i'rab dan wazan yang sangat jelas.
                """.trimIndent()

                val answer = try {
                    GeminiClient.generateWithFallback(promptContext, systemInstruction, false)
                } catch (e: Exception) {
                    TuratsEngine.generateScholarlyAnswer(userText, currentSentence?.textHarakat)
                }

                val aiMessage = ChatMessage(
                    id = "msg-ai-${System.currentTimeMillis()}",
                    sender = "assistant",
                    text = answer
                )

                _uiState.update {
                    it.copy(
                        chatMessages = it.chatMessages + aiMessage,
                        isChatLoading = false
                    )
                }
            } catch (e: Exception) {
                val fallbackMessage = ChatMessage(
                    id = "msg-err-${System.currentTimeMillis()}",
                    sender = "assistant",
                    text = TuratsEngine.generateScholarlyAnswer(userText, activeSentence?.textHarakat)
                )
                _uiState.update {
                    it.copy(
                        chatMessages = it.chatMessages + fallbackMessage,
                        isChatLoading = false
                    )
                }
            }
        }
    }

    fun analyzeAndAddCustomKitab(
        titleLatin: String,
        titleArabic: String,
        author: String,
        category: KitabCategory,
        arabicText: String
    ) {
        if (arabicText.isBlank()) {
            _uiState.update { it.copy(customKitabError = "Teks Arab wajib diisi.") }
            return
        }

        _uiState.update {
            it.copy(
                isCustomKitabAnalyzing = true,
                customKitabLoadingStep = "Membaca teks Arab gundul & menganalisis 4 ilmu...",
                customKitabError = null
            )
        }

        viewModelScope.launch {
            try {
                val sentencesRaw = arabicText.split("\n", "،", "؛", ".").map { it.trim() }.filter { it.length > 2 }
                val toProcess = if (sentencesRaw.isNotEmpty()) sentencesRaw else listOf(arabicText.trim())
                val analyzed = mutableListOf<SentenceAnalysis>()

                toProcess.forEachIndexed { index, sentenceStr ->
                    _uiState.update {
                        it.copy(customKitabLoadingStep = "Membedah kalimat ${index + 1}/${toProcess.size} (Nahwu, Shorof, Mantiq, Balaghah)...")
                    }

                    val analysis = try {
                        val prompt = """
                            Bedah teks Arab berikut secara komprehensif 4 ilmu (Nahwu, Shorof, Mantiq, Balaghah):
                            "$sentenceStr"
                            Kembalikan dalam format JSON murni:
                            {
                              "textGundul": "$sentenceStr",
                              "textHarakat": "teks berharakat",
                              "translation": "terjemahan",
                              "words": [...],
                              "nahwuAnalysis": {...},
                              "shorofAnalysis": {...},
                              "mantiqAnalysis": {...},
                              "balaghahAnalysis": {...}
                            }
                        """.trimIndent()
                        val rawJson = GeminiClient.generateWithFallback(prompt, null, true)
                        json.decodeFromString<SentenceAnalysis>(rawJson)
                    } catch (e: Exception) {
                        TuratsEngine.analyzeSentence(sentenceStr)
                    }

                    analyzed.add(analysis.copy(id = "custom-sent-${System.currentTimeMillis()}-$index"))
                }

                val newChapter = KitabChapter(
                    id = "custom-${System.currentTimeMillis()}",
                    titleArabic = titleArabic.ifBlank { analyzed.firstOrNull()?.textGundul?.take(35) ?: "كتاب مخصص" },
                    titleLatin = titleLatin.ifBlank { "Kajian Teks Kustom" },
                    author = author.ifBlank { "Santri / Peneliti" },
                    category = category,
                    description = "Analisis otomatis 4 ilmu untuk teks: \"${arabicText.take(60)}...\"",
                    tag = "Teks Analisis Mandiri",
                    sentences = analyzed
                )

                // Save to Room DB
                val entity = CustomKitabEntity(
                    id = newChapter.id,
                    titleArabic = newChapter.titleArabic,
                    titleLatin = newChapter.titleLatin,
                    author = newChapter.author,
                    category = newChapter.category.name,
                    description = newChapter.description,
                    tag = newChapter.tag,
                    sentencesJson = json.encodeToString(analyzed)
                )
                dao.insertCustomKitab(entity)

                _uiState.update {
                    it.copy(
                        chapters = it.chapters + newChapter,
                        activeChapterId = newChapter.id,
                        selectedSentenceId = analyzed.firstOrNull()?.id ?: "",
                        isCustomModalOpen = false,
                        isCustomKitabAnalyzing = false,
                        customKitabLoadingStep = ""
                    )
                }
            } catch (e: Exception) {
                _uiState.update {
                    it.copy(
                        isCustomKitabAnalyzing = false,
                        customKitabError = "Gagal memproses teks: ${e.message}"
                    )
                }
            }
        }
    }

    fun selectQuizAnswer(index: Int) {
        if (!_uiState.value.isQuizAnswerSubmitted) {
            _uiState.update { it.copy(selectedQuizAnswer = index) }
        }
    }

    fun submitQuizAnswer() {
        val state = _uiState.value
        val question = state.quizQuestions.getOrNull(state.currentQuizIndex) ?: return
        if (state.selectedQuizAnswer == null) return

        val isCorrect = state.selectedQuizAnswer == question.correctAnswerIndex
        val newScore = if (isCorrect) state.quizScore + 1 else state.quizScore

        _uiState.update {
            it.copy(
                isQuizAnswerSubmitted = true,
                quizScore = newScore
            )
        }
    }

    fun nextQuizQuestion() {
        val state = _uiState.value
        if (state.currentQuizIndex < state.quizQuestions.size - 1) {
            _uiState.update {
                it.copy(
                    currentQuizIndex = it.currentQuizIndex + 1,
                    selectedQuizAnswer = null,
                    isQuizAnswerSubmitted = false
                )
            }
        }
    }

    fun resetQuiz() {
        _uiState.update {
            it.copy(
                currentQuizIndex = 0,
                quizScore = 0,
                selectedQuizAnswer = null,
                isQuizAnswerSubmitted = false
            )
        }
    }

    fun setEncyclopediaSearch(query: String) {
        _uiState.update { it.copy(encyclopediaSearchQuery = query) }
    }

    fun setEncyclopediaCategory(category: String) {
        _uiState.update { it.copy(selectedEncyclopediaCategory = category) }
    }

    override fun onCleared() {
        tts?.stop()
        tts?.shutdown()
        super.onCleared()
    }
}
