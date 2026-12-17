package com.theofilos.chamalis.findphonecountry.callcard

import android.app.Activity
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.telecom.DisconnectCause
import android.telecom.TelecomManager
import androidx.core.content.IntentCompat
import com.theofilos.chamalis.findphonecountry.MainApplication

class MissedCallActivity : Activity() {

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R && isMissed()) {
      callerNumber()?.let((application as MainApplication).missedCalls::notify)
    }
    finish()
  }

  private fun isMissed() =
      intent.getIntExtra(TelecomManager.EXTRA_DISCONNECT_CAUSE, DisconnectCause.UNKNOWN) ==
          DisconnectCause.MISSED

  private fun callerNumber() =
      IntentCompat.getParcelableExtra(intent, TelecomManager.EXTRA_HANDLE, Uri::class.java)
          ?.schemeSpecificPart
}
