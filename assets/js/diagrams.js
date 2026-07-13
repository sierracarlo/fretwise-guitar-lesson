/* ============================================================
   Portugese Band — SVG diagram engine
   Every diagram is generated from data. Degree colors are
   fixed course-wide:
   Root = blue, 3rd = green, 5th = orange, 7th = purple,
   extensions = yellow, other tones = neutral.
   ============================================================ */

const DEGREE_COLORS = {
  R:   'var(--deg-root)',
  '1': 'var(--deg-root)',
  b2:  'var(--deg-ext)',
  '2': 'var(--deg-other)',
  b3:  'var(--deg-third)',
  '3': 'var(--deg-third)',
  '4': 'var(--deg-other)',
  b5:  'var(--deg-fifth)',
  '5': 'var(--deg-fifth)',
  '#5': 'var(--deg-fifth)',
  b6:  'var(--deg-other)',
  '6': 'var(--deg-other)',
  bb7: 'var(--deg-seventh)',
  b7:  'var(--deg-seventh)',
  '7': 'var(--deg-seventh)',
  '9': 'var(--deg-ext)',
  '11': 'var(--deg-ext)',
  '13': 'var(--deg-ext)',
};

const NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const STRING_TUNING = [4, 9, 14, 19, 23, 28]; // semitones from low E (E=4 rel C) low→high: E A D G B E
// index 0 = low E string (drawn at bottom)

function noteAt(stringIdx, fret) {
  return NOTE_NAMES[(STRING_TUNING[stringIdx] + fret) % 12];
}

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

/* ------------------------------------------------------------
   Fretboard diagram
   opts = {
     startFret, endFret,
     notes: [{ string: 0-5 (0 = low E), fret, degree, finger, label }],
     title, showNoteNames (bool), interactive (bool)
   }
   ------------------------------------------------------------ */
function fretboardSVG(opts) {
  const start = opts.startFret ?? 0;
  const end = opts.endFret ?? Math.max(5, ...(opts.notes||[]).map(n=>n.fret));
  const fretCount = end - start + 1;
  const fw = 76;                 // fret width
  const sh = 34;                 // string gap
  const left = 56, top = 40;
  const width = left + fretCount * fw + 30;
  const height = top + 5 * sh + 58;
  const inlays = [3,5,7,9,15,17,19,21];

  let s = `<svg class="diagram fretboard-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title||'Fretboard diagram')}">`;

  // board background
  s += `<rect x="${left}" y="${top-14}" width="${fretCount*fw}" height="${5*sh+28}" rx="8" fill="var(--board)"/>`;

  // fret wires
  for (let f = 0; f <= fretCount; f++) {
    const x = left + f * fw;
    const isNut = (start === 0 && f === 0);
    s += `<line x1="${x}" y1="${top-14}" x2="${x}" y2="${top+5*sh+14}" stroke="${isNut?'var(--nut)':'var(--fretwire)'}" stroke-width="${isNut?6:2}" ${isNut?'stroke-linecap="round"':''}/>`;
  }

  // inlay dots + fret numbers
  for (let f = 1; f <= fretCount; f++) {
    const fretNum = start + f;
    const cx = left + (f - .5) * fw;
    if (inlays.includes(fretNum))
      s += `<circle cx="${cx}" cy="${top + 2.5*sh}" r="5" fill="var(--inlay)"/>`;
    if (fretNum === 12)
      s += `<circle cx="${cx}" cy="${top + 1.5*sh}" r="5" fill="var(--inlay)"/><circle cx="${cx}" cy="${top + 3.5*sh}" r="5" fill="var(--inlay)"/>`;
    s += `<text x="${cx}" y="${height-16}" text-anchor="middle" class="svg-caption">${fretNum}</text>`;
  }

  // strings (draw high e at top → string index 5 at top)
  const stringNames = ['E','A','D','G','B','e'];
  for (let i = 0; i < 6; i++) {
    const y = top + (5 - i) * sh;
    s += `<line x1="${left}" y1="${y}" x2="${left + fretCount*fw}" y2="${y}" stroke="var(--string)" stroke-width="${2.4 - i*0.25}"/>`;
    s += `<text x="${left-22}" y="${y+4}" text-anchor="middle" class="svg-string">${stringNames[i]}</text>`;
  }

  // notes
  (opts.notes||[]).forEach(n => {
    const y = top + (5 - n.string) * sh;
    const rel = n.fret - start;
    const x = n.fret === 0 && start === 0 ? left - 0.001 + 0 : left + (rel - .5) * fw;
    const cx = (n.fret === 0 && start === 0) ? left - 30 : x;
    const color = DEGREE_COLORS[n.degree] || 'var(--deg-other)';
    const label = n.label ?? (opts.showNoteNames ? noteAt(n.string, n.fret) : (n.finger ?? n.degree));
    const ring = (n.degree === 'R' || n.degree === '1') ? `<circle cx="${cx}" cy="${y}" r="17" fill="none" stroke="${color}" stroke-opacity=".45" stroke-width="2"/>` : '';
    const data = opts.interactive ? `data-note="${noteAt(n.string,n.fret)}" data-degree="${esc(n.degree)}" class="fb-note"` : '';
    s += `<g ${data}>${ring}<circle cx="${cx}" cy="${y}" r="13" fill="${color}"/><text x="${cx}" y="${y+4.5}" text-anchor="middle" class="svg-note">${esc(label)}</text></g>`;
  });

  s += `</svg>`;
  if (opts.title) s = `<figure class="fig"><figcaption>${esc(opts.title)}</figcaption>${s}${degreeLegend(opts.notes)}</figure>`;
  return s;
}

function degreeLegend(notes){
  if(!notes) return '';
  const cats = new Set();
  notes.forEach(n=>{
    const d = n.degree;
    if(d==='R'||d==='1') cats.add('root');
    else if(d==='3'||d==='b3') cats.add('third');
    else if(d==='5'||d==='b5'||d==='#5') cats.add('fifth');
    else if(String(d).includes('7')) cats.add('seventh');
    else if(['9','11','13','b2'].includes(d)) cats.add('ext');
    else cats.add('other');
  });
  const label = {root:'Root', third:'3rd', fifth:'5th', seventh:'7th', ext:'Extension', other:'Scale tone'};
  let h = '<div class="legend">';
  ['root','third','fifth','seventh','ext','other'].forEach(c=>{
    if(cats.has(c)) h += `<span class="legend-item"><span class="dot dot-${c}"></span>${label[c]}</span>`;
  });
  return h + '</div>';
}

/* ------------------------------------------------------------
   Piano keyboard — highlights notes with degrees
   opts = { notes: {C:'R', D:'2', ...}, octaves, title }
   ------------------------------------------------------------ */
function keyboardSVG(opts) {
  const octaves = opts.octaves ?? 1;
  const wk = 46, wkh = 150, bk = 28, bkh = 92;
  const whites = ['C','D','E','F','G','A','B'];
  const blacksAfter = { C:'C#', D:'D#', F:'F#', G:'G#', A:'A#' };
  const width = octaves * 7 * wk + 2, height = wkh + 40;
  let s = `<svg class="diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.title||'Keyboard diagram')}">`;
  // whites
  for (let o = 0; o < octaves; o++) whites.forEach((w, i) => {
    const x = (o*7+i)*wk + 1;
    const deg = opts.notes?.[w];
    const fill = deg ? (DEGREE_COLORS[deg]||'var(--deg-other)') : 'var(--key-white)';
    s += `<rect x="${x}" y="1" width="${wk-2}" height="${wkh}" rx="5" fill="${fill}" stroke="var(--key-border)"/>`;
    s += `<text x="${x+wk/2-1}" y="${wkh-12}" text-anchor="middle" class="${deg?'svg-note':'svg-keylabel'}">${w}</text>`;
    if (deg) s += `<text x="${x+wk/2-1}" y="${wkh+26}" text-anchor="middle" class="svg-caption">${esc(deg)}</text>`;
  });
  // blacks
  for (let o = 0; o < octaves; o++) whites.forEach((w, i) => {
    const b = blacksAfter[w];
    if (!b) return;
    const x = (o*7+i)*wk + wk - bk/2;
    const deg = opts.notes?.[b];
    const fill = deg ? (DEGREE_COLORS[deg]||'var(--deg-other)') : 'var(--key-black)';
    s += `<rect x="${x}" y="1" width="${bk}" height="${bkh}" rx="4" fill="${fill}" stroke="var(--key-border)"/>`;
    if (deg) s += `<text x="${x+bk/2}" y="${bkh-10}" text-anchor="middle" class="svg-note" font-size="11">${b}</text>`;
  });
  s += `</svg>`;
  if (opts.title) s = `<figure class="fig"><figcaption>${esc(opts.title)}</figcaption>${s}</figure>`;
  return s;
}

/* ------------------------------------------------------------
   Circle of Fifths — interactive
   ------------------------------------------------------------ */
function circleOfFifthsSVG() {
  const majors = ['C','G','D','A','E','B','F#','Db','Ab','Eb','Bb','F'];
  const minors = ['Am','Em','Bm','F#m','C#m','G#m','D#m','Bbm','Fm','Cm','Gm','Dm'];
  const sigs   = ['0','1♯','2♯','3♯','4♯','5♯','6♯','5♭','4♭','3♭','2♭','1♭'];
  const size = 460, c = size/2;
  let s = `<svg class="diagram cof" viewBox="0 0 ${size} ${size}" role="img" aria-label="Circle of Fifths">`;
  s += `<circle cx="${c}" cy="${c}" r="200" fill="var(--surface-2)" stroke="var(--hairline)"/>`;
  s += `<circle cx="${c}" cy="${c}" r="128" fill="var(--surface)" stroke="var(--hairline)"/>`;
  s += `<circle cx="${c}" cy="${c}" r="66" fill="var(--surface-3)" stroke="var(--hairline)"/>`;
  majors.forEach((m, i) => {
    const a = (i * 30 - 90) * Math.PI/180;
    const mx = c + Math.cos(a)*165, my = c + Math.sin(a)*165;
    const nx = c + Math.cos(a)*98,  ny = c + Math.sin(a)*98;
    s += `<g class="cof-seg" data-key="${m}" data-minor="${minors[i]}" data-sig="${sigs[i]}" tabindex="0" role="button" aria-label="${m} major">`;
    s += `<circle cx="${mx}" cy="${my}" r="26" class="cof-major"/>`;
    s += `<text x="${mx}" y="${my+5}" text-anchor="middle" class="svg-cof-major">${m}</text>`;
    s += `<text x="${nx}" y="${ny+4}" text-anchor="middle" class="svg-cof-minor">${minors[i]}</text></g>`;
  });
  s += `<text x="${c}" y="${c-6}" text-anchor="middle" class="svg-cof-center" id="cofKey">C major</text>`;
  s += `<text x="${c}" y="${c+18}" text-anchor="middle" class="svg-caption" id="cofInfo">0 sharps · Am relative</text>`;
  s += `</svg>`;
  return `<figure class="fig"><figcaption>Circle of Fifths — tap any key</figcaption>${s}</figure>`;
}

/* ------------------------------------------------------------
   Interval ladder (semitone diagram)
   steps = [{from,to,type:'W'|'H'}]
   ------------------------------------------------------------ */
function stepLadderSVG(notes, steps, title) {
  const n = notes.length, gap = 84, left = 44;
  const width = left*2 + (n-1)*gap, height = 128;
  let s = `<svg class="diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title||'Step pattern')}">`;
  for (let i = 0; i < n-1; i++) {
    const x1 = left + i*gap, x2 = left + (i+1)*gap;
    const t = steps[i];
    const col = t === 'W' ? 'var(--accent)' : 'var(--deg-fifth)';
    s += `<path d="M ${x1} 64 Q ${(x1+x2)/2} ${t==='W'?14:38} ${x2} 64" fill="none" stroke="${col}" stroke-width="2.5"/>`;
    s += `<text x="${(x1+x2)/2}" y="${t==='W'?30:50}" text-anchor="middle" class="svg-step" fill="${col}">${t}</text>`;
  }
  notes.forEach((nt, i) => {
    const x = left + i*gap;
    const isRoot = i===0 || i===n-1;
    s += `<circle cx="${x}" cy="70" r="18" fill="${isRoot?'var(--deg-root)':'var(--surface-3)'}" stroke="var(--hairline)"/>`;
    s += `<text x="${x}" y="75" text-anchor="middle" class="svg-note">${esc(nt)}</text>`;
    s += `<text x="${x}" y="112" text-anchor="middle" class="svg-caption">${i+1}</text>`;
  });
  s += `</svg>`;
  return `<figure class="fig"><figcaption>${esc(title||'')}</figcaption>${s}<div class="legend"><span class="legend-item"><span class="dot" style="background:var(--accent)"></span>W = whole step (2 frets)</span><span class="legend-item"><span class="dot dot-fifth"></span>H = half step (1 fret)</span></div></figure>`;
}

/* ------------------------------------------------------------
   Chord construction stack (root/3rd/5th/7th blocks)
   ------------------------------------------------------------ */
function chordStackSVG(title, tones){ // tones = [{name, degree, semis}]
  const w = 380, rowH = 52, height = tones.length*rowH + 24;
  let s = `<svg class="diagram" viewBox="0 0 ${w} ${height}" role="img" aria-label="${esc(title)}">`;
  tones.slice().reverse().forEach((t, i) => {
    const y = 12 + i*rowH;
    const col = DEGREE_COLORS[t.degree] || 'var(--deg-other)';
    s += `<rect x="12" y="${y}" width="260" height="${rowH-10}" rx="10" fill="${col}" fill-opacity=".18" stroke="${col}"/>`;
    s += `<circle cx="42" cy="${y+(rowH-10)/2}" r="13" fill="${col}"/><text x="42" y="${y+(rowH-10)/2+4.5}" text-anchor="middle" class="svg-note">${esc(t.degree)}</text>`;
    s += `<text x="68" y="${y+(rowH-10)/2+5}" class="svg-body">${esc(t.name)}</text>`;
    s += `<text x="284" y="${y+(rowH-10)/2+5}" class="svg-caption">${esc(t.semis)}</text>`;
  });
  s += `</svg>`;
  return `<figure class="fig"><figcaption>${esc(title)}</figcaption>${s}</figure>`;
}

/* Simple horizontal flow diagram */
function flowSVG(items, title){
  const gap = 46, boxW = 118, boxH = 46;
  const width = items.length*boxW + (items.length-1)*gap + 24, height = 78;
  let s = `<svg class="diagram" viewBox="0 0 ${width} ${height}">`;
  items.forEach((it,i)=>{
    const x = 12 + i*(boxW+gap);
    s += `<rect x="${x}" y="14" width="${boxW}" height="${boxH}" rx="12" fill="var(--surface-3)" stroke="var(--hairline)"/>`;
    s += `<text x="${x+boxW/2}" y="${14+boxH/2+5}" text-anchor="middle" class="svg-body">${esc(it)}</text>`;
    if(i<items.length-1) s += `<path d="M ${x+boxW+8} 37 h ${gap-20} m -8 -6 l 8 6 l -8 6" stroke="var(--accent)" stroke-width="2" fill="none"/>`;
  });
  s += `</svg>`;
  return `<figure class="fig">${title?`<figcaption>${esc(title)}</figcaption>`:''}${s}</figure>`;
}

window.FW_DIAGRAMS = { fretboardSVG, keyboardSVG, circleOfFifthsSVG, stepLadderSVG, chordStackSVG, flowSVG, noteAt, NOTE_NAMES };
