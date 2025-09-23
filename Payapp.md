# Payapp  
  
<!doctype html>  
<html lang="en">  
<head>  
<meta charset="utf-8"/>  
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"/>  
<title>WorkPay — Full (times + biweekly)</title>  
<meta name="apple-mobile-web-app-capable" content="yes">  
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">  
<style>  
:root{  
  --bg:#f8fafc; --card:#fff; --fg:#071024; --muted:#566270; --accent:#2563eb; --danger:#ef4444;  
}  
@media (prefers-color-scheme: dark){  
  :root{  
    --bg:#061025; --card:#071428; --fg:#e6eefb; --muted:#94a3b8; --accent:#3b82f6; --danger:#f87171;  
  }  
}  
html,body{height:100%;margin:0;background:var(--bg);color:var(--fg);-webkit-tap-highlight-color:transparent;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial;}  
header{background:linear-gradient(90deg,var(--accent),#1d4ed8);padding:14px 12px;color:#fff;font-weight:700;font-size:1.05rem;display:flex;align-items:center;gap:10px;justify-content:space-between}  
main{padding:12px;max-width:920px;margin:0 auto}  
.card{background:var(--card);border-radius:12px;padding:12px;margin-bottom:12px;box-shadow:0 6px 18px rgba(2,6,23,0.06)}  
label{display:block;font-size:.85rem;color:var(--muted);margin-bottom:6px}  
.row{display:flex;gap:10px;align-items:center}  
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}  
.days{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}  
.day{padding:8px;border-radius:10px;background:rgba(255,255,255,0.6);text-align:center;border:1px solid rgba(0,0,0,0.03)}  
.controls{display:flex;gap:8px;flex-wrap:wrap}  
button{padding:10px;border-radius:10px;border:0;background:var(--accent);color:white;font-weight:700}  
button.alt{background:transparent;border:1px solid rgba(0,0,0,0.06);color:var(--fg);font-weight:700}  
.smallBtn{padding:8px;border-radius:8px;background:transparent;border:1px solid rgba(0,0,0,0.06);font-weight:600}  
.muted{color:var(--muted);font-size:.9rem}  
.progress{height:10px;background:rgba(0,0,0,0.06);border-radius:8px;overflow:hidden}  
.fill{height:100%;background:var(--accent);width:0%}  
footer{padding:10px;text-align:center;color:var(--muted);font-size:.85rem}  
@media(max-width:620px){ .grid-2{grid-template-columns:1fr} .days{grid-template-columns:repeat(2,1fr)} }  
input[type="time"], input[type="number"], input[type="date"], input[type="text"], select { width:100%; padding:8px; border-radius:8px; border:1px solid rgba(0,0,0,0.06); background:transparent; font-size:1rem; }  
.small { font-size:.85rem; color:var(--muted); }  
</style>  
</head>  
<body>  
<header>  
  <div style="display:flex;flex-direction:column">  
    <div>WorkPay</div><small style="opacity:.95">Full • Time inputs • Biweekly</small>  
  </div>  
  <div style="display:flex;gap:8px;align-items:center">  
    <button id="exportJsonBtn" class="smallBtn">Export JSON</button>  
  </div>  
</header>  
  
<main>  
  <!-- SETTINGS -->  
  <section class="card">  
    <div style="display:flex;justify-content:space-between;align-items:center;">  
      <div><strong>Settings</strong><div class="small">Defaults for new weeks</div></div>  
      <div class="muted">Auto-save enabled</div>  
    </div>  
  
    <div class="grid-2" style="margin-top:8px">  
      <div>  
        <label>Hourly rate ($)</label>  
        <input id="rate" type="number" min="0" step="0.01" inputmode="decimal">  
      </div>  
      <div>  
        <label>Overtime threshold (hrs/week)</label>  
        <input id="otThreshold" type="number" min="0" step="0.1">  
      </div>  
      <div>  
        <label>Overtime multiplier (x)</label>  
        <input id="otMult" type="number" min="1" step="0.1">  
      </div>  
      <div>  
        <label>Tax % (flat)</label>  
        <input id="taxPercent" type="number" min="0" max="100" step="0.1">  
      </div>  
    </div>  
  
    <div style="display:flex;gap:8px;margin-top:8px">  
      <div style="flex:1">  
        <label>Per-diem ($/day)</label>  
        <input id="perDiem" type="number" min="0" step="0.01">  
      </div>  
      <div style="width:140px">  
        <label>Default per-diem days</label>  
        <select id="perDiemDays">  
          <option>0</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option>  
        </select>  
      </div>  
    </div>  
    <div style="margin-top:8px" class="muted">Pay schedule: <strong>Every other Friday (biweekly)</strong>. Default next payday preset to Oct 3, 2025.</div>  
  </section>  
  
  <!-- WEEK EDITOR -->  
  <section class="card" id="editor">  
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">  
      <div><strong id="editorTitle">Current Week</strong><div class="muted" id="weekRangeText"></div></div>  
      <div class="controls">  
        <button id="newWeekBtn" class="alt">New Week</button>  
        <button id="saveWeekBtn" class="alt">Save Week</button>  
      </div>  
    </div>  
  
    <div style="display:flex;gap:8px;margin-bottom:8px">  
      <div style="flex:1">  
        <label>Week start (Mon)</label>  
        <input id="weekStart" type="date">  
      </div>  
      <div style="width:140px">  
        <label>Next payday (biweekly)</label>  
        <input id="nextPayDate" type="date">  
      </div>  
      <div style="width:110px">  
        <label>Pay time</label>  
        <input id="payTime" type="time" value="17:00">  
      </div>  
    </div>  
  
    <div class="days" id="daysContainer"></div>  
  
    <div style="margin-top:8px">  
      <label>Week note (optional)</label>  
      <input id="weekNote" type="text" placeholder="notes, tips, bonuses...">  
    </div>  
  
    <div style="margin-top:10px" class="card" id="calcBox">  
      <div class="small muted" style="margin-bottom:6px">Live totals for this week</div>  
      <div class="row"><div class="muted">Total hours</div><div id="totalHours">0</div></div>  
      <div style="margin:6px 0" class="progress"><div id="progressFill" class="fill"></div></div>  
      <div class="row"><div class="muted">Overtime hours</div><div id="overtimeHours">0</div></div>  
      <div class="row"><div class="muted">Regular pay</div><div id="regularPay">$0.00</div></div>  
      <div class="row"><div class="muted">Overtime pay</div><div id="overtimePay">$0.00</div></div>  
      <div class="row"><div class="muted">Per-diem</div><div id="perDiemTotal">$0.00</div></div>  
      <div class="row"><div class="muted">Gross</div><div id="grossPay">$0.00</div></div>  
      <div class="row"><div class="muted">Est. taxes</div><div id="taxAmount">$0.00</div></div>  
      <div class="row"><div style="font-weight:700">Net</div><div id="netPay">$0.00</div></div>  
    </div>  
  </section>  
  
  <!-- HISTORY + PAYCHECK -->  
  <section class="card">  
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">  
      <div><strong>History & Paycheck</strong><div class="muted">Saved weeks · biweekly paycheck window is 14 days ending on payday</div></div>  
      <div class="controls">  
        <button id="exportCsvBtn" class="alt">Export CSV</button>  
        <button id="clearAllBtn" class="alt" style="color:var(--danger);border-color:rgba(239,68,68,0.12)">Clear All</button>  
      </div>  
    </div>  
  
    <div class="history-list" id="historyList"></div>  
  
    <hr style="margin:12px 0;border:none;border-top:1px solid rgba(0,0,0,0.04)">  
  
    <div style="display:flex;gap:8px;margin-top:6px;align-items:center">  
      <div style="flex:1">  
        <label>Last paid date (optional)</label>  
        <input id="lastPaidDate" type="date">  
      </div>  
      <div style="width:180px">  
        <label>Next payday (biweekly)</label>  
        <input id="calcNextPayDate" type="date">  
      </div>  
      <div style="width:110px">  
        <label>Pay time</label>  
        <input id="calcPayTime" type="time" value="17:00">  
      </div>  
    </div>  
  
    <div style="display:flex;gap:8px;margin-top:10px;align-items:center">  
      <button id="calcPaycheckBtn" class="alt">Calculate Next Paycheck</button>  
      <button id="markPaidBtn" class="alt">Mark Included Weeks Paid</button>  
      <button id="sharePayBtn">Share / Copy</button>  
    </div>  
  
    <div class="card" id="paycheckSummary" style="margin-top:10px;display:none">  
      <div class="muted" id="payCountdown" style="font-weight:700;margin-bottom:8px"></div>  
      <div class="row"><div class="muted">Included weeks</div><div id="includedCount">0</div></div>  
      <div class="row"><div class="muted">Gross total</div><div id="payGross">$0.00</div></div>  
      <div class="row"><div class="muted">Taxes</div><div id="payTaxes">$0.00</div></div>  
      <div class="row"><div style="font-weight:700">Net to expect</div><div id="payNet">$0.00</div></div>  
      <div style="margin-top:8px" class="muted">Press "Mark Included Weeks Paid" after payday to mark them paid.</div>  
    </div>  
  </section>  
  
  <footer>Saved locally on this device • Works offline • Add to Home Screen for app mode</footer>  
</main>  
  
<script>  
/* Full single-file WorkPay app with time inputs */  
const STORAGE_KEY = 'workpay_full_single';  
let state = { settings: {}, draft: {}, weeks: [], nextPayDefault:'2025-10-03' };  
const $ = id => document.getElementById(id);  
  
function isoYMD(d){ return d.toISOString().slice(0,10); }  
function parseYMD(s){ return s ? new Date(s + 'T00:00:00') : null; }  
function addDays(d,n){ const x=new Date(d); x.setDate(x.getDate()+n); return x; }  
function clamp(v,min,max){ return Math.max(min,Math.min(max,v)); }  
function money(n){ return '$' + (Math.round((n+Number.EPSILON)*100)/100).toLocaleString(); }  
  
function defaultState(){  
  const today = new Date(), dow = today.getDay(), mon = addDays(today, (dow===0? -6 : 1 - dow));  
  return {  
    settings: { rate:21.00, otThreshold:40, otMult:1.5, taxPercent:0, perDiem:0, perDiemDays:0 },  
    draft: makeDraftForWeek(mon),  
    weeks: [],  
    nextPayDefault: '2025-10-03'  
  };  
}  
function loadState(){ try{ const raw=localStorage.getItem(STORAGE_KEY); if(!raw) return defaultState(); const parsed=JSON.parse(raw); parsed.settings = parsed.settings || defaultState().settings; parsed.draft = parsed.draft || defaultState().draft; parsed.weeks = parsed.weeks || []; if(!parsed.nextPayDefault) parsed.nextPayDefault = defaultState().nextPayDefault; return parsed; }catch(e){ return defaultState(); } }  
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }  
  
function makeDraftForWeek(startDateObj){  
  const start = isoYMD(startDateObj);  
  const days = [];  
  for(let i=0;i<7;i++){  
    const d = addDays(startDateObj, i);  
    days.push({ date: isoYMD(d), hours: 0, note: '', startTime:'', endTime:'' });  
  }  
  return { id:'draft', startDate: start, savedAt: null, days, note:'', payday:'', totals:{} };  
}  
  
/* calculate hours for a single day using start/end times */  
function computeHoursFromTimes(startStr, endStr){  
  if(!startStr || !endStr) return null;  
  // parse "HH:MM"  
  const [sh, sm] = startStr.split(':').map(n=>parseInt(n)||0);  
  const [eh, em] = endStr.split(':').map(n=>parseInt(n)||0);  
  const now = new Date();  
  const s = new Date(now.getFullYear(), now.getMonth(), now.getDate(), sh, sm, 0);  
  let e = new Date(now.getFullYear(), now.getMonth(), now.getDate(), eh, em, 0);  
  if(e <= s) e = new Date(e.getTime() + 24*60*60*1000); // assume next day if end <= start  
  const diffMs = e - s;  
  const hours = diffMs / (1000*60*60);  
  return Math.round(hours*100)/100; // round to 2 decimals  
}  
  
function calcDraftTotals(draft, settings){  
  // compute hours by pref: if manual hours is given (non-zero), use it; else if start+end present compute; else 0  
  const hoursByDay = draft.days.map(d => {  
    const manual = parseFloat(d.hours) || 0;  
    if(manual > 0) return manual;  
    const fromTimes = computeHoursFromTimes(d.startTime, d.endTime);  
    return fromTimes !== null ? fromTimes : 0;  
  });  
  const totalHours = hoursByDay.reduce((a,b)=>a+b,0);  
  const overtimeHours = Math.max(0, totalHours - (parseFloat(settings.otThreshold)||0));  
  const regularHours = totalHours - overtimeHours;  
  const rate = parseFloat(settings.rate)||0;  
  const otMult = parseFloat(settings.otMult)||1;  
  const regularPay = regularHours * rate;  
  const overtimePay = overtimeHours * rate * otMult;  
  const perDiemDays = parseInt(settings.perDiemDays) || 0;  
  const perDiem = (parseFloat(settings.perDiem)||0) * perDiemDays;  
  const gross = regularPay + overtimePay + perDiem;  
  const taxAmount = gross * ((parseFloat(settings.taxPercent)||0)/100);  
  const net = gross - taxAmount;  
  const totals = { totalHours, overtimeHours, regularHours, regularPay, overtimePay, perDiem, gross, taxAmount, net };  
  draft.totals = totals;  
  return totals;  
}  
  
/* rendering */  
function renderSettings(){  
  const s = state.settings;  
  $('rate').value = s.rate;  
  $('otThreshold').value = s.otThreshold;  
  $('otMult').value = s.otMult;  
  $('taxPercent').value = s.taxPercent;  
  $('perDiem').value = s.perDiem;  
  $('perDiemDays').value = s.perDiemDays;  
  $('nextPayDate').value = state.nextPayDefault || '';  
  $('calcNextPayDate').value = state.nextPayDefault || '';  
}  
  
function renderDraft(){  
  const d = state.draft;  
  $('weekStart').value = d.startDate;  
  $('weekNote').value = d.note || '';  
  $('nextPayDate').value = d.payday || state.nextPayDefault || '';  
  const cont = $('daysContainer'); cont.innerHTML = '';  
  d.days.forEach((day,i)=>{  
    const dd = document.createElement('div'); dd.className='day';  
    dd.innerHTML = `<div style="font-weight:700">${day.date}</div><small>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</small>  
      <div style="margin-top:6px">  
        <label class="small">Start time</label><input type="time" id="start_${i}" value="${day.startTime||''}">  
      </div>  
      <div style="margin-top:6px">  
        <label class="small">End time</label><input type="time" id="end_${i}" value="${day.endTime||''}">  
      </div>  
      <div style="margin-top:6px">  
        <label class="small">Or enter hours manually</label><input type="number" min="0" step="0.25" id="h_${i}" value="${day.hours||''}" placeholder="hours">  
      </div>  
      <div style="margin-top:6px">  
        <label class="small">Note</label><input type="text" id="n_${i}" value="${day.note||''}" placeholder="note (optional)">  
      </div>  
    `;  
    cont.appendChild(dd);  
    // listeners  
    dd.querySelector('#start_'+i).addEventListener('input', e=>{ day.startTime = e.target.value; autoSaveDraft(); });  
    dd.querySelector('#end_'+i).addEventListener('input', e=>{ day.endTime = e.target.value; autoSaveDraft(); });  
    dd.querySelector('#h_'+i).addEventListener('input', e=>{ day.hours = e.target.value; autoSaveDraft(); });  
    dd.querySelector('#n_'+i).addEventListener('input', e=>{ day.note = e.target.value; autoSaveDraft(); });  
  });  
  $('weekRangeText').textContent = `Week: ${d.startDate} → ${d.days[6].date}`;  
  updateCalcDisplay();  
}  
  
function updateCalcDisplay(){  
  const totals = calcDraftTotals(state.draft, state.settings);  
  $('totalHours').textContent = totals.totalHours.toFixed(2);  
  $('overtimeHours').textContent = totals.overtimeHours.toFixed(2);  
  $('regularPay').textContent = money(totals.regularPay);  
  $('overtimePay').textContent = money(totals.overtimePay);  
  $('perDiemTotal').textContent = money(totals.perDiem);  
  $('grossPay').textContent = money(totals.gross);  
  $('taxAmount').textContent = money(totals.taxAmount);  
  $('netPay').textContent = money(totals.net);  
  const otTh = parseFloat(state.settings.otThreshold) || 40;  
  const pct = otTh>0 ? clamp((totals.totalHours/otTh)*100,0,200) : 0;  
  $('progressFill').style.width = pct + '%';  
}  
  
/* history */  
function renderHistory(){  
  const list = $('historyList'); list.innerHTML = '';  
  const weeks = state.weeks.slice().sort((a,b)=> (b.startDate > a.startDate ? 1:-1));  
  if(weeks.length===0){ list.innerHTML = `<div class="muted">No saved weeks yet — save a week above.</div>`; return; }  
  weeks.forEach(w=>{  
    const wc = document.createElement('div'); wc.className='week-card';  
    wc.innerHTML = `  
      <div style="flex:1">  
        <div style="display:flex;gap:8px;align-items:center">  
          <div style="font-weight:700">${w.startDate} → ${w.days[6].date}</div>  
          <div class="muted" style="font-size:.9rem">· saved ${new Date(w.savedAt).toLocaleString()}</div>  
        </div>  
        <div class="muted">${w.note || ''}</div>  
      </div>  
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">  
        <div style="display:flex;gap:6px">  
          <div class="muted" style="text-align:right">${money(w.totals.net)}<div class="muted" style="font-size:.8rem">net</div></div>  
          <div class="muted" style="text-align:right">${money(w.totals.gross)}<div class="muted" style="font-size:.8rem">gross</div></div>  
        </div>  
        <div style="display:flex;gap:6px">  
          <button class="smallBtn" data-id="${w.id}" data-act="edit">Edit</button>  
          <button class="smallBtn" data-id="${w.id}" data-act="${w.paid? 'unpaid':'paid'}">${w.paid? 'Unmark Paid':'Mark Paid'}</button>  
          <button class="smallBtn" data-id="${w.id}" data-act="del" style="color:var(--danger)">Delete</button>  
        </div>  
      </div>  
    `;  
    list.appendChild(wc);  
  });  
  list.querySelectorAll('button').forEach(btn=>{  
    btn.addEventListener('click', e=>{  
      const id = btn.dataset.id; const act = btn.dataset.act;  
      if(act==='edit') editWeek(id);  
      else if(act==='del') { if(confirm('Delete this saved week?')) deleteWeek(id); }  
      else if(act==='paid') markWeekPaid(id);  
      else if(act==='unpaid') unmarkWeekPaid(id);  
    });  
  });  
}  
  
/* CRUD */  
function saveCurrentDraftAsWeek(){  
  const draft = state.draft;  
  calcDraftTotals(draft, state.settings);  
  const copy = JSON.parse(JSON.stringify(draft));  
  copy.id = 'w_' + Date.now();  
  copy.savedAt = new Date().toISOString();  
  copy.totals = draft.totals;  
  copy.paid = false;  
  state.weeks.push(copy);  
  const nextStart = addDays(parseYMD(copy.startDate), 7);  
  state.draft = makeDraftForWeek(nextStart);  
  saveState(); renderDraft(); renderHistory(); alert('Week saved.');  
}  
function editWeek(id){ const w = state.weeks.find(x=>x.id===id); if(!w) return; state.draft = JSON.parse(JSON.stringify(w)); state.draft._updateId = id; renderDraft(); }  
function deleteWeek(id){ state.weeks = state.weeks.filter(w=>w.id!==id); saveState(); renderHistory(); }  
function markWeekPaid(id){ const w = state.weeks.find(x=>x.id===id); if(!w) return; w.paid = true; w.paidAt = new Date().toISOString(); saveState(); renderHistory(); }  
function unmarkWeekPaid(id){ const w = state.weeks.find(x=>x.id===id); if(!w) return; w.paid = false; delete w.paidAt; saveState(); renderHistory(); }  
function saveDraftOverwriteIfEditing(){ const draft = state.draft; if(draft._updateId){ const idx = state.weeks.findIndex(w=>w.id===draft._updateId); if(idx>=0){ draft.totals = calcDraftTotals(draft, state.settings); draft.savedAt = new Date().toISOString(); state.weeks[idx] = JSON.parse(JSON.stringify(draft)); delete state.draft._updateId; saveState(); renderHistory(); alert('Saved changes to existing week.'); return; } } saveCurrentDraftAsWeek(); }  
  
/* Paycheck calc and biweekly window (14 days ending on payday) */  
let countdownTimer = null;  
function calcPaycheck(){  
  const lastPaid = $('lastPaidDate').value ? parseYMD($('lastPaidDate').value) : null;  
  const nextPay = $('calcNextPayDate').value ? parseYMD($('calcNextPayDate').value) : null;  
  const payTime = $('calcPayTime').value || '17:00';  
  if(!nextPay){ alert('Pick a Next payday date to calculate.'); return; }  
  const windowStart = addDays(nextPay, -13);  
  const included = state.weeks.filter(w=>{  
    const wStart = parseYMD(w.startDate);  
    const wEnd = addDays(wStart, 6);  
    if(lastPaid && wEnd <= lastPaid) return false;  
    return (wEnd >= windowStart && wEnd <= nextPay);  
  });  
  const gross = included.reduce((s,w)=> s + (w.totals.gross || 0), 0);  
  const taxes = included.reduce((s,w)=> s + (w.totals.taxAmount || 0), 0);  
  const net = included.reduce((s,w)=> s + (w.totals.net || 0), 0);  
  $('includedCount').textContent = included.length;  
  $('payGross').textContent = money(gross);  
  $('payTaxes').textContent = money(taxes);  
  $('payNet').textContent = money(net);  
  $('paycheckSummary').style.display = 'block';  
  state._lastCalcIncluded = included.map(w=>w.id);  
  saveState();  
  startCountdownTo(nextPay, $('calcPayTime').value || '17:00');  
}  
function startCountdownTo(dateObj, timeStr){  
  if(countdownTimer){ clearInterval(countdownTimer); countdownTimer = null; }  
  const [hh,mm] = (timeStr||'17:00').split(':').map(n=>parseInt(n)||0);  
  const target = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), hh, mm, 0, 0);  
  function tick(){  
    const diff = target - new Date();  
    if(diff <= 0){ $('payCountdown').textContent = 'Payday is here!'; clearInterval(countdownTimer); countdownTimer = null; return; }  
    const days = Math.floor(diff / (1000*60*60*24));  
    const hrs = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));  
    const mins = Math.floor((diff % (1000*60*60)) / (1000*60));  
    const secs = Math.floor((diff % (1000*60)) / 1000);  
    $('payCountdown').textContent = `Payday in ${days}d ${hrs}h ${mins}m ${secs}s (${target.toLocaleString()})`;  
  }  
  tick(); countdownTimer = setInterval(tick, 1000);  
}  
function markIncludedPaid(){ if(!state._lastCalcIncluded || state._lastCalcIncluded.length===0){ alert('No included weeks were calculated — press "Calculate Next Paycheck" first.'); return; } if(!confirm('Mark the included weeks as paid?')) return; state._lastCalcIncluded.forEach(id=>{ const w = state.weeks.find(x=>x.id===id); if(w){ w.paid = true; w.paidAt = new Date().toISOString(); } }); saveState(); renderHistory(); alert('Marked included weeks paid.'); }  
  
/* export/share */  
function exportJSON(){ const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'workpay-data-' + (new Date()).toISOString().slice(0,10) + '.json'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); }  
function exportCSV(){ if(state.weeks.length===0){ alert('No weeks to export.'); return; } let csv = 'WeekStart,Date,Day,Hours,Note,Start,End,RegularPay,OvertimePay,PerDiem,Gross,Tax,Net,Paid\\n'; state.weeks.forEach(w=>{ w.days.forEach((d,i)=>{ csv += `${w.startDate},${d.date},${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]},${(d.hours||0)},${(d.note||'')},${(d.startTime||'')},${(d.endTime||'')},${(w.totals.regularPay||0)},${(w.totals.overtimePay||0)},${(w.totals.perDiem||0)},${(w.totals.gross||0)},${(w.totals.taxAmount||0)},${(w.totals.net||0)},${w.paid? 'yes':'no'}\\n`; }); }); const blob = new Blob([csv], {type:'text/csv'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'workpay-weeks-' + (new Date()).toISOString().slice(0,10) + '.csv'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); }  
function sharePaySummary(){ if(!$('paycheckSummary') || $('paycheckSummary').style.display === 'none'){ alert('Calculate paycheck first.'); return; } const text = `Paycheck summary:\\nIncluded weeks: ${$('includedCount').textContent}\\nGross: ${$('payGross').textContent}\\nTaxes: ${$('payTaxes').textContent}\\nNet: ${$('payNet').textContent}\\nCountdown: ${$('payCountdown').textContent}`; if(navigator.share){ navigator.share({title:'Next Paycheck', text}).catch(()=>navigator.clipboard.writeText(text).then(()=>alert('Copied summary to clipboard.'))); } else { navigator.clipboard.writeText(text).then(()=>alert('Copied summary to clipboard.')); } }  
  
/* autosave / UI wiring */  
function autoSaveDraft(){  
  const d = state.draft;  
  d.note = $('weekNote').value;  
  d.payday = $('nextPayDate').value;  
  const startVal = $('weekStart').value;  
  if(startVal && startVal !== d.startDate){  
    const sDate = new Date(startVal + 'T00:00:00');  
    d.startDate = isoYMD(sDate);  
    for(let i=0;i<7;i++) d.days[i].date = isoYMD(addDays(sDate, i));  
    renderDraft();  
    return;  
  }  
  saveState(); updateCalcDisplay();  
}  
  
function createNewWeek(){  
  const today = new Date(); const dow = today.getDay();  
  const mon = addDays(today, (dow===0? -6 : 1 - dow));  
  state.draft = makeDraftForWeek(mon); saveState(); renderDraft();  
}  
  
function attachUI(){  
  $('rate').addEventListener('input', e=>{ state.settings.rate = parseFloat(e.target.value)||0; saveState(); updateCalcDisplay();});  
  $('otThreshold').addEventListener('input', e=>{ state.settings.otThreshold = parseFloat(e.target.value)||0; saveState(); updateCalcDisplay();});  
  $('otMult').addEventListener('input', e=>{ state.settings.otMult = parseFloat(e.target.value)||1; saveState(); updateCalcDisplay();});  
  $('taxPercent').addEventListener('input', e=>{ state.settings.taxPercent = parseFloat(e.target.value)||0; saveState(); updateCalcDisplay();});  
  $('perDiem').addEventListener('input', e=>{ state.settings.perDiem = parseFloat(e.target.value)||0; saveState(); updateCalcDisplay();});  
  $('perDiemDays').addEventListener('change', e=>{ state.settings.perDiemDays = parseInt(e.target.value)||0; saveState(); updateCalcDisplay();});  
  
  $('newWeekBtn').addEventListener('click', ()=>{ if(confirm('Discard current draft and create a new blank week?')) createNewWeek(); });  
  $('saveWeekBtn').addEventListener('click', ()=>{ if(state.draft._updateId) saveDraftOverwriteIfEditing(); else saveCurrentDraftAsWeek(); });  
  
  $('weekStart').addEventListener('input', autoSaveDraft);  
  $('weekNote').addEventListener('input', autoSaveDraft);  
  $('nextPayDate').addEventListener('input', autoSaveDraft);  
  $('payTime').addEventListener('input', autoSaveDraft);  
  
  $('exportCsvBtn').addEventListener('click', exportCSV);  
  $('exportJsonBtn').addEventListener('click', exportJSON);  
  $('clearAllBtn').addEventListener('click', ()=>{ if(confirm('Clear ALL saved data? This cannot be undone.')){ localStorage.removeItem(STORAGE_KEY); state = defaultState(); saveState(); renderAll(); alert('All data cleared.'); } });  
  
  $('calcPaycheckBtn').addEventListener('click', calcPaycheck);  
  $('markPaidBtn').addEventListener('click', markIncludedPaid);  
  $('sharePayBtn').addEventListener('click', sharePaySummary);  
}  
  
/* boot */  
(function boot(){  
  state = loadState();  
  if(!state || !state.settings) state = defaultState();  
  if(!state.draft || !state.draft.days) state.draft = makeDraftForWeek(new Date());  
  attachUI();  
  renderAll();  
  tryRegisterSW();  
})();  
  
/* rendering helper (redeclared to avoid hoisting issues) */  
function renderAll(){ renderSettings(); renderDraft(); renderHistory(); }  
function renderSettings(){ const s=state.settings; $('rate').value=s.rate; $('otThreshold').value=s.otThreshold; $('otMult').value=s.otMult; $('taxPercent').value=s.taxPercent; $('perDiem').value=s.perDiem; $('perDiemDays').value=s.perDiemDays; $('nextPayDate').value=state.nextPayDefault||''; $('calcNextPayDate').value=state.nextPayDefault||''; }  
function renderDraft(){ const d=state.draft; $('weekStart').value=d.startDate; $('weekNote').value=d.note||''; $('nextPayDate').value=d.payday||state.nextPayDefault||''; const cont=$('daysContainer'); cont.innerHTML=''; d.days.forEach((day,i)=>{ const dd=document.createElement('div'); dd.className='day'; dd.innerHTML = `<div style="font-weight:700">${day.date}</div><small>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</small><div style="margin-top:6px"><label class="small">Start time</label><input type="time" id="start_${i}" value="${day.startTime||''}"></div><div style="margin-top:6px"><label class="small">End time</label><input type="time" id="end_${i}" value="${day.endTime||''}"></div><div style="margin-top:6px"><label class="small">Or enter hours manually</label><input type="number" min="0" step="0.25" id="h_${i}" value="${day.hours||''}" placeholder="hours"></div><div style="margin-top:6px"><label class="small">Note</label><input type="text" id="n_${i}" value="${day.note||''}" placeholder="note (optional)"></div>`; cont.appendChild(dd); dd.querySelector('#start_'+i).addEventListener('input', e=>{ day.startTime=e.target.value; autoSaveDraft(); }); dd.querySelector('#end_'+i).addEventListener('input', e=>{ day.endTime=e.target.value; autoSaveDraft(); }); dd.querySelector('#h_'+i).addEventListener('input', e=>{ day.hours=e.target.value; autoSaveDraft(); }); dd.querySelector('#n_'+i).addEventListener('input', e=>{ day.note=e.target.value; autoSaveDraft(); }); }); $('weekRangeText').textContent = `Week: ${d.startDate} → ${d.days[6].date}`; updateCalcDisplay(); }  
  
/* minimal SW (graceful) */  
function tryRegisterSW(){ if('serviceWorker' in navigator){ const swCode = `const CACHE='workpay-shell-v1'; self.addEventListener('install', e=>{ self.skipWaiting(); }); self.addEventListener('fetch', e=>{ e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))); });`; try{ const blob=new Blob([swCode],{type:'application/javascript'}); const swUrl=URL.createObjectURL(blob); navigator.serviceWorker.register(swUrl).catch(()=>{}); }catch(err){} } }  
  
</script>  
</body>  
</html>  
