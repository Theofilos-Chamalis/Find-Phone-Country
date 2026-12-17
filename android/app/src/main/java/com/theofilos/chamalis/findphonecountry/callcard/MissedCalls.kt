package com.theofilos.chamalis.findphonecountry.callcard

import android.annotation.SuppressLint
import android.app.PendingIntent
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationChannelCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import com.theofilos.chamalis.findphonecountry.MainActivity
import com.theofilos.chamalis.findphonecountry.R

class MissedCalls(private val context: Context) {

  private class Caller(val number: String, val title: String, val body: String)

  private val notifications = NotificationManagerCompat.from(context)
  private val receiver = ComponentName(context, MissedCallActivity::class.java)
  private var caller: Caller? = null

  val isSupported = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R

  var isOn: Boolean
    get() =
        context.packageManager.getComponentEnabledSetting(receiver) ==
            PackageManager.COMPONENT_ENABLED_STATE_ENABLED
    set(value) =
        context.packageManager.setComponentEnabledSetting(
            receiver,
            if (value) PackageManager.COMPONENT_ENABLED_STATE_ENABLED
            else PackageManager.COMPONENT_ENABLED_STATE_DEFAULT,
            PackageManager.DONT_KILL_APP,
        )

  fun canNotify(): Boolean {
    val channel = notifications.getNotificationChannelCompat(CHANNEL)
    return notifications.areNotificationsEnabled() &&
        channel?.importance != NotificationManagerCompat.IMPORTANCE_NONE
  }

  fun describe(number: String, title: String, body: String) {
    caller = Caller(number, title, body)
  }

  @SuppressLint("MissingPermission")
  fun notify(number: String) {
    val missed = caller?.takeIf { it.number == number } ?: return
    if (!canNotify()) return
    notifications.createNotificationChannel(
        NotificationChannelCompat.Builder(CHANNEL, NotificationManagerCompat.IMPORTANCE_LOW)
            .setName(context.getString(R.string.missed_calls))
            .setShowBadge(false)
            .build()
    )
    notifications.notify(
        number,
        NOTIFICATION,
        NotificationCompat.Builder(context, CHANNEL)
            .setSmallIcon(R.drawable.ic_phone_missed)
            .setColor(context.getColor(R.color.brand))
            .setContentTitle(missed.title)
            .setContentText(missed.body)
            .setCategory(NotificationCompat.CATEGORY_MISSED_CALL)
            .setContentIntent(lookUp(number))
            .setAutoCancel(true)
            .build(),
    )
  }

  private fun lookUp(number: String) =
      PendingIntent.getActivity(
          context,
          0,
          Intent(Intent.ACTION_VIEW, MainActivity.lookupLink(number), context, MainActivity::class.java),
          PendingIntent.FLAG_IMMUTABLE,
      )

  private companion object {
    const val CHANNEL = "missed_calls"
    const val NOTIFICATION = 1
  }
}
