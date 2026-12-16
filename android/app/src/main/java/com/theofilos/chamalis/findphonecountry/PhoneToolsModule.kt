package com.theofilos.chamalis.findphonecountry

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.ContactsContract.CommonDataKinds.Phone
import android.telephony.TelephonyManager
import android.text.format.DateFormat
import com.facebook.react.bridge.BaseActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.theofilos.chamalis.findphonecountry.specs.NativePhoneToolsSpec
import java.util.Locale
import kotlin.concurrent.thread

class PhoneToolsModule(private val context: ReactApplicationContext) : NativePhoneToolsSpec(context) {

  private var pendingPick: Promise? = null

  private val pickListener =
      object : BaseActivityEventListener() {
        override fun onActivityResult(
            activity: Activity,
            requestCode: Int,
            resultCode: Int,
            data: Intent?,
        ) {
          if (requestCode != PICK_REQUEST) return
          val promise = pendingPick ?: return
          pendingPick = null
          val uri = data?.data.takeIf { resultCode == Activity.RESULT_OK }
          thread {
            runCatching { uri?.let(::readNumber) }
                .onSuccess(promise::resolve)
                .onFailure { promise.reject("PICK_FAILED", it) }
          }
        }
      }

  init {
    context.addActivityEventListener(pickListener)
  }

  override fun invalidate() {
    context.removeActivityEventListener(pickListener)
    super.invalidate()
  }

  override fun getLanguage(): String = context.applicationContext.getString(R.string.language)

  override fun uses24HourClock(): Boolean = DateFormat.is24HourFormat(context)

  override fun getDeviceCountry(): String {
    val telephony = context.getSystemService(Context.TELEPHONY_SERVICE) as? TelephonyManager
    return listOf(telephony?.simCountryIso, telephony?.networkCountryIso, Locale.getDefault().country)
        .firstOrNull { !it.isNullOrBlank() }
        .orEmpty()
        .uppercase(Locale.ROOT)
  }

  override fun pickContactNumber(promise: Promise) {
    val activity = context.currentActivity
    if (activity == null) {
      promise.resolve(null)
      return
    }
    pendingPick?.resolve(null)
    pendingPick = promise
    try {
      activity.startActivityForResult(Intent(Intent.ACTION_PICK, Phone.CONTENT_URI), PICK_REQUEST)
    } catch (error: ActivityNotFoundException) {
      pendingPick = null
      promise.reject("NO_CONTACTS_APP", error)
    }
  }

  override fun readClipboard(): String =
      clipboard().primaryClip?.takeIf { it.itemCount > 0 }?.getItemAt(0)?.coerceToText(context)?.toString().orEmpty()

  override fun writeClipboard(text: String) {
    clipboard().setPrimaryClip(ClipData.newPlainText("Phone number", text))
  }

  private fun clipboard() = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager

  private fun readNumber(uri: Uri): String? =
      context.contentResolver.query(uri, arrayOf(Phone.NUMBER), null, null, null)?.use {
        if (it.moveToFirst()) it.getString(0) else null
      }

  companion object {
    const val NAME = NativePhoneToolsSpec.NAME
    private const val PICK_REQUEST = 4107
  }
}
