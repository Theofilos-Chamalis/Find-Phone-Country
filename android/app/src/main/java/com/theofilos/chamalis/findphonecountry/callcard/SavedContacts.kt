package com.theofilos.chamalis.findphonecountry.callcard

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.net.Uri
import android.provider.ContactsContract.PhoneLookup

class SavedContacts(private val context: Context) {

  val isAllowed
    get() =
        context.checkSelfPermission(Manifest.permission.READ_CONTACTS) ==
            PackageManager.PERMISSION_GRANTED

  fun include(number: String): Boolean {
    if (!isAllowed) return false
    val matches = Uri.withAppendedPath(PhoneLookup.CONTENT_FILTER_URI, Uri.encode(number))
    return context.contentResolver.query(matches, arrayOf(PhoneLookup._ID), null, null, null)?.use {
      it.count > 0
    } ?: false
  }
}
