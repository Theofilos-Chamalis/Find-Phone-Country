package com.theofilos.chamalis.findphonecountry

import android.app.Activity
import android.content.Intent
import com.facebook.react.bridge.BaseActivityEventListener
import com.facebook.react.bridge.ReactApplicationContext

class ActivityRequest(private val context: ReactApplicationContext, private val requestCode: Int) {

  private var pending: ((Intent?) -> Unit)? = null

  private val listener =
      object : BaseActivityEventListener() {
        override fun onActivityResult(
            activity: Activity,
            requestCode: Int,
            resultCode: Int,
            data: Intent?,
        ) {
          if (requestCode == this@ActivityRequest.requestCode) {
            finish(data.takeIf { resultCode == Activity.RESULT_OK })
          }
        }
      }

  init {
    context.addActivityEventListener(listener)
  }

  fun launch(intent: Intent, onResult: (Intent?) -> Unit) {
    finish(null)
    val activity = context.currentActivity ?: return onResult(null)
    pending = onResult
    runCatching { activity.startActivityForResult(intent, requestCode) }
        .onFailure {
          pending = null
          throw it
        }
  }

  fun release() {
    context.removeActivityEventListener(listener)
  }

  private fun finish(data: Intent?) {
    val onResult = pending ?: return
    pending = null
    onResult(data)
  }
}
