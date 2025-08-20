# --- React Native and Reanimated ---
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }
-keep class com.facebook.react.** { *; }
-dontwarn com.facebook.react.**

# --- JSI and Hermes/JS Bridge ---
-keep class com.facebook.** { *; }
-keep class com.swmansion.** { *; }
-keep class expo.** { *; }

# --- OkHttp and Retrofit ---
-keep class okhttp3.** { *; }
-dontwarn okhttp3.**
-keep class okio.** { *; }
-dontwarn okio.**
-keep class retrofit2.** { *; }
-dontwarn retrofit2.**

# --- GSON / JSON serialization ---
-keep class com.google.gson.** { *; }
-dontwarn com.google.gson.**
-keepclassmembers class * {
    @com.google.gson.annotations.SerializedName <fields>;
}

# --- Keep all model/data classes (replace with your actual package name) ---
-keep class com.singh.diytinerary.** { *; }

# --- React Native Permissions / Navigation / Linking ---
-keep class com.facebook.react.modules.** { *; }
-dontwarn com.facebook.react.modules.**

# --- Annotations and Signatures ---
-keepattributes *Annotation*
-keepattributes Signature

# --- JS Interfaces (required for WebView or React Native Web support) ---
-keepclassmembers class * {
   @android.webkit.JavascriptInterface <methods>;
}

# --- Firebase or Crashlytics (optional) ---
# -keep class com.google.firebase.** { *; }
# -dontwarn com.google.firebase.**
