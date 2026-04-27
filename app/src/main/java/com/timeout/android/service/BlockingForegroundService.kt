package com.timeout.android.service

import android.app.Service
import android.content.Intent
import android.os.IBinder
import dagger.hilt.android.AndroidEntryPoint

@AndroidEntryPoint
class BlockingForegroundService : Service() {

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // Foreground promotion + blocking loop implemented in F2
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
