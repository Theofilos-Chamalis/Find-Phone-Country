package com.theofilos.chamalis.findphonecountry.keyboard

import android.app.UiModeManager
import android.content.Context
import android.graphics.Color
import android.os.Build
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsAnimation
import androidx.annotation.RequiresApi
import androidx.core.view.isInvisible

class KeyboardBacking(context: Context) : View(context) {

  private val uiMode = context.getSystemService(Context.UI_MODE_SERVICE) as UiModeManager

  init {
    isInvisible = true
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      setWindowInsetsAnimationCallback(KeyboardFollower(this))
    }
  }

  fun matchKeyboard() {
    setBackgroundColor(if (uiMode.nightMode == UiModeManager.MODE_NIGHT_YES) DARK else LIGHT)
  }

  private companion object {
    val DARK = Color.rgb(20, 20, 20)
    val LIGHT = Color.rgb(226, 229, 234)
  }
}

@RequiresApi(Build.VERSION_CODES.R)
private class KeyboardFollower(private val backing: KeyboardBacking) :
    WindowInsetsAnimation.Callback(DISPATCH_MODE_CONTINUE_ON_SUBTREE) {

  private var halfway = 0

  override fun onStart(
      animation: WindowInsetsAnimation,
      bounds: WindowInsetsAnimation.Bounds,
  ): WindowInsetsAnimation.Bounds {
    if (animation.isKeyboard) {
      halfway = bounds.upperBound.bottom / 2
      backing.matchKeyboard()
    }
    return bounds
  }

  override fun onProgress(
      insets: WindowInsets,
      runningAnimations: List<WindowInsetsAnimation>,
  ): WindowInsets {
    if (runningAnimations.any { it.isKeyboard }) {
      backing.isInvisible = insets.keyboardHeight <= halfway
    }
    return insets
  }

  override fun onEnd(animation: WindowInsetsAnimation) {
    if (animation.isKeyboard) {
      backing.isInvisible = (backing.rootWindowInsets?.keyboardHeight ?: 0) <= halfway
    }
  }

  private val WindowInsetsAnimation.isKeyboard
    get() = typeMask and WindowInsets.Type.ime() != 0

  private val WindowInsets.keyboardHeight
    get() = getInsets(WindowInsets.Type.ime()).bottom
}
