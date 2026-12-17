package com.theofilos.chamalis.findphonecountry.callcard

import android.content.Context
import android.os.Handler
import android.os.Looper
import androidx.core.content.edit

class CallSilencer(context: Context) {

  private val preferences = context.getSharedPreferences("silenced_calls", Context.MODE_PRIVATE)
  private val handler = Handler(Looper.getMainLooper())
  private var waiting: ((Boolean) -> Unit)? = null

  var rules: String
    get() = preferences.getString(RULES, null).orEmpty()
    set(value) = preferences.edit { putString(RULES, value) }

  fun waitForDecision(onDecision: (Boolean) -> Unit) {
    decide(false)
    waiting = onDecision
    handler.postDelayed({ decide(false) }, LONGEST_WAIT_MS)
  }

  fun decide(isSilenced: Boolean): Boolean {
    val onDecision = waiting ?: return false
    waiting = null
    handler.removeCallbacksAndMessages(null)
    onDecision(isSilenced)
    return isSilenced
  }

  private companion object {
    const val RULES = "rules"
    const val LONGEST_WAIT_MS = 3_000L
  }
}
