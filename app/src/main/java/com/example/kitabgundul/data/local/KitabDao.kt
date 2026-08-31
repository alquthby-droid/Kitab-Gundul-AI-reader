package com.example.kitabgundul.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface KitabDao {
    @Query("SELECT * FROM custom_kitabs ORDER BY createdAt DESC")
    fun getAllCustomKitabs(): Flow<List<CustomKitabEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertCustomKitab(kitab: CustomKitabEntity)

    @Query("DELETE FROM custom_kitabs WHERE id = :id")
    suspend fun deleteCustomKitabById(id: String)

    @Query("SELECT * FROM saved_bookmarks ORDER BY timestamp DESC")
    fun getAllBookmarks(): Flow<List<SavedBookmarkEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertBookmark(bookmark: SavedBookmarkEntity)

    @Query("DELETE FROM saved_bookmarks WHERE sentenceId = :sentenceId")
    suspend fun deleteBookmark(sentenceId: String)
}
