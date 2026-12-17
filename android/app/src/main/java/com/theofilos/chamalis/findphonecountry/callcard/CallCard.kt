package com.theofilos.chamalis.findphonecountry.callcard

import android.content.Context
import android.graphics.PixelFormat
import android.provider.Settings
import android.view.Gravity
import android.view.WindowManager
import android.view.WindowManager.LayoutParams
import androidx.core.content.edit
import androidx.core.os.bundleOf
import com.facebook.react.ReactHost
import com.facebook.react.interfaces.fabric.ReactSurface

class CallCard(private val context: Context, private val reactHost: ReactHost) {

  private class Shown(val surface: ReactSurface, val frame: CallCardFrame)

  private val windows = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
  private val preferences = context.getSharedPreferences("call_card", Context.MODE_PRIVATE)
  private val timer = CallCardTimer(context, ::hide)
  private var shown: Shown? = null

  var isAppInFront = false
    set(value) {
      field = value
      if (shown != null) keepReactRunning()
    }

  fun showForCall(number: String, isUnverified: Boolean): Boolean {
    val isShown = show(number, isUnverified, isExample = false)
    if (isShown) timer.startForCall()
    return isShown
  }

  fun showExample(number: String) {
    if (show(number, isUnverified = false, isExample = true)) timer.endSoon()
  }

  fun hideSoon() {
    if (shown != null) timer.endSoon()
  }

  fun hide() {
    val card = shown ?: return
    shown = null
    timer.stop()
    windows.removeViewImmediate(card.frame)
    card.surface.stop()
    if (!isAppInFront) reactHost.onHostPause()
  }

  private fun show(number: String, isUnverified: Boolean, isExample: Boolean): Boolean {
    hide()
    if (!Settings.canDrawOverlays(context)) return false
    val surface =
        reactHost.createSurface(
            context,
            "CallCard",
            bundleOf(
                "fitsContent" to true,
                "number" to number,
                "isUnverified" to isUnverified,
                "isExample" to isExample,
            ),
        )
    val layout = createLayout()
    val frame = CallCardFrame(context, checkNotNull(surface.view), CardMover(layout))
    windows.addView(frame, layout)
    shown = Shown(surface, frame)
    keepReactRunning()
    surface.start()
    return true
  }

  private fun keepReactRunning() {
    if (!isAppInFront) reactHost.onHostResume(null)
  }

  private fun createLayout(): LayoutParams {
    val screen = context.resources.displayMetrics
    val widest = (WIDEST_DP * screen.density).toInt()
    return LayoutParams(
            minOf(screen.widthPixels, screen.heightPixels, widest),
            LayoutParams.WRAP_CONTENT,
            LayoutParams.TYPE_APPLICATION_OVERLAY,
            LayoutParams.FLAG_NOT_FOCUSABLE or LayoutParams.FLAG_SHOW_WHEN_LOCKED,
            PixelFormat.TRANSLUCENT,
        )
        .apply {
          gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
          y = preferences.getInt(OFFSET, (screen.heightPixels * START_HEIGHT).toInt())
        }
  }

  private inner class CardMover(private val layout: LayoutParams) : CallCardFrame.Listener {
    private var start = 0

    override fun onMoveStarted() {
      start = layout.y
    }

    override fun onMoved(distance: Int) {
      val frame = shown?.frame ?: return
      val lowest = context.resources.displayMetrics.heightPixels - frame.height
      layout.y = (start + distance).coerceIn(0, maxOf(0, lowest))
      windows.updateViewLayout(frame, layout)
    }

    override fun onMoveEnded() = preferences.edit { putInt(OFFSET, layout.y) }

    override fun onSwipedAway() = hide()
  }

  private companion object {
    const val OFFSET = "offset"
    const val START_HEIGHT = 0.34f
    const val WIDEST_DP = 440
  }
}
