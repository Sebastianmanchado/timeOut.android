# Keep Hilt generated classes
-keep class dagger.hilt.** { *; }
-keep class * extends dagger.hilt.android.internal.managers.ViewComponentManager$FragmentContextWrapper { *; }

# Keep Room entities (they're referenced reflectively)
-keep @androidx.room.Entity class *
-keep @androidx.room.Database class *

# Keep AccessibilityService config readable
-keep public class * extends android.accessibilityservice.AccessibilityService

# NFC parcelables
-keep class android.nfc.** { *; }
