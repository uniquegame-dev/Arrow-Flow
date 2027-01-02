# ArrowFlow — Android Build, Signing & Device Testing Guide (v0.8.2)

This guide covers building, running, signing, and testing **ArrowFlow (`com.unique.arrowflow`)** on Windows using **Android Studio**, **Capacitor 8**, and **Gradle**.

---

## 1. Compatibility Matrix & Application Identity

| Setting | Value |
| --- | --- |
| **Application Name** | ArrowFlow |
| **Subtitle** | Colorful Arrow Puzzle |
| **Application ID** | `com.unique.arrowflow` |
| **Version Name** | `0.8.2` |
| **Version Code** | `10` |
| **Capacitor Version** | `8.7.2` (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`) |
| **Minimum SDK (`minSdkVersion`)** | `26` (Android 8.0 Oreo) |
| **Compile SDK (`compileSdkVersion`)** | `36` (Android 16) |
| **Target SDK (`targetSdkVersion`)** | `36` (Android 16) |
| **Android Gradle Plugin (AGP)** | `8.13.0` |
| **Gradle Wrapper** | `8.14.3` |
| **Required JDK** | Java Development Kit **21 (LTS)** |
| **Required Node.js** | **22.x LTS** (`>= 22.0.0`) |

> **Note:** Capacitor 9 requires Node.js `>= 24.0.0`. Capacitor `8.7.2` was selected for compatibility with Node.js `22.24.0`, `minSdkVersion 26`, and Google Play `targetSdkVersion 36`. Neither the `ArrowFlow` name nor `com.unique.arrowflow` ID has been claimed/verified on Google Play Console yet—check availability before store submission.

---

## 2. Step-by-Step Windows Build Guide (Android Studio + PowerShell)

### Step 1: Install Android Studio
1. Download and install **Android Studio** (Meerkat / Narwhal / Otter or newer supporting AGP 8.13 & API 36) from `https://developer.android.com/studio`.
2. During first launch, keep **Standard** setup so Android SDK, Platform-Tools (`adb`), and Android Emulator components install automatically.

### Step 2: Install Android SDK 36 & Build Tools
1. Open Android Studio → **More Actions** (or **Settings**) → **Languages & Frameworks** → **Android SDK**.
2. Under **SDK Platforms**, check **Android 16.0 ("Baklava" / API 36)** and click **Apply**.
3. Switch to **SDK Tools**, check **Show Package Details**, and verify these are installed:
   - **Android SDK Build-Tools 36.x** (or `35.0.0+`)
   - **Android SDK Platform-Tools** (`adb`)
   - **Android SDK Command-line Tools (latest)**
4. Click **Apply** and wait for downloads to finish.

### Step 3: Configure JDK 21 & Environment Variables (Windows PowerShell)
Android Studio bundles **JetBrains Runtime 21 (JDK 21)** under `C:\Program Files\Android\Android Studio\jbr`.
1. Open Windows **System Properties → Environment Variables** (or run in **PowerShell**):
```powershell
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Android\Android Studio\jbr", "User")
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
```
2. Add `%JAVA_HOME%\bin`, `%ANDROID_HOME%\platform-tools`, and `%ANDROID_HOME%\cmdline-tools\latest\bin` to your User `Path`.
3. Open a **new** PowerShell window and verify:
```powershell
node -v
npm -v
java -version
adb version
```

### Step 4: Install Dependencies, Build Production Web Assets & Sync Capacitor
Inside the ArrowFlow repository root:
```powershell
npm install
npm run verify:web
npm run android:sync
```
- `npm run verify:web` runs `tsc --noEmit`, all automated tests (`src/game/*.test.ts`), and `vite build` (`dist/`).
- `npx cap sync android` copies `dist/` into `android/app/src/main/assets/public/` and updates Capacitor plugins (`@capacitor/app`, `@capacitor/haptics`, `@capacitor/splash-screen`).

### Step 5: Open & Sync in Android Studio
```powershell
npm run android:open
```
Wait for Android Studio's **Gradle Sync** bar at the bottom to complete cleanly without errors.

### Step 6: Connect a Physical Android Phone (USB Debugging)
1. On your Android phone, open **Settings → About phone** and tap **Build number** 7 times until *Developer mode enabled* appears.
2. Open **Settings → System → Developer options** and turn **USB debugging** ON.
3. Connect the phone via USB (file transfer mode) and tap **Allow** on the *Allow USB debugging* prompt.
4. Verify connection in PowerShell:
```powershell
adb devices
```
Your device serial should appear as `device` (not `unauthorized`).

### Step 7: Run App or Build a Debug APK
- **From Android Studio:** Click the green **Run (`▶`)** button targeting your phone.
- **From PowerShell / Command Prompt (Gradle Wrapper):**
```powershell
cd android
.\gradlew.bat assembleDebug
```
Or run the full end-to-end script from the project root:
```powershell
npm run android:debug
```
- **Generated Debug APK path:**
  `android\app\build\outputs\apk\debug\app-debug.apk`
- **Manual ADB install:**
```powershell
adb install -r android\app\build\outputs\apk\debug\app-debug.apk
```

---

## 3. Release Signing & Google Play App Bundle (`.aab`)

Never commit `.jks` keystores or passwords to source control (`android/.gitignore` excludes `*.jks`, `*.keystore`, and `keystore.properties`).

1. Generate a private upload keystore (keep a secure offline backup):
```powershell
keytool -genkeypair -v -keystore C:\Users\YOUR_USER\keystores\arrowflow-release.jks -alias arrowflow -keyalg RSA -keysize 2048 -validity 10000
```
2. Copy `android\keystore.properties.example` to `android\keystore.properties` and enter your local paths/passwords (or set `ARROWFLOW_KEYSTORE_PATH`, `ARROWFLOW_KEYSTORE_PASSWORD`, `ARROWFLOW_KEY_ALIAS`, `ARROWFLOW_KEY_PASSWORD` environment variables).
3. Build signed Release APK or Play Store App Bundle:
```powershell
npm run android:release
npm run android:bundle
```
- **Signed Release APK:** `android\app\build\outputs\apk\release\app-release.apk`
- **Play App Bundle (`.aab`):** `android\app\build\outputs\bundle\release\app-release.aab`

Both use R8 minification (`minifyEnabled true`), resource shrinking (`shrinkResources true`), disabled WebView remote debugging (`webContentsDebuggingEnabled: false`), and disabled cleartext HTTP (`android:usesCleartextTraffic="false"`).

---

## 4. Permissions, Offline Architecture & Save Data Reliability

### Manifest Permissions Audit
- `android.permission.VIBRATE`: Merged automatically by `@capacitor/haptics` for tactile feedback.
- `android.permission.INTERNET`: Normal (non-runtime) permission retained from the default Capacitor Android template. ArrowFlow loads 100% locally from `android/app/src/main/assets/public/` via `WebViewAssetLoader` (`https://localhost`) with **zero remote fonts, scripts, images, audio, or API calls**, and works completely in **Airplane Mode**.
- Excluded dangerous permissions: Zero Camera, Microphone, Contacts, Location, External Storage, SMS, Call Logs, Notifications, or Advertising ID permissions.

### Save Data & Lifecycle Behavior
- **Persistence storage:** Game progression (`snakemaze_progression_v2`, `snakemaze_settings_v2`, `arrowflow_modes_v1`, `arrowflow_daily_v1`, `arrowflow_profile_v1`, `arrowflow_achievements_v1`, `arrowflow_records_v1`) writes synchronously to Android System WebView's Chromium LevelDB-backed `localStorage` inside the private app sandbox (`/data/data/com.unique.arrowflow/`).
- **What survives:** Normal backgrounding, screen lock, app switching, Activity recreation, Android OS force-stop, device reboot, and app upgrades signed with the same `applicationId` + signing certificate.
- **Limitations:** Uninstalling the app deletes app sandbox storage. Browser saves on desktop/mobile web browsers do not transfer automatically into the standalone Android APK (no cloud saves or accounts exist).

---

## 5. Physical Device Verification Checklist

Run these checks on a real Android phone (plus tablet/foldable or split-screen if available):

1. **Cold Launch & Splash**: Verify `#EAF2FF` native splash renders crisp centered ArrowFlow emblem on Android 12+ and Android 8–11 without white/black flash, dismisses promptly into Home, and shows dark status bar icons (`SystemBarsStyle.Light`).
2. **Adaptive Launcher Icons**: Inspect home screen & app drawer under Circle, Squircle, Rounded Square, and Android 13+ Material You Themed Monochrome icon masks.
3. **Airplane Mode Full Offline Run**: Enable Airplane Mode, force-stop ArrowFlow, cold-launch, and verify Home, Campaign L1–100, Zen, Daily Puzzle, Free Play, Level Drawer, Profile, Achievements, Statistics, Settings, and Web Audio SFX.
4. **Hardware Back Button**:
   - Open Settings / Level Drawer → Back closes topmost modal without exiting.
   - Start puzzle & make 1 move → Back shows "Leave current puzzle?" confirmation dialog.
   - Start Free Play generation → Back cancels generation cleanly.
   - Profile → Achievements / Statistics → Back returns to Profile → Back returns to Home.
   - Home → Back minimizes app natively.
5. **Lifecycle & Haptics**:
   - Switch apps / lock screen mid-puzzle → timer, audio, particles, and haptics pause cleanly with zero stuck loops; unlock → session resumes seamlessly with preserved hearts, hints, combo, and Daily UTC date key.
   - Toggle Haptics OFF in Settings → verify zero device vibration.
6. **Edge-to-Edge & Safe Areas**: Inspect gesture bar, 3-button nav bar, punch-hole cutout, and split-screen resize across all 11 screens.

---

## 6. Common Windows Build Troubleshooting

- **`JAVA_HOME is not set` / Gradle JVM mismatch**: Ensure `JAVA_HOME` points to JDK 21 (`C:\Program Files\Android\Android Studio\jbr`) and restart PowerShell.
- **`SDK location not found`**: Open `android\` once in Android Studio (auto-creates `android/local.properties`), or set `ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk`.
- **`npx cap sync` warns missing `dist`**: Always run `npm run build` before `npx cap sync android` (`npm run android:sync` does both).
- **`adb devices` shows `unauthorized`**: Unlock phone screen and accept the RSA USB debugging prompt, or run `adb kill-server && adb start-server`.
