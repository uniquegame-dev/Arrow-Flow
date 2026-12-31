import test from 'node:test';
import assert from 'node:assert/strict';
import {
  completeCampaignLevel,
  createDefaultProgression,
  detectSectionUnlock,
  getHighestAccessibleSection,
  getSectionForLevel,
  getSectionRange,
  isCampaignComplete,
  isSectionAccessible,
  isSectionComplete,
  isSectionStrictlyUnlocked,
  LEVELS_PER_SECTION,
  migrateLegacyStorage,
  TOTAL_SECTIONS,
} from './progression';
import {getChapterLevels} from './campaign';
import {loadAppState, saveProgression, StorageLike} from './storage';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k)! : null),
    setItem: (k, v) => {
      map.set(k, v);
    },
  };
}

test('campaign sections map cleanly to 5 sections of exactly 20 levels', () => {
  assert.equal(TOTAL_SECTIONS, 5);
  assert.equal(LEVELS_PER_SECTION, 20);
  const expectedRanges: Array<[number, number]> = [
    [1, 20],
    [21, 40],
    [41, 60],
    [61, 80],
    [81, 100],
  ];
  for (let s = 1; s <= 5; s++) {
    const r = getSectionRange(s);
    assert.deepEqual([r.startLevel, r.endLevel], expectedRanges[s - 1]);
    assert.equal(getSectionForLevel(r.startLevel), s);
    assert.equal(getSectionForLevel(r.endLevel), s);
    assert.equal(getChapterLevels(s).length, 20);
  }
});

test('section 2 does NOT unlock just by finishing Level 20 when a level in 1..19 is missing', () => {
  let prog = {
    ...createDefaultProgression(),
    highestUnlockedLevel: 20,
    completedLevels: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
      11, 12, 13, 14, 15, 16, 17, 18,
    ],
  };

  // Completing Level 20 while Level 19 is unfinished MUST keep Section 2 locked
  const after20 = completeCampaignLevel(prog, 20, 14, 3, 2);
  assert.equal(isSectionComplete(1, after20.completedLevels), false);
  assert.equal(isSectionStrictlyUnlocked(2, after20.completedLevels), false);
  assert.equal(isSectionAccessible(2, after20), false);
  assert.equal(after20.highestUnlockedLevel, 20);
  assert.equal(after20.currentCampaignLevel, 19);
  assert.equal(detectSectionUnlock(prog, after20), null);

  // Now finish the missing Level 19 -> Section 2 unlocks and Play target becomes 21!
  const after19 = completeCampaignLevel(after20, 19, 16, 4, 3);
  assert.equal(isSectionComplete(1, after19.completedLevels), true);
  assert.equal(isSectionStrictlyUnlocked(2, after19.completedLevels), true);
  assert.equal(isSectionAccessible(2, after19), true);
  assert.equal(after19.highestUnlockedLevel, 21);
  assert.equal(after19.currentCampaignLevel, 21);
  assert.equal(detectSectionUnlock(after20, after19), 2);
  assert.equal(getHighestAccessibleSection(after19), 2);
});

test('replaying a completed level never changes Play target or triggers duplicate section unlock', () => {
  let prog = createDefaultProgression();
  for (let lv = 1; lv <= 20; lv++) {
    prog = completeCampaignLevel(prog, lv, 12, 3, 2);
  }
  prog = completeCampaignLevel(prog, 21, 18, 4, 3);
  assert.equal(prog.currentCampaignLevel, 22);
  assert.equal(prog.highestUnlockedLevel, 22);

  const replayed = completeCampaignLevel(prog, 5, 9, 8, 3);
  assert.equal(replayed.currentCampaignLevel, 22);
  assert.equal(replayed.highestUnlockedLevel, 22);
  assert.equal(detectSectionUnlock(prog, replayed), null);
  assert.equal(replayed.bestComboAll, 8);
  assert.equal(replayed.levelStats[5].bestHearts, 3);
  assert.equal(replayed.levelStats[5].completions, 2);
});

test('legacy out-of-order access preserves previously playable section without unlocking future sections', () => {
  const migrated = migrateLegacyStorage(
    {
      savedLevelRaw: '23',
      mutedRaw: '0',
      themeRaw: 'vivid',
      bestComboRaw: '4',
      completedRaw: JSON.stringify([1, 2, 3, 21, 22, 90]),
    },
    null,
    null,
  );
  // Preserves access up to L23 (Sections 1 & 2) without unlocking Sections 3, 4, or 5!
  assert.equal(isSectionAccessible(1, migrated.progression), true);
  assert.equal(isSectionAccessible(2, migrated.progression), true);
  assert.equal(isSectionAccessible(3, migrated.progression), false);
  assert.equal(isSectionAccessible(4, migrated.progression), false);
  assert.equal(isSectionAccessible(5, migrated.progression), false);
  assert.equal(getHighestAccessibleSection(migrated.progression), 2);
  // Completing L22/L23 must not unlock Section 3 while Section 1/2 are incomplete
  const after23 = completeCampaignLevel(migrated.progression, 23, 15, 2, 2);
  assert.equal(isSectionAccessible(3, after23), false);
  assert.equal(detectSectionUnlock(migrated.progression, after23), null);
});

test('sections unlock sequentially through Level 100 and never create Level 101', () => {
  let prog = createDefaultProgression();
  const unlockedEvents: number[] = [];

  for (let lv = 1; lv <= 100; lv++) {
    const next = completeCampaignLevel(prog, lv, 15, 3, 3);
    const unlocked = detectSectionUnlock(prog, next);
    if (unlocked !== null) unlockedEvents.push(unlocked);
    prog = next;
  }

  assert.deepEqual(unlockedEvents, [2, 3, 4, 5]);
  assert.equal(isCampaignComplete(prog), true);
  assert.equal(prog.currentCampaignLevel, 100);
  assert.equal(prog.highestUnlockedLevel, 100);

  // Persistence round-trip check
  const store = createMemoryStorage();
  saveProgression(prog, store);
  const reloaded = loadAppState(store);
  assert.equal(reloaded.progression.completedLevels.length, 100);
  assert.equal(reloaded.progression.currentCampaignLevel, 100);
  assert.equal(getHighestAccessibleSection(reloaded.progression), 5);
});
