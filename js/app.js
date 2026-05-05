// ══════════════════════════════════════════════════════════════════
// APP.JS — Main application logic
// ══════════════════════════════════════════════════════════════════

// NOTES BUILDER
function buildNotes(){
  var nc = document.getElementById('notes-content');
  if (!nc) return;
  nc.innerHTML = NOTES_REF.map(function(sec){
    var rows = sec.items.map(function(item){ return '<tr class="notes-row"><td>' + item[0] + '</td><td>' + item[1] + '</td></tr>'; }).join('');
    return '<div class="notes-section"><div class="notes-section-title">' + sec.title + '</div><table class="notes-table">' + rows + '</table></div>';
  }).join('');
}

// ══════════════════════════════════════════════════════════════════
// STATE & CORE
// ══════════════════════════════════════════════════════════════════════════
function safeGetItem(key, fallback){
  try {
    var val = localStorage.getItem(key);
    return val === null ? fallback : val;
  } catch(e) { return fallback; }
}

function safeSetItem(key, value){
  try { localStorage.setItem(key, value); } catch(e) {}
}

var completed = new Set(JSON.parse(safeGetItem('aieng_done', '[]')));
var subChecks = JSON.parse(safeGetItem('aieng_subs', '{}'));
var testScores = JSON.parse(safeGetItem('aieng_scores', '{}'));
var totalXP = parseInt(safeGetItem('aieng_xp', '0')) || 0;
var currentTab = 'dashboard';
var currentDay = null;
var activeQuiz = null;
var quizAnswers = {};
var quizCorrect = 0;

function save(){
  safeSetItem('aieng_done', JSON.stringify([].slice.call(completed)));
  safeSetItem('aieng_subs', JSON.stringify(subChecks));
  safeSetItem('aieng_xp', String(totalXP));
}

function lvl(xp){ return Math.floor(xp / 500) + 1; }
function xpInLvl(xp){ return xp % 500; }

function recordToday(){
  var t = new Date().toDateString();
  var d = JSON.parse(safeGetItem('aieng_dates', '[]'));
  if (d.indexOf(t) === -1) { d.push(t); safeSetItem('aieng_dates', JSON.stringify(d)); }
}

function getStreak(){
  try {
    var d = JSON.parse(safeGetItem('aieng_dates', '[]'));
    if (!d.length) return 0;
    var u = Array.from(new Set(d)).sort(function(a,b){ return new Date(b) - new Date(a); });
    var s = 0;
    for (var i = 0; i < u.length; i++) {
      if (u[i] === new Date(Date.now() - i * 86400000).toDateString()) s++; else break;
    }
    return s;
  } catch(e) { return 0; }
}

function giveXP(n, lbl){
  totalXP += n; save();
  var t = document.getElementById('xp-toast');
  t.textContent = '+' + n + ' XP' + (lbl ? ' · ' + lbl : '');
  t.classList.add('show');
  setTimeout(function(){ t.classList.remove('show'); }, 2500);
  updateStats();
}

function phColor(cls){ return {core:'#00bcd4',ui:'#00e676',ai:'#b388ff',genui:'#ffab40',review:'#7aa2f7',final:'#00e676'}[cls] || '#00bcd4'; }
function phaseOf(d){ for (var i = 0; i < PHASES.length; i++) { if (d >= PHASES[i].days[0] && d <= PHASES[i].days[1]) return PHASES[i]; } return PHASES[0]; }

function updateStats(){
  var c = completed.size, s = getStreak();
  var psNum = document.getElementById('ps-num');
  var psXp = document.getElementById('ps-xp');
  var psDone = document.getElementById('ps-done');
  var bigBar = document.getElementById('big-bar');
  var barDays = document.getElementById('bar-days');
  var barPct = document.getElementById('bar-pct');
  var lvlN = document.getElementById('lvl-n');
  var lvlBar = document.getElementById('lvl-bar');
  var lvlXpNext = document.getElementById('lvl-xp-next');
  var dDone = document.getElementById('d-done');
  var dStreak = document.getElementById('d-streak');
  var dXp = document.getElementById('d-xp');
  if (psNum) psNum.textContent = s;
  if (psXp) psXp.textContent = totalXP;
  if (psDone) psDone.textContent = c;
  if (bigBar) bigBar.style.width = (c / 60 * 100) + '%';
  if (barDays) barDays.textContent = c + ' of 60 days';
  if (barPct) barPct.textContent = Math.round(c / 60 * 100) + '%';
  if (lvlN) lvlN.textContent = lvl(totalXP);
  if (lvlBar) lvlBar.style.width = (xpInLvl(totalXP) / 500 * 100) + '%';
  if (lvlXpNext) lvlXpNext.textContent = 500 - xpInLvl(totalXP);
  if (dDone) dDone.textContent = c;
  if (dStreak) dStreak.textContent = s;
  if (dXp) dXp.textContent = totalXP;
  var pr = document.getElementById('phase-rows');
  if (pr) {
    pr.innerHTML = '';
    PHASES.forEach(function(p){
      var t = p.days[1] - p.days[0] + 1, d = 0;
      for (var i = p.days[0]; i <= p.days[1]; i++) if (completed.has(i)) d++;
      var pct = Math.round(d / t * 100);
      pr.innerHTML += '<div class="phase-row"><div class="ph-dot dot-' + p.cls + '"></div><div class="ph-name">' + p.label + '</div><div class="ph-bar-wrap"><div class="ph-bar-fill fill-' + p.cls + '" style="width:' + pct + '%"></div></div><div class="ph-pct">' + pct + '%</div></div>';
    });
  }
  var hm = document.getElementById('heatmap');
  if (hm) {
    hm.innerHTML = '';
    for (var d = 1; d <= 60; d++) {
      var ph = phaseOf(d), done = completed.has(d);
      var cell = document.createElement('div');
      cell.className = 'hm-cell' + (done ? ' done' : '');
      if (done) cell.style.background = phColor(ph.cls);
      cell.title = 'Day ' + d;
      cell.onclick = (function(day){ return function(){ goToDay(day); }; })(d);
      hm.appendChild(cell);
    }
  }
  document.querySelectorAll('.sb-day').forEach(function(el){
    var d = parseInt(el.dataset.day);
    if (completed.has(d)) { el.classList.add('done'); var ck = el.querySelector('.sb-chk'); if (ck) ck.textContent = '✓'; }
  });
}

function buildSidebar(){
  var sb = document.getElementById('sb-days');
  PHASES.forEach(function(phase){
    var g = document.createElement('div'); g.className = 'sb-phase';
    g.innerHTML = '<div class="sb-ph-hdr"><div class="sb-ph-dot dot-' + phase.cls + '"></div><div class="sb-ph-lbl">' + phase.label + '</div></div><div class="sb-mini-bar"><div class="sb-mini-fill fill-' + phase.cls + '" style="width:0%"></div></div>';
    for (var d = phase.days[0]; d <= phase.days[1]; d++) {
      var dd = DAYS[d - 1], short = dd.topic.length > 28 ? dd.topic.slice(0, 28) + '…' : dd.topic;
      var item = document.createElement('div'); item.className = 'sb-day'; item.dataset.day = d;
      item.innerHTML = '<div class="sb-chk"></div><div class="sb-dn">D' + String(d).padStart(2, '0') + '</div><div class="sb-topic">' + short + '</div>';
      item.onclick = (function(day){ return function(){ goToDay(day); }; })(d);
      g.appendChild(item);
    }
    sb.appendChild(g);
  });
}

var _builtDays = {};

function buildDayCard(d){
  if (_builtDays[d]) return;
  _builtDays[d] = true;
  var container = document.getElementById('day-cards');
  var dd = DAYS[d - 1];
  var phase = phaseOf(d);
  var div = document.createElement('div');
  div.className = 'day-card'; div.id = 'dc-' + d; div.style.display = 'none';

  var vidHTML = '';
  var links = dd.links || [];
  links.forEach(function(l, li){
    var isYouTube = l.url.indexOf('youtube.com') !== -1;
    var videoId = '';
    if (isYouTube) {
      var match = l.url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
      if (match) videoId = match[1];
    }
    if (videoId) {
      vidHTML += '<div class="vid-card" onclick="toggleVideoEmbed(' + d + ',' + li + ')"><div class="vid-play-btn"><div class="vid-play-arrow"></div></div><div class="vid-info"><div class="vid-title">' + l.label + '</div><div class="vid-sub">YouTube · Click to play</div></div></div><div class="vid-iframe-wrap" id="vid-embed-' + d + '-' + li + '" style="display:none"><div class="vid-iframe-container"><iframe src="https://www.youtube.com/embed/' + videoId + '?rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></div>';
    } else {
      vidHTML += '<a class="vid-card" href="' + l.url + '" target="_blank"><div class="vid-play-btn"><div class="vid-play-arrow"></div></div><div class="vid-info"><div class="vid-title">' + l.label + '</div><div class="vid-sub">External Link</div></div></a>';
    }
  });

  var clHTML = dd.checklist.map(function(item, i){
    var k = d + '_' + i, chk = subChecks[k] ? 'checked' : '';
    return '<div class="ci ' + chk + '" id="sc-' + d + '-' + i + '" onclick="toggleSub(' + d + ',' + i + ')"><div class="ci-box"></div><div class="ci-txt">' + item + '</div></div>';
  }).join('');

  var chips = dd.practice.split('|').map(function(s){ return s.trim(); }).filter(Boolean).map(function(c){
    if (c.indexOf('=') !== -1) { var eq = c.indexOf('='); return '<span class="chip"><em>' + c.slice(0, eq).trim() + '</em> = ' + c.slice(eq + 1).trim() + '</span>'; }
    return '<span class="chip">' + c + '</span>';
  }).join('');

  div.innerHTML = '<div class="day-page"><div class="day-hdr"><div class="day-num-bg">' + d + '</div><div class="day-hdr-r"><div class="phase-badge badge-' + phase.cls + '">' + phase.label + '</div><div class="day-title">' + dd.topic + '</div><div class="day-meta">Day ' + d + ' of 60</div></div></div><div class="dc card"><div class="dc-hdr"><span class="dc-icon">▶</span><span class="dc-title">Video Resources</span></div><div class="vid-list">' + vidHTML + '</div></div><div class="dc card"><div class="dc-hdr"><span class="dc-icon">✓</span><span class="dc-title">Checklist</span></div><div class="checklist">' + clHTML + '</div></div><div class="dc card"><div class="dc-hdr"><span class="dc-icon">💡</span><span class="dc-title">Focus</span></div><div class="dc-body">' + dd.note + '</div></div><div class="dc card"><div class="dc-hdr"><span class="dc-icon">🔤</span><span class="dc-title">Terms</span></div><div class="chips">' + chips + '</div></div><div class="complete-row"><button class="complete-btn' + (completed.has(d) ? ' done' : '') + '" id="cbtn-' + d + '" onclick="toggleComplete(' + d + ')">' + (completed.has(d) ? '✓ Complete' : '○ Mark Complete (+50 XP)') + '</button><div class="nav-btns"><button class="nav-btn"' + (d === 1 ? ' disabled' : '') + ' onclick="prevDay(' + d + ')">←</button><button class="nav-btn"' + (d === 60 ? ' disabled' : '') + ' onclick="nextDay(' + d + ')">→</button></div></div></div>';
  container.appendChild(div);
}

function buildTests(){
  var grid = document.getElementById('test-grid');
  if (!grid) return;
  ALL_TESTS.forEach(function(set, i){
    var key = String(i), s = testScores[key], pct = s !== undefined ? Math.round(s / 20 * 100) : -1;
    var card = document.createElement('div'); card.className = 'test-card'; card.dataset.idx = i;
    card.innerHTML = '<div class="tc-lbl">Set ' + (i + 1) + '</div><div class="tc-title">' + set.title + '</div><div class="tc-score ' + (pct >= 80 ? 'good' : pct >= 60 ? 'ok' : pct >= 0 ? 'bad' : '') + '">' + (s !== undefined ? s + '/20 ' + pct + '%' : 'Not attempted') + '</div><div class="tc-bar"><div class="tc-bar-fill" style="width:' + (pct > 0 ? pct : 0) + '%"></div></div>';
    card.onclick = (function(idx){ return function(){ startQuiz(idx); }; })(i);
    grid.appendChild(card);
  });
}

function startQuiz(idx){
  activeQuiz = idx; quizAnswers = {}; quizCorrect = 0;
  var set = ALL_TESTS[activeQuiz];
  var LTR = ['A','B','C','D'];
  var html = '<div class="quiz-hdr"><div style="font-family:var(--serif);font-size:17px;margin-bottom:10px">' + set.title + '</div><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;height:5px;background:var(--surface2);border-radius:3px"><div id="qpf" style="height:100%;background:var(--accent);border-radius:3px;width:0%"></div></div><span style="font-size:11px;font-weight:700" id="qpc">0</span>/' + set.questions.length + ' <span style="font-size:11px;font-weight:700;color:var(--green)" id="qps">0</span> ✓</div></div>';
  set.questions.forEach(function(ques, i){
    html += '<div class="q-block"><div class="q-num">Q' + (i+1) + '/' + set.questions.length + '</div><div class="q-text">' + ques.q + '</div>';
    html += '<div style="display:flex;flex-direction:column;gap:6px">';
    ques.opts.forEach(function(o, oi){
      html += '<button class="opt" onclick="answerQ(' + i + ',' + oi + ')"><span style="font-size:11px;font-weight:700;color:var(--text3);min-width:18px">' + LTR[oi] + '.</span>' + o + '</button>';
    });
    html += '</div><div class="explanation" id="exp-' + i + '">💡 ' + ques.exp + '</div></div>';
  });
  html += '<div class="results-card" id="rc"><div class="res-score" id="r-score">—</div><div id="r-pct" style="font-size:12px;color:var(--text3);margin:8px 0">—</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px"><div class="res-card"><div class="res-card-val c-green" id="r-c">0</div><div class="res-card-lbl">Correct</div></div><div class="res-card"><div class="res-card-val c-red" id="r-w">0</div><div class="res-card-lbl">Wrong</div></div></div><div id="r-msg" style="font-size:13px;color:var(--text2);margin-bottom:16px"></div><button class="retry-btn" onclick="startQuiz(' + activeQuiz + ')">↺ Retry</button></div>';
  document.getElementById('quiz-area').innerHTML = html;
}

window.answerQ = function(qIdx, optIdx){
  if (quizAnswers[qIdx] !== undefined) return;
  var set = ALL_TESTS[activeQuiz], ques = set.questions[qIdx], correct = optIdx === ques.ans;
  quizAnswers[qIdx] = optIdx;
  if (correct) { quizCorrect++; giveXP(10, 'Correct!'); }
  var qBlock = document.querySelectorAll('.q-block')[qIdx];
  if (qBlock) {
    var btns = qBlock.querySelectorAll('.opt');
    btns.forEach(function(b, oi){
      b.disabled = true;
      if (oi === ques.ans) b.classList.add('reveal');
      if (oi === optIdx && !correct) b.classList.add('wrong');
      if (oi === optIdx && correct) b.classList.add('correct');
    });
  }
  var exp = document.getElementById('exp-' + qIdx); if (exp) exp.classList.add('show');
  var ans = Object.keys(quizAnswers).length;
  var qpf = document.getElementById('qpf'); if (qpf) qpf.style.width = (ans / set.questions.length * 100) + '%';
  var qpc = document.getElementById('qpc'); var qps = document.getElementById('qps');
  if (qpc) qpc.textContent = ans;
  if (qps) qps.textContent = quizCorrect;
  if (ans === set.questions.length) finaliseQuiz(set);
};

function finaliseQuiz(set){
  var s = quizCorrect, t = set.questions.length, pct = Math.round(s / t * 100);
  testScores[String(activeQuiz)] = s;
  safeSetItem('aieng_scores', JSON.stringify(testScores));
  var bonus = 0;
  if (pct === 100) bonus = 50; else if (pct >= 80) bonus = 25;
  giveXP(s * 10 + bonus, pct + '%');
  var rScore = document.getElementById('r-score');
  var rPct = document.getElementById('r-pct');
  var rC = document.getElementById('r-c');
  var rW = document.getElementById('r-w');
  var rc = document.getElementById('rc');
  if (rScore) rScore.textContent = s + '/' + t;
  if (rPct) rPct.textContent = pct + '% Correct';
  if (rC) rC.textContent = s;
  if (rW) rW.textContent = t - s;
  if (rc) rc.classList.add('show');
  updateStats();
}

document.addEventListener('keydown', function(e){
  if (activeQuiz === null || currentTab !== 'tests') return;
  var map = {'1':0,'2':1,'3':2,'4':3};
  if (map[e.key] !== undefined) {
    var set = ALL_TESTS[activeQuiz];
    for (var i = 0; i < set.questions.length; i++) {
      if (quizAnswers[i] === undefined) { answerQ(i, map[e.key]); break; }
    }
  }
});