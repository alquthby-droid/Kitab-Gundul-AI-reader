package com.example.kitabgundul.data.local

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "custom_kitabs")
data class CustomKitabEntity(
    @PrimaryKey val id: String,
    val titleArabic: String,
    val titleLatin: String,
    val author: String,
    val category: String,
    val description: String,
    val tag: String?,
    val sentencesJson: String,
    val createdAt: Long = System.currentTimeMillis()
)

@Entity(tableName = "saved_bookmarks")
data class SavedBookmarkEntity(
    @PrimaryKey val sentenceId: String,
    val chapterId: String,
    val textArabic: String,
    val translation: String,
    val note: String = "",
    val timestamp: Long = System.currentTimeMillis()
)
