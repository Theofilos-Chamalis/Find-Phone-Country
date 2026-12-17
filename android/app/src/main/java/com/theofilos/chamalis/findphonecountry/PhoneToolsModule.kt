package com.theofilos.chamalis.findphonecountry

import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.ContactsContract.CommonDataKinds.Phone
import android.telephony.TelephonyManager
import android.text.format.DateFormat
import android.view.ViewTreeObserver
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.UiThreadUtil
import com.facebook.react.bridge.WritableArray
import com.google.android.play.core.review.ReviewManagerFactory
import com.theofilos.chamalis.findphonecountry.specs.NativePhoneToolsSpec
import java.util.Locale
import kotlin.concurrent.thread

class PhoneToolsModule(private val context: ReactApplicationContext) : NativePhoneToolsSpec(context) {

  private val contactPick = ActivityRequest(context, PICK_REQUEST)

  override fun invalidate() {
    contactPick.release()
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
    try {
      contactPick.launch(Intent(Intent.ACTION_PICK, Phone.CONTENT_URI)) { picked ->
        thread {
          runCatching { picked?.data?.let(::readNumber) }
              .onSuccess(promise::resolve)
              .onFailure { promise.reject("PICK_FAILED", it) }
        }
      }
    } catch (error: ActivityNotFoundException) {
      promise.reject("NO_CONTACTS_APP", error)
    }
  }

  override fun setDarkMode(isOn: Boolean) {
    UiThreadUtil.runOnUiThread { (context.applicationContext as MainApplication).darkMode.isOn = isOn }
  }

  override fun readClipboard(promise: Promise) {
    UiThreadUtil.runOnUiThread { whenFocused { promise.resolve(copiedText()) } }
  }

  override fun writeClipboard(text: String) {
    clipboard().setPrimaryClip(ClipData.newPlainText("Phone number", text))
  }

  override fun findInstalled(packages: ReadableArray): WritableArray =
      Arguments.fromList(packages.toArrayList().filter { isInstalled(it as String) })

  override fun openApp(packageName: String, url: String?): Boolean {
    val view = url?.let { Intent(Intent.ACTION_VIEW, Uri.parse(it)).setPackage(packageName) }
    val launch = context.packageManager.getLaunchIntentForPackage(packageName)
    return listOfNotNull(view, launch).any(::open)
  }

  override fun askForRating() {
    val reviews = ReviewManagerFactory.create(context)
    reviews.requestReviewFlow().addOnSuccessListener { request ->
      context.currentActivity?.let { reviews.launchReviewFlow(it, request) }
    }
  }

  private fun isInstalled(packageName: String) =
      runCatching { context.packageManager.getPackageInfo(packageName, 0) }.isSuccess

  private fun open(intent: Intent) =
      runCatching { context.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }.isSuccess

  private fun whenFocused(run: () -> Unit) {
    val view = context.currentActivity?.window?.decorView
    if (view == null || view.hasWindowFocus()) return run()
    view.viewTreeObserver.addOnWindowFocusChangeListener(
        object : ViewTreeObserver.OnWindowFocusChangeListener {
          override fun onWindowFocusChanged(hasFocus: Boolean) {
            if (!hasFocus) return
            view.viewTreeObserver.removeOnWindowFocusChangeListener(this)
            run()
          }
        }
    )
  }

  private fun copiedText() =
      clipboard().primaryClip?.takeIf { it.itemCount > 0 }?.getItemAt(0)?.coerceToText(context)?.toString().orEmpty()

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
