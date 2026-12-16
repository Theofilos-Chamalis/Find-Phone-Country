package com.theofilos.chamalis.findphonecountry

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider

class PhoneToolsPackage : BaseReactPackage() {

  override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? =
      if (name == PhoneToolsModule.NAME) PhoneToolsModule(reactContext) else null

  override fun getReactModuleInfoProvider() = ReactModuleInfoProvider {
    mapOf(
        PhoneToolsModule.NAME to
            ReactModuleInfo(PhoneToolsModule.NAME, PhoneToolsModule.NAME, false, false, false, true)
    )
  }
}
