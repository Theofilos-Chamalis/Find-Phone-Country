package com.theofilos.chamalis.findphonecountry.callcard

import android.content.Context
import android.media.AudioManager
import android.os.Handler
import android.os.Looper
import android.os.SystemClock

class CallCardTimer(context: Context, private val onEnd: () -> Unit) {

  private val audio = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
  private val handler = Handler(Looper.getMainLooper())
  private var hasSeenCall = false
  private var endsAt = 0L

  fun startForExample() {
    handler.postDelayed(onEnd, EXAMPLE_MS)
  }

  fun startForCall() {
    hasSeenCall = false
    endsAt = SystemClock.elapsedRealtime() + LONGEST_RING_MS
    check()
  }

  fun stop() = handler.removeCallbacksAndMessages(null)

  private fun check() {
    val mode = audio.mode
    if (mode != AudioManager.MODE_NORMAL) hasSeenCall = true
    if (mode == AudioManager.MODE_IN_CALL) endsAt = minOf(endsAt, afterAnswering())
    val hasEnded = hasSeenCall && mode == AudioManager.MODE_NORMAL
    if (hasEnded || SystemClock.elapsedRealtime() >= endsAt) {
      onEnd()
    } else {
      handler.postDelayed(::check, CHECK_MS)
    }
  }

  private fun afterAnswering() = SystemClock.elapsedRealtime() + AFTER_ANSWER_MS

  private companion object {
    const val EXAMPLE_MS = 10_000L
    const val LONGEST_RING_MS = 45_000L
    const val AFTER_ANSWER_MS = 6_000L
    const val CHECK_MS = 400L
  }
}
