# Preserve Capacitor Bridge, Plugins, and WebView JavaScript interfaces under R8 minification
-keepattributes *Annotation*
-keep public class * extends com.getcapacitor.Plugin
-keepclassmembers class * extends com.getcapacitor.Plugin {
    @com.getcapacitor.PluginMethod <methods>;
}
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-dontwarn com.google.errorprone.annotations.**
