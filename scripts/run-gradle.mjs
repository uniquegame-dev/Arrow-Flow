import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const task = process.argv[2] || 'assembleDebug';
const allowedTasks = new Set(['assembleDebug', 'assembleRelease', 'bundleRelease']);
if (!allowedTasks.has(task)) {
  console.error(`Unsupported Gradle task "${task}". Expected one of: ${Array.from(allowedTasks).join(', ')}`);
  process.exit(1);
}

const androidDir = path.resolve(process.cwd(), 'android');
const isWin = process.platform === 'win32';
const gradleCmd = isWin ? 'gradlew.bat' : './gradlew';
const gradlePath = path.join(androidDir, isWin ? 'gradlew.bat' : 'gradlew');

if (!fs.existsSync(gradlePath)) {
  console.error(`Missing Gradle wrapper at ${gradlePath}. Run "npx cap add android" first.`);
  process.exit(1);
}

const res = spawnSync(gradleCmd, [task], {
  cwd: androidDir,
  stdio: 'inherit',
  shell: isWin,
});

if (res.error) {
  console.error(`Failed to execute ${gradleCmd}: ${res.error.message}`);
  process.exit(1);
}

process.exit(res.status ?? 1);
