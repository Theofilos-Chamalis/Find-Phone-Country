package com.theofilos.chamalis.findphonecountry

import android.app.UiModeManager
import android.content.Context
import android.os.Build
import androidx.appcompat.app.AppCompatDelegate

class DarkMode(context: Context) {

  private val preferences = context.getSharedPreferences("appearance", Context.MODE_PRIVATE)
  private val uiMode = context.getSystemService(Context.UI_MODE_SERVICE) as UiModeManager

  var isOn: Boolean
    get() = preferences.getBoolean(KEY, false)
    set(value) {
      preferences.edit().putBoolean(KEY, value).apply()
      apply()
    }

  fun apply() {
    AppCompatDelegate.setDefaultNightMode(
        if (isOn) AppCompatDelegate.MODE_NIGHT_YES else AppCompatDelegate.MODE_NIGHT_NO
    )
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
      uiMode.setApplicationNightMode(
          if (isOn) UiModeManager.MODE_NIGHT_YES else UiModeManager.MODE_NIGHT_NO
      )
    }
  }

  private companion object {
    const val KEY = "isDark"
  }
}
