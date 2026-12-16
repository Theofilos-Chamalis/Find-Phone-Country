package com.theofilos.chamalis.findphonecountry.keyboard

import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.viewmanagers.KeyboardBackingManagerDelegate
import com.facebook.react.viewmanagers.KeyboardBackingManagerInterface

class KeyboardBackingManager :
    SimpleViewManager<KeyboardBacking>(), KeyboardBackingManagerInterface<KeyboardBacking> {

  private val delegate = KeyboardBackingManagerDelegate(this)

  override fun getDelegate() = delegate

  override fun getName() = NAME

  override fun createViewInstance(context: ThemedReactContext) = KeyboardBacking(context)

  companion object {
    const val NAME = "KeyboardBacking"
  }
}
