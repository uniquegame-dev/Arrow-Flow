import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {APP_VERSION} from './storage';

const ROOT = path.resolve(process.cwd());

test('Phase 08.3 version parity across app, package.json, Android Gradle, and build guide', () => {
  assert.equal(APP_VERSION, '0.8.2');

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '0.8.2');

  const appGradle = fs.readFileSync(path.join(ROOT, 'android/app/build.gradle'), 'utf8');
  assert.match(appGradle, /versionCode\s+10/);
  assert.match(appGradle, /versionName\s+"0\.8\.2"/);

  const guide = fs.readFileSync(
    path.join(ROOT, 'docs/ANDROID_BUILD_AND_TESTING_GUIDE.md'),
    'utf8',
  );
  assert.ok(guide.includes('0.8.2'));
  assert.ok(guide.includes('`10`'));
});

test('Phase 08.3 Simplified Home screen component hierarchy and logo branding structure', () => {
  const logoSource = fs.readFileSync(
    path.join(ROOT, 'src/components/ArrowFlowLogo.tsx'),
    'utf8',
  );
  assert.ok(logoSource.includes('ArrowFlowMark'));
  assert.ok(logoSource.includes('Colorful Arrow Puzzle'));
  assert.ok(logoSource.includes('#10B981')); // Emerald green top arrow
  assert.ok(logoSource.includes('#2563EB')); // Cobalt blue bottom arrow

  const titleSource = fs.readFileSync(
    path.join(ROOT, 'src/components/TitleScreen.tsx'),
    'utf8',
  );
  assert.ok(titleSource.includes('crystal-flow-home'));
  assert.ok(titleSource.includes('start-button')); // PLAY button
  assert.ok(titleSource.includes('mode-daily-button')); // Daily Puzzle button
  assert.ok(titleSource.includes('title-levels-button')); // Select Level button
  assert.ok(!titleSource.includes('mode-bar')); // No mode bar
  assert.ok(!titleSource.includes('home-stat-completed')); // No bottom stats
});
