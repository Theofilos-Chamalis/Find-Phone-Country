package com.theofilos.chamalis.findphonecountry

import android.app.Application
import android.content.res.Configuration
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.facebook.react.modules.i18nmanager.I18nUtil
import com.theofilos.chamalis.findphonecountry.callcard.CallCard
import com.theofilos.chamalis.findphonecountry.callcard.CallSilencer
import com.theofilos.chamalis.findphonecountry.callcard.MissedCalls

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply { add(NativeModulesPackage()) },
    )
  }

  val callCard by lazy { CallCard(this, reactHost) }

  val callSilencer by lazy { CallSilencer(this) }

  val missedCalls by lazy { MissedCalls(this) }

  val darkMode by lazy { DarkMode(this) }

  private lateinit var language: String

  override fun onCreate() {
    super.onCreate()
    darkMode.apply()
    useLanguage(getString(R.string.language))
    loadReactNative(this)
  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    val current = getString(R.string.language)
    if (current != language) {
      useLanguage(current)
      reactHost.reload("The language changed")
    }
  }

  private fun useLanguage(code: String) {
    language = code
    I18nUtil.instance.allowRTL(this, code == "ar")
  }
}
