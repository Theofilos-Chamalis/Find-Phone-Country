package com.theofilos.chamalis.findphonecountry.callcard

import android.annotation.SuppressLint
import android.content.Context
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.widget.FrameLayout
import kotlin.math.abs

@SuppressLint("ViewConstructor")
class CallCardFrame(context: Context, private val card: View, private val listener: Listener) :
    FrameLayout(context) {

  interface Listener {
    fun onMoveStarted()

    fun onMoved(distance: Int)

    fun onMoveEnded()

    fun onSwipedAway()
  }

  private enum class Gesture {
    NONE,
    MOVE,
    SWIPE,
  }

  private val touchSlop = ViewConfiguration.get(context).scaledTouchSlop
  private var gesture = Gesture.NONE
  private var startX = 0f
  private var startY = 0f

  init {
    addView(card, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT))
  }

  override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
    val tallest = resources.displayMetrics.heightPixels
    super.onMeasure(
        widthMeasureSpec,
        MeasureSpec.makeMeasureSpec(tallest, MeasureSpec.AT_MOST),
    )
  }

  override fun onInterceptTouchEvent(event: MotionEvent): Boolean {
    when (event.actionMasked) {
      MotionEvent.ACTION_DOWN -> {
        gesture = Gesture.NONE
        startX = event.rawX
        startY = event.rawY
      }
      MotionEvent.ACTION_MOVE -> recogniseGesture(event)
    }
    return gesture != Gesture.NONE
  }

  @SuppressLint("ClickableViewAccessibility")
  override fun onTouchEvent(event: MotionEvent): Boolean {
    when (event.actionMasked) {
      MotionEvent.ACTION_MOVE -> {
        recogniseGesture(event)
        follow(event)
      }
      MotionEvent.ACTION_UP,
      MotionEvent.ACTION_CANCEL -> finish(event)
    }
    return true
  }

  private fun recogniseGesture(event: MotionEvent) {
    if (gesture != Gesture.NONE) return
    val x = abs(event.rawX - startX)
    val y = abs(event.rawY - startY)
    if (maxOf(x, y) <= touchSlop) return
    gesture = if (x > y) Gesture.SWIPE else Gesture.MOVE
    if (gesture == Gesture.MOVE) listener.onMoveStarted()
  }

  private fun follow(event: MotionEvent) {
    when (gesture) {
      Gesture.MOVE -> listener.onMoved((event.rawY - startY).toInt())
      Gesture.SWIPE -> {
        card.translationX = event.rawX - startX
        card.alpha = 1 - abs(card.translationX) / width
      }
      Gesture.NONE -> Unit
    }
  }

  private fun finish(event: MotionEvent) {
    when (gesture) {
      Gesture.MOVE -> listener.onMoveEnded()
      Gesture.SWIPE -> finishSwipe(event)
      Gesture.NONE -> Unit
    }
    gesture = Gesture.NONE
  }

  private fun finishSwipe(event: MotionEvent) {
    val isFarEnough = abs(card.translationX) > width * SWIPE_AWAY
    if (isFarEnough && event.actionMasked == MotionEvent.ACTION_UP) {
      val edge = if (card.translationX > 0) width else -width
      card.animate().translationX(edge.toFloat()).alpha(0f).withEndAction(listener::onSwipedAway)
    } else {
      card.animate().translationX(0f).alpha(1f)
    }
  }

  private companion object {
    const val SWIPE_AWAY = 0.3f
  }
}
