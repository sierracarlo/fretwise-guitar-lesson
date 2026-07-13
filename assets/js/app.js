/* ============================================================
   Portugese Band — application shell
   Routing, sidebar, progress, quiz/flashcard engines, audio.
   ============================================================ */
(function(){
'use strict';

const LESSONS = window.FW_LESSONS;
const $ = s => document.querySelector(s);

/* ---------- progress store (localStorage, safe) ---------- */
const store = {
  read(){ try { return JSON.parse(localStorage.getItem('fw-progress')||'{}'); } catch { return {}; } },
  write(d){ try { localStorage.setItem('fw-progress', JSON.stringify(d)); } catch {} },
};
let progress = store.read();
const isDone = id => !!progress[id];
const setDone = (id, v) => { progress[id] = v; if(!v) delete progress[id]; store.write(progress); renderSidebar(); updateProgressUI(); };

/* ---------- audio (tiny synth for tappable notes) ---------- */
let audioCtx = null;
const FREQ_BASE = { C:261.63,'C#':277.18,D:293.66,'D#':311.13,E:329.63,F:349.23,'F#':369.99,G:392.0,'G#':415.30,A:440.0,'A#':466.16,B:493.88 };
function playNote(name){
  try {
    audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'triangle'; o.frequency.value = FREQ_BASE[name] || 440;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.9);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.95);
  } catch {}
}

/* ---------- sidebar ---------- */
function groupLessons(){
  const groups = [];
  let cur = null;
  LESSONS.forEach(l => {
    if (!cur || cur.part !== l.part) { cur = { part: l.part, items: [] }; groups.push(cur); }
    cur.items.push(l);
  });
  return groups;
}

function renderSidebar(){
  const nav = $('#nav');
  const activeId = location.hash.replace('#/','') || LESSONS[0].id;
  nav.innerHTML = groupLessons().map(g => `
    <div class="nav-group">
      <div class="nav-part">${g.part}</div>
      ${g.items.map(l => `
        <a class="nav-item ${l.id===activeId?'active':''} ${isDone(l.id)?'done':''}" href="#/${l.id}">
          <span class="nav-check" aria-hidden="true">${isDone(l.id)?'✓':''}</span>
          <span class="nav-title">${l.nav || l.title.split('—')[0].trim()}</span>
        </a>`).join('')}
    </div>`).join('');
}

function updateProgressUI(){
  const total = LESSONS.length;
  const done = LESSONS.filter(l => isDone(l.id)).length;
  const pct = Math.round(done/total*100);
  $('#progressFill').style.width = pct + '%';
  $('#progressLabel').textContent = `${done} / ${total} lessons · ${pct}%`;
}

/* ---------- lesson rendering ---------- */
function render(){
  const id = location.hash.replace('#/','') || LESSONS[0].id;
  const i = LESSONS.findIndex(l => l.id === id);
  const lesson = i > -1 ? LESSONS[i] : LESSONS[0];
  const prev = LESSONS[i-1], next = LESSONS[i+1];

  $('#content').innerHTML = `
    <article class="lesson">
      <header class="lesson-head">
        <div class="lesson-meta">${lesson.part} · ~${lesson.minutes} min</div>
        <h1>${lesson.title}</h1>
        <button class="complete-btn ${isDone(lesson.id)?'is-done':''}" id="completeBtn" type="button">
          <span class="cb-ring">${isDone(lesson.id)?'✓':''}</span>${isDone(lesson.id)?'Completed':'Mark complete'}
        </button>
      </header>
      ${lesson.content}
      <nav class="lesson-nav">
        ${prev?`<a class="lnav lnav-prev" href="#/${prev.id}"><span>← Previous</span><strong>${prev.title.split('—')[0].trim()}</strong></a>`:'<span></span>'}
        ${next?`<a class="lnav lnav-next" href="#/${next.id}"><span>Next lesson →</span><strong>${next.title.split('—')[0].trim()}</strong></a>`:'<span></span>'}
      </nav>
    </article>`;

  $('#completeBtn').addEventListener('click', () => { setDone(lesson.id, !isDone(lesson.id)); render(); });

  initQuizzes();
  initFlashcards();
  initCircle();
  renderSidebar();
  updateProgressUI();
  $('#main').scrollTo({top:0});
  const active = $('.nav-item.active');
  if (active) active.scrollIntoView({ block:'nearest' });
  document.body.classList.remove('nav-open');
}

/* ---------- quiz engine ---------- */
function initQuizzes(){
  document.querySelectorAll('.quiz').forEach(el => {
    const items = JSON.parse(el.dataset.quiz);
    el.innerHTML = items.map((it, qi) => `
      <div class="quiz-item" data-answer="${it.answer}">
        <p class="quiz-q">${qi+1}. ${it.q}</p>
        <div class="quiz-opts">
          ${it.options.map((o,oi)=>`<button type="button" class="quiz-opt" data-i="${oi}">${o}</button>`).join('')}
        </div>
        <p class="quiz-why hidden">${it.why}</p>
      </div>`).join('');
    el.addEventListener('click', e => {
      const btn = e.target.closest('.quiz-opt');
      if (!btn) return;
      const item = btn.closest('.quiz-item');
      if (item.classList.contains('answered')) return;
      item.classList.add('answered');
      const correct = +item.dataset.answer;
      item.querySelectorAll('.quiz-opt').forEach(b => {
        const k = +b.dataset.i;
        if (k === correct) b.classList.add('correct');
        else if (b === btn) b.classList.add('wrong');
        b.disabled = true;
      });
      item.querySelector('.quiz-why').classList.remove('hidden');
    });
  });
}

/* ---------- flashcards ---------- */
function initFlashcards(){
  document.querySelectorAll('.flashdeck').forEach(el => {
    const cards = JSON.parse(el.dataset.cards);
    let i = 0, flipped = false;
    const draw = () => {
      el.innerHTML = `
        <div class="flashcard ${flipped?'flipped':''}" role="button" tabindex="0" aria-label="Flash card, press to flip">
          <div class="fc-face fc-front">${cards[i].front}</div>
          <div class="fc-face fc-back">${cards[i].back}</div>
        </div>
        <div class="fc-controls">
          <button type="button" class="btn-ghost fc-prev">←</button>
          <span class="fc-count">${i+1} / ${cards.length}</span>
          <button type="button" class="btn-ghost fc-next">→</button>
        </div>`;
      const card = el.querySelector('.flashcard');
      const flip = () => { flipped = !flipped; card.classList.toggle('flipped', flipped); };
      card.addEventListener('click', flip);
      card.addEventListener('keydown', e => { if (e.key===' '||e.key==='Enter'){ e.preventDefault(); flip(); }});
      el.querySelector('.fc-prev').addEventListener('click', () => { i=(i-1+cards.length)%cards.length; flipped=false; draw(); });
      el.querySelector('.fc-next').addEventListener('click', () => { i=(i+1)%cards.length; flipped=false; draw(); });
    };
    draw();
  });
}

/* ---------- circle of fifths interactivity ---------- */
function initCircle(){
  document.querySelectorAll('.cof').forEach(svg => {
    const act = seg => {
      svg.querySelectorAll('.cof-seg').forEach(s=>s.classList.remove('sel'));
      seg.classList.add('sel');
      const key = svg.querySelector('#cofKey'), info = svg.querySelector('#cofInfo');
      key.textContent = seg.dataset.key + ' major';
      info.textContent = `${seg.dataset.sig==='0'?'no sharps/flats':seg.dataset.sig} · ${seg.dataset.minor} relative`;
    };
    svg.addEventListener('click', e => { const seg = e.target.closest('.cof-seg'); if (seg) act(seg); });
    svg.addEventListener('keydown', e => { const seg = e.target.closest('.cof-seg'); if (seg && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); act(seg);} });
  });
}

/* ---------- tappable fretboard notes ---------- */
document.addEventListener('click', e => {
  const n = e.target.closest('.fb-note');
  if (n) playNote(n.dataset.note);
});

/* ---------- mobile nav toggle ---------- */
$('#navToggle').addEventListener('click', () => document.body.classList.toggle('nav-open'));
$('#scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));

/* ---------- boot ---------- */
window.addEventListener('hashchange', render);
render();
})();
