package com.theofilos.chamalis.findphonecountry.callcard

import android.os.Build
import android.telecom.Call
import android.telecom.CallScreeningService
import android.telecom.Connection
import com.theofilos.chamalis.findphonecountry.MainApplication

class IncomingCallService : CallScreeningService() {

  private val app
    get() = application as MainApplication

  override fun onScreenCall(call: Call.Details) {
    val number = call.handle?.schemeSpecificPart
    if (number.isNullOrBlank() || !isIncoming(call)) {
      respond(call, isSilenced = false)
      return
    }
    if (app.callSilencer.rules.isEmpty()) {
      respond(call, isSilenced = false)
    } else {
      app.callSilencer.waitForDecision { respond(call, it) }
    }
    if (!app.callCard.showForCall(number, isUnverified(call))) app.callSilencer.decide(false)
  }

  private fun respond(call: Call.Details, isSilenced: Boolean) {
    val response = CallResponse.Builder()
    if (isSilenced && Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) response.setSilenceCall(true)
    respondToCall(call, response.build())
  }

  private fun isIncoming(call: Call.Details) =
      Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
          call.callDirection == Call.Details.DIRECTION_INCOMING

  private fun isUnverified(call: Call.Details) =
      Build.VERSION.SDK_INT >= Build.VERSION_CODES.R &&
          call.callerNumberVerificationStatus == Connection.VERIFICATION_STATUS_FAILED
}
