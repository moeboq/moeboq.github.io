/* MOE BOQ app shell — layout ค (full-screen model + floating panels).
   Re-arranges the plan tool's existing DOM; all drawing logic stays in the page script. */
(function(){
  var $ = function(id){ return document.getElementById(id); };
  if (!$('plan') || !$('three')) return;
  var PRO_URL = '../pro/#waitlist', PRO = !!window.MOE_PRO;
  var P = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>', download: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M4 19h16"/>', upload: '<path d="M12 16V5M7 10l5-5 5 5"/><path d="M4 19h16"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    grid: '<path d="M7 3v18M17 3v18M3 8h18M3 16h18"/>', level: '<path d="M3 8h14M3 16h14"/><path d="M19 6l2 2-2 2M19 14l2 2-2 2"/>',
    wall: '<rect x="3" y="8" width="18" height="8"/><path d="M3 12h18M9 8v4M15 12v4"/>', door: '<path d="M5 21V4h9v17M5 21h14"/><circle cx="11.5" cy="13" r=".8"/>',
    win: '<rect x="4" y="5" width="16" height="14"/><path d="M12 5v14M4 12h16"/>', bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>',
    col: '<rect x="9" y="3" width="6" height="18"/><path d="M7 3h10M7 21h10"/>', beam: '<rect x="2" y="9" width="20" height="6"/><path d="M6 9v6M18 9v6"/>',
    fnd: '<rect x="4" y="14" width="16" height="5"/><rect x="10" y="5" width="4" height="9"/>', gb: '<rect x="2" y="13" width="20" height="5"/><path d="M5 13V9M19 13V9"/>',
    wc: '<path d="M7 4h7v6H7zM5 10h12a5 5 0 0 1-5 5H9l1 5H7l-1-5"/>', lav: '<path d="M4 10h16a8 6 0 0 1-16 0z"/><path d="M12 4v4M10 4h4"/>',
    shw: '<path d="M6 21V8a4 4 0 0 1 8 0"/><path d="M11 12h6M12 15v1M15 15v1M18 15v1M13 18v1M16 18v1"/>', fd: '<circle cx="12" cy="12" r="8"/><path d="M8 10h8M8 14h8"/>',
    sink: '<rect x="3" y="10" width="18" height="6"/><path d="M12 10V5h4"/>', meter: '<circle cx="12" cy="13" r="7"/><path d="M12 13l3-3M9 3h6"/>',
    sep: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M8 7V4h8v3M4 12h16"/>', lt: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z"/>',
    sw: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M12 8v5"/>', so: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 10v3M15 10v3M10 16h4"/>',
    ac: '<rect x="3" y="6" width="18" height="7" rx="2"/><path d="M7 17l-1 3M12 17v3M17 17l1 3"/>', wh: '<rect x="7" y="3" width="10" height="16" rx="3"/><path d="M12 7v5M10 21h4"/>',
    db: '<rect x="5" y="3" width="14" height="18"/><path d="M13 7l-3 5h4l-3 5"/>', erase: '<path d="M4 16l8-8 6 6-6 6H8z"/><path d="M14 20h6"/>',
    plan: '<rect x="3" y="3" width="18" height="18"/><path d="M3 12h9V3M12 12v9"/>', cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    elev: '<path d="M3 20h18M5 20V10l7-6 7 6v10M10 20v-5h4v5"/>', table: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M3 14h18M9 4v16"/>',
    excel: '<rect x="4" y="3" width="16" height="18"/><path d="M8 8l8 8M16 8l-8 8"/>', copy: '<rect x="8" y="8" width="12" height="12"/><path d="M4 16V4h12"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-8h16v8h-3"/><rect x="7" y="14" width="10" height="7"/>', swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>', sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'
  };
  var ic = function(n, s){ s = s || 20; return '<svg class="ic" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '<circle cx="12" cy="12" r="5"/>') + '</svg>'; };
  var proTag = '<span class="pro-tag">PRO</span>';

  document.documentElement.classList.add('app-mode'); document.body.classList.add('app-mode');
  var h1 = document.querySelector('.wrap > header'); if (h1) h1.classList.add('sr');

  // ---------- shell ----------
  var app = document.createElement('div'); app.id = 'app';
  app.innerHTML =
    '<div class="a-top">' +
      '<a class="a-logo" href="../" aria-label="MOE BOQ หน้าแรก"><i></i>MOE BOQ</a><span class="a-sep"></span>' +
      '<button type="button" class="a-btn only a-home" title="หน้าเริ่ม / โปรเจกต์ทั้งหมด">' + ic('home', 16) + '</button>' +
      '<div class="a-proj"><span class="pname">โปรเจกต์ตัวอย่าง</span> <small class="psave"></small></div>' +
      '<button type="button" class="a-btn only a-dl" title="บันทึกเป็นไฟล์ .moeboq">' + ic('download', 16) + '</button>' +
      '<button type="button" class="a-btn a-new" title="เริ่มโปรเจกต์ใหม่">' + ic('plus', 16) + '<span class="lbl">โปรเจกต์ใหม่</span></button><span class="a-sp"></span>' +
      '<button type="button" class="a-btn a-tog" data-tog="fl-l">' + ic('list', 16) + '<span class="lbl">โปรเจกต์</span></button>' +
      '<button type="button" class="a-btn a-tog" data-tog="fl-r">' + ic('sliders', 16) + '<span class="lbl">คุณสมบัติ</span></button>' +
      '<button type="button" class="a-btn pri" data-pro="export">' + ic('excel', 16) + '<span class="lbl">ส่งออก</span> ' + proTag + '</button>' +
      '<span class="a-slot"></span>' +
    '</div>' +
    '<div class="a-stage">' +
      '<div class="a-main"><div class="vw vw-plan"></div><div class="vw vw-3d" hidden></div><div class="vw vw-elev" hidden></div><div class="vw vw-boq" hidden></div></div>' +
      '<div class="a-pip"><header><span class="pt">3 มิติ</span><button type="button" class="swap">' + ic('swap', 14) + 'สลับ</button></header><div class="pb"></div></div>' +
      '<section class="fl fl-l" aria-label="ผังโปรเจกต์"><h2>' + ic('list', 14) + 'ผังโปรเจกต์<button type="button" aria-label="ปิด">×</button></h2><div class="fb"></div></section>' +
      '<section class="fl fl-r" aria-label="คุณสมบัติ"><h2>' + ic('sliders', 14) + 'คุณสมบัติ<button type="button" aria-label="ปิด">×</button></h2><div class="fb"></div></section>' +
      '<div class="a-vt" role="group" aria-label="เลือกมุมมอง">' +
        '<button type="button" data-v="plan" aria-pressed="true">' + ic('plan', 16) + 'แปลน</button>' +
        '<button type="button" data-v="3d" aria-pressed="false">' + ic('cube', 16) + '3D</button>' +
        '<button type="button" data-v="elev" aria-pressed="false">' + ic('elev', 16) + 'รูปด้าน/ตัด ' + proTag + '</button>' +
        '<button type="button" data-v="boq" aria-pressed="false">' + ic('table', 16) + 'BOQ</button>' +
      '</div>' +
      '<div class="a-dock"><div class="dg"></div></div>' +
      '<div class="a-bq" aria-live="polite"><small>รวม BOQ (รวมกำไรและ VAT)</small><b class="t">-</b><span class="s"></span><br><button type="button" data-v="boq">ดูตาราง BOQ</button></div>' +
    '</div>';
  document.body.insertBefore(app, document.body.firstChild);
  var q = function(s){ return app.querySelector(s); };

  // move site menu + theme buttons (listeners already bound by site.js)
  var slot = q('.a-slot');
  var tb = document.querySelector('.sitebar .theme-btn'), mb = document.querySelector('.sitebar .menu-btn');
  if (tb) slot.parentNode.insertBefore(tb, slot); if (mb) slot.parentNode.insertBefore(mb, slot);

  // ---------- move the tool's parts ----------
  var planSec = $('plan').closest('section'), threeSec = $('three').closest('section'), elevSec = $('elev').closest('section');
  var boqSec = document.querySelector('section[aria-labelledby="b-h"]');
  var main = { plan: q('.vw-plan'), '3d': q('.vw-3d'), elev: q('.vw-elev'), boq: q('.vw-boq') };
  var pipBody = q('.a-pip .pb');
  var planBox = document.createElement('div'); planBox.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px';
  planBox.appendChild($('plan')); if ($('plegend')) planBox.appendChild($('plegend'));
  var threeBox = $('three');

  // left: project browser = every input section
  var L = q('.fl-l .fb'); document.querySelectorAll('.main details.sec').forEach(function(d){ d.open = false; L.appendChild(d); });
  var first = L.querySelector('details.sec'); if (first) first.open = true;

  // dock: discipline + level + tools
  var dg = q('.a-dock .dg'); dg.appendChild($('disc')); dg.appendChild($('levels')); q('.a-dock').appendChild($('modes'));

  // right: properties
  var R = q('.fl-r .fb');
  R.insertAdjacentHTML('beforeend', '<div class="pk-h"><span class="mi"></span><span class="mn"></span></div>');
  R.appendChild($('pickWrap')); R.appendChild($('mhint'));
  R.insertAdjacentHTML('beforeend', '<div class="sub">แสดงใน 3 มิติ</div>'); var lay = threeSec.querySelector('.layers'); if (lay) R.appendChild(lay);
  R.insertAdjacentHTML('beforeend', '<div class="sub">สรุป</div>'); var kp = boqSec.querySelector('.kpis'); if (kp) R.appendChild(kp);
  R.appendChild($('dtot')); R.appendChild($('warn'));

  // views
  var ev = elevSec.querySelector('.evbar'), etw = elevSec.querySelector('.tablewrap');
  main.boq.appendChild(boqSec); var note = document.querySelector('.main .note'); if (note) main.boq.appendChild(note);
  var cta = document.querySelector('.main .cta'); if (cta) cta.remove();
  // elevation is PRO: keep the drawing hidden behind a lock card
  var lock = document.createElement('div'); lock.className = 'locked';
  lock.innerHTML = proTag + '<b>รูปด้าน 4 ด้านและรูปตัดอยู่ใน PRO</b><span>PRO เปิดเร็วๆ นี้ ลงชื่อรอไว้ แล้วจะแจ้งเมื่อเปิด</span><div><a class="a-btn pri" href="' + PRO_URL + '">ลงชื่อรอ PRO</a></div>';
  if (!PRO) main.elev.appendChild(lock); if (ev) { if (!PRO) ev.style.display = 'none'; main.elev.appendChild(ev); } if (etw) { if (!PRO) etw.style.display = 'none'; main.elev.appendChild(etw); }

  var cur = 'plan', pip = q('.a-pip'), pipT = q('.a-pip .pt');
  function show(v){
    cur = v;
    Object.keys(main).forEach(function(k){ main[k].hidden = k !== v; });
    app.querySelectorAll('.a-vt button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
    if (v === 'plan'){ main.plan.appendChild(planBox); pipBody.appendChild(threeBox); pipT.textContent = '3 มิติ'; pip.hidden = false; }
    else if (v === '3d'){ main['3d'].appendChild(threeBox); pipBody.appendChild(planBox); pipT.textContent = 'แปลน · คลิกเพื่อวาด'; pip.hidden = false; }
    else if (v === 'elev' && PRO){ main['3d'].appendChild(threeBox); pipBody.appendChild(planBox); pipT.textContent = 'แปลน · ลากเส้นตัดสีแดงได้'; pip.hidden = false; }
    else { pip.hidden = true; }
    q('.a-stage').classList.toggle('has-pip', !pip.hidden);
    try { localStorage.setItem('moe-app-view', v); } catch (e) {}
  }
  app.addEventListener('click', function(e){
    var b = e.target.closest('[data-v]'); if (b && app.contains(b)) { show(b.dataset.v); return; }
    if (e.target.closest('.a-pip .swap')) { show(cur === 'plan' ? '3d' : 'plan'); return; }
    var t = e.target.closest('[data-tog]'); if (t) { var p = q('.' + t.dataset.tog); var o = !p.classList.contains('open'); app.querySelectorAll('.fl').forEach(function(x){ x.classList.remove('open'); }); p.classList.toggle('open', o); return; }
    if (e.target.closest('.fl > h2 button')) e.target.closest('.fl').classList.remove('open');
  });
  var saved = 'plan'; try { saved = localStorage.getItem('moe-app-view') || 'plan'; } catch (e) {}
  show(saved === 'elev' ? 'plan' : saved);

  // ---------- tool icons + current-tool header ----------
  var modes = $('modes');
  function deco(){
    modes.querySelectorAll('label').forEach(function(l){ if (l.querySelector('.ic')) return; var v = (l.getAttribute('for') || '').replace('md_', ''); l.insertAdjacentHTML('afterbegin', ic(v, 22)); });
    var c = modes.querySelector('input:checked'); if (!c) return;
    var lab = modes.querySelector('label[for="' + c.id + '"]');
    q('.pk-h .mi').innerHTML = ic(c.value, 18); q('.pk-h .mn').textContent = lab ? lab.textContent.trim() : '';
  }
  new MutationObserver(deco).observe(modes, { childList: true }); modes.addEventListener('change', function(){ deco(); if (cur !== 'plan' && cur !== '3d') show('plan'); }); deco();
  // picking a tool while looking at BOQ / elevations brings the plan back
  modes.addEventListener('click', function(){ if (cur === 'boq' || cur === 'elev') show('plan'); });

  // ---------- totals card ----------
  var tot = $('kTot'), area = $('kArea'), psm = $('kPsm');
  function card(){ q('.a-bq .t').textContent = tot.textContent; q('.a-bq .s').textContent = (area ? area.textContent : '') + (psm ? ' · ' + psm.textContent : ''); }
  [tot, area, psm].forEach(function(el){ if (el) new MutationObserver(card).observe(el, { childList: true, characterData: true, subtree: true }); }); card();

  // ---------- PRO locks: elevations, copy / export ----------
  var modal = document.createElement('div'); modal.className = 'pro-modal'; modal.hidden = true;
  modal.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-labelledby="pm-h">' + proTag + '<h2 id="pm-h">ฟีเจอร์นี้อยู่ใน PRO · เปิดเร็วๆ นี้</h2><p>PRO จะปลดล็อกรูปด้าน 4 ด้าน รูปตัด และส่งออก BOQ เป็น Excel / PDF ลงชื่อรอไว้ แล้วจะแจ้งเมื่อเปิด</p><div class="actions"><a class="a-btn pri" href="' + PRO_URL + '">ลงชื่อรอ PRO</a><button type="button" class="a-btn">ปิด</button></div></div>';
  document.body.appendChild(modal);
  var openPro = function(){ modal.hidden = false; modal.querySelector('a').focus(); };
  modal.addEventListener('click', function(e){ if (e.target === modal || e.target.matches('button')) modal.hidden = true; });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { modal.hidden = true; app.querySelectorAll('.fl').forEach(function(x){ x.classList.remove('open'); }); } });
  var copy = $('copy'); if (copy && !PRO) copy.insertAdjacentHTML('beforeend', ' ' + proTag);
  if (PRO) { document.documentElement.classList.add('is-pro'); var lg = q('.a-logo'); if (lg) lg.insertAdjacentHTML('afterend', '<a class="pro-own" href="?pro=off" title="กดเพื่อปิดโหมด PRO ในเครื่องนี้">PRO · เจ้าของ</a>'); }
  document.addEventListener('click', function(e){
    if (!e.target.closest) return;
    var t = e.target.closest('#copy, [data-pro]');
    if (!t) return;
    if (PRO) { if (t.dataset.pro === 'export') { e.preventDefault(); var c = $('copy'); if (c) c.click(); } return; }
    e.preventDefault(); e.stopImmediatePropagation(); openPro();
  }, true);


  // ---------- new project dialog ----------
  var np = document.createElement('div'); np.className = 'pro-modal np-modal'; np.hidden = true;
  np.innerHTML = '<form class="box np" role="dialog" aria-modal="true" aria-labelledby="np-h">' +
    '<h2 id="np-h">เริ่มโปรเจกต์ใหม่</h2>' +
    '<label>ชื่อโปรเจกต์<input name="nm" type="text" value="บ้านใหม่" maxlength="60"></label>' +
    '<div class="np-grid"><label>ระยะกริดแกน X (ม.) <small>เว้นวรรคคั่น · ใช้ 3*4 ได้</small><input name="xs" type="text" value="4 4" inputmode="decimal"></label>' +
    '<label>ระยะกริดแกน Y (ม.)<input name="ys" type="text" value="4 4" inputmode="decimal"></label></div>' +
    '<div class="np-row"><label>จำนวนชั้น<select name="fl"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>' +
    '<label>สูงชั้นละ (ม.)<input name="h" type="text" value="3.0" inputmode="decimal"></label></div>' +
    '<fieldset><legend>เริ่มจาก</legend>' +
      '<label class="np-opt"><input type="radio" name="tpl" value="blank" checked><span><b>ว่าง</b> ไม่มีอะไรเลย เริ่มจากกำหนดเส้นกริดเอง</span></label>' +
      '<label class="np-opt"><input type="radio" name="tpl" value="outer"><span><b>ผนังรอบนอก</b> + หน้าต่าง + ประตู 1 บาน</span></label>' +
      '<label class="np-opt"><input type="radio" name="tpl" value="sample"><span><b>บ้านตัวอย่าง</b> ผนัง ห้องน้ำ งานระบบ</span></label>' +
    '</fieldset>' +
    '<p class="np-err" role="alert"></p>' +
    '<p class="np-warn">แบบที่วาดอยู่ตอนนี้จะถูกแทนที่</p>' +
    '<div class="np-act"><button type="submit" class="a-btn pri">สร้างโปรเจกต์</button><button type="button" class="a-btn np-x">ยกเลิก</button></div></form>';
  document.body.appendChild(np);
  var npf = np.querySelector('form');
  var parseSp = function(t){ var out = []; String(t).trim().split(/[\s,]+/).forEach(function(tok){ if (!tok) return; var m = tok.match(/^(\d+)\s*[*x×]\s*([\d.]+)$/); if (m) { for (var i = 0; i < +m[1]; i++) out.push(+m[2]); } else out.push(parseFloat(tok)); }); return out; };
  var syncNP = function(){ npf.querySelector('.np-grid').hidden = npf.querySelector('[name=tpl]:checked').value === 'blank'; };
  npf.addEventListener('change', syncNP);
  var openNP = function(){ syncNP(); np.hidden = false; npf.querySelector('[name=nm]').select(); npf.querySelector('.np-err').textContent = ''; };
  app.addEventListener('click', function(e){ if (e.target.closest('.a-new')) openNP(); });
  np.addEventListener('click', function(e){ if (e.target === np || e.target.closest('.np-x')) np.hidden = true; });
  npf.addEventListener('submit', function(e){
    e.preventDefault(); var fd = new FormData(npf), err = npf.querySelector('.np-err');
    var blank = fd.get('tpl') === 'blank', xs = blank ? [4] : parseSp(fd.get('xs')), ys = blank ? [4] : parseSp(fd.get('ys')), bad = function(a){ return !a.length || a.length > 10 || a.some(function(v){ return !isFinite(v) || v < 0.5 || v > 15; }); };
    if (bad(xs)) { err.textContent = 'ระยะแกน X ไม่ถูกต้อง: ใส่ 1–10 ช่วง ช่วงละ 0.5–15 ม.'; return; }
    if (bad(ys)) { err.textContent = 'ระยะแกน Y ไม่ถูกต้อง: ใส่ 1–10 ช่วง ช่วงละ 0.5–15 ม.'; return; }
    var h = parseFloat(fd.get('h')); if (!(h >= 2.2 && h <= 6)) { err.textContent = 'ความสูงชั้นใส่ได้ 2.2–6 ม.'; return; }
    if (!window.MOE_newProject || !window.MOE_newProject({ xs: xs, ys: ys, floors: +fd.get('fl'), h: h, tpl: fd.get('tpl') })) { err.textContent = 'สร้างไม่สำเร็จ ลองใหม่อีกครั้ง'; return; }
    var nm = String(fd.get('nm') || '').trim() || 'บ้านใหม่'; q('.pname').textContent = nm; document.title = nm + ' · วาดแปลนออก BOQ | MOE BOQ';
    np.hidden = true; show('plan'); PJ.create(nm);
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') np.hidden = true; });


  // ---------- projects: local save + start screen ----------
  var LS = { get: function(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function(k, v){ try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del: function(k){ try { localStorage.removeItem(k); } catch (e) {} } };
  var PJ = {
    cur: null, busy: false, t: 0,
    list: function(){ try { return JSON.parse(LS.get('moe-proj-index')) || []; } catch (e) { return []; } },
    saveList: function(l){ LS.set('moe-proj-index', JSON.stringify(l)); },
    meta: function(){ var t = $('kTot'), a = $('kArea'); return { total: t ? t.textContent : '', area: a ? a.textContent : '' }; },
    save: function(){
      if (!PJ.cur || !window.MOE_getState) return;
      var st = window.MOE_getState(), m = PJ.meta(), ok = LS.set('moe-proj-' + PJ.cur.id, JSON.stringify(st));
      var l = PJ.list().filter(function(x){ return x.id !== PJ.cur.id; });
      l.unshift({ id: PJ.cur.id, name: PJ.cur.name, updated: Date.now(), total: m.total, area: m.area, thumb: (window.MOE_thumb && window.MOE_thumb()) || '' });
      PJ.saveList(l); LS.set('moe-proj-last', PJ.cur.id);
      q('.psave').textContent = ok ? '· บันทึกแล้ว' : '· บันทึกไม่ได้ (พื้นที่เบราว์เซอร์เต็ม)';
    },
    quiet: 0,
    later: function(){ if (!PJ.cur || PJ.busy || Date.now() < PJ.quiet) return; q('.psave').textContent = '· กำลังบันทึก…'; clearTimeout(PJ.t); PJ.t = setTimeout(PJ.save, 900); },
    setName: function(nm){ PJ.cur.name = nm; q('.pname').textContent = nm; document.title = nm + ' · วาดแปลนออก BOQ | MOE BOQ'; },
    create: function(nm){ PJ.cur = { id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: nm }; PJ.setName(nm); PJ.save(); hideStart(); },
    open: function(id){ var raw = LS.get('moe-proj-' + id), it = PJ.list().filter(function(x){ return x.id === id; })[0]; if (!raw || !it) { alertNote('เปิดโปรเจกต์นี้ไม่ได้ ข้อมูลอาจถูกลบไปแล้ว'); return; }
      var st; try { st = JSON.parse(raw); } catch (e) { alertNote('ไฟล์โปรเจกต์เสียหาย'); return; }
      PJ.busy = true; var ok = window.MOE_setState && window.MOE_setState(st); PJ.busy = false; if (!ok) { alertNote('เปิดโปรเจกต์นี้ไม่ได้'); return; } PJ.quiet = Date.now() + 400;
      PJ.cur = { id: id, name: it.name }; PJ.setName(it.name); q('.psave').textContent = '· บันทึกแล้ว'; LS.set('moe-proj-last', id); hideStart(); show('plan'); },
    remove: function(id){ PJ.saveList(PJ.list().filter(function(x){ return x.id !== id; })); LS.del('moe-proj-' + id); if (PJ.cur && PJ.cur.id === id) PJ.cur = null; renderStart(); },
    rename: function(id, nm){ var l = PJ.list(); l.forEach(function(x){ if (x.id === id) x.name = nm; }); PJ.saveList(l); if (PJ.cur && PJ.cur.id === id) PJ.setName(nm); renderStart(); },
    download: function(id){ var raw = id ? LS.get('moe-proj-' + id) : JSON.stringify(window.MOE_getState()), it = id ? PJ.list().filter(function(x){ return x.id === id; })[0] : PJ.cur;
      if (!raw) return; var nm = (it && it.name) || 'โปรเจกต์';
      var blob = new Blob([JSON.stringify({ app: 'MOE BOQ', type: 'moeboq', v: 1, name: nm, saved: new Date().toISOString(), state: JSON.parse(raw) }, null, 1)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nm.replace(/[\\/:*?"<>|]+/g, '_') + '.moeboq'; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500); },
    importFile: function(file){ var r = new FileReader(); r.onload = function(){ var d; try { d = JSON.parse(r.result); } catch (e) { alertNote('ไฟล์นี้ไม่ใช่ไฟล์ .moeboq'); return; }
      var st = d && d.state ? d.state : d; PJ.busy = true; var ok = window.MOE_setState && window.MOE_setState(st); PJ.busy = false;
      if (!ok) { alertNote('เปิดไฟล์นี้ไม่ได้ ไฟล์อาจไม่ใช่ของ MOE BOQ'); return; }
      PJ.create((d && d.name) || file.name.replace(/\.(moeboq|json)$/i, '')); show('plan'); }; r.readAsText(file); }
  };
  window.MOE_onChange = function(){ PJ.later(); };
  var alertNote = function(msg){ var n = st.querySelector('.st-note'); if (n) { n.textContent = msg; n.hidden = false; setTimeout(function(){ n.hidden = true; }, 4000); } };
  var ago = function(t){ var d = (Date.now() - t) / 1000; if (d < 60) return 'เมื่อสักครู่'; if (d < 3600) return Math.floor(d / 60) + ' นาทีที่แล้ว'; if (d < 86400) return Math.floor(d / 3600) + ' ชม.ที่แล้ว'; if (d < 172800) return 'เมื่อวาน'; if (d < 604800) return Math.floor(d / 86400) + ' วันก่อน'; return new Date(t).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }); };
  var esc = function(t){ return String(t).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TPLS = [['blank', 'ว่าง', 'ไม่มีอะไรเลย เริ่มจากกำหนดกริด', 'tpl-blank.jpg', 1], ['outer', 'ผนังรอบนอก', 'กริด + ผนัง หน้าต่าง ประตู', 'tpl-outer.jpg', 1], ['sample', 'บ้านชั้นเดียว', 'ห้องน้ำ งานระบบครบ', 'tpl-house1.jpg', 1], ['sample', 'บ้าน 2 ชั้น', 'ผนัง ห้องน้ำ 2 ชั้น', 'tpl-house2.jpg', 2]];
  var st = document.createElement('div'); st.className = 'start'; st.setAttribute('role', 'dialog'); st.setAttribute('aria-label', 'หน้าเริ่มโปรเจกต์');
  st.innerHTML = '<div class="st-top"><a class="a-logo" href="../"><i></i>MOE BOQ</a><span class="a-sp"></span><button type="button" class="a-btn st-close" hidden>กลับไปที่โปรเจกต์ ✕</button></div>' +
    '<div class="st-body"><aside class="st-side"><button type="button" class="a-btn pri st-new">' + ic('plus', 16) + 'โปรเจกต์ใหม่</button>' +
      '<button type="button" class="st-nav on" data-st="home">' + ic('home', 16) + 'หน้าแรก</button><button type="button" class="st-nav" data-st="all">' + ic('folder', 16) + 'โปรเจกต์ของฉัน</button>' +
      '<button type="button" class="st-nav st-openf">' + ic('upload', 16) + 'เปิดไฟล์ .moeboq</button><button type="button" class="st-nav st-sample">' + ic('home', 16) + 'ลองบ้านตัวอย่าง</button>' +
      '<p class="st-count"></p><input type="file" class="st-file" accept=".moeboq,.json,application/json" hidden></aside>' +
    '<main class="st-main"><p class="st-note" role="status" hidden></p><section class="st-sec st-tpl"><h2>เริ่มโปรเจกต์ใหม่</h2><div class="st-grid t5">' +
      TPLS.map(function(t, i){ return '<button type="button" class="st-card" data-tpl="' + i + '"><img src="../assets/' + t[3] + '" alt="" loading="lazy"><span class="t"><b>' + t[1] + '</b><small>' + t[2] + '</small></span></button>'; }).join('') +
      '<button type="button" class="st-card st-openf st-of">' + ic('upload', 28) + '<b>เปิดไฟล์</b><small>.moeboq จากเครื่อง</small></button></div></section>' +
    '<section class="st-sec"><h2 class="st-rh">โปรเจกต์ล่าสุด</h2><div class="st-grid t4 st-recent"></div></section></main></div>';
  document.body.appendChild(st);
  var view = 'home';
  function renderStart(){
    var l = PJ.list(), box = st.querySelector('.st-recent');
    st.querySelector('.st-count').textContent = 'บันทึกในเบราว์เซอร์นี้ · ' + l.length + ' โปรเจกต์';
    st.querySelector('.st-tpl').hidden = view === 'all'; st.querySelector('.st-rh').textContent = view === 'all' ? 'โปรเจกต์ของฉัน (' + l.length + ')' : 'โปรเจกต์ล่าสุด';
    st.querySelectorAll('[data-st]').forEach(function(b){ b.classList.toggle('on', b.dataset.st === view); });
    var shown = view === 'all' ? l : l.slice(0, 8);
    box.innerHTML = shown.length ? shown.map(function(p){ return '<div class="st-card st-p" data-id="' + p.id + '"><button type="button" class="st-open" data-open="' + p.id + '">' +
      (p.thumb ? '<img src="' + p.thumb + '" alt="">' : '<span class="st-ph">' + ic('home', 34) + '</span>') + '<span class="t"><b>' + esc(p.name) + '</b><small>' + ago(p.updated) + (p.total ? ' · ' + esc(p.total) : '') + '</small></span></button>' +
      '<span class="st-acts"><button type="button" title="เปลี่ยนชื่อ" data-ren="' + p.id + '">' + ic('pen', 15) + '</button><button type="button" title="บันทึกเป็นไฟล์" data-dl="' + p.id + '">' + ic('download', 15) + '</button><button type="button" title="ลบ" data-del="' + p.id + '">' + ic('trash', 15) + '</button></span></div>'; }).join('')
      : '<p class="st-empty">ยังไม่มีโปรเจกต์ที่บันทึกไว้ · เริ่มจากเทมเพลตด้านบน หรือเปิดไฟล์ .moeboq</p>';
    st.querySelector('.st-close').hidden = !PJ.cur;
  }
  function showStart(){ if (PJ.cur) PJ.save(); view = 'home'; renderStart(); st.hidden = false; document.documentElement.classList.add('st-on'); }
  function hideStart(){ st.hidden = true; document.documentElement.classList.remove('st-on'); }
  var openNPWith = function(tpl, floors){ openNP(); var r = npf.querySelector('[name=tpl][value="' + tpl + '"]'); if (r) r.checked = true; npf.querySelector('[name=fl]').value = String(floors || 1); if (tpl !== 'blank') { npf.querySelector('[name=xs]').value = '4 4 3.5'; npf.querySelector('[name=ys]').value = '4 4'; } syncNP(); };
  st.addEventListener('click', function(e){
    var t = e.target.closest('button'); if (!t) return;
    if (t.classList.contains('st-new')) return openNPWith('blank', 1);
    if (t.dataset.tpl) { var T = TPLS[+t.dataset.tpl]; return openNPWith(T[0], T[4]); }
    if (t.classList.contains('st-openf')) return st.querySelector('.st-file').click();
    if (t.classList.contains('st-sample')) { window.MOE_newProject({ xs: [4, 4, 3.5], ys: [4, 4], floors: 1, h: 3, tpl: 'sample' }); PJ.create('บ้านตัวอย่าง'); show('plan'); return; }
    if (t.classList.contains('st-close')) return hideStart();
    if (t.dataset.st) { view = t.dataset.st; return renderStart(); }
    if (t.dataset.open) return PJ.open(t.dataset.open);
    if (t.dataset.dl) return PJ.download(t.dataset.dl);
    if (t.dataset.ren) { var it = PJ.list().filter(function(x){ return x.id === t.dataset.ren; })[0]; var nm = window.prompt('ชื่อโปรเจกต์ใหม่', it ? it.name : ''); if (nm && nm.trim()) PJ.rename(t.dataset.ren, nm.trim().slice(0, 60)); return; }
    if (t.dataset.del) { var it2 = PJ.list().filter(function(x){ return x.id === t.dataset.del; })[0]; if (window.confirm('ลบโปรเจกต์ "' + (it2 ? it2.name : '') + '" ออกจากเบราว์เซอร์นี้? ลบแล้วกู้คืนไม่ได้')) PJ.remove(t.dataset.del); return; }
  });
  st.querySelector('.st-file').addEventListener('change', function(e){ var f = e.target.files && e.target.files[0]; if (f) PJ.importFile(f); e.target.value = ''; });
  app.addEventListener('click', function(e){ if (e.target.closest('.a-home')) showStart(); if (e.target.closest('.a-dl')) { if (!PJ.cur) PJ.create(q('.pname').textContent || 'โปรเจกต์'); PJ.download(PJ.cur.id); } });
  window.addEventListener('beforeunload', function(){ if (PJ.cur) { clearTimeout(PJ.t); PJ.save(); } });
  showStart();

  // first-visit tip
  var tip = 0; try { tip = +localStorage.getItem('moe-app-tip'); } catch (e) {}
  if (!tip) { var hint = $('mhint'); if (hint) hint.insertAdjacentHTML('beforebegin', '<p class="tipx" style="margin:0;padding:8px 10px;border-radius:8px;background:rgba(120,1,1,.12);color:var(--a);font-size:12.5px;font-weight:600">เลือกเครื่องมือจากแถบล่าง แล้วคลิกในแปลนเพื่อวาด · ดูผลใน 3D มุมซ้ายล่าง</p>'); try { localStorage.setItem('moe-app-tip', '1'); } catch (e) {} }
})();
