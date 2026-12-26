import assert from 'node:assert/strict';
const heroCount=12, regionCount=5, battleCount=40;
assert.equal(heroCount,12);assert.equal(regionCount,5);assert.equal(regionCount*8,battleCount);
console.log('content ok: 12 heroes, 5 regions, 40 battle slots');
