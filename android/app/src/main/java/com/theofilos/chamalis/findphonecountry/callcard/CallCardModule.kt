package com.theofilos.chamalis.findphonecountry.callcard

import android.app.role.RoleManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.annotation.RequiresApi
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.UiThreadUtil.runOnUiThread
import com.theofilos.chamalis.findphonecountry.ActivityRequest
import com.theofilos.chamalis.findphonecountry.MainApplication
import com.theofilos.chamalis.findphonecountry.specs.NativeCallCardSpec

class CallCardModule(private val context: ReactApplicationContext) : NativeCallCardSpec(context) {

  private val app = context.applicationContext as MainApplication
  private val contacts = SavedContacts(context)
  private val roleRequest = ActivityRequest(context, ROLE_REQUEST)

  override fun invalidate() {
    roleRequest.release()
    super.invalidate()
  }

  override fun getStatus(): String =
      when {
        Build.VERSION.SDK_INT < Build.VERSION_CODES.Q -> "unsupported"
        !roles().isRoleAvailable(RoleManager.ROLE_CALL_SCREENING) -> "unsupported"
        !roles().isRoleHeld(RoleManager.ROLE_CALL_SCREENING) -> "off"
        !Settings.canDrawOverlays(context) -> "blocked"
        else -> "on"
      }

  override fun turnOn(promise: Promise) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) {
      promise.resolve(getStatus())
      return
    }
    try {
      val request = roles().createRequestRoleIntent(RoleManager.ROLE_CALL_SCREENING)
      roleRequest.launch(request) { promise.resolve(getStatus()) }
    } catch (error: RuntimeException) {
      promise.reject("TURN_ON_FAILED", error)
    }
  }

  override fun canSeeContacts(): Boolean = contacts.isAllowed

  override fun getMissedCallsStatus(): String =
      when {
        !app.missedCalls.isSupported -> "unsupported"
        !app.missedCalls.isOn -> "off"
        !app.missedCalls.canNotify() -> "blocked"
        else -> "on"
      }

  override fun setMissedCalls(isOn: Boolean) {
    app.missedCalls.isOn = isOn
  }

  override fun describeCall(number: String, title: String, body: String) {
    runOnUiThread { app.missedCalls.describe(number, title, body) }
  }

  override fun getSilenceRules(): String = app.callSilencer.rules

  override fun setSilenceRules(rules: String) {
    app.callSilencer.rules = rules
  }

  override fun screenCall(number: String, isUnwanted: Boolean, promise: Promise) {
    val isSaved = runCatching { contacts.include(number) }.getOrDefault(false)
    runOnUiThread {
      val isSilenced = app.callSilencer.decide(isUnwanted && !isSaved)
      if (isSilenced) app.callCard.hideSoon()
      promise.resolve(
          when {
            isSaved -> "saved"
            isSilenced -> "silenced"
            else -> "ringing"
          }
      )
    }
  }

  override fun openOverlaySettings() =
      open(
          Intent(
              Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
              Uri.fromParts("package", context.packageName, null),
          )
      )

  override fun openNotificationSettings() =
      open(
          Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
              .putExtra(Settings.EXTRA_APP_PACKAGE, context.packageName)
      )

  override fun openDefaultApps() = open(Intent(Settings.ACTION_MANAGE_DEFAULT_APPS_SETTINGS))

  override fun showExample(number: String) {
    runOnUiThread { app.callCard.showExample(number) }
  }

  override fun hide() {
    runOnUiThread(app.callCard::hide)
  }

  private fun open(settings: Intent) {
    context.startActivity(settings.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
  }

  @RequiresApi(Build.VERSION_CODES.Q)
  private fun roles() = context.getSystemService(Context.ROLE_SERVICE) as RoleManager

  companion object {
    const val NAME = NativeCallCardSpec.NAME
    private const val ROLE_REQUEST = 4108
  }
}
