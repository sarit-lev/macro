/* Macro — one-tap nutrition logger. Vanilla JS, IndexedDB, offline-first. */
'use strict';
const APP_VERSION = '1.2.0';
const DEFAULT_MODEL = 'gemini-3.8-flash';
/* Starting targets for a fresh install only — a stored value always wins. */
const DEFAULT_KCAL = 1400, DEFAULT_PROTEIN = 150;

/* ---------------- i18n ---------------- */
const T = {
  he: {
    ring_protein:'חלבון · גרם', ring_kcal:'קלוריות',
    search_ph:'חיפוש מנה…', add_food:'+ מנה',
    entries_title:'מה אכלת היום', entries_empty:'עוד לא נרשם כלום. אפשר ללחוץ על מנה כדי להוסיף.',
    food_new:'מנה חדשה', food_edit:'עריכת מנה',
    paste_hint:'להדביק כאן תשובה עם קלוריות וחלבון, למילוי אוטומטי',
    paste_ph:'למשל: 240 קלוריות, 32 גרם חלבון…', serving_ph:'1 גביע 170 גרם',
    lbl_name_he:'שם (עברית)', lbl_name_en:'Name (English)', lbl_kcal:'קלוריות', lbl_protein:'חלבון (גרם)',
    lbl_carbs:'פחמימות (גרם)', lbl_fat:'שומן (גרם)',
    lbl_serving:'מנה / כמות', lbl_category:'קטגוריה', fav_label:'מועדף (יופיע ראשון)',
    delete:'מחיקה', save:'שמירה', settings:'הגדרות',
    lbl_target_kcal:'יעד קלוריות', lbl_target_protein:'יעד חלבון (גרם)', lbl_lang:'שפת ממשק',
    export:'ייצוא גיבוי (JSON)', import:'ייבוא מגיבוי', close:'סגירה',
    sec_ai:'הערכות AI', lbl_api_key:'מפתח Gemini API',
    key_wrong:'זה מפתח של Anthropic. כאן צריך מפתח של Gemini',
    old_key:'מפתח Anthropic ישן שמור בטלפון, וכבר לא בשימוש', old_key_del:'למחוק',
    lbl_model:'מודל', key_saved:'המפתח נשמר', key_cleared:'המפתח נמחק',
    sec_backup:'גיבוי', share_export:'שיתוף גיבוי', drive_connect:'חיבור לגוגל דרייב',
    drive_disconnect:'ניתוק', drive_backup_now:'גיבוי עכשיו',
    drive_off:'הגיבוי לדרייב כבוי', drive_never:'עוד לא גובה',
    drive_ok:'גובה לדרייב {d}', drive_failed:'הגיבוי לדרייב נכשל',
    drive_reconnect:'צריך להתחבר לגוגל מחדש', drive_saved:'גובה לדרייב',
    backup_stale:'לא גיבית כבר {n} ימים',
    cat_protein:'חלבון', cat_dairy:'חלב', cat_carb:'פחמימה', cat_veg:'ירקות', cat_fruit:'פירות',
    cat_fat:'שומן', cat_snack:'חטיף', cat_drink:'משקה', cat_meal:'ארוחה',
    today:'היום', yesterday:'אתמול', tomorrow:'מחר',
    added:'נוסף', removed:'נמחק', undo:'ביטול', 
    left_kcal:'נשאר {n} קלוריות', over_kcal:'מעל היעד ב‑{n}',
    left_protein:'עוד {n} גרם חלבון', hit_protein:'יעד החלבון הושג ✓',
    saved:'נשמר', need_name:'צריך שם וערכים', confirm_del:'למחוק את המנה מהמאגר?',
    ver:'גרסה {v}', imported:'הגיבוי נטען', bad_file:'קובץ לא תקין',
    cancel:'ביטול', done:'סיום', edit:'עריכה', my_foods:'המנות שלי',
    prev_day:'היום הקודם', next_day:'היום הבא', add_food_aria:'הוספת מנה',
    dec:'הפחתה', inc:'הוספה', remove:'הסרה',
    clear:'ניקוי', close_search:'סגירת החיפוש', unsaved:'יש שינויים שלא נשמרו', discard:'לצאת בלי לשמור',
  },
  en: {
    ring_protein:'protein · g', ring_kcal:'calories',
    search_ph:'Search food…', add_food:'+ Food',
    entries_title:"Today's log", entries_empty:'Nothing logged yet. Tap a food to add.',
    food_new:'New food', food_edit:'Edit food',
    paste_hint:'Paste a reply with calories and protein to auto-fill',
    paste_ph:'e.g. 240 calories, 32 g protein…', serving_ph:'1 cup 170g',
    lbl_name_he:'Name (Hebrew)', lbl_name_en:'Name (English)', lbl_kcal:'Calories', lbl_protein:'Protein (g)',
    lbl_carbs:'Carbs (g)', lbl_fat:'Fat (g)',
    lbl_serving:'Serving', lbl_category:'Category', fav_label:'Favorite (shown first)',
    delete:'Delete', save:'Save', settings:'Settings',
    lbl_target_kcal:'Calorie target', lbl_target_protein:'Protein target (g)', lbl_lang:'Interface language',
    export:'Export backup (JSON)', import:'Import backup', close:'Close',
    sec_ai:'AI estimates', lbl_api_key:'Gemini API key',
    key_wrong:'That is an Anthropic key. This field takes a Gemini key',
    old_key:'An old Anthropic key is stored on this phone and no longer used', old_key_del:'Delete',
    lbl_model:'Model', key_saved:'Key saved', key_cleared:'Key cleared',
    sec_backup:'Backup', share_export:'Share backup', drive_connect:'Connect Google Drive',
    drive_disconnect:'Disconnect', drive_backup_now:'Back up now',
    drive_off:'Drive backup is off', drive_never:'Never backed up',
    drive_ok:'Backed up to Drive {d}', drive_failed:'Drive backup failed',
    drive_reconnect:'Reconnect to Google', drive_saved:'Backed up to Drive',
    backup_stale:"You haven't backed up in {n} days",
    cat_protein:'Protein', cat_dairy:'Dairy', cat_carb:'Carb', cat_veg:'Veg', cat_fruit:'Fruit',
    cat_fat:'Fat', cat_snack:'Snack', cat_drink:'Drink', cat_meal:'Meal',
    today:'Today', yesterday:'Yesterday', tomorrow:'Tomorrow',
    added:'Added', removed:'Removed', undo:'Undo', 
    left_kcal:'{n} kcal left', over_kcal:'{n} over target',
    left_protein:'{n} g protein to go', hit_protein:'Protein target hit ✓',
    saved:'Saved', need_name:'Name and values required', confirm_del:'Delete this food from the database?',
    ver:'Version {v}', imported:'Backup loaded', bad_file:'Invalid file',
    cancel:'Cancel', done:'Done', edit:'Edit', my_foods:'My foods',
    prev_day:'Previous day', next_day:'Next day', add_food_aria:'Add food',
    dec:'Decrease', inc:'Increase', remove:'Remove',
    clear:'Clear', close_search:'Close search', unsaved:'Unsaved changes', discard:'Discard',
  }
};
let LANG = 'he';
let editMode = false;   // tiles: tap logs; in edit mode, tap opens the editor
const t = (k, vars) => { let s = (T[LANG] && T[LANG][k]) || (T.he[k] || k); if (vars) for (const p in vars) s = s.split('{'+p+'}').join(vars[p]); return s; };

/* ---------------- IndexedDB ---------------- */
const DB_NAME = 'macro', DB_VER = 1;
let db;
function openDB(){
  return new Promise((res, rej)=>{
    const r = indexedDB.open(DB_NAME, DB_VER);
    r.onupgradeneeded = e => {
      const d = e.target.result;
      if(!d.objectStoreNames.contains('foods')) d.createObjectStore('foods',{keyPath:'id'});
      if(!d.objectStoreNames.contains('days'))  d.createObjectStore('days',{keyPath:'date'});
      if(!d.objectStoreNames.contains('meta'))  d.createObjectStore('meta',{keyPath:'key'});
    };
    r.onsuccess = ()=>res(r.result);
    r.onerror = ()=>rej(r.error);
  });
}
const tx = (store, mode='readonly') => db.transaction(store, mode).objectStore(store);
const idbGet = (store, key) => new Promise((res,rej)=>{const q=tx(store).get(key);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});
const idbAll = (store) => new Promise((res,rej)=>{const q=tx(store).getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>rej(q.error);});
const idbPut = (store, val) => new Promise((res,rej)=>{const q=tx(store,'readwrite').put(val);q.onsuccess=()=>res();q.onerror=()=>rej(q.error);});
const idbDel = (store, key) => new Promise((res,rej)=>{const q=tx(store,'readwrite').delete(key);q.onsuccess=()=>res();q.onerror=()=>rej(q.error);});
function idbBulkPut(store, arr){return new Promise((res,rej)=>{const s=db.transaction(store,'readwrite').objectStore(store);arr.forEach(v=>s.put(v));s.transaction.oncomplete=()=>res();s.transaction.onerror=()=>rej(s.transaction.error);});}

/* several records in one transaction: either all of them are saved or none.
   ops: [store, record] puts, [store, null, key] deletes */
function commit(ops){
  return new Promise((res,rej)=>{
    const x = db.transaction([...new Set(ops.map(o=>o[0]))], 'readwrite');
    for(const [store, val, key] of ops) val===null ? x.objectStore(store).delete(key) : x.objectStore(store).put(val);
    x.oncomplete = ()=>res(); x.onerror = x.onabort = ()=>rej(x.error);
  });
}

/* ---------------- state ---------------- */
let SETTINGS = { key:'settings', target_kcal:DEFAULT_KCAL, target_protein_g:DEFAULT_PROTEIN, lang:'he', version:APP_VERSION };
/* secrets live in their own meta record so exportBackup() can never serialise them */
/* anthropic_key and model belong to versions before 1.2, which used Anthropic. They stay as they were
   until deleted in Settings, and are never sent to Google */
let SECRETS = { key:'secrets', gemini_key:'', gemini_model:DEFAULT_MODEL, anthropic_key:'', google_client_id:'', drive_file_id:'', drive_last_backup:0 };
let FOODS = [];
let FMAP = {};
let curDate = todayStr();
let curDay = { date: curDate, entries: [] };
let toastTimer = null;

/* ---------------- helpers ---------------- */
function todayStr(d){ d = d || new Date(); const z = n => String(n).padStart(2,'0'); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`; }
function shiftDate(str, days){ const [y,m,dd]=str.split('-').map(Number); const d=new Date(y,m-1,dd); d.setDate(d.getDate()+days); return todayStr(d); }
function uid(){ return (crypto.randomUUID ? crypto.randomUUID() : 'e'+Date.now()+Math.round(Math.random()*1e6)); }
function foodName(f){ return LANG==='he' ? (f.name_he||f.name_en||'') : (f.name_en||f.name_he||''); }
function foodSub(f){ return LANG==='he' ? (f.name_en||'') : (f.name_he||''); }
function rnd(n){ return Math.round(n); }
const whole = n => rnd(n).toLocaleString('en-US');      // every number on screen is written one way: 1,300
function macrosOf(f){
  if(f.kind==='combo' && Array.isArray(f.components) && f.components.length){
    let k=0,p=0,c_=0,ft=0;
    for(const c of f.components){ const cf=FMAP[c.id]; if(cf){ const m=macrosOf(cf); k+=m.kcal*c.qty; p+=m.protein*c.qty; c_+=m.carbs*c.qty; ft+=m.fat*c.qty; } }
    return {kcal:k, protein:p, carbs:c_, fat:ft};
  }
  // carbs/fat are optional — foods predating them read as 0 and are never displayed as a total
  return {kcal:Number(f.kcal)||0, protein:Number(f.protein_g)||0, carbs:Number(f.carbs_g)||0, fat:Number(f.fat_g)||0};
}
/* known: from a label or the database. est: from an estimate or a list of ingredients, both guessed amounts */
function dayTotals(){
  const known={kcal:0,protein:0}, est={kcal:0,protein:0};
  for(const e of curDay.entries){ const to = entryMark(e) ? est : known; to.kcal+=e.kcal*e.qty; to.protein+=e.protein*e.qty; }
  return { kcal:known.kcal+est.kcal, protein:known.protein+est.protein, known, est };
}

/* ---------------- amounts ----------------
   What a food's numbers are for is written in its serving label ("100g", "1 גביע 150g", "1 כוס"),
   so the form, old records and new ones all read the same way. */
function measureOf(f){
  if(f.kind==='combo' || f.kind==='dish') return { unit:'unit', per:1 };
  // 1/2, ½, 1 1/2 and 1,5 are all written by hand
  const s = (f.serving_label||'').replace(/(\d+\s*)?([½¼¾])/g, (x,n,q)=>(+(n||0))+{'½':.5,'¼':.25,'¾':.75}[q])
    .replace(/(?:(\d+)\s+)?(\d+)\/(\d+)/g, (x,n,a,b)=>+b ? +(n||0)+a/b : x);
  let m = s.match(/(\d[\d.,]*)\s*(?:ml|מ״ל|מ"ל|מיליליטר)/i); if(m && parseNum(m[1])>0) return { unit:'ml', per:parseNum(m[1]) };
  m = s.match(/(\d[\d.,]*)\s*(?:g(?![a-z])|גרם|גר׳|גר')/i); if(m && parseNum(m[1])>0) return { unit:'g', per:parseNum(m[1]) };
  const lead = s.match(/^\s*(\d[\d.,]*)/);
  const per = (lead && parseNum(lead[1])) || 1;
  const unit = /כפית|כפיות|tsp/i.test(s) ? 'tsp' : /כף|כפות|tbsp/i.test(s) ? 'tbsp' : /כוס|cup/i.test(s) ? 'cup' : 'unit';
  return { unit, per };
}
const weighed = u => u==='g' || u==='ml';
/* 0.5 reads as half. Anything finer than a tenth is not something a person measured */
function num(n){ n = Math.round(n*100)/100; return n===0.5 ? '½' : n===0.25 ? '¼' : n===0.75 ? '¾' : n>=1000 ? n.toLocaleString('en-US') : String(weighedRound(n)); }
const weighedRound = n => n>=100 ? Math.round(n) : Math.round(n*10)/10;
function amountText(n, unit){
  if(unit==='unit') return num(n);
  return t((n<=1 ? 'one_' : 'many_')+unit, {n:num(n)});
}
/* old labels say "100g": show them in the interface's own words */
function servingText(s){
  if(LANG!=='he') return s||'';
  return (s||'').replace(/(\d)\s*g(?![a-z])/gi,'$1 גרם').replace(/(\d)\s*ml(?![a-z])/gi,'$1 מ״ל').replace(/\s*\/ cup/,'');
}
/* the amount one tap logs: the last one that was logged, or one serving the first time */
function tapQty(f){
  const m = measureOf(f);
  return weighed(m.unit) && f.last && f.last.amount>0 ? f.last.amount/m.per : 1;
}

/* ---------------- dishes ----------------
   A dish is a list of ingredients with amounts. dish: {items, mine, est, photo}
   items: {name, unit, amount, base, kcal, protein, …}: the numbers are for `base`, so a changed amount scales them.
   mine: a total typed by hand, which replaces the sum and stops being an estimate.
   Calories are shown to the nearest 10 and protein to the gram, and totals add up the rounded rows,
   so adding them by hand gives the same answer. */
const PARTS = [[0.25,'part_quarter'],[0.5,'part_half'],[0.75,'part_three'],[1,'part_all']];
const partText = p => { const x = PARTS.find(a=>a[0]===p); return x ? t(x[1]) : Math.round(p*100)+'%'; };
const tens = n => Math.round(n/10)*10;
function itemMacros(i){ const r = i.amount/i.base; return { kcal:tens(i.kcal*r), protein:rnd(i.protein*r), carbs:(i.carbs||0)*r, fat:(i.fat||0)*r }; }
function dishTotal(d){
  if(d.mine) return { kcal:d.mine.kcal, protein:d.mine.protein, carbs:0, fat:0 };
  return d.items.map(itemMacros).reduce((a,m)=>({ kcal:a.kcal+m.kcal, protein:a.protein+m.protein, carbs:a.carbs+m.carbs, fat:a.fat+m.fat }), {kcal:0,protein:0,carbs:0,fat:0});
}
function dishPart(d, part){
  const m = dishTotal(d);
  return { kcal: d.mine ? rnd(m.kcal*part) : tens(m.kcal*part), protein:rnd(m.protein*part), carbs:m.carbs*part, fat:m.fat*part };
}
const dishMark = d => d.mine ? '' : d.est;            // 'ai', 'list', or '' when the numbers are real
const entryMark = e => e.dish && !e.pending ? dishMark(e.dish) : '';
function setDishNumbers(e){ Object.assign(e, dishPart(e.dish, e.part), {qty:1}); }
function newDishFood(name_he, name_en, dish, part){
  const f = { id:slug(name_en), name_he, name_en:name_en||name_he, kind:'dish', components:[], serving_label:t('serving_dish'),
    category:'meal', favorite:false, use_count:1, last_used:Date.now(), last_part:part };
  if(FMAP[f.id]) f.id += '-'+Math.random().toString(36).slice(2,6);
  return setFoodDish(f, dish);
}
/* the food keeps its own copy, so correcting a saved dish never rewrites a day */
function setFoodDish(f, dish){
  const d = JSON.parse(JSON.stringify(dish)); delete d.photo;
  const m = dishTotal(d);
  return Object.assign(f, { dish:d, kcal:m.kcal, protein_g:m.protein });
}

/* ---------------- boot ---------------- */
(async function boot(){
  db = await openDB();
  const s = await idbGet('meta','settings'); if(s) SETTINGS = Object.assign(SETTINGS, s);
  SETTINGS.version = APP_VERSION;
  LANG = SETTINGS.lang || 'he';

  const sec = await idbGet('meta','secrets'); if(sec) SECRETS = Object.assign(SECRETS, sec);
  SECRETS.gemini_key = visibleOnly(SECRETS.gemini_key);
  if(!SECRETS.gemini_model) SECRETS.gemini_model = DEFAULT_MODEL;
  // a key from a pre-1.1 build could be sitting in settings; move it and scrub it
  if(SETTINGS.anthropic_key){
    if(!SECRETS.anthropic_key) SECRETS.anthropic_key = SETTINGS.anthropic_key;
    delete SETTINGS.anthropic_key;
    await saveSecrets(); await saveSettings();
  }

  try { FOODS = await idbAll('foods'); } catch(e){ FOODS = []; }
  if(!FOODS.length){
    try{
      const seed = await (await fetch('data/seed-foods.json',{cache:'no-store'})).json();
      seed.forEach(f=>{ f.use_count=0; f.last_used=0; });
      FOODS = seed;                 // populate UI immediately
      idbBulkPut('foods', seed).catch(err=>console.warn('seed persist failed', err)); // persist in background, non-blocking
    }catch(err){ console.warn('seed load failed', err); }
  }
  rebuildFmap();
  DRAFTS = (await idbGet('meta','drafts')) || DRAFTS;

  curDate = todayStr();
  await loadDay(curDate);

  applyLang(LANG);
  wire();
  wireFlow();
  await startEstimates();
  render();
  addBasics();
  renderBackupStatus();
  registerSW();
  if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});
  maybeAutoBackup();   // deliberately not awaited: backup must never delay first paint
})();

function rebuildFmap(){ FMAP = {}; for(const f of FOODS) FMAP[f.id]=f; }
/* basic ingredients for a restaurant dish, added once. They show up in search, and join the tiles once used */
async function addBasics(){
  if(SETTINGS.basics) return;
  try{
    const list = (await (await fetch('data/basics.json')).json()).filter(f=>!FMAP[f.id]).map(f=>Object.assign(f,{basic:true,use_count:0,last_used:0}));
    SETTINGS.basics = 1;
    await commit([...list.map(f=>['foods',f]), ['meta',SETTINGS]]);
    FOODS = FOODS.concat(list); rebuildFmap();
  }catch(err){ SETTINGS.basics = 0; console.warn('basics not added', err); }
}

/* Every change to a day goes through one line, so two changes never overwrite each other, and the day,
   the foods and the draft are saved together. fn edits a copy, and may return more records to save with it,
   or false to change nothing. The screen's own day is replaced only after the save succeeded. */
let dayLine = Promise.resolve();
function inLine(fn){ const r = dayLine.then(fn); dayLine = r.catch(()=>{}); return r; }
function loadDay(date){ return inLine(async ()=>{ const d = await idbGet('days', date); curDay = d || { date, entries: [] }; }); }
function changeDay(date, fn){
  return inLine(async ()=>{
    const day = JSON.parse(JSON.stringify((curDay.date===date ? curDay : await idbGet('days', date)) || { date, entries:[] }));
    const more = await fn(day);
    if(more===false) return false;
    const ops = Array.isArray(more) ? more : [];
    await commit([['days', day], ...ops]);
    if(curDay.date===date) curDay = day;
    watchDay(day);
    for(const [store, val, key] of ops){
      if(store==='foods'){ FOODS = FOODS.filter(f=>f.id!==(val ? val.id : key)); if(val) FOODS.push(val); rebuildFmap(); }
    }
    return true;
  });
}
/* a saved dish is edited as its list of ingredients, everything else in the full form */
const editFood = f => f.kind==='dish' ? openDishFood(f.id) : openFood(f);
async function saveFood(f){ await idbPut('foods', f); rebuildFmap(); }
/* a key copied from a message can bring hidden marks along, and a header with one is never sent */
const visibleOnly = s => String(s||'').replace(/[^\x21-\x7e]/g,'');
async function saveSettings(){ SETTINGS.lang = LANG; await idbPut('meta', SETTINGS); }
async function saveSecrets(){ await idbPut('meta', SECRETS); }

/* ---------------- rendering ---------------- */
function applyLang(lang){
  LANG = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang==='he') ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(T[lang][k]!=null) el.textContent=T[lang][k]; });
  document.querySelectorAll('[data-ph]').forEach(el=>{ const k=el.getAttribute('data-ph'); if(T[lang][k]!=null) el.placeholder=T[lang][k]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{ const k=el.getAttribute('data-i18n-aria'); if(T[lang][k]!=null) el.setAttribute('aria-label', T[lang][k]); });
  const edit = document.getElementById('btnEdit'); if(edit) edit.textContent = t(editMode?'done':'edit');
}

function render(){ renderDay(); renderTiles(); }
/* logging, quantity and undo leave the tiles where they are: a tile never jumps away from a finger.
   The order by use refreshes on the next full render (launch, search, save). */
function renderDay(){ renderDate(); renderNotices(); renderRings(); renderRemaining(); renderEntries(); }
/* the day's list sits above the tiles, so a logged row would push every tile down under the finger.
   Measure the tiles before and after and scroll by the difference. */
function renderDayKeepTiles(){
  const tiles = document.getElementById('tiles');
  const before = tiles.getBoundingClientRect().top;
  renderDay();
  const shift = tiles.getBoundingClientRect().top - before;
  if(shift) window.scrollBy(0, shift);
}

function renderDate(){
  const el = document.getElementById('dateLabel');
  const today = todayStr();
  if(curDate===today) el.textContent = t('today');
  else if(curDate===shiftDate(today,-1)) el.textContent = t('yesterday');
  else if(curDate===shiftDate(today,1)) el.textContent = t('tomorrow');
  else { const [y,m,d]=curDate.split('-'); el.textContent = `${d}/${m}`; }
  document.getElementById('navTitle').textContent = el.textContent;
  document.getElementById('dayNext').disabled = (curDate>=today);
}

const RING_C = 2*Math.PI*52;
/* a known number is a solid arc, an estimate is a dashed one that starts where it ends */
function setRing(el, known, est, target){
  const share = n => target>0 ? Math.max(0, Math.min(1, n/target)) : 0;
  const from = share(known), to = share(known+est);
  const fill = el.querySelector('.ring__fill');
  fill.style.strokeDasharray = RING_C;
  fill.style.strokeDashoffset = RING_C*(1-from);
  fill.style.visibility = from ? '' : 'hidden';
  fill.classList.toggle('ring__fill--now', to>from);
  const at = p => { const a = 2*Math.PI*p; return `${(60+52*Math.cos(a)).toFixed(2)} ${(60+52*Math.sin(a)).toFixed(2)}`; };
  const mid = (from+to)/2;                    // two halves, because one arc can't draw a full circle
  el.querySelector('.ring__est').setAttribute('d', to>from ? `M${at(from)}A52 52 0 0 1 ${at(mid)}A52 52 0 0 1 ${at(to)}` : '');
  return target>0 ? (known+est)/target : 0;
}
function renderRings(){
  const {kcal,protein,known,est} = dayTotals();
  document.getElementById('proteinVal').textContent = whole(protein);
  document.getElementById('kcalVal').textContent = whole(kcal);
  document.getElementById('proteinTarget').textContent = '/ '+whole(SETTINGS.target_protein_g);
  document.getElementById('kcalTarget').textContent = '/ '+whole(SETTINGS.target_kcal);
  const pEl = document.getElementById('ringProtein'), kEl = document.getElementById('ringKcal');
  pEl.classList.toggle('is-hit', setRing(pEl, known.protein, est.protein, SETTINGS.target_protein_g)>=1);
  kEl.classList.toggle('is-over', setRing(kEl, known.kcal, est.kcal, SETTINGS.target_kcal)>1);
}
/* a number and its unit never split or swap places */
const bdi = s => `<bdi>${esc(s)}</bdi>`;
const about = s => t('about')+' '+s;
const pText = n => bdi(t('p_g',{n:whole(n)}));
const kText = n => bdi(t('k_cal',{n:whole(n)}));
function renderRemaining(){
  const {kcal,protein,est} = dayTotals();
  const el = document.getElementById('remaining');
  const pLeft = SETTINGS.target_protein_g - protein;
  const kLeft = SETTINGS.target_kcal - kcal;
  const pPart = pLeft>0 ? t('left_protein',{n:whole(pLeft)}) : t('hit_protein');
  const kPart = kLeft>=0 ? t('left_kcal',{n:whole(kLeft)}) : t('over_kcal',{n:whole(-kLeft)});
  el.innerHTML = `<b>${bdi(pPart)}</b> · ${bdi(kPart)}`;
  // how much of the sum is a guess, and what is missing from it
  const lines = [];
  if(est.kcal || est.protein) lines.push(t('est_line',{p:pBig(est.protein), k:kBig(est.kcal)}));
  const failed = curDay.entries.filter(e=>e.pending && e.pending.failed).length;
  const waits = curDay.entries.filter(e=>e.pending).length - failed;
  if(waits) lines.push(waits===1 ? t('wait_line_one') : t('wait_line',{n:waits}));
  if(failed) lines.push(failed===1 ? t('fail_line_one') : t('fail_line',{n:failed}));
  document.getElementById('estline').innerHTML = lines.join('<br>');
}
const pBig = n => bdi(t('big_g',{n:whole(n)}));
const kBig = n => bdi(t('big_k',{n:whole(n)}));

/* a favorite gets a star, a combo gets a stack; shape carries the meaning, not color */
const MARK_FAV = `<svg class="tile__mark tile__mark--fav" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>`;
const MARK_COMBO = `<svg class="tile__mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/></svg>`;
function sortFoods(a,b){
  if(!!b.favorite - !!a.favorite) return (!!b.favorite - !!a.favorite);
  if((b.use_count||0)!==(a.use_count||0)) return (b.use_count||0)-(a.use_count||0);
  return (b.last_used||0)-(a.last_used||0);
}
function findFoods(q){
  q = norm(q);
  let list = FOODS.slice();
  if(q) list = list.filter(f => norm(f.name_he).includes(q) || norm(f.name_en).includes(q));
  // best match first: a name that starts with the query beats one that only contains it
  const starts = f => q && (norm(f.name_he).startsWith(q) || norm(f.name_en).startsWith(q)) ? 0 : 1;
  return list.sort((a,b) => (starts(a)-starts(b)) || sortFoods(a,b));
}
/* a phone keyboard types ' where a name was saved with ׳ */
const norm = s => (s||'').trim().toLowerCase().replace(/[׳’`]/g,"'").replace(/[״”“]/g,'"');
function renderTiles(){
  const raw = document.getElementById('search').value.trim();
  let list = findFoods(raw);
  if(!raw) list = list.filter(f=>!f.basic || f.use_count);
  const wrap = document.getElementById('tiles');
  // the same name can be another kitchen's dish
  document.getElementById('otherDish').hidden = !(raw && list.some(f=>f.kind==='dish'));
  if(!list.length){
    // an empty result leads straight to the two ways in, with the name already typed
    wrap.innerHTML = `<div class="tiles__none">${raw ? `<p class="ask-line">${t('not_in_db',{q:bdi(raw)})}<b>${t('what_have')}</b></p><div class="list">${waysHTML()}</div>` : ''}</div>`;
    return;
  }
  wrap.innerHTML = list.map(f=>{
    if(f.kind==='dish') return dishTileHTML(f);
    const m = macrosOf(f), q = tapQty(f), me = measureOf(f);
    const serving = q===1 ? servingText(f.serving_label) : amountText(q*me.per, me.unit);
    return `<button class="tile" data-id="${esc(f.id)}">
      ${f.favorite ? MARK_FAV : (f.kind==='combo' ? MARK_COMBO : '')}
      <div class="tile__name">${esc(foodName(f))}</div>
      <div class="tile__macros"><span class="tile__p">${pText(m.protein*q)}</span><span class="tile__k">${kText(m.kcal*q)}</span></div>
      ${serving?`<div class="tile__sub">${bdi(serving)}</div>`:''}
    </button>`;
  }).join('');
}
/* a saved dish logs the part that was eaten last time, and the part is a button of its own */
function dishNote(f){
  const m = dishPart(f.dish, f.last_part||1), mark = dishMark(f.dish);
  return (mark ? t('mark_'+mark)+' · '+t('about')+' ' : '') + `${pText(m.protein)} · ${kText(m.kcal)}`;
}
function dishTileHTML(f){
  const part = partText(f.last_part||1);
  return `<div class="tile tile--dish" data-id="${esc(f.id)}">
      <button class="tile__go" aria-label="${esc(t('log_dish_aria',{x:foodName(f),p:part}))}">
        <span class="tile__name">${esc(foodName(f))}</span><span class="tile__note">${dishNote(f)}</span>
      </button>
      <button class="qty" data-part aria-label="${esc(t('change_part_aria',{x:foodName(f),p:part}))}">${part}</button>
    </div>`;
}
const timeText = at => at ? new Date(at).toLocaleTimeString(LANG==='he'?'he-IL':'en-GB',{hour:'2-digit',minute:'2-digit'}) : '';
/* rows saved before amounts existed are read in grams only while their food still has the same numbers */
function entryMeasure(e){
  if(e.unit) return { unit:e.unit, per:e.per };
  const f = FMAP[e.food_id]; if(!f || f.kind==='combo' || f.kind==='dish') return null;
  const m = measureOf(f);
  return weighed(m.unit) && Number(f.kcal)===e.kcal && Number(f.protein_g)===e.protein ? m : null;
}
function pendingText(p){
  if(p.failed) return t('row_failed');
  if(RUNS[p.id]) return t('row_running');
  if(!navigator.onLine || p.why==='offline') return t('row_offline');
  if(p.why==='busy' && p.rate>1) return t('row_rate');
  return t(p.why==='quota' ? 'row_quota' : p.why==='busy' ? 'row_busy' : 'row_running');
}
function entryHTML(e, i){
  const name = foodName(e), time = timeText(e.at) ? bdi(timeText(e.at)) : '';
  let meta, control;
  const chip = (act, text) => `<button class="qty" data-act="${act}" aria-label="${esc(t('change_aria',{x:name,p:text}))}">${bdi(text)}</button>`;
  if(e.pending){
    meta = `${pendingText(e.pending)}<br>${time}`;
    control = e.pending.failed ? chip('open', t('fill_in')) : chip('part', partText(e.part));
  } else if(e.dish){
    const mark = entryMark(e);
    meta = `${mark?t('about')+' ':''}${pText(e.protein)} · ${kText(e.kcal)}<br>${[mark&&t('mark_'+mark), time].filter(Boolean).join(' · ')}`;
    control = chip('part', partText(e.part));
  } else {
    meta = `${pText(e.protein*e.qty)} · ${kText(e.kcal*e.qty)}<br>${time}`;
    const m = entryMeasure(e);
    control = m ? chip('amount', amountText(e.qty*m.per, m.unit)) : `<div class="entry__qty">
        <button class="qbtn" data-act="dec" aria-label="${t('dec')}">−</button>
        <button class="entry__q" data-act="amount" aria-label="${esc(t('change_aria',{x:name,p:num(e.qty)}))}">${num(e.qty)}</button>
        <button class="qbtn" data-act="inc" aria-label="${t('inc')}">+</button>
      </div>`;
  }
  const inner = `<span class="entry__name">${esc(name)}</span><span class="entry__meta">${meta}</span>`;
  return `<div class="entry" data-i="${i}" data-eid="${esc(e.eid)}">
      ${e.dish||e.pending ? `<button class="entry__main" data-act="open">${inner}</button>` : `<div class="entry__main">${inner}</div>`}
      ${control}
      <button class="entry__x" data-act="del" aria-label="${esc(t('remove_x',{x:name}))}">✕</button>
    </div>`;
}
function renderEntries(){
  const wrap = document.getElementById('entries');
  document.getElementById('entriesEmpty').hidden = !!curDay.entries.length;
  document.getElementById('entriesCount').textContent = curDay.entries.length || '';
  wrap.innerHTML = curDay.entries.map(entryHTML).join('');
}
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------------- actions ---------------- */
const notSaved = err => { console.warn('not saved', err); showToast(t('not_saved')); };
/* one tap on a food. A weighed food is logged in its last amount, a saved dish in its last part */
async function logFood(id){
  const f = FMAP[id]; if(!f) return;
  const m = macrosOf(f), me = measureOf(f);
  const entry = { eid:uid(), food_id:id, name_he:f.name_he, name_en:f.name_en,
    kcal:m.kcal, protein:m.protein, carbs:m.carbs, fat:m.fat, qty:tapQty(f), at:new Date().toISOString() };
  if(f.kind==='dish'){ entry.dish = JSON.parse(JSON.stringify(f.dish)); entry.part = f.last_part||1; setDishNumbers(entry); }
  else if(weighed(me.unit)){ entry.unit = me.unit; entry.per = me.per; }
  const used = Object.assign({}, f, { use_count:(f.use_count||0)+1, last_used:Date.now() });
  const date = curDate;
  try{ await addEntry(date, entry, [['foods', used]]); }catch(err){ notSaved(err); return; }
  renderDayKeepTiles();
  const msg = [t('added')+' · '+foodName(f), entry.dish ? partText(entry.part) : entry.unit ? amountText(entry.qty*entry.per, entry.unit) : ''];
  offerUndo(msg, ()=>dropEntry(date, entry.eid), ()=>addEntry(date, entry).then(()=>relearn(id)),
    entry.unit ? { label:t('amount'), fn:()=>openAmount(date, entry.eid) } : null);
  buzz();
}
const addEntry = (date, entry, ops) => changeDay(date, day=>{ day.entries.push(entry); return ops||[]; });
async function dropEntry(date, eid){
  let gone;
  await changeDay(date, day=>{ gone = day.entries.find(e=>e.eid===eid); day.entries = day.entries.filter(e=>e.eid!==eid); });
  if(gone) await relearn(gone.food_id);
}
/* a removed row teaches nothing: the amount for next time comes from the newest row that is left of this food,
   and with none left the food is back to how it was before it was ever logged */
function relearn(id){
  return inLine(async ()=>{
    if(!FMAP[id]) return;
    const rows = (await idbAll('days')).flatMap(d=>d.entries).filter(e=>e.food_id===id && !e.pending);
    const e = rows.reduce((a,b)=> !a || (b.at||'')>=(a.at||'') ? b : a, null), f = Object.assign({}, FMAP[id]);
    if(f.kind==='dish'){ if(e && e.part) f.last_part = e.part; else delete f.last_part; }
    else {
      const m = e && entryMeasure(e), n = m && weighed(m.unit) ? e.qty*m.per : 0;
      if(!n) delete f.last; else if(!f.last || f.last.amount!==n) f.last = { amount:n, how:'amount', part:null };
    }
    await saveFood(f);
    FOODS = FOODS.map(x=>x.id===id ? f : x); rebuildFmap();
  }).catch(err=>console.warn('last amount not updated', err));
}

async function changeQty(eid, delta){
  await changeDay(curDay.date, day=>{
    const e = day.entries.find(x=>x.eid===eid); if(!e) return false;
    e.qty += delta;
    if(e.qty<=0) day.entries = day.entries.filter(x=>x!==e);
  }).catch(notSaved);
  renderDay();
}
async function removeEntry(eid){
  const date = curDay.date, index = curDay.entries.findIndex(e=>e.eid===eid), entry = curDay.entries[index];
  if(!entry) return;
  if(entry.pending) stopRun(entry.pending.id);          // a late answer has nowhere to land
  try{ await dropEntry(date, eid); }catch(err){ notSaved(err); return; }
  renderDay(); renderTiles();
  const back = () => changeDay(date, day=>{ day.entries.splice(Math.min(index, day.entries.length), 0, entry); }).then(()=>relearn(entry.food_id));
  offerUndo(t('removed')+' · '+foodName(entry), async ()=>{ await back(); queueTick(); }, ()=>dropEntry(date, eid));
}
/* undo knows its own day, so it works after moving to another one. It can be taken back once */
function offerUndo(msg, undo, redo, extra){
  showToast(msg, t('undo'), async ()=>{
    hideToast();
    try{ await undo(); }catch(err){ notSaved(err); return; }
    renderDayKeepTiles(); renderTiles();
    showToast(t('undone'), t('redo'), async ()=>{
      hideToast();
      try{ await redo(); }catch(err){ notSaved(err); return; }
      renderDayKeepTiles(); renderTiles();
    });
  }, extra);
}

/* ---------------- toast ---------------- */
/* msg can be [name, amount]: a long name is cut short, the amount never is */
function showToast(msg, actionLabel, onAction, extra){
  const el = document.getElementById('toast'), [head, tail] = [].concat(msg);
  el.innerHTML = (tail ? `<span class="toast__two"><span>${esc(head)}</span><span>· ${bdi(tail)}</span></span>` : `<span>${esc(head)}</span>`) + (extra?`<button class="toast__undo" data-extra>${esc(extra.label)}</button>`:'')
    + (actionLabel?`<button class="toast__undo" data-main>${esc(actionLabel)}</button>`:'');
  if(actionLabel && onAction) el.querySelector('[data-main]').onclick = onAction;
  if(extra) el.querySelector('[data-extra]').onclick = ()=>{ hideToast(); extra.fn(); };
  el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, actionLabel ? 5000 : 3200);
}
function hideToast(){ document.getElementById('toast').classList.remove('show'); }
/* haptic tick: Android through vibrate(); iOS Safari 18+ ticks when a switch toggles, so flip a hidden one */
let hapticLabel = null;
function buzz(){
  try{
    if(navigator.vibrate){ navigator.vibrate(8); return; }
    if(!hapticLabel){
      hapticLabel = document.createElement('label'); hapticLabel.setAttribute('aria-hidden','true'); hapticLabel.style.display='none';
      const sw = document.createElement('input'); sw.type='checkbox'; sw.setAttribute('switch',''); sw.tabIndex=-1;
      hapticLabel.appendChild(sw); document.body.appendChild(hapticLabel);
    }
    hapticLabel.click();
  }catch(e){}
}

/* ---------------- food sheet ---------------- */
let editingId = null;
function openFood(food){
  editingId = food ? food.id : null;
  document.getElementById('foodSheetTitle').textContent = t(food?'food_edit':'food_new');
  document.getElementById('fName').value = food?food.name_he||'':'';
  document.getElementById('fNameEn').value = food?food.name_en||'':'';
  // a combo shows its computed totals; an atomic food shows its own stored value.
  // blank stays blank — an unset carbs_g means "unknown", which is not the same as 0.
  const fieldVal = (key, macroKey) => {
    if(!food) return '';
    if(food.kind==='combo') return rnd(macrosOf(food)[macroKey]);
    return food[key]==null || food[key]==='' ? '' : food[key];
  };
  document.getElementById('fKcal').value = fieldVal('kcal','kcal');
  document.getElementById('fProtein').value = fieldVal('protein_g','protein');
  document.getElementById('fCarbs').value = fieldVal('carbs_g','carbs');
  document.getElementById('fFat').value = fieldVal('fat_g','fat');
  document.getElementById('fServing').value = food?food.serving_label||'':'';
  document.getElementById('fCategory').value = food?food.category||'protein':'protein';
  document.getElementById('fFav').checked = food?!!food.favorite:false;
  document.getElementById('pasteBox').value='';
  document.getElementById('btnDeleteFood').hidden = !food;
  // combos are edited as their computed totals; disabling per-component edit keeps MVP simple
  foodSnapshot = foodFormState();
  openSheet('sheetFood');
}
async function saveFoodFromSheet(){
  const name_he = document.getElementById('fName').value.trim();
  const name_en = document.getElementById('fNameEn').value.trim();
  const kcal = parseFloat(document.getElementById('fKcal').value);
  const protein = parseFloat(document.getElementById('fProtein').value);
  if((!name_he && !name_en) || isNaN(kcal) || isNaN(protein)){ showToast(t('need_name')); return; }
  let f = editingId ? Object.assign({}, FMAP[editingId]) : { id:slug(name_en||name_he), kind:'atomic', components:[], use_count:0, last_used:0 };
  if(!editingId && FMAP[f.id]) f.id = f.id+'-'+Math.random().toString(36).slice(2,6);
  f.name_he=name_he||name_en; f.name_en=name_en||name_he;
  // if editing a combo, convert stored totals to atomic so edits stick
  if(f.kind==='combo'){ f.kind='atomic'; f.components=[]; }
  f.kcal=kcal; f.protein_g=protein;
  // optional: a blank field clears the value rather than storing a fake 0
  for(const [el,key] of [['fCarbs','carbs_g'],['fFat','fat_g']]){
    const raw = document.getElementById(el).value.trim();
    const n = parseFloat(raw);
    if(raw==='' || isNaN(n)) delete f[key]; else f[key]=n;
  }
  f.serving_label=document.getElementById('fServing').value.trim();
  f.category=document.getElementById('fCategory').value;
  f.favorite=document.getElementById('fFav').checked;
  await saveFood(f);
  FOODS = await idbAll('foods'); rebuildFmap();
  closeSheets(); render(); showToast(t('saved'));
}
async function deleteFood(){
  if(!editingId) return;
  if(!confirm(t('confirm_del'))) return;
  await idbDel('foods', editingId);
  FOODS = FOODS.filter(f=>f.id!==editingId); rebuildFmap();
  closeSheets(); render();
}
function slug(s){ return (s||'food').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40) || 'food-'+Math.random().toString(36).slice(2,6); }

/* paste-parse: pull kcal + protein out of a chat reply (he/en) */
function parsePaste(text){
  const num = '(\\d+(?:[.,]\\d+)?)';
  const kcal = text.match(new RegExp(num+'\\s*(?:kcal|cal(?:ories?)?|קלוריות|קלוריה)','i'))
            || text.match(new RegExp('(?:kcal|cal(?:ories?)?|קלוריות)\\D{0,8}'+num,'i'));
  const prot = text.match(new RegExp(num+'\\s*(?:g(?:rams?)?\\s*)?(?:protein|prot\\.?|חלבון)','i'))
            || text.match(new RegExp('(?:protein|חלבון)\\D{0,10}'+num,'i'));
  const f = m => m ? parseFloat(m[1].replace(',','.')) : null;
  return { kcal:f(kcal), protein:f(prot) };
}

/* ---------------- photo ---------------- */
/* A phone photo is 4000px+. Downscaling here cuts the upload and the image-token bill, and drawing it
   again leaves out what the camera wrote into the file, such as where it was taken. */
async function fileToResizedJpeg(file, maxEdge = 1568, quality = 0.82){
  // imageOrientation honours the EXIF rotation phones write instead of rotating pixels
  const bmp = await createImageBitmap(file, { imageOrientation:'from-image' })
    .catch(() => createImageBitmap(file));
  const scale = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').drawImage(bmp, 0, 0, w, h);
  if(bmp.close) bmp.close();
  const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', quality));
  const bytes = new Uint8Array(await blob.arrayBuffer());
  // chunked, because String.fromCharCode(...wholeArray) overflows the stack on a big image
  let bin = '';
  for(let i=0; i<bytes.length; i+=0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i+0x8000));
  return 'data:image/jpeg;base64,'+btoa(bin);
}

/* ---------------- motion: Apple's spring (duration + bounce, WWDC23) ----------------
   stiffness = (2π/duration)², damping = 4π(1−bounce)/duration, mass 1.
   Springs start from the current value and velocity, so every move can be interrupted. */
const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)');
function spring({from, to, velocity=0, duration=0.42, bounce=0, onUpdate, onDone}){
  const k = (2*Math.PI/duration)**2, c = 4*Math.PI*(1-bounce)/duration;
  let x = from, v = velocity, last = performance.now(), raf = 0;
  const step = now => {
    const dt = Math.min(0.064, (now-last)/1000); last = now;
    const n = Math.max(1, Math.ceil(dt/0.004)), h = dt/n;
    for(let i=0;i<n;i++){ v += (-k*(x-to) - c*v)*h; x += v*h; }
    if(Math.abs(v)<1 && Math.abs(x-to)<0.5){ onUpdate(to); raf=0; onDone && onDone(); return; }
    onUpdate(x); raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  return { stop(){ if(raf) cancelAnimationFrame(raf); raf=0; } };
}
/* where a flick is heading (WWDC18 projection, scroll-view deceleration) */
const project = (v, rate=0.998) => (v/1000)*rate/(1-rate);
/* resistance past an edge instead of a hard stop */
const rubberband = (over, dim, c=0.55) => (over*dim*c)/(dim + c*Math.abs(over));

/* ---------------- sheets ---------------- */
const SHEET = { el:null, y:0, h:0, anim:null, back:null };
/* while a sheet is open, the page behind it can't be reached by keyboard or screen reader */
function setBehind(on){ for(const id of ['nav','app','dock']) document.getElementById(id).inert = on; }
function sheetSetY(y){
  SHEET.y = y;
  SHEET.el.style.transform = `translateY(${y}px)`;
  document.getElementById('scrim').style.opacity = Math.max(0, Math.min(1, 1 - y/SHEET.h));
}
function sheetAnimate(to, velocity=0, bounce=0, onDone){
  if(SHEET.anim) SHEET.anim.stop();
  SHEET.anim = spring({ from:SHEET.y, to, velocity, duration:0.42, bounce, onUpdate:sheetSetY, onDone });
}
function openSheet(id){
  const el = document.getElementById(id);
  const reopening = SHEET.el === el;          // grabbed again while closing: continue from where it is
  if(SHEET.el && !reopening){ if(SHEET.el.id==='sheetFlow') leaveFlow(); hideSheetNow(); }
  document.getElementById('scrim').hidden = false;
  el.hidden = false;
  if(!SHEET.back) SHEET.back = document.activeElement;
  setBehind(true);
  SHEET.el = el; SHEET.h = el.getBoundingClientRect().height || innerHeight;
  if(REDUCED_MOTION.matches){ sheetSetY(0); return; }
  if(!reopening) sheetSetY(SHEET.h);
  sheetAnimate(0);
}
function hideSheetNow(){
  if(SHEET.anim) SHEET.anim.stop();
  if(SHEET.el){ SHEET.el.hidden = true; SHEET.el.style.transform = ''; }
  const s = document.getElementById('scrim'); s.hidden = true; s.style.opacity = '';
  SHEET.el = null; SHEET.y = 0;
  setBehind(false);
  const back = SHEET.back; SHEET.back = null;
  if(back && back.isConnected && back.id!=='search') back.focus({preventScroll:true});
}
function closeSheets(velocity){
  if(typeof velocity !== 'number') velocity = 0;   // also wired straight to click handlers
  if(!SHEET.el) return;
  if(SHEET.el.id==='sheetFlow') leaveFlow();       // what was filled stays as a draft
  if(REDUCED_MOTION.matches){ hideSheetNow(); return; }
  sheetAnimate(SHEET.h, velocity, 0, hideSheetNow);
}
/* unsaved edits in the food sheet are never dropped by a stray tap or swipe */
let foodSnapshot = '';
const FOOD_FIELDS = ['fName','fNameEn','fKcal','fProtein','fCarbs','fFat','fServing','fCategory','fFav','pasteBox'];
function foodFormState(){ return FOOD_FIELDS.map(id=>{ const el=document.getElementById(id); return el.type==='checkbox'?el.checked:el.value; }).join('\u0001'); }
function sheetIsDirty(){ return SHEET.el && SHEET.el.id==='sheetFood' && foodFormState()!==foodSnapshot; }
function warnUnsaved(){ showToast(t('unsaved'), t('discard'), ()=>{ hideToast(); closeSheets(); }); }
function closeUnlessDirty(){
  if(!sheetIsDirty()){ closeSheets(); return; }
  warnUnsaved();
  if(!REDUCED_MOTION.matches){ sheetSetY(28); sheetAnimate(0, 0, 0.3); }   // a small nudge: it stays
}
function wireSheetDrag(el){
  const handles = el.querySelectorAll('.sheet__grab, .sheet__bar');
  handles.forEach(hd => hd.addEventListener('pointerdown', e=>{
    if(e.target.closest('button') || SHEET.el!==el) return;
    if(SHEET.anim) SHEET.anim.stop();
    hd.setPointerCapture(e.pointerId);
    const startY = e.clientY, y0 = SHEET.y, dirty = sheetIsDirty();
    const hist = [{y:e.clientY, t:performance.now()}];
    const move = ev=>{
      let y = y0 + (ev.clientY - startY);
      if(y < 0) y = -rubberband(-y, SHEET.h);               // can't pull past fully open
      else if(dirty) y = rubberband(y, SHEET.h);            // resists, will not dismiss unsaved work
      sheetSetY(y);
      hist.push({y:ev.clientY, t:performance.now()}); if(hist.length>5) hist.shift();
    };
    const up = ()=>{
      hd.removeEventListener('pointermove', move); hd.removeEventListener('pointerup', up); hd.removeEventListener('pointercancel', up);
      const a = hist[0], b = hist[hist.length-1];
      const v = b.t>a.t ? (b.y-a.y)/((b.t-a.t)/1000) : 0;   // px/s
      if(!dirty && SHEET.y + project(v) > SHEET.h*0.5) closeSheets(v);
      else { if(dirty && SHEET.y > 40) warnUnsaved(); sheetAnimate(0, v, Math.abs(v)>300 ? 0.15 : 0); }
    };
    hd.addEventListener('pointermove', move); hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
  }));
}
function openSettings(){
  document.getElementById('sKcal').value = SETTINGS.target_kcal;
  document.getElementById('sProtein').value = SETTINGS.target_protein_g;
  document.getElementById('sLang').value = LANG;
  document.getElementById('sApiKey').value = SECRETS.gemini_key || '';
  document.getElementById('sModel').value = SECRETS.gemini_model || DEFAULT_MODEL;
  document.getElementById('keyHint').innerHTML = `<p>${t('key_1')}</p><p>${t('key_2')}</p><p>${t('key_3',{a:out('https://aistudio.google.com/api-keys', t('key_page'))})}</p>`;
  document.getElementById('oldKeyRow').hidden = !SECRETS.anthropic_key;
  document.getElementById('sGoogleId').value = SECRETS.google_client_id || '';
  renderBackupStatus();
  document.getElementById('verHint').textContent = t('ver',{v:APP_VERSION});
  openSheet('sheetSettings');
}

/* ---------------- export / import ---------------- */
/* The single place a backup payload is built. Secrets live in their own meta record and
   are never read here, so no key can reach a file, a share sheet, or Google Drive. */
async function buildBackup(){
  const days = await idbAll('days');
  const settings = Object.assign({}, SETTINGS);
  delete settings.anthropic_key;              // belt and braces against a pre-1.1 record
  return { app:'macro', version:APP_VERSION, exported:new Date().toISOString(), settings, foods:FOODS, days };
}
function backupBlob(data){ return new Blob([JSON.stringify(data,null,2)], {type:'application/json'}); }
function backupName(){ return `macro-backup-${todayStr()}.json`; }

async function exportBackup(){
  const blob = backupBlob(await buildBackup());
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = backupName();
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(a.href);
  await markBackedUp();
}

/* One tap into Files / Drive / anywhere iOS can share to. Works offline and needs no auth,
   so this stays the guaranteed way data leaves the phone even if Drive is unavailable. */
async function shareBackup(){
  const data = await buildBackup();
  const file = new File([backupBlob(data)], backupName(), {type:'application/json'});
  if(navigator.canShare && navigator.canShare({files:[file]})){
    try{ await navigator.share({files:[file], title:'Macro backup'}); await markBackedUp(); }
    catch(e){ if(e && e.name!=='AbortError') exportBackup(); }
  } else {
    exportBackup();
  }
}

async function importBackup(file){
  try{
    const data = JSON.parse(await file.text());
    if(!data || !Array.isArray(data.foods)) throw new Error('bad');
    if(data.settings) {
      const incoming = Object.assign({}, data.settings);
      delete incoming.anthropic_key;          // never restore a key from a file
      SETTINGS = Object.assign(SETTINGS, incoming);
      delete SETTINGS.anthropic_key;          // nor leave a pre-1.1 one sitting in the merge
      SETTINGS.version=APP_VERSION; await saveSettings();
    }
    if(data.foods.length){ await idbBulkPut('foods', data.foods); FOODS = await idbAll('foods'); rebuildFmap(); }
    if(Array.isArray(data.days)) await idbBulkPut('days', data.days);
    LANG = SETTINGS.lang||'he'; applyLang(LANG);
    await loadDay(curDate); await watchAll(); render(); showToast(t('imported')); queueTick();
  }catch(e){ showToast(t('bad_file')); }
}

/* ---------------- google drive backup ----------------
   Google Identity Services + Drive REST v3, scope drive.file so the app only ever sees
   files it created itself. The OAuth client ID is public by design and is safe in the repo;
   only the Gemini key is device-only.

   Two known limits, both surfaced in the UI rather than failing silently:
   - a browser client gets no refresh token, so the ~1h access token needs periodic re-auth
   - GIS opens a popup, which is unreliable inside a standalone iOS home-screen app
   shareBackup() is always available as the offline, no-auth fallback. */
const GIS_SRC = 'https://accounts.google.com/gsi/client';
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const DRIVE_UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
const BACKUP_INTERVAL_MS = 24*60*60*1000;
const STALE_BACKUP_DAYS = 14;

let gisReady = null, tokenClient = null, driveToken = '', driveTokenExp = 0;

function loadGIS(){
  if(gisReady) return gisReady;
  gisReady = new Promise((res,rej)=>{
    if(window.google && google.accounts) return res();
    const s = document.createElement('script');
    s.src = GIS_SRC; s.async = true; s.defer = true;
    s.onload = ()=>res(); s.onerror = ()=>rej(new Error('gis load failed'));
    document.head.appendChild(s);
  });
  return gisReady;
}

/* interactive=false attempts a silent renewal; it only works while the Google session
   is alive, so a failure here means she has to reconnect by hand. */
function getDriveToken(interactive){
  return new Promise(async (res,rej)=>{
    if(driveToken && Date.now() < driveTokenExp - 60000) return res(driveToken);
    if(!SECRETS.google_client_id) return rej(new Error('no client id'));
    try{ await loadGIS(); }catch(e){ return rej(e); }

    if(!tokenClient){
      tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: SECRETS.google_client_id, scope: DRIVE_SCOPE, callback: ()=>{}
      });
    }
    tokenClient.callback = (r)=>{
      if(r && r.access_token){
        driveToken = r.access_token;
        driveTokenExp = Date.now() + (Number(r.expires_in||3600) * 1000);
        res(driveToken);
      } else rej(new Error(r && r.error ? r.error : 'no token'));
    };
    tokenClient.error_callback = (e)=>rej(new Error(e && e.type ? e.type : 'auth failed'));
    try{ tokenClient.requestAccessToken({prompt: interactive ? '' : 'none'}); }
    catch(e){ rej(e); }
  });
}

async function driveUpload(token){
  const data = await buildBackup();
  const body = backupBlob(data);
  const meta = { name: 'macro-backup.json', mimeType: 'application/json' };

  // update the same file when we already own one, so Drive holds one current backup
  if(SECRETS.drive_file_id){
    const r = await fetch(`${DRIVE_UPLOAD}/${SECRETS.drive_file_id}?uploadType=media`, {
      method:'PATCH', headers:{Authorization:'Bearer '+token, 'Content-Type':'application/json'}, body
    });
    if(r.ok) return SECRETS.drive_file_id;
    if(r.status !== 404) throw new Error('drive patch '+r.status);
    SECRETS.drive_file_id = '';        // someone deleted it in Drive; fall through and recreate
  }

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(meta)], {type:'application/json'}));
  form.append('file', body);
  const r = await fetch(`${DRIVE_UPLOAD}?uploadType=multipart&fields=id`, {
    method:'POST', headers:{Authorization:'Bearer '+token}, body:form
  });
  if(!r.ok) throw new Error('drive create '+r.status);
  return (await r.json()).id;
}

async function backupToDrive(interactive){
  if(!SECRETS.google_client_id) return false;
  try{
    const token = await getDriveToken(interactive);
    SECRETS.drive_file_id = await driveUpload(token);
    SECRETS.drive_last_backup = Date.now();
    await saveSecrets();
    renderBackupStatus();
    if(interactive) showToast(t('drive_saved'));
    return true;
  }catch(e){
    console.warn('drive backup failed', e);
    renderBackupStatus(interactive ? t('drive_failed') : t('drive_reconnect'));
    return false;
  }
}

async function markBackedUp(){
  SECRETS.drive_last_backup = Date.now();
  await saveSecrets(); renderBackupStatus();
}

function renderBackupStatus(override){
  const el = document.getElementById('backupStatus'); if(!el) return;
  if(override){ el.textContent = override; return; }
  const last = SECRETS.drive_last_backup;
  if(!SECRETS.google_client_id && !last){ el.textContent = t('drive_off'); return; }
  if(!last){ el.textContent = t('drive_never'); return; }
  const d = new Date(last);
  const z = n => String(n).padStart(2,'0');
  el.textContent = t('drive_ok', {d:`${z(d.getDate())}/${z(d.getMonth()+1)} ${z(d.getHours())}:${z(d.getMinutes())}`});
}

/* Runs on open: silent renewal only, throttled to once a day. If the token has expired
   it fails quietly and the nudge below tells her to reconnect. */
async function maybeAutoBackup(){
  if(!SECRETS.google_client_id) return nudgeIfStale();
  if(Date.now() - (SECRETS.drive_last_backup||0) < BACKUP_INTERVAL_MS) return;
  const ok = await backupToDrive(false);
  if(!ok) nudgeIfStale();
}

function nudgeIfStale(){
  const last = SECRETS.drive_last_backup || 0;
  if(!FOODS.length) return;
  const days = Math.floor((Date.now()-last)/(24*60*60*1000));
  if(last && days < STALE_BACKUP_DAYS) return;
  if(!last && !SECRETS.google_client_id) return;   // never set up; don't nag on first run
  showToast(t('backup_stale',{n:days}), t('share_export'), shareBackup);
}

/* ---------------- search mode ----------------
   Focusing search hides the day and turns the foods into a compact result list that sits
   directly above the field, best match nearest to it. The dock rides above the keyboard. */
let searching = false;
function afterSearchRender(){
  document.getElementById('btnSearchClear').hidden = !document.getElementById('search').value;
  if(searching) requestAnimationFrame(()=>window.scrollTo(0, document.documentElement.scrollHeight));
}
function setSearching(on){
  if(searching === on) return;
  searching = on;
  if(on && editMode) document.getElementById('btnEdit').click();   // a search tap logs, never edits
  document.body.classList.toggle('is-searching', on);
  document.getElementById('btnAdd').hidden = on;
  document.getElementById('btnSearchClose').hidden = !on;
  afterSearchRender();
}
function exitSearch(){
  const s = document.getElementById('search');
  s.value = ''; s.blur();
  setSearching(false);
  renderTiles(); afterSearchRender();
  window.scrollTo(0, 0);
}
function wireSearch(){
  const s = document.getElementById('search');
  s.addEventListener('focus', ()=>setSearching(true));
  s.addEventListener('input', ()=>{ renderTiles(); afterSearchRender(); });
  s.addEventListener('keydown', e=>{
    if(e.key==='Enter'){ e.preventDefault(); const top = document.querySelector('#tiles .tile'); if(top) (top.querySelector('.tile__go')||top).click(); }
    if(e.key==='Escape') exitSearch();
  });
  document.getElementById('searchBox').addEventListener('click', e=>{ if(!e.target.closest('button')) s.focus(); });
  // keep focus on the field: pointerdown would otherwise blur it and drop the keyboard
  const clear = document.getElementById('btnSearchClear');
  clear.addEventListener('pointerdown', e=>e.preventDefault());
  clear.addEventListener('click', ()=>{ s.value=''; s.focus(); renderTiles(); afterSearchRender(); });
  document.getElementById('btnSearchClose').addEventListener('click', exitSearch);

  // lift the dock above the on-screen keyboard (iOS keeps fixed elements behind it)
  if(window.visualViewport){
    const vv = window.visualViewport, root = document.documentElement;
    const place = ()=>{
      const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      root.style.setProperty('--kb', kb+'px');
      root.classList.toggle('kb-open', kb > 80);
    };
    vv.addEventListener('resize', place); vv.addEventListener('scroll', place); place();
  }
}

/* ---------------- event wiring ---------------- */
function wire(){
  // iOS Safari shows :active press states only when a touch listener exists
  document.addEventListener('touchstart', ()=>{}, {passive:true});
  // tiles: tap = log, long-press = edit
  const tiles = document.getElementById('tiles');
  let pressTimer=null, longFired=false, startY=0, startX=0;
  tiles.addEventListener('pointerdown', e=>{
    const tile = e.target.closest('.tile'); if(!tile) return;
    longFired=false; startX=e.clientX; startY=e.clientY;
    pressTimer=setTimeout(()=>{ longFired=true; buzz(); editFood(FMAP[tile.dataset.id]); }, 480);
  });
  tiles.addEventListener('pointermove', e=>{ if(pressTimer && (Math.abs(e.clientX-startX)>12||Math.abs(e.clientY-startY)>12)){ clearTimeout(pressTimer); pressTimer=null; } });
  tiles.addEventListener('pointerup', ()=>{ clearTimeout(pressTimer); pressTimer=null; });
  tiles.addEventListener('pointercancel', ()=>{ clearTimeout(pressTimer); pressTimer=null; });
  tiles.addEventListener('click', e=>{
    const way = e.target.closest('[data-way]');
    if(way){ newFlow(document.getElementById('search').value.trim(), way.dataset.way); return; }
    const tile = e.target.closest('.tile'); if(!tile) return;
    if(longFired){ longFired=false; return; }
    if(editMode){ editFood(FMAP[tile.dataset.id]); return; }
    if(e.target.closest('[data-part]')){ openPart(tile.dataset.id); return; }
    tile.classList.remove('just-added'); void tile.offsetWidth; tile.classList.add('just-added');
    logFood(tile.dataset.id);
    if(searching) exitSearch();   // found it, logged it, back to the day
  });

  // entries: qty + / - , delete
  document.getElementById('entries').addEventListener('click', e=>{
    const row = e.target.closest('.entry'); if(!row) return;
    const eid = row.dataset.eid, act = e.target.closest('[data-act]')?.dataset.act;
    if(act==='inc') changeQty(eid, 1);
    else if(act==='dec') changeQty(eid, -1);
    else if(act==='del') removeEntry(eid);
    else if(act==='amount') openAmount(curDay.date, eid);
    else if(act==='part') openEntryPart(curDay.date, eid);
    else if(act==='open') openEntryDish(curDay.date, eid);
  });

  wireSearch();
  document.getElementById('dayPrev').addEventListener('click', async ()=>{ curDate=shiftDate(curDate,-1); await loadDay(curDate); renderDay(); });
  document.getElementById('dayNext').addEventListener('click', async ()=>{ if(curDate>=todayStr())return; curDate=shiftDate(curDate,1); await loadDay(curDate); renderDay(); });

  document.getElementById('btnAdd').addEventListener('click', ()=>newFlow('', 'ways'));
  document.getElementById('otherDish').addEventListener('click', ()=>newFlow(document.getElementById('search').value.trim(), 'ask'));
  document.getElementById('btnSettings').addEventListener('click', openSettings);
  document.getElementById('btnSaveFood').addEventListener('click', saveFoodFromSheet);
  document.getElementById('btnDeleteFood').addEventListener('click', deleteFood);
  document.getElementById('scrim').addEventListener('click', closeUnlessDirty);
  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click', ()=>closeSheets()));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && SHEET.el) closeUnlessDirty(); });
  document.querySelectorAll('.sheet').forEach(wireSheetDrag);

  // tiles have a visible alternative to long-press: an Edit mode
  document.getElementById('btnEdit').addEventListener('click', ()=>{
    editMode = !editMode;
    document.getElementById('tiles').classList.toggle('is-editing', editMode);
    document.getElementById('btnEdit').textContent = t(editMode?'done':'edit');
  });

  // large title hands over to the compact title once it scrolls under the bar
  const nav = document.getElementById('nav');
  new IntersectionObserver(([en])=>nav.classList.toggle('is-scrolled', !en.isIntersecting),
    { rootMargin:'-60px 0px 0px 0px' }).observe(document.getElementById('dateLabel'));

  document.getElementById('pasteBox').addEventListener('input', e=>{
    const {kcal,protein} = parsePaste(e.target.value);
    if(kcal!=null && !document.getElementById('fKcal').value) document.getElementById('fKcal').value=kcal;
    if(protein!=null && !document.getElementById('fProtein').value) document.getElementById('fProtein').value=protein;
  });

  document.getElementById('sKcal').addEventListener('change', async e=>{ SETTINGS.target_kcal=Math.max(1,parseInt(e.target.value)||DEFAULT_KCAL); await saveSettings(); render(); });
  document.getElementById('sProtein').addEventListener('change', async e=>{ SETTINGS.target_protein_g=Math.max(1,parseInt(e.target.value)||DEFAULT_PROTEIN); await saveSettings(); render(); });
  document.getElementById('sLang').addEventListener('change', async e=>{ LANG=e.target.value; applyLang(LANG); await saveSettings(); render(); });
  document.getElementById('btnExport').addEventListener('click', exportBackup);
  document.getElementById('btnShare').addEventListener('click', shareBackup);
  document.getElementById('btnImport').addEventListener('click', ()=>document.getElementById('importFile').click());
  document.getElementById('importFile').addEventListener('change', e=>{ if(e.target.files[0]) importBackup(e.target.files[0]); e.target.value=''; });

  // secrets: stored on this device only, never exported
  document.getElementById('sApiKey').addEventListener('change', async e=>{
    const v = e.target.value = visibleOnly(e.target.value);
    // a key of another company is never kept here, because everything in this field goes to Google
    if(v.startsWith('sk-ant-')){ e.target.value = SECRETS.gemini_key; showToast(t('key_wrong')); return; }
    SECRETS.gemini_key = v; await saveSecrets();
    showToast(t(v ? 'key_saved' : 'key_cleared'));
    if(v) await retryKeyFailures();
    queueWake();
  });
  document.getElementById('sModel').addEventListener('change', async e=>{
    SECRETS.gemini_model = e.target.value = visibleOnly(e.target.value) || DEFAULT_MODEL; await saveSecrets();
  });
  document.getElementById('btnOldKey').addEventListener('click', async ()=>{
    SECRETS.anthropic_key = ''; await saveSecrets();
    document.getElementById('oldKeyRow').hidden = true; showToast(t('key_cleared'));
  });
  document.getElementById('sGoogleId').addEventListener('change', async e=>{
    SECRETS.google_client_id = e.target.value.trim();
    driveToken=''; driveTokenExp=0; tokenClient=null;   // force a fresh consent on the new id
    await saveSecrets(); renderBackupStatus();
  });
  document.getElementById('btnDrive').addEventListener('click', ()=>backupToDrive(true));

  // re-sync to today if app was left open past midnight
  document.addEventListener('visibilitychange', async ()=>{
    if(!document.hidden){ const nd=todayStr(); if(nd!==todayStr(new Date(curDate+'T00:00')) && curDate!==nd){ /* keep viewing */ } }
  });
}

/* ---------------- service worker ---------------- */
function registerSW(){
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js').catch(err=>console.warn('SW fail',err));
  }
}
