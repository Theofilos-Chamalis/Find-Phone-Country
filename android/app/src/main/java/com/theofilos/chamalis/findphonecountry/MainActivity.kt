package com.theofilos.chamalis.findphonecountry

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  override fun getMainComponentName(): String = "FindPhoneCountry"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)

  override fun onCreate(savedInstanceState: Bundle?) {
    intent = if (isReopened(intent)) Intent(this, javaClass) else asLookupLink(intent)
    super.onCreate(null)
  }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(asLookupLink(intent))
  }

  override fun onResume() {
    super.onResume()
    callCard.isAppInFront = true
  }

  override fun onPause() {
    super.onPause()
    callCard.isAppInFront = false
  }

  private val callCard
    get() = (application as MainApplication).callCard

  private fun isReopened(intent: Intent) =
      intent.flags and Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY != 0

  private fun asLookupLink(intent: Intent): Intent {
    val text =
        when (intent.action) {
          Intent.ACTION_PROCESS_TEXT -> intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)
          Intent.ACTION_SEND -> intent.getCharSequenceExtra(Intent.EXTRA_TEXT)
          else -> return intent
        }
    return Intent(intent).setAction(Intent.ACTION_VIEW).setData(lookupLink(text?.toString().orEmpty()))
  }

  companion object {
    fun lookupLink(text: String): Uri =
        Uri.parse("findphonecountry://lookup?number=" + Uri.encode(text))
  }
}
