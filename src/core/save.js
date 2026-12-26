const SAVE_KEY='crown-of-dawn-save-v2';
const BACKUP_KEY='crown-of-dawn-backup-v2';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(n))?Number(n):min));
const clone=o=>JSON.parse(JSON.stringify(o));
export function normalizeState(input,defaults){
  const s=clone(defaults); if(!input||typeof input!=='object') return s;
  s.schemaVersion=2; s.resources={}; for(const k of ['gold','food','stone','aether'])s.resources[k]=clamp(input.resources?.[k],0,9999);
  s.territory=clamp(input.territory,1,5); s.buildings={...s.buildings}; for(const id of Object.keys(s.buildings))s.buildings[id]={level:clamp(input.buildings?.[id]?.level,0,20)};
  s.troops={...s.troops}; for(const id of ['infantry','archer','mage'])s.troops[id]=clamp(input.troops?.[id],0,999);s.troops.level=clamp(input.troops?.level,1,20);
  s.heroes=s.heroes.map((h,i)=>({...h,...(input.heroes?.[i]||{}),level:clamp(input.heroes?.[i]?.level,1,30),xp:clamp(input.heroes?.[i]?.xp,0,99),ultimateCharge:clamp(input.heroes?.[i]?.ultimateCharge,0,100),unlocked:Boolean(input.heroes?.[i]?.unlocked??h.unlocked)}));
  s.regionProgress=Array.from({length:5},(_,i)=>clamp(input.regionProgress?.[i],0,8));s.currentView=['kingdom','world','heroes','defense'].includes(input.currentView)?input.currentView:'kingdom';s.lastTick=Number(input.lastTick)||Date.now();s.battle=input.battle&&typeof input.battle==='object'?input.battle:null;s.history=Array.isArray(input.history)?input.history.slice(-30):[];s.settings={...s.settings,...(input.settings||{})};return s;
}
export function loadState(defaults){try{const raw=localStorage.getItem(SAVE_KEY);return normalizeState(raw?JSON.parse(raw):null,defaults)}catch{return clone(defaults)}}
export function saveState(state){try{const payload={...state,lastTick:Date.now(),schemaVersion:2};localStorage.setItem(BACKUP_KEY,localStorage.getItem(SAVE_KEY)||JSON.stringify(payload));localStorage.setItem(SAVE_KEY,JSON.stringify(payload));return true}catch{return false}}
export function exportState(state){return JSON.stringify({...state,schemaVersion:2,exportedAt:new Date().toISOString()},null,2)}
export function importState(text,defaults){const parsed=JSON.parse(text);if(!parsed||typeof parsed!=='object'||!parsed.resources)throw new Error('invalid_save');return normalizeState(parsed,defaults)}
