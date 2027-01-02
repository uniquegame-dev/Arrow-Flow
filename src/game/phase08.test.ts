import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  cancelHaptics,
  resetHapticThrottleForTests,
  setHapticAdapter,
  triggerHapticPreset,
} from './audio';
import {
  AndroidBackContext,
  createCapacitorHapticAdapter,
  HapticsPluginLike,
  resolveAndroidBackAction,
} from './native';
import {APP_VERSION} from './storage';

const ROOT = path.resolve(process.cwd());

test('Phase 08 version and native Capacitor configuration are consistent', () => {
  assert.equal(APP_VERSION, '0.8.2');

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '0.8.2');
  assert.ok(pkg.dependencies['@capacitor/core']);
  assert.ok(pkg.dependencies['@capacitor/android']);
  assert.ok(pkg.dependencies['@capacitor/app']);
  assert.ok(pkg.dependencies['@capacitor/haptics']);
  assert.ok(pkg.dependencies['@capacitor/splash-screen']);
  assert.ok(pkg.scripts['android:sync']);
  assert.ok(pkg.scripts['android:open']);
  assert.ok(pkg.scripts['android:debug']);
  assert.ok(pkg.scripts['android:release']);
  assert.ok(pkg.scripts['android:bundle']);

  const capConfigRaw = fs.readFileSync(path.join(ROOT, 'capacitor.config.ts'), 'utf8');
  assert.ok(capConfigRaw.includes("appId: 'com.unique.arrowflow'"));
  assert.ok(capConfigRaw.includes("appName: 'ArrowFlow'"));
  assert.ok(capConfigRaw.includes("webDir: 'dist'"));
  assert.ok(capConfigRaw.includes('webContentsDebuggingEnabled: false'));
  assert.ok(!capConfigRaw.includes('server:'), 'Production config must not point to remote server URL');
});

test('Phase 08 Android Gradle, Manifest, Icons, and Splash assets match release specs', () => {
  const varsGradle = fs.readFileSync(path.join(ROOT, 'android/variables.gradle'), 'utf8');
  assert.match(varsGradle, /minSdkVersion\s*=\s*26/);
  assert.match(varsGradle, /compileSdkVersion\s*=\s*36/);
  assert.match(varsGradle, /targetSdkVersion\s*=\s*36/);

  const appGradle = fs.readFileSync(path.join(ROOT, 'android/app/build.gradle'), 'utf8');
  assert.ok(appGradle.includes('applicationId "com.unique.arrowflow"'));
  assert.match(appGradle, /versionCode\s+10/);
  assert.match(appGradle, /versionName\s+"0\.8\.2"/);
  assert.ok(appGradle.includes('minifyEnabled true'));
  assert.ok(appGradle.includes('shrinkResources true'));

  const manifest = fs.readFileSync(
    path.join(ROOT, 'android/app/src/main/AndroidManifest.xml'),
    'utf8',
  );
  assert.ok(manifest.includes('android:usesCleartextTraffic="false"'));
  assert.ok(manifest.includes('android:screenOrientation="portrait"'));
  assert.ok(manifest.includes('android:resizeableActivity="true"'));
  assert.ok(!manifest.includes('android.permission.CAMERA'));
  assert.ok(!manifest.includes('android.permission.RECORD_AUDIO'));
  assert.ok(!manifest.includes('android.permission.ACCESS_FINE_LOCATION'));
  assert.ok(!manifest.includes('android.permission.READ_CONTACTS'));
  assert.ok(!manifest.includes('android.permission.POST_NOTIFICATIONS'));

  const requiredAssets = [
    'android-assets/arrowflow-icon-1024.png',
    'android-assets/arrowflow-playstore-512.png',
    'android-assets/arrowflow-adaptive-foreground.png',
    'android-assets/arrowflow-adaptive-background.png',
    'android-assets/arrowflow-adaptive-monochrome.png',
    'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    'android/app/src/main/res/mipmap-anydpi-v33/ic_launcher.xml',
    'android/app/src/main/res/drawable/splash_icon_android12.xml',
    'android/app/src/main/res/drawable/ic_launcher_monochrome.xml',
    'android/app/src/main/res/values/styles.xml',
    'android/app/src/main/res/values-v27/styles.xml',
  ];
  for (const rel of requiredAssets) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing Android asset: ${rel}`);
  }
});

test('Phase 08 resolveAndroidBackAction enforces deterministic priority across all screens', () => {
  const base: AndroidBackContext = {
    activeScreen: 'title',
    phase: 'title',
    resetConfirmOpen: false,
    pendingConfirmOpen: false,
    tutorialReadyOpen: false,
    settingsOpen: false,
    drawerOpen: false,
    isGeneratingRuntime: false,
    tutorialActive: false,
    hasActiveMidProgress: false,
  };

  // Topmost modal takes strict precedence over underlying screens
  assert.equal(
    resolveAndroidBackAction({...base, activeScreen: 'profile', resetConfirmOpen: true}),
    'close-reset-confirm',
  );
  assert.equal(
    resolveAndroidBackAction({
      ...base,
      activeScreen: 'gameplay',
      phase: 'playing',
      pendingConfirmOpen: true,
      settingsOpen: true,
    }),
    'close-pending-confirm',
  );
  assert.equal(
    resolveAndroidBackAction({...base, activeScreen: 'gameplay', tutorialReadyOpen: true}),
    'close-tutorial-ready',
  );
  assert.equal(
    resolveAndroidBackAction({...base, activeScreen: 'gameplay', settingsOpen: true}),
    'close-settings',
  );
  assert.equal(
    resolveAndroidBackAction({...base, activeScreen: 'title', drawerOpen: true}),
    'close-drawer',
  );

  // Active runtime generation cancels cleanly
  assert.equal(
    resolveAndroidBackAction({...base, activeScreen: 'freeplay-setup', isGeneratingRuntime: true}),
    'cancel-generation',
  );

  // Gameplay back behavior: mid-progress prompts confirm; clean board goes home; victory/gameover goes home
  assert.equal(
    resolveAndroidBackAction({
      ...base,
      activeScreen: 'gameplay',
      phase: 'playing',
      hasActiveMidProgress: true,
    }),
    'prompt-leave-gameplay',
  );
  assert.equal(
    resolveAndroidBackAction({
      ...base,
      activeScreen: 'gameplay',
      phase: 'playing',
      hasActiveMidProgress: false,
    }),
    'go-home',
  );
  assert.equal(
    resolveAndroidBackAction({
      ...base,
      activeScreen: 'gameplay',
      phase: 'playing',
      tutorialActive: true,
      hasActiveMidProgress: true,
    }),
    'leave-tutorial',
  );
  assert.equal(
    resolveAndroidBackAction({...base, activeScreen: 'gameplay', phase: 'victory'}),
    'leave-terminal-modal',
  );

  // Secondary screens return to exact parent screen
  assert.equal(resolveAndroidBackAction({...base, activeScreen: 'achievements'}), 'go-profile');
  assert.equal(resolveAndroidBackAction({...base, activeScreen: 'statistics'}), 'go-profile');
  assert.equal(resolveAndroidBackAction({...base, activeScreen: 'profile'}), 'go-home');
  assert.equal(resolveAndroidBackAction({...base, activeScreen: 'daily-setup'}), 'go-home');
  assert.equal(resolveAndroidBackAction({...base, activeScreen: 'freeplay-setup'}), 'go-home');

  // Home screen minimizes cleanly without exit confirmation dialog
  assert.equal(resolveAndroidBackAction(base), 'minimize-app');
});

test('Phase 08 Capacitor Haptic adapter maps every gameplay event without web duplicate', () => {
  const impacts: string[] = [];
  const notifications: string[] = [];
  const vibrates: number[] = [];

  const mockPlugin: HapticsPluginLike = {
    async impact({style}) {
      impacts.push(style);
    },
    async notification({type}) {
      notifications.push(type);
    },
    async vibrate(opts) {
      vibrates.push(opts?.duration ?? 300);
    },
  };

  setHapticAdapter(createCapacitorHapticAdapter(mockPlugin));
  try {
    resetHapticThrottleForTests();
    assert.equal(triggerHapticPreset('clear', true, 1000), true);
    assert.equal(triggerHapticPreset('blocked', true, 1200), true);
    assert.equal(triggerHapticPreset('heartLoss', true, 1400), true);
    assert.equal(triggerHapticPreset('comboMilestone', true, 1700), true);
    assert.equal(triggerHapticPreset('victory', true, 2000), true);
    assert.equal(triggerHapticPreset('gameOver', true, 2400), true);
    assert.equal(triggerHapticPreset('achievement', true, 2800), true);

    assert.deepEqual(impacts, ['LIGHT', 'MEDIUM', 'LIGHT']);
    assert.deepEqual(notifications, ['WARNING', 'SUCCESS', 'ERROR', 'SUCCESS']);
    assert.deepEqual(vibrates, []);

    // Respects disabled setting
    assert.equal(triggerHapticPreset('victory', false, 3500), false);
    assert.equal(notifications.length, 4);
    cancelHaptics();
  } finally {
    setHapticAdapter(null);
    resetHapticThrottleForTests();
  }
});
