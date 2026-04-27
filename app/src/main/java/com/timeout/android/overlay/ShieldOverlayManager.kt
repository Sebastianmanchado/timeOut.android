package com.timeout.android.overlay

import android.content.Context
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class ShieldOverlayManager @Inject constructor() {
    fun show(context: Context, blockedPackage: String) {
        // Implemented in F2 — WindowManager + ComposeView overlay
    }

    fun hide() {
        // Implemented in F2
    }
}
