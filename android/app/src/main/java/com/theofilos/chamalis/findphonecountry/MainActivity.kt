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
    intent = asLookupLink(intent)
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

  private fun asLookupLink(intent: Intent): Intent {
    if (intent.action != Intent.ACTION_PROCESS_TEXT) return intent
    val text = intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)?.toString().orEmpty()
    return Intent(intent)
        .setAction(Intent.ACTION_VIEW)
        .setData(Uri.parse("findphonecountry://lookup?number=" + Uri.encode(text)))
  }
}
