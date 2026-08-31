package com.example.kitabgundul.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import com.example.kitabgundul.data.model.ThemeMode

private val DarkColorScheme = darkColorScheme(
    primary = GoldPrimary,
    onPrimary = TealDark,
    primaryContainer = TealLight,
    onPrimaryContainer = GoldLight,
    secondary = GoldLight,
    onSecondary = TealDark,
    background = DarkBackground,
    onBackground = TextPrimaryDark,
    surface = DarkSurface,
    onSurface = TextPrimaryDark,
    outline = SandBorderDark
)

private val LightColorScheme = lightColorScheme(
    primary = TealPrimary,
    onPrimary = ParchmentBg,
    primaryContainer = SandBorder,
    onPrimaryContainer = TealDark,
    secondary = GoldPrimary,
    onSecondary = ParchmentBg,
    background = ParchmentBg,
    onBackground = TextPrimaryLight,
    surface = LightSurface,
    onSurface = TextPrimaryLight,
    outline = SandBorder
)

@Composable
fun KitabGundulTheme(
    themeMode: ThemeMode = ThemeMode.KUNING,
    content: @Composable () -> Unit
) {
    val isDark = when (themeMode) {
        ThemeMode.NIGHT -> true
        ThemeMode.KUNING, ThemeMode.CREAM, ThemeMode.WHITE -> false
    }

    val colorScheme = if (isDark) DarkColorScheme else LightColorScheme

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = colorScheme.background.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = !isDark
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
