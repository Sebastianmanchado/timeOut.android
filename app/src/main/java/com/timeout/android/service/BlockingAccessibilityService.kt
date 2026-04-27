package com.timeout.android.service

import android.accessibilityservice.AccessibilityService
import android.view.accessibility.AccessibilityEvent

class BlockingAccessibilityService : AccessibilityService() {

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        // Implemented in F2
    }

    override fun onInterrupt() {
        // no-op
    }
}
