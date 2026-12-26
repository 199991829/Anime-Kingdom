import fs from 'node:fs';
import assert from 'node:assert/strict';
const required=['GDD.md','PROGRESS.md','index.html','package.json','src/main.js','src/styles.css','public/manifest.webmanifest','public/sw.js'];
for(const file of required){assert.ok(fs.existsSync(file),`missing ${file}`);assert.ok(fs.statSync(file).size>100,`empty ${file}`)}
const gdd=fs.readFileSync('GDD.md','utf8');
for(const phrase of ['Phaser 4.2.1','6 columns × 8 rows','12 collectible heroes','Gold, Food, Stone, and Aether Crystals','No advertisements'])assert.ok(gdd.includes(phrase),`GDD missing ${phrase}`);
const source=fs.readFileSync('src/main.js','utf8');
for(const phrase of ['class KingdomScene','class BattleScene','class HeroesScene','class DefenseScene','function saveState','function recruit','function expandTerritory'])assert.ok(source.includes(phrase),`source missing ${phrase}`);
console.log(`smoke ok: ${required.length} required files and canon markers verified`);
