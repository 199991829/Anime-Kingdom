import assert from 'node:assert/strict';
import { DEFAULT_STATE } from '../src/data/content.js';
import { normalizeState, saveState, loadState, exportState, importState } from '../src/core/save.js';

const store = new Map();
globalThis.localStorage = {
  getItem: key => store.get(key) ?? null,
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: key => store.delete(key)
};

const state = normalizeState({
  resources: { gold: 12000, food: -4 },
  troops: { infantry: 2, archer: 3, mage: 1 },
  heroes: [{ level: 4, ultimateCharge: 130 }],
  regionProgress: [9, 1, 0, 0, 0],
  currentView: 'world'
}, DEFAULT_STATE);
assert.equal(state.resources.gold, 9999);
assert.equal(state.resources.food, 0);
assert.equal(state.heroes[0].level, 4);
assert.equal(state.heroes[0].ultimateCharge, 100);
assert.equal(state.regionProgress[0], 8);
assert.equal(state.currentView, 'world');
assert.equal(saveState(state), true);
assert.equal(loadState(DEFAULT_STATE).troops.archer, 3);
const imported = importState(exportState(state), DEFAULT_STATE);
assert.equal(imported.schemaVersion, 2);
assert.equal(imported.resources.gold, 9999);
assert.equal(store.has('crown-of-dawn-backup-v2'), true);
console.log('save ok: normalize, local save, backup, export/import');
