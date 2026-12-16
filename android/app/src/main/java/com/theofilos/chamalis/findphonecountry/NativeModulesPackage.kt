package com.theofilos.chamalis.findphonecountry

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.uimanager.ViewManager
import com.theofilos.chamalis.findphonecountry.callcard.CallCardModule
import com.theofilos.chamalis.findphonecountry.keyboard.KeyboardBackingManager

class NativeModulesPackage : BaseReactPackage() {

  override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? =
      when (name) {
        PhoneToolsModule.NAME -> PhoneToolsModule(reactContext)
        CallCardModule.NAME -> CallCardModule(reactContext)
        else -> null
      }

  override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> =
      listOf(KeyboardBackingManager())

  override fun getReactModuleInfoProvider() = ReactModuleInfoProvider {
    listOf(PhoneToolsModule.NAME, CallCardModule.NAME).associateWith {
      ReactModuleInfo(it, it, false, false, false, true)
    }
  }
}
