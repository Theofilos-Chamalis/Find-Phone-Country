package com.theofilos.chamalis.findphonecountry.callcard

import android.os.Build
import android.telecom.Call
import android.telecom.CallScreeningService
import android.telecom.Connection
import com.theofilos.chamalis.findphonecountry.MainApplication

class IncomingCallService : CallScreeningService() {

  override fun onScreenCall(call: Call.Details) {
    respondToCall(call, CallResponse.Builder().build())
    val number = call.handle?.schemeSpecificPart
    if (!number.isNullOrBlank() && isIncoming(call)) {
      (application as MainApplication).callCard.showForCall(number, isUnverified(call))
    }
  }

  private fun isIncoming(call: Call.Details) =
      Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
          call.callDirection == Call.Details.DIRECTION_INCOMING

  private fun isUnverified(call: Call.Details) =
      Build.VERSION.SDK_INT >= Build.VERSION_CODES.R &&
          call.callerNumberVerificationStatus == Connection.VERIFICATION_STATUS_FAILED
}
