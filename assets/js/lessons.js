/* ============================================================
   Portugese Band — course content
   Lessons are data. Rendering happens in app.js.
   Scale patterns are computed, never hand-typed, so every
   diagram is guaranteed correct.
   ============================================================ */
(function(){
const D = window.FW_DIAGRAMS;
const N = D.NOTE_NAMES;

/* ---------- music math ---------- */
const idx = n => N.indexOf(n.replace('Db','C#').replace('Eb','D#').replace('Gb','F#').replace('Ab','G#').replace('Bb','A#'));
const MAJOR = [0,2,4,5,7,9,11];
const NAT_MINOR = [0,2,3,5,7,8,10];
const MIN_PENT = [0,3,5,7,10];
const MAJ_PENT = [0,2,4,7,9];
const DEG_MAJOR = ['R','2','3','4','5','6','7'];
const DEG_MINOR = ['R','2','b3','4','5','b6','b7'];
const DEG_MINPENT = ['R','b3','4','5','b7'];
const DEG_MAJPENT = ['R','2','3','5','6'];

function scaleSet(root, intervals){ const r = idx(root); return intervals.map(i => (r+i)%12); }

/* All notes of a scale inside a fret window → fretboard note list */
function patternNotes(root, intervals, degrees, lo, hi){
  const set = scaleSet(root, intervals);
  const notes = [];
  for (let s = 0; s < 6; s++) for (let f = lo; f <= hi; f++) {
    const pc = (D.noteAt(s,0) === undefined) ? 0 : (N.indexOf(D.noteAt(s,f)));
    const k = set.indexOf(pc);
    if (k > -1) notes.push({ string: s, fret: f, degree: degrees[k], finger: Math.max(1, f - lo + (lo===0?1:1)) });
  }
  return notes;
}
function patternFig(title, root, intervals, degrees, lo, hi, showNames){
  return D.fretboardSVG({ startFret: Math.max(0,lo-1), endFret: hi, notes: patternNotes(root,intervals,degrees,lo,hi), title, showNoteNames: !!showNames, interactive:true });
}

/* ---------- reusable HTML builders ---------- */
const p = t => `<p>${t}</p>`;
const h3 = t => `<h3>${t}</h3>`;
const callout = (t, cls='') => `<div class="callout ${cls}">${t}</div>`;
const collapse = (label, body) => `<details class="collapse"><summary>${label}</summary><div class="collapse-body">${body}</div></details>`;
const tip = (term, def) => `<span class="tooltip" tabindex="0">${term}<span class="tooltip-body">${def}</span></span>`;
const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const objectives = arr => `<section class="block"><h2 class="block-label">Learning objectives</h2><ul class="objectives">${arr.map(o=>`<li>${o}</li>`).join('')}</ul></section>`;
const simple = html => `<section class="block"><h2 class="block-label">The simple version</h2>${html}</section>`;
const deep = html => `<section class="block"><h2 class="block-label">Going deeper</h2>${html}</section>`;
const visuals = html => `<section class="block">${html}</section>`;
const practice = html => `<section class="block practice"><h2 class="block-label">Practice</h2>${html}</section>`;
const mistakes = arr => `<section class="block"><h2 class="block-label">Common mistakes</h2><ul class="mistakes">${arr.map(m=>`<li>${m}</li>`).join('')}</ul></section>`;
const summary = arr => `<section class="block"><h2 class="block-label">Summary</h2><ul class="summary-list">${arr.map(m=>`<li>${m}</li>`).join('')}</ul></section>`;
const quiz = items => `<section class="block"><h2 class="block-label">Knowledge check</h2><div class="quiz" data-quiz='${JSON.stringify(items).replace(/'/g,"&#39;")}'></div></section>`;
const flash = cards => `<section class="block"><h2 class="block-label">Flash cards</h2><div class="flashdeck" data-cards='${JSON.stringify(cards).replace(/'/g,"&#39;")}'></div></section>`;
const drill = rows => table(['Exercise','Tempo goal','Focus'], rows);

/* ============================================================
   LESSONS
   ============================================================ */
const LESSONS = [];
const add = l => LESSONS.push(l);

/* ---------------- INTRODUCTION ---------------- */
add({ id:'intro', part:'Start here', title:'Introduction — How this course works', minutes:6, content: `
${p(`You already play guitar. You know chords, some songs, maybe a pentatonic box. What you don\'t have yet is the <em>map</em> — the understanding of why notes work, so you can improvise, write solos, and learn songs by ear instead of memorizing shapes.`)}
${p(`This course builds that map one brick at a time. Nothing is assumed unless it was taught in an earlier lesson, and every lesson references the ones before it. Theory always comes before technique: you\'ll learn <strong>why</strong> before <strong>how</strong>.`)}
${D.flowSVG(['Theory','Fretboard','Chords','Scales','Lead','Improvise'],'The journey, in order')}
${h3('How to use it')}
${p(`Work top to bottom in the sidebar. Each lesson ends with a knowledge check — pass it honestly before moving on. Mark lessons complete with the checkmark; the progress tracker remembers where you are.`)}
${callout(`<strong>Color code used everywhere:</strong> <span class="dot dot-root"></span> Root &nbsp; <span class="dot dot-third"></span> Third &nbsp; <span class="dot dot-fifth"></span> Fifth &nbsp; <span class="dot dot-seventh"></span> Seventh &nbsp; <span class="dot dot-ext"></span> Extensions. Learn to see color = function, and the fretboard starts speaking to you.`)}
${summary(['Work in order; every lesson builds on the last','Theory before technique, why before how','Colors always mean the same chord function'])}
`});

/* ---------------- PART I ---------------- */
add({ id:'notes', part:'Part I — Music Fundamentals', title:'Notes — the atoms of music', minutes:8, content: `
${objectives(['Define what a note is','Name the 12 notes in Western music','Understand sharps and flats as the same pitches with two names'])}
${simple(p(`A note is just a sound at a specific pitch. Western music uses only <strong>12</strong> of them, and then they repeat — like a clock with 12 hours. Every song you love is built from these same 12 sounds.`))}
${deep(
  p(`Seven notes get plain letter names: A B C D E F G. The other five live <em>between</em> some of those letters and are named relative to their neighbors: C♯ ("C sharp", a bit higher than C) is the same pitch as D♭ ("D flat", a bit lower than D). Two names, one sound — which name you use depends on musical context, and you\'ll see exactly why in the ${tip('Circle of Fifths','A diagram that organizes all 12 keys — taught at the end of Part II.')} lesson.`)+
  p(`When the 12 notes repeat at a higher pitch, that repetition is called an <strong>octave</strong>. An octave sounds like "the same note, but higher" — on guitar, the 12th fret of any string is one octave above the open string.`)
)}
${visuals(D.keyboardSVG({octaves:1, title:'The 12 notes in one octave — white keys are the plain letters, black keys are the sharps/flats'}))}
${quiz([
  {q:'How many different notes exist before they repeat?', options:['7','12','24','Unlimited'], answer:1, why:'12 pitches, then the pattern repeats an octave higher.'},
  {q:'C♯ and D♭ are…', options:['Two different pitches','The same pitch with two names','Only used in jazz','A whole step apart'], answer:1, why:'They are enharmonic — one sound, two spellings.'},
])}
${mistakes(['Thinking sharps/flats are "special" notes — they are equal citizens of the 12','Trying to memorize the fretboard before understanding the 12-note cycle'])}
${summary(['12 notes, repeating in octaves','7 letter names + 5 sharps/flats','C♯ = D♭ (enharmonic)'])}
`});

add({ id:'alphabet', part:'Part I — Music Fundamentals', title:'The musical alphabet', minutes:8, content: `
${objectives(['Recite the musical alphabet forward and backward','Know where the natural half steps fall (B–C and E–F)','Cycle the alphabet through the octave'])}
${simple(p(`The musical alphabet is just A B C D E F G — then back to A. Seven letters, forever looping. But there's a trick hiding inside it: most neighboring letters have a black key between them, and two pairs don\'t.`))}
${deep(
  p(`Look at the keyboard: there is <strong>no black key between B–C</strong> and <strong>no black key between E–F</strong>. Those two pairs sit directly next to each other. Everything about scales, keys, and why C major has no sharps flows from this single fact. Burn it in now: <strong>B–C and E–F are half steps.</strong>`)+
  collapse('Why does the alphabet start looking irregular?', p(`Historically the natural notes were chosen to spell one particular scale — the one we now call C major. The "gaps" (where black keys sit) are exactly where that scale takes whole steps. The alphabet isn't irregular; it\'s a fossil of the major scale.`))
)}
${visuals(D.keyboardSVG({octaves:2, title:'Two octaves — notice B–C and E–F touch, with no black key between'}))}
${flash([
  {front:'What comes after G?', back:'A — the alphabet loops'},
  {front:'Natural half steps?', back:'B→C and E→F'},
  {front:'Note between F and G?', back:'F♯ / G♭'},
  {front:'Note between B and C?', back:'None — they touch'},
])}
${quiz([{q:'Which pairs of natural notes have NO note between them?', options:['A–B and C–D','B–C and E–F','E–F and G–A','C–D and F–G'], answer:1, why:'B–C and E–F are natural half steps.'}])}
${summary(['Alphabet: A→G, looping','B–C and E–F are half steps — memorize this','Every other natural pair has a sharp/flat between'])}
`});

add({ id:'steps', part:'Part I — Music Fundamentals', title:'Whole & half steps', minutes:10, content: `
${objectives(['Define half step and whole step','Translate steps to frets on the guitar','Move by steps on one string'])}
${simple(p(`A <strong>half step</strong> is the smallest move in Western music — on guitar, exactly <strong>1 fret</strong>. A <strong>whole step</strong> is two half steps — <strong>2 frets</strong>. That's it. Every scale you\'ll ever learn is just a recipe of W's and H's.`))}
${deep(
  p(`This is where guitar beats piano for learning theory: the fretboard makes steps visible. One fret = half step, always, on every string. Play the 5th fret of any string, then the 7th — you just played a whole step. The keyboard hides this inside its black-key pattern; the guitar lays it flat.`)+
  p(`From the last lesson: B–C and E–F are half steps. So moving from B up a half step (1 fret) lands on C. Moving from C up a whole step (2 frets) lands on D. You can now walk the entire musical alphabet up a single string.`)
)}
${visuals(D.fretboardSVG({startFret:0,endFret:12,title:'The musical alphabet on the low E string — half steps only at B–C and E–F',showNoteNames:true,notes:[
  {string:0,fret:0,degree:'R',label:'E'},{string:0,fret:1,degree:'4',label:'F'},{string:0,fret:3,degree:'4',label:'G'},{string:0,fret:5,degree:'4',label:'A'},{string:0,fret:7,degree:'4',label:'B'},{string:0,fret:8,degree:'R',label:'C'},{string:0,fret:10,degree:'4',label:'D'},{string:0,fret:12,degree:'4',label:'E'}]}))}
${practice(
  p('On the low E string, say each note aloud as you play: E F G A B C D E. Then descend. Then start from random frets and name your way home.')+
  drill([['Ascend E string naming notes','♩ = 60, one note per beat','Accuracy over speed'],['Descend from 12th fret','♩ = 60','No hesitation at B–C / E–F'],['Random fret → name it','untimed','Instant recall']])
)}
${quiz([
  {q:'A whole step equals how many frets?', options:['1','2','3','4'], answer:1, why:'Whole step = 2 half steps = 2 frets.'},
  {q:'One fret above B is…', options:['B♯','C','C♯','A'], answer:1, why:'B–C is a natural half step.'},
])}
${mistakes(['Counting the starting fret as "one" when measuring steps — count the moves, not the frets','Forgetting E–F when walking the alphabet up a string'])}
${summary(['Half step = 1 fret, whole step = 2 frets','B–C and E–F are the built-in half steps','You can now spell the alphabet on any string'])}
`});

add({ id:'intervals', part:'Part I — Music Fundamentals', title:'Intervals — the distances that make music', minutes:14, content: `
${objectives(['Define an interval','Name intervals from unison to octave by semitone count','Hear and play major/minor 3rds and perfect 5ths'])}
${simple(p(`An interval is the <strong>distance between two notes</strong>. Melodies are sequences of intervals; chords are stacks of them. If notes are letters, intervals are the words.`))}
${deep(
  p(`Intervals are measured in half steps and given names. The names come from counting letter names inclusively (C to E: C-D-E = a "third"), and the quality (major/minor/perfect) comes from the exact half-step count.`)+
  table(['Interval','Half steps','Frets','Sound / famous use'],[
    ['Unison','0','0','Same note'],
    ['Minor 2nd','1','1','Jaws theme — tension'],
    ['Major 2nd','2','2','"Happy Birthday" first move'],
    ['Minor 3rd','3','3','Sad — defines minor chords'],
    ['<span class="dot dot-third"></span> Major 3rd','4','4','Happy — defines major chords'],
    ['Perfect 4th','5','5','"Here Comes the Bride"'],
    ['Tritone','6','6','"The Simpsons" — maximum tension'],
    ['<span class="dot dot-fifth"></span> Perfect 5th','7','7','Power chords, "Star Wars"'],
    ['Minor 6th','8','8','"The Entertainer" reach'],
    ['Major 6th','9','9','"My Bonnie…"'],
    ['Minor 7th','10','10','Dominant chords, funk'],
    ['<span class="dot dot-seventh"></span> Major 7th','11','11','Dreamy jazz chords'],
    ['Octave','12','12','"Somewhere Over the Rainbow"'],
  ])+
  p(`Three intervals matter most right now: the <strong>major 3rd</strong> (4 semitones — makes things happy), the <strong>minor 3rd</strong> (3 semitones — makes things sad), and the <strong>perfect 5th</strong> (7 semitones — stability). Chords in Part IV are literally built from stacked 3rds, and the 5th is the skeleton of every power chord you\'ve ever played.`)
)}
${visuals(D.fretboardSVG({startFret:0,endFret:8,title:'Intervals from C (A string, 3rd fret) up one string',notes:[
  {string:1,fret:3,degree:'R',label:'R'},{string:1,fret:6,degree:'b3',label:'b3'},{string:1,fret:7,degree:'3',label:'3'},{string:1,fret:8,degree:'4',label:'4'}]}))}
${practice(p(`Ear training starts today. Play C (A string, 3rd fret), then the major 3rd (E, 7th fret). Sing the distance. Do the same with the minor 3rd and perfect 5th. Two minutes daily beats twenty minutes weekly.`))}
${quiz([
  {q:'A major 3rd is how many half steps?', options:['3','4','5','7'], answer:1, why:'Major 3rd = 4 semitones = 4 frets on one string.'},
  {q:'Which interval defines a power chord?', options:['Major 3rd','Perfect 4th','Perfect 5th','Octave'], answer:2, why:'Root + perfect 5th = power chord.'},
  {q:'The difference between a major and minor chord lives in the…', options:['Root','3rd','5th','Octave'], answer:1, why:'Major 3rd = happy, minor 3rd = sad. The 3rd is the emotional core.'},
])}
${summary(['Intervals = distances, measured in half steps','Major 3rd = 4, minor 3rd = 3, perfect 5th = 7','Chords are stacked intervals — coming in Part IV'])}
`});

/* ---------------- PART II ---------------- */
add({ id:'what-is-scale', part:'Part II — Major Scale Mastery', title:'What is a scale?', minutes:8, content: `
${objectives(['Define a scale as a formula of steps','Understand why scales create a "home" feeling','Preview the major scale formula'])}
${simple(p(`A scale is a <strong>recipe</strong>: start on any note, then climb using a fixed pattern of whole and half steps until you reach the octave. The recipe — not the starting note — gives the scale its flavor.`))}
${deep(
  p(`Because a scale is a step formula, it\'s <em>portable</em>. The major scale recipe is <strong>W W H W W W H</strong>. Start it on C, you get C major. Start it on G, you get G major. Same flavor, different height — like the same melody sung by different voices.`)+
  p(`The starting note is the ${tip('tonic','The first scale degree — the note that feels like home.')}, and everything in the scale creates gravity back toward it. That gravity is what makes music feel resolved or unresolved — and mastering it is what makes solos sound intentional.`)
)}
${visuals(D.flowSVG(['Pick a root','Apply W W H W W W H','Arrive at octave'],'Every major scale, ever'))}
${quiz([{q:'What makes a major scale major?', options:['Starting on C','The step formula W W H W W W H','Using only white keys','Having 8 notes'], answer:1, why:'The formula defines the scale. C major is just the formula starting on C.'}])}
${summary(['Scale = step recipe, portable to any root','Major formula: W W H W W W H','The tonic is home; the scale creates gravity toward it'])}
`});

add({ id:'c-major', part:'Part II — Major Scale Mastery', title:'The C major scale', minutes:16, content: `
${objectives(['Spell C major from the formula','Explain why it has no sharps or flats','Name tonic, dominant, and leading tone','Play C major on one string'])}
${simple(p(`Apply the recipe W W H W W W H starting on C and something magical happens: you land on <strong>C D E F G A B C</strong> — every natural note, no sharps, no flats. C major is the "default" scale of Western music.`))}
${deep(
  p(`Why no sharps? Walk it: C→D is a whole step (there's a C♯ between them — skip it). D→E whole. E→F… remember Part I? <strong>E–F is a natural half step</strong> — exactly what the formula demands next. F→G, G→A, A→B are wholes, and B→C is the other natural half step, landing the final H perfectly on the octave. The alphabet's two built-in half steps fall <em>exactly</em> where the major formula needs them. That's not luck — the alphabet was designed around this scale.`)+
  h3('Scale degrees — the names that matter')+
  table(['Degree','Note in C','Name','Job'],[
    ['1','C','Tonic','Home. Total rest.'],
    ['2','D','Supertonic','Step above home'],
    ['3','E','Mediant','Defines major (happy) quality'],
    ['4','F','Subdominant','Gentle motion away'],
    ['5','G','Dominant','Strongest pull back to 1'],
    ['6','A','Submediant','Relative minor lives here'],
    ['7','B','Leading tone','Screams to resolve up to C'],
  ])+
  p(`Play B then stop. Feel that itch? The ${tip('leading tone','The 7th degree, one half step below the tonic — it "leads" home.')} sits one half step below home and demands resolution. Tension and release — the engine of all music — starts right here.`)
)}
${visuals(
  D.stepLadderSVG(['C','D','E','F','G','A','B','C'],['W','W','H','W','W','W','H'],'C major — the formula in action')+
  D.keyboardSVG({octaves:1,title:'C major on the keyboard — all white keys',notes:{C:'R',D:'2',E:'3',F:'4',G:'5',A:'6',B:'7'}})+
  D.fretboardSVG({startFret:0,endFret:12,title:'C major on the B string — one string, whole formula visible',notes:[
    {string:4,fret:1,degree:'R',label:'C'},{string:4,fret:3,degree:'2',label:'D'},{string:4,fret:5,degree:'3',label:'E'},{string:4,fret:6,degree:'4',label:'F'},{string:4,fret:8,degree:'5',label:'G'},{string:4,fret:10,degree:'6',label:'A'},{string:4,fret:12,degree:'7',label:'B'}]})
)}
${practice(
  p('Play C major up and down the B string (frets 1-3-5-6-8-10-12-13), saying degree numbers aloud: "one, two, three…". Then play 1 → 7 → 1 and feel the leading tone resolve.')+
  drill([['One-string C major, naming degrees','♩ = 70','Even tone, no pauses at half steps'],['1–7–1 resolution drill','♩ = 60','Hear the pull'],['Sing the scale while playing','free','Connect ear to hands']])
)}
${quiz([
  {q:'Why does C major have no sharps or flats?', options:['It was chosen randomly','The natural half steps (E–F, B–C) fall exactly where the formula needs H','White keys sound better','It only uses 5 notes'], answer:1, why:'The formula W W H W W W H needs half steps at positions 3–4 and 7–8, which is exactly E–F and B–C.'},
  {q:'The 5th degree of a scale is called the…', options:['Tonic','Mediant','Dominant','Leading tone'], answer:2, why:'The dominant (G in C major) has the strongest pull back to the tonic.'},
  {q:'Which note is the leading tone in C major?', options:['A','B','F','G'], answer:1, why:'B sits one half step below C and leads home.'},
])}
${mistakes(['Memorizing "C D E F G A B" without knowing the formula that produced it','Skipping the degree names — improvisation later is spoken in degrees, not note names'])}
${summary(['C major = the formula starting on C = all naturals','Degrees: 1 tonic (home), 5 dominant (pull), 7 leading tone (itch)','You can play the whole scale on one string'])}
`});

/* --- C major five positions, generated --- */
const CPOS = [
  {n:1, lo:0, hi:3, blurb:`Open position — the classic first shape. The open strings E, G, B, and D are all scale tones, which makes this position ring beautifully. Anchor: the root C at A-string 3rd fret (ring finger).`, connect:'The notes at fret 3 are shared with Position 2 — they are the seam.'},
  {n:2, lo:2, hi:5, blurb:`Built around the C at A-string 3rd fret and the C at G-string 5th fret. This is the CAGED "A-shape" region. Index finger governs fret 2.`, connect:'Fret 5 notes overlap Position 3; fret 2–3 notes overlap Position 1.'},
  {n:3, lo:4, hi:8, blurb:`Centered on the C at E-strings' 8th fret and G-string 5th fret. A stretchy position — let the index cover frets 4–5 and pinky reach 8.`, connect:'Shares fret 7–8 with Position 4.'},
  {n:4, lo:7, hi:10, blurb:`Home of the big C root at low-E 8th fret — the position most rock solos in C-related keys live in. Index on fret 7.`, connect:'Fret 9–10 notes are the doorway into Position 5.'},
  {n:5, lo:9, hi:13, blurb:`The last stop before the pattern cycle repeats an octave up (Position 1 reappears at fret 12). Root C on B-string 13th fret and A-string 15th (just beyond the box).`, connect:'Above fret 12, everything you learned at the nut repeats: fret 12 = open strings.'},
];
CPOS.forEach((P,i)=>{
add({ id:'c-pos-'+P.n, part:'Part II — Major Scale Mastery', title:`C major — Position ${P.n}`, nav:`Position ${P.n}`, minutes:12, content: `
${objectives([`Play C major Position ${P.n} ascending and descending`,'Locate every root inside the box','Name the connection to neighboring positions'])}
${p(P.blurb)}
${visuals(patternFig(`C major — Position ${P.n} (frets ${P.lo}–${P.hi}). Blue = root C. Tap notes to hear their names.`, 'C', MAJOR, DEG_MAJOR, P.lo, P.hi))}
${h3('Fingering & picking')}
${p(`One finger per fret: index = fret ${Math.max(1,P.lo||1)}, then middle, ring, pinky in order. Use strict <strong>alternate picking</strong> (down-up-down-up) from the first day — sloppy picking habits are far harder to fix than to prevent.`)}
${h3('Connection to neighbors')}
${p(P.connect)}
${h3('In solos')}
${p(`Before speed, make music: pick any three notes in this box, land on a <span class="dot dot-root"></span> root, and let it ring. Root-landing is the first improvisation skill — it makes everything sound resolved.`)}
${practice(drill([
  [`Position ${P.n} ascend/descend`,'♩ = 60 → 100','One finger per fret, alternate picking'],
  ['Roots-only drill: play just the blue notes','♩ = 60','Instant root recall'],
  ['3-note phrase ending on root','free','Musicality'],
]))}
${mistakes(['Lifting fingers far off the strings — keep them hovering','Playing the box without knowing where the roots are','Rushing tempo before the notes are clean'])}
${summary([`Box spans frets ${P.lo}–${P.hi}`,'Roots are your anchors — find them first','Overlap frets are the doorways to the next position'])}
`});
});

add({ id:'connecting-positions', part:'Part II — Major Scale Mastery', title:'Connecting the five positions', minutes:12, content: `
${objectives(['See all five boxes as one continuous map','Shift positions along a single string','Play C major from fret 0 to 15 without stopping'])}
${simple(p(`The five positions are not five scales. They are five windows onto <strong>one</strong> scale that covers the whole neck. The boxes overlap — the top of each box is the bottom of the next.`))}
${visuals(patternFig('The full C major map, frets 0–15 — all five positions at once. Find each box inside it.','C',MAJOR,DEG_MAJOR,0,15))}
${deep(p(`The shifting move: play up Position 1 until you hit an overlap fret, slide your hand two frets, and you're inside Position 2 without breaking the line. Practice sliding on the G and B strings first — the shifts feel most natural there. Once you can travel fret 0 → 15 fluidly, you no longer "know five patterns"; you know the neck.`))}
${practice(drill([
  ['Pos 1 → Pos 2 shift on G string','♩ = 60','Seamless slide, no pause'],
  ['Climb Pos 1→5, one position per string set','♩ = 70','Smooth position changes'],
  ['Full-neck run 0→15→0','♩ = 80','One continuous line'],
]))}
${quiz([{q:'The five positions are…', options:['Five different scales','Five windows onto one scale','Only for beginners','Unrelated shapes'], answer:1, why:'They overlap and tile the entire neck with the same seven notes.'}])}
${summary(['One scale, five overlapping windows','Overlap frets are travel lanes','Goal: the whole neck as a single map'])}
`});

add({ id:'scale-degrees', part:'Part II — Major Scale Mastery', title:'Scale degrees & function', minutes:10, content: `
${objectives(['Think in degrees instead of note names','Feel the function of each degree','Sing degrees over a drone'])}
${simple(p(`Professional players don\'t think "E over a C chord" — they think "<strong>the 3rd</strong>". Degrees are transposable: the 3rd works the same way in every key. Learn functions once, use them in all 12 keys.`))}
${deep(
  table(['Degree','Stability','Feel over the tonic chord'],[
    ['1 (root)','Total rest','Grounded, final'],
    ['2','Mild tension','Floating, wants 1 or 3'],
    ['3','Rest','Sweet, defines major'],
    ['4','Tension','Leans down onto 3'],
    ['5','Rest','Strong, open'],
    ['6','Mild tension','Wistful, wants 5'],
    ['7','Strong tension','Screams up to 1'],
  ])+
  p(`Notice the pattern: 1, 3, 5 are restful — they're the notes of the tonic <em>chord</em> (Part IV spoiler). 2, 4, 6, 7 are tensions that resolve into them. Improvisation is just choreographing this tension and release.`)
)}
${practice(p('Let a low C ring (or loop one), then play each degree over it and <em>listen</em>: rest or tension? Then sing the degree numbers. This single exercise, done daily, builds the ear that lets you learn songs by hearing them.'))}
${quiz([{q:'Which degrees feel restful over the tonic?', options:['2, 4, 6','1, 3, 5','4, 7','All of them'], answer:1, why:'1-3-5 are the tonic chord tones — the resting points.'}])}
${summary(['Degrees are transposable; note names are not','1-3-5 = rest, others = tension','Tension→release is the engine of melody'])}
`});

add({ id:'relative-minor', part:'Part II — Major Scale Mastery', title:'The relative minor', minutes:10, content: `
${objectives(['Find the relative minor of any major key','Understand: same notes, different home','Hear the mood flip'])}
${simple(p(`Every major scale hides a minor scale inside it. Start C major from its <strong>6th degree</strong> — A — and play the same seven notes: A B C D E F G. Same notes, but now A feels like home, and the mood turns melancholy. This is <strong>A minor, the relative minor of C major</strong>.`))}
${deep(p(`Nothing changed but the center of gravity. When phrases resolve to A instead of C, the half steps land in different places relative to home, and the color darkens. This is your first taste of a huge idea — <em>the same notes serve many masters</em> — which blossoms fully in Part VII (Modes). Shortcut: relative minor = 3 half steps <strong>below</strong> the major root (C → A), or the 6th degree, same thing.`))}
${visuals(D.stepLadderSVG(['A','B','C','D','E','F','G','A'],['W','H','W','W','H','W','W'],'A natural minor — C major\'s notes, re-centered on A'))}
${quiz([
  {q:'The relative minor of C major is…', options:['E minor','A minor','D minor','C minor'], answer:1, why:'The 6th degree of C major is A.'},
  {q:'C major and A minor contain…', options:['Different notes','The same seven notes','Only 5 shared notes','Different formulas but same notes'], answer:1, why:'Identical pitch sets — only the tonal center differs.'},
])}
${summary(['Relative minor = major scale from degree 6','Same notes, different home, different mood','C major ↔ A minor'])}
`});

add({ id:'every-major', part:'Part II — Major Scale Mastery', title:'Building every major scale', minutes:12, content: `
${objectives(['Build any major scale from the formula','Understand why sharps/flats appear','Spell G, D, and F major'])}
${simple(p(`Start the recipe on any note other than C and the natural half steps stop lining up — so you must bend some notes with sharps or flats to force the formula to work. That's all key signatures are: <strong>the corrections the formula demands</strong>.`))}
${deep(
  p(`Build G major: G→A (W ✓), A→B (W ✓), B→C (H ✓), C→D (W ✓), D→E (W ✓), E→F… the formula demands W but E–F is only a half step. Fix it: raise F to <strong>F♯</strong>. Now E→F♯ = W and F♯→G = H. Done: <strong>G A B C D E F♯</strong>. One sharp.`)+
  p(`Build F major the same way and you\'ll be forced to <em>lower</em> one note: <strong>B♭</strong>. Try it yourself before opening the answer.`)+
  collapse('Check your F major spelling', p(`F→G W, G→A W, A→B would be W but the formula wants H — lower B to B♭. Then B♭→C W, C→D W, D→E W, E→F H. <strong>F G A B♭ C D E</strong>. One flat.`))+
  p(`Also crucial: each letter appears exactly once per scale. That's why G major has an F♯, never a G♭ — the G letter is already taken by the root.`)
)}
${quiz([
  {q:'Why does G major need F♯?', options:['Tradition','To make E→F♯ a whole step and F♯→G a half step','F sounds bad','To match the key signature'], answer:1, why:'The formula demands W then H at the top; natural F breaks it.'},
  {q:'D major has how many sharps?', options:['1','2','3','4'], answer:1, why:'D E F♯ G A B C♯ — two sharps. Build it yourself with the formula!'},
])}
${summary(['One formula builds all 12 major scales','Sharps/flats are formula corrections, not decorations','Each letter name appears exactly once'])}
`});

add({ id:'circle-of-fifths', part:'Part II — Major Scale Mastery', title:'The Circle of Fifths', minutes:14, content: `
${objectives(['Read the circle: keys, signatures, relative minors','Use it to find closely related keys','Predict a key\'s sharps or flats instantly'])}
${simple(p(`The Circle of Fifths is a map of all 12 keys. Move clockwise, each key is a perfect 5th higher and gains one sharp. Move counter-clockwise, each key is a 5th lower and gains one flat. Neighbors on the circle share almost all their notes — they are musical family.`))}
${visuals(D.circleOfFifthsSVG())}
${deep(p(`Why it matters for you as a lead player: songs usually move between <em>neighboring</em> keys and chords on this circle. When you hear a song change key, it\'s almost always to a next-door neighbor. And the inner ring shows every relative minor at a glance — A minor sits inside C major, just like the last lesson taught.`))}
${quiz([
  {q:'Moving clockwise on the circle, each key…', options:['Loses a sharp','Gains a sharp','Gains a flat','Stays the same'], answer:1, why:'C→G→D→A… each adds one sharp.'},
  {q:'Which major key has 2 flats?', options:['F','B♭','E♭','A♭'], answer:1, why:'F has 1 flat, B♭ has 2 (B♭ and E♭). Tap the circle to verify.'},
])}
${summary(['Clockwise = +1 sharp, counter-clockwise = +1 flat','Inner ring = relative minors','Neighbors share notes — key changes usually move next door'])}
`});

/* ---------------- PART III ---------------- */
add({ id:'memorizing-notes', part:'Part III — Fretboard Mastery', title:'Memorizing the notes', minutes:12, content: `
${objectives(['Memorize the E and A strings cold','Use landmarks: frets 3, 5, 7, 9, 12','Name any note in under 2 seconds'])}
${simple(p(`You don\'t memorize 138 fret positions. You memorize <strong>two strings</strong> (low E and A), then use octave shapes — next lesson — to derive everything else. The inlay dots are your landmarks.`))}
${deep(
  table(['Fret','Low E string','A string'],[['0','E','A'],['3','G','C'],['5','A','D'],['7','B','E'],['8','C','F'],['10','D','G'],['12','E','A']])+
  p(`Notice fret 5 on E = the open A string, and fret 12 = the open note an octave up. Also: the high e string is identical to the low E. Two strings memorized = three strings known.`)
)}
${visuals(D.fretboardSVG({startFret:0,endFret:12,title:'Landmark naturals on E and A strings',showNoteNames:true,notes:[
  {string:0,fret:3,degree:'4',label:'G'},{string:0,fret:5,degree:'4',label:'A'},{string:0,fret:7,degree:'4',label:'B'},{string:0,fret:8,degree:'R',label:'C'},{string:0,fret:12,degree:'4',label:'E'},
  {string:1,fret:3,degree:'R',label:'C'},{string:1,fret:5,degree:'4',label:'D'},{string:1,fret:7,degree:'4',label:'E'},{string:1,fret:10,degree:'4',label:'G'},{string:1,fret:12,degree:'4',label:'A'}]}))}
${practice(drill([['Call a random note, find it on E string','< 2 sec','No counting up from open'],['Same on A string','< 2 sec','Landmarks first'],['Find every C on both strings','< 5 sec total','Roots everywhere']]))}
${summary(['Memorize E + A strings via dot-fret landmarks','High e = low E for free','Everything else derives from octave shapes — next'])}
`});

add({ id:'octave-shapes', part:'Part III — Fretboard Mastery', title:'Octave shapes', minutes:10, content: `
${objectives(['Play the three main octave shapes','Derive D, G, B string notes from E and A strings'])}
${simple(p(`An octave is the same note higher up. On guitar, octaves make fixed <strong>shapes</strong>: from the E or A string, go <em>2 strings over, 2 frets up</em>. From the D or G string, it\'s 2 strings over, <em>3 frets up</em> (the B string\'s tuning shifts everything by one fret).`))}
${visuals(D.fretboardSVG({startFret:0,endFret:12,title:'Every C from fret 0–12, connected by octave shapes',notes:[
  {string:0,fret:8,degree:'R',label:'C'},{string:1,fret:3,degree:'R',label:'C'},{string:2,fret:10,degree:'R',label:'C'},{string:3,fret:5,degree:'R',label:'C'},{string:4,fret:1,degree:'R',label:'C'},{string:5,fret:8,degree:'R',label:'C'}]}))}
${deep(p(`This is the derivation engine: you know C is at A-string fret 3; the octave shape instantly gives you C at G-string fret 5. Know the E and A strings + octave shapes, and the whole neck unlocks. This is how professionals "know every note" — they don\'t recall, they <em>derive</em>, and with practice the derivation becomes instant.`))}
${practice(drill([['Pick a note; find all 6+ locations via octaves','< 15 sec','Shapes, not counting'],['Play octave pairs up the neck (Hendrix style)','♩ = 80','Mute the in-between string']]))}
${summary(['E/A string → +2 strings +2 frets = octave','D/G string → +2 strings +3 frets (B-string shift)','Derive, don\'t memorize'])}
`});

add({ id:'root-notes', part:'Part III — Fretboard Mastery', title:'Root notes — your anchors', minutes:8, content: `
${objectives(['Find all roots of a key instantly','Attach scale patterns to roots, not fret numbers'])}
${p(`Every pattern you\'ve learned is anchored by its <span class="dot dot-root"></span> roots. Shift the roots, the whole pattern shifts with them: move every C-major shape up two frets and you're playing D major. Patterns belong to roots, not to frets.`)}
${visuals(patternFig('C major Position 4 — now find the same shape rooted on D (slide everything +2 frets)','C',MAJOR,DEG_MAJOR,7,10))}
${practice(p('Take Position 4 and play it as D major (root at low-E fret 10), then as B♭ major (fret 6). Same shape, new keys. Congratulations: you now play major scale patterns in all 12 keys.'))}
${summary(['Patterns are movable; roots decide the key','Learn shapes relative to roots, never as fret numbers'])}
`});

add({ id:'navigation', part:'Part III — Fretboard Mastery', title:'Fretboard navigation', minutes:10, content: `
${objectives(['Blend positions, octaves, and roots into free movement','Practice "target and travel"'])}
${p(`Navigation = knowing where you are (roots), where you're going (a target note), and the lanes between (scale patterns). Drill: pick a target — say, the 3rd of C (E) on the D string — and travel to it from anywhere in the scale, landing on the beat.`)}
${practice(drill([['Target-and-travel to named degrees','♩ = 70','Land ON the beat'],['Play one octave of C major starting from each of the 6 C roots','♩ = 70','Different path each time']]))}
${summary(['Roots = you are here; targets = destination; patterns = roads'])}
`});

add({ id:'horizontal', part:'Part III — Fretboard Mastery', title:'Horizontal playing', minutes:10, content: `
${objectives(['Play lines along single strings','Use slides to travel the neck'])}
${p(`Boxes push you to play <em>across</em> the neck. Horizontal playing moves <em>along</em> it — one or two strings, sliding between positions. It produces vocal, expressive lines (think slide-heavy blues and country) and cements your one-string knowledge from Part I.`)}
${visuals(D.fretboardSVG({startFret:0,endFret:15,title:'C major on the G and B strings only — a two-string highway',notes:(function(){const set=scaleSet('C',MAJOR);const out=[];[3,4].forEach(s=>{for(let f=0;f<=15;f++){const k=set.indexOf(N.indexOf(D.noteAt(s,f)));if(k>-1)out.push({string:s,fret:f,degree:DEG_MAJOR[k]});}});return out;})()}))}
${practice(drill([['C major on B string only, slides between notes','♩ = 60','Accurate slide landings'],['Two-string lines G+B, fret 0→15','♩ = 70','Fluid position drift']]))}
${summary(['Horizontal = along strings, vertical = across','Slides are the travel technique','Two-string highways open the whole neck'])}
`});

add({ id:'vertical', part:'Part III — Fretboard Mastery', title:'Vertical playing & diagonal escape', minutes:10, content: `
${objectives(['Master in-position (vertical) playing','Combine vertical + horizontal into diagonals'])}
${p(`Vertical playing is the box skill you\'ve built: six strings, four frets, one hand position — dense, fast, efficient. The endgame is <strong>diagonal</strong> playing: climb a box, slide up a string, climb the next box. Every great rock solo climbs the neck this way, low and thick to high and screaming.`)}
${practice(drill([['Diagonal run: Pos1 → slide → Pos3 → slide → Pos5','♩ = 80','One unbroken musical line'],['Descend diagonally back','♩ = 80','Equal control downward']]))}
${summary(['Vertical = dense and fast; horizontal = vocal and expressive','Diagonal = both, and it\'s how solos climb'])}
`});

/* ---------------- PART IV — CHORDS ---------------- */
add({ id:'triads', part:'Part IV — Chords', title:'Triads — chords from stacked 3rds', minutes:14, content: `
${objectives(['Build a triad from any scale degree','Understand root, 3rd, 5th as chord functions','Preview the four triad types'])}
${simple(p(`A chord is born by stacking <strong>every other note</strong> of a scale. Start on C, skip D, take E, skip F, take G: <strong>C–E–G</strong>. Three notes, stacked in 3rds — a <em>triad</em>. This one is C major.`))}
${deep(
  D.chordStackSVG('C major triad — stacked 3rds',[{name:'C — root: names the chord',degree:'R',semis:'0'},{name:'E — 3rd: sets the mood',degree:'3',semis:'+4'},{name:'G — 5th: adds stability',degree:'5',semis:'+7'}])+
  p(`Remember the interval lesson: root→3rd can be 4 semitones (major 3rd, happy) or 3 (minor 3rd, sad). Root→5th is usually 7 (perfect). Mix these and you get exactly four triad types — the next four lessons. Also remember scale degrees: the restful 1-3-5? That was this triad hiding in plain sight.`)
)}
${quiz([
  {q:'A triad is built by stacking…', options:['2nds','3rds','4ths','5ths'], answer:1, why:'Every other scale note = stacked 3rds.'},
  {q:'Which chord tone sets major vs minor?', options:['Root','3rd','5th','Octave'], answer:1, why:'Major 3rd = major chord; minor 3rd = minor chord.'},
])}
${summary(['Triad = root + 3rd + 5th (stacked 3rds)','Root names it, 3rd colors it, 5th stabilizes it'])}
`});

add({ id:'major-chords', part:'Part IV — Chords', title:'Major chords', minutes:10, content: `
${objectives(['Formula: 1 – 3 – 5','See the triad inside open C and movable shapes'])}
${p(`Major triad = root + major 3rd (+4 semitones) + perfect 5th (+7). Bright, stable, resolved. Your open C chord is just C-E-G with some notes doubled:`)}
${visuals(D.fretboardSVG({startFret:0,endFret:3,title:'Open C major — every note is C, E, or G',notes:[
  {string:1,fret:3,degree:'R',label:'C'},{string:2,fret:2,degree:'3',label:'E'},{string:3,fret:0,degree:'5',label:'G'},{string:4,fret:1,degree:'R',label:'C'},{string:5,fret:0,degree:'3',label:'E'}]}))}
${p(`Seeing chords as colored functions instead of finger shapes is the shift that lets you build any chord anywhere — which is exactly what the inversions lesson will cash in on.`)}
${practice(p('Play open C, then name each string\'s function aloud: "root… third… fifth…". Do the same for G and E chords.'))}
${summary(['Major = 1 3 5','Open chords are triads with doubled notes','See functions, not shapes'])}
`});

add({ id:'minor-chords', part:'Part IV — Chords', title:'Minor chords', minutes:8, content: `
${objectives(['Formula: 1 – ♭3 – 5','Hear the one-note difference'])}
${p(`Lower the 3rd by one half step and sunshine turns to rain: <strong>1 ♭3 5</strong>. C minor = C–E♭–G. One fret of difference carries all the emotion.`)}
${visuals(D.chordStackSVG('C minor triad',[{name:'C — root',degree:'R',semis:'0'},{name:'E♭ — minor 3rd',degree:'b3',semis:'+3'},{name:'G — perfect 5th',degree:'5',semis:'+7'}]))}
${practice(p('Alternate C major and C minor barre chords (8th fret, E-shape) and isolate the moving note. That moving note is the 3rd — hear it, bend it, own it.'))}
${summary(['Minor = 1 ♭3 5 — only the 3rd moves','One half step = the entire mood'])}
`});

add({ id:'diminished', part:'Part IV — Chords', title:'Diminished chords', minutes:8, content: `
${objectives(['Formula: 1 – ♭3 – ♭5','Know where it occurs naturally (the 7th degree)'])}
${p(`Flatten the 5th too and the chord loses its floor: <strong>1 ♭3 ♭5</strong> — tense, unstable, dying to resolve. In every major key exactly one diminished triad occurs naturally: on the <strong>7th degree</strong> (B–D–F in C major), built on the leading tone. Its whole personality is "resolve me to the tonic."`)}
${visuals(D.chordStackSVG('B diminished — the natural triad on degree 7 of C major',[{name:'B — root (leading tone!)',degree:'R',semis:'0'},{name:'D — minor 3rd',degree:'b3',semis:'+3'},{name:'F — diminished 5th (tritone)',degree:'b5',semis:'+6'}]))}
${summary(['Diminished = 1 ♭3 ♭5, contains the tritone','Lives on degree 7; functions as an arrow pointing home'])}
`});

add({ id:'augmented', part:'Part IV — Chords', title:'Augmented chords', minutes:6, content: `
${objectives(['Formula: 1 – 3 – ♯5','Recognize its dreamlike symmetry'])}
${p(`Raise the 5th instead: <strong>1 3 ♯5</strong>. The augmented triad splits the octave into three equal major 3rds — perfectly symmetrical, which is why it sounds suspended in space (The Beatles used it constantly as a passing chord: "Oh! Darling", "From Me to You").`)}
${visuals(D.chordStackSVG('C augmented',[{name:'C — root',degree:'R',semis:'0'},{name:'E — major 3rd',degree:'3',semis:'+4'},{name:'G♯ — augmented 5th',degree:'#5',semis:'+8'}]))}
${summary(['Augmented = 1 3 ♯5','Symmetrical → floating, unresolved; great passing chord'])}
`});

add({ id:'sevenths', part:'Part IV — Chords', title:'Seventh chords', minutes:14, content: `
${objectives(['Extend triads with a 7th','Know the four main 7th chord types','Understand why V7 pulls so hard'])}
${simple(p(`Keep stacking 3rds past the triad and you add a <span class="dot dot-seventh"></span> <strong>7th</strong> — the note that turns primary-color chords into sophisticated ones. Four flavors cover 95% of music:`))}
${deep(table(['Chord','Formula','C example','Character'],[
  ['Major 7 (maj7)','1 3 5 7','C E G B','Dreamy, jazzy, soft'],
  ['Dominant 7 (7)','1 3 5 ♭7','C E G B♭','Bluesy, restless, wants to resolve'],
  ['Minor 7 (m7)','1 ♭3 5 ♭7','C E♭ G B♭','Smooth, mellow minor'],
  ['Half-dim (m7♭5)','1 ♭3 ♭5 ♭7','C E♭ G♭ B♭','Dark, suspenseful'],
])+
p(`The dominant 7th deserves special attention. Built on degree 5 (G7 in the key of C = G B D F), it contains <em>both</em> tension notes of the key: the leading tone B (pulls up to C) and F (pulls down to E). That double-pull is why <strong>V7 → I</strong> is the strongest resolution in music — the cadence that ends a thousand songs.`))}
${quiz([
  {q:'A dominant 7 chord formula is…', options:['1 3 5 7','1 3 5 ♭7','1 ♭3 5 ♭7','1 ♭3 ♭5 ♭7'], answer:1, why:'Major triad + flat 7 = dominant.'},
  {q:'Why does G7 resolve so strongly to C?', options:['It\'s louder','It contains B and F, which both pull to C-chord tones','Tradition','It has more notes'], answer:1, why:'B→C and F→E: two half-step resolutions at once.'},
])}
${summary(['7ths = triads + one more stacked 3rd','maj7 dreamy, dom7 restless, m7 smooth, m7♭5 dark','V7→I is music\'s strongest gravity'])}
`});

add({ id:'inversions', part:'Part IV — Chords', title:'Inversions', minutes:10, content: `
${objectives(['Play a triad with the 3rd or 5th in the bass','Use inversions on the D-G-B string set'])}
${p(`A chord doesn't have to keep its root on the bottom. C-E-G, E-G-C, and G-C-E are all C major — <strong>root position, 1st inversion, 2nd inversion</strong>. On guitar this means one triad lives in three compact shapes on any string set, letting you stay in one neck region while chords change under you.`)}
${visuals(D.fretboardSVG({startFret:0,endFret:12,title:'C major triad on D–G–B strings: root position, 1st inversion, 2nd inversion',notes:[
  {string:2,fret:10,degree:'R'},{string:3,fret:9,degree:'3'},{string:4,fret:8,degree:'5'},
  {string:2,fret:2,degree:'3'},{string:3,fret:0,degree:'5'},{string:4,fret:1,degree:'R'},
  {string:2,fret:5,degree:'5'},{string:3,fret:5,degree:'R'},{string:4,fret:5,degree:'3'}]}))}
${practice(drill([['Play C major in all 3 inversions, D-G-B strings','♩ = 60','Name the bass note\'s function'],['Cycle C → F → G using nearest inversions','♩ = 60','Minimal hand movement']]))}
${summary(['Inversion = same notes, different bass','Three shapes per triad per string set','Enables smooth chord movement — next lesson'])}
`});

add({ id:'voice-leading', part:'Part IV — Chords', title:'Voice leading', minutes:10, content: `
${objectives(['Move between chords with minimal motion','Hear chords as three melodies moving together'])}
${p(`Voice leading treats each chord tone as a singer: when the chord changes, each voice moves to the <em>nearest</em> available note. C→F doesn't require jumping shapes — C stays (common tone), E slides up to F, G slides up to A. Smooth, professional, and it\'s how keyboardists and producers think by default.`)}
${visuals(D.flowSVG(['C: C·E·G','F: C·F·A','G: B·D·G','C: C·E·G'],'A I–IV–V–I with each voice moving ≤ 2 frets'))}
${practice(p('Play a C–Am–F–G loop on the D-G-B strings using whichever inversions keep every finger within 2 frets of where it was. Your changes will suddenly sound like a record.'))}
${summary(['Nearest-note movement between chords','Common tones stay, others step','Inversions are the toolbox for it'])}
`});

/* ---------------- PART V — PENTATONIC ---------------- */
add({ id:'minor-pent', part:'Part V — Pentatonic', title:'The minor pentatonic', minutes:12, content: `
${objectives(['Formula: 1 ♭3 4 5 ♭7','Understand WHY it always sounds good','Play Box 1 with full note awareness'])}
${simple(p(`Take natural minor and delete its two most dissonant notes (the 2 and ♭6). Five notes remain: <strong>1 ♭3 4 5 ♭7</strong> — the minor pentatonic. With the friction removed, nearly every note sounds safe over the key. That's the real reason it\'s the rock/blues home base — not magic, subtraction.`))}
${visuals(patternFig('A minor pentatonic — Box 1 (frets 5–8). The shape you may already know, now with functions.','A',MIN_PENT,DEG_MINPENT,5,8,false))}
${deep(p(`You probably already finger this box. What's new is <em>seeing</em> it: blue roots at 5th-fret E string, orange 5ths, purple ♭7s. From now on, when you bend the ♭3 or hammer the 4, you know what you're saying, not just where your fingers go.`))}
${practice(drill([['Box 1, naming degrees aloud','♩ = 70','Function awareness'],['Land every phrase on R or 5','♩ = 80','Instant resolution'],['Call-and-response with yourself, 2 bars each','free','Phrasing seed']]))}
${quiz([{q:'The minor pentatonic removes which degrees from natural minor?', options:['1 and 5','2 and ♭6','4 and ♭7','♭3 and 4'], answer:1, why:'Deleting the two tension tones leaves five consonant notes.'}])}
${summary(['Minor pentatonic = natural minor minus 2 and ♭6','Safe because subtracted, not because magic','Know the function of every note in Box 1'])}
`});

add({ id:'major-pent', part:'Part V — Pentatonic', title:'The major pentatonic', minutes:10, content: `
${objectives(['Formula: 1 2 3 5 6','Use the relative-minor trick to reuse shapes'])}
${p(`Delete the 4 and 7 from the major scale: <strong>1 2 3 5 6</strong> — the major pentatonic. Sweet, open, country/soul flavored. Here's the beautiful shortcut from Part II: C major pentatonic and A minor pentatonic contain the <em>same five notes</em> (relative keys!). Same boxes, different root focus. Move Box 1 down three frets and treat the new "♭3" as your root — instant major pentatonic.`)}
${visuals(patternFig('C major pentatonic (frets 7–10) — same shape as A minor pentatonic Box 2, re-centered on C','C',MAJ_PENT,DEG_MAJPENT,7,10))}
${practice(p('Loop a C major chord. Solo with A-minor-pentatonic shapes, but resolve every phrase to C. Feel how the identical notes turn sweet.'))}
${summary(['Major pent = 1 2 3 5 6','Relative trick: same shapes as minor pent, roots 3 frets down','Resolution target decides the flavor'])}
`});

/* pentatonic boxes generated */
const PBOX = [
  {n:1, lo:5, hi:8}, {n:2, lo:7, hi:10}, {n:3, lo:9, hi:13}, {n:4, lo:12, hi:15}, {n:5, lo:14, hi:17},
];
add({ id:'five-boxes', part:'Part V — Pentatonic', title:'The five pentatonic positions', minutes:16, content: `
${objectives(['Play all five A minor pentatonic boxes','Anchor each box by its roots'])}
${p(`Like the major scale in Part II, the pentatonic tiles the whole neck in five overlapping boxes. Roots first, always:`)}
${visuals(PBOX.map(b=>patternFig(`A minor pentatonic — Box ${b.n} (frets ${b.lo}–${b.hi})`,'A',MIN_PENT,DEG_MINPENT,b.lo,b.hi)).join(''))}
${practice(drill([['Each box ascending/descending','♩ = 70 → 110','Clean alternate picking'],['Roots-only across all five boxes','♩ = 60','Neck-wide root map'],['One phrase per box, connect with slides','♩ = 80','Musical, not mechanical']]))}
${summary(['Five boxes, overlapping, one scale','Box 5 at fret 14 = Box 1 material an octave up (17 → 5+12)','Roots anchor everything'])}
`});

add({ id:'connecting-pent', part:'Part V — Pentatonic', title:'Connecting pentatonic positions', minutes:10, content: `
${objectives(['Slide between boxes mid-phrase','Play the two-string "diagonal ladder"'])}
${p(`The classic connection move: the <strong>diagonal ladder</strong> — repeating a two-string cell and sliding up: play frets 5-8 / 5-7 (E/A strings), slide to the next box's cell, repeat. It\'s the lick skeleton behind countless solos (Page, Gilmour, Bonamassa).`)}
${visuals(patternFig('The full A minor pentatonic map, frets 5–17 — five boxes as one highway','A',MIN_PENT,DEG_MINPENT,5,17))}
${practice(drill([['Diagonal ladder Box 1→3→5','♩ = 80','Slide lands on the beat'],['Descend the ladder','♩ = 80','Control downward'],['Improvise crossing at least 2 boxes per phrase','free','Freedom']]))}
${summary(['Boxes overlap — slides are the doorways','Diagonal ladders climb the neck musically'])}
`});

add({ id:'pent-solos', part:'Part V — Pentatonic', title:'Pentatonic solo exercises', minutes:12, content: `
${objectives(['Build 4-bar solos from question/answer phrases','Apply root-landing and space'])}
${p(`Solo construction rule #1: <strong>phrases, not streams</strong>. A phrase is 2–5 notes with a beginning, an end, and — crucially — silence after it. Structure a 4-bar solo as: Question (ends off-root, e.g. on ♭7) → Answer (same rhythm, ends on root) → Question 2 (higher) → Big answer (ends on root, held with vibrato).`)}
${practice(drill([['Q&A phrases over Am backing track','♩ = 90','End answers on A'],['Limit yourself to 4 notes total','2 min','Rhythm creates interest'],['Copy a sung phrase (hum, then play it)','free','Voice → hands pipeline']]))}
${summary(['Phrases with space beat note-streams','Question ends off-root; answer ends on root','Limitation breeds creativity'])}
`});

/* ---------------- PART VI ---------------- */
add({ id:'nat-minor-formula', part:'Part VI — Natural Minor', title:'Natural minor — the formula', minutes:10, content: `
${objectives(['Formula: W H W W H W W (degrees 1 2 ♭3 4 5 ♭6 ♭7)','Add the 2 and ♭6 back into your pentatonic boxes'])}
${p(`You already play most of natural minor — it\'s the minor pentatonic plus the two notes we deleted (2 and ♭6). Adding them back gives you color and melancholy at the cost of needing more care: the ♭6 especially wants to resolve down to 5.`)}
${visuals(
  D.stepLadderSVG(['A','B','C','D','E','F','G','A'],['W','H','W','W','H','W','W'],'A natural minor')+
  patternFig('A natural minor around Box 1 (frets 4–8) — the pentatonic you know, plus 2 and ♭6','A',NAT_MINOR,DEG_MINOR,4,8)
)}
${practice(p('Solo over an Am track using pentatonic Box 1, deliberately adding B (the 2) and F (the ♭6). Resolve every F down to E and hear the sigh.'))}
${summary(['Natural minor = pentatonic + 2 + ♭6','New notes are colors with gravity — use, then resolve'])}
`});

add({ id:'relative-review', part:'Part VI — Natural Minor', title:'Relative major & minor, revisited', minutes:8, content: `
${objectives(['Move fluently between relative major/minor thinking','Use one pattern set for two keys'])}
${p(`Everything from Part II's relative-minor lesson now pays off across the whole neck: every C major position you learned <em>is</em> an A minor position. The five major-scale boxes and the five pentatonic boxes are one unified system viewed from two homes. When a song sits on Am, target A-C-E; when it lifts to C, target C-E-G. Same neck, two gravities.`)}
${practice(p('Backing track alternating Am (4 bars) and C (4 bars). Same positions throughout — only your target notes change. This is the doorway to chord-tone soloing in Part IX.'))}
${summary(['One pitch set, two homes','Switch targets, not patterns'])}
`});

add({ id:'harmonic-minor', part:'Part VI — Natural Minor', title:'Harmonic minor', minutes:10, content: `
${objectives(['Raise ♭7 → 7 and know why','Hear the exotic 1½-step gap'])}
${p(`Natural minor has a problem: its ♭7 (G in A minor) doesn't pull to the tonic, so minor-key cadences feel weak. Fix: raise it to a leading tone — G♯. Result: <strong>1 2 ♭3 4 5 ♭6 7</strong>, the harmonic minor, and the chord on degree 5 becomes a true dominant (E7), restoring the mighty V7→i pull. Side effect: the ♭6→7 gap (F→G♯) spans three half steps — the "exotic" sound of flamenco, metal (Yngwie), and klezmer.`)}
${visuals(D.stepLadderSVG(['A','B','C','D','E','F','G♯','A'],['W','H','W','W','H','WH','H'],'A harmonic minor — note the 1½-step leap (WH)'))}
${summary(['Harmonic minor = natural minor with raised 7','Exists to create V7→i in minor keys','The ♭6→7 gap is its signature exotic color'])}
`});

add({ id:'melodic-minor', part:'Part VI — Natural Minor', title:'Melodic minor', minutes:8, content: `
${objectives(['Raise 6 and 7 ascending','Know its modern "always both ways" jazz usage'])}
${p(`Harmonic minor's big gap is awkward to sing. Smooth it by also raising the 6: <strong>1 2 ♭3 4 5 6 7</strong> — melodic minor. Classical practice raised these only ascending; modern players use the same notes both directions. Think of it as "a major scale with a sad 3rd" — minor's emotion with major\'s smooth top end. It becomes a jazz superweapon later; for now, just hear it.`)}
${visuals(D.stepLadderSVG(['A','B','C','D','E','F♯','G♯','A'],['W','H','W','W','W','W','H'],'A melodic minor'))}
${summary(['Melodic minor = minor with raised 6 AND 7','= major scale with ♭3','Smooth minor melody, jazz fuel'])}
`});

/* ---------------- PART VII — MODES ---------------- */
const MODE_DATA = [
  {id:'ionian', name:'Ionian', deg:1, root:'C', ints:MAJOR, degs:DEG_MAJOR, color:'The major scale itself — bright, complete, resolved.', use:'Pop choruses, triumphant themes.', char:'Its own 4 and 7 — the full major gravity system.'},
  {id:'dorian', name:'Dorian', deg:2, root:'D', ints:[0,2,3,5,7,9,10], degs:['R','2','b3','4','5','6','b7'], color:'Minor, but hopeful — the natural 6 lifts the gloom.', use:'"So What", "Oye Como Va", Santana, funk.', char:'♭3 with natural 6 — minor chord + major 6th color.'},
  {id:'phrygian', name:'Phrygian', deg:3, root:'E', ints:[0,1,3,5,7,8,10], degs:['R','b2','b3','4','5','b6','b7'], color:'Dark and Spanish — the ♭2 glowers right above the root.', use:'Flamenco, metal riffs, tension cues.', char:'The ♭2 — play root then ♭2 and you\'ve said "Phrygian".'},
  {id:'lydian', name:'Lydian', deg:4, root:'F', ints:[0,2,4,6,7,9,11], degs:['R','2','3','b5','5','6','7'], color:'Major, but floating — the ♯4 refuses to resolve downward.', use:'Film scores, "Flying in a Blue Dream", dream sequences.', char:'The ♯4 — major\'s wonder without its gravity.'},
  {id:'mixolydian', name:'Mixolydian', deg:5, root:'G', ints:[0,2,4,5,7,9,10], degs:['R','2','3','4','5','6','b7'], color:'Major with a blues leather jacket — the ♭7 relaxes the pull home.', use:'"Sweet Home Alabama", AC/DC, blues-rock everywhere.', char:'Major 3 + ♭7 = the dominant-7 sound as a scale.'},
  {id:'aeolian', name:'Aeolian', deg:6, root:'A', ints:NAT_MINOR, degs:DEG_MINOR, color:'The natural minor scale — full sadness, no tricks.', use:'Ballads, epic minor rock.', char:'♭3 ♭6 ♭7 — the complete minor package.'},
  {id:'locrian', name:'Locrian', deg:7, root:'B', ints:[0,1,3,5,6,8,10], degs:['R','b2','b3','4','b5','b6','b7'], color:'Unstable by design — even its "home chord" is diminished.', use:'Metal, moments of collapse; rarely a full tonal center.', char:'♭5 — no perfect 5th means no solid ground.'},
];
add({ id:'modes-intro', part:'Part VII — Modes', title:'Modes — one scale, seven homes', minutes:12, content: `
${objectives(['Define modes as re-centered scales','Connect to the relative-minor idea you already know','Preview the brightness spectrum'])}
${simple(p(`You've already learned two modes without the name: C major re-centered on A gave you A minor (Part II). Do that from <em>every</em> degree and you get seven modes — seven moods from one set of notes. The notes never change; <strong>home</strong> changes, so the half steps land in new places relative to the root, and the color transforms.`))}
${deep(
  table(['Mode','From degree','Brightness'],MODE_DATA.map(m=>[m.name, m.deg, '★'.repeat(8-Math.abs(m.deg===1?7: m.deg===4?8 : {2:5,3:3,5:6,6:4,7:1}[m.deg]||4)) ]))+
  p(`Brightness order (memorize this): <strong>Lydian → Ionian → Mixolydian → Dorian → Aeolian → Phrygian → Locrian</strong>, each step flattening exactly one more note. Modes aren\'t exotic jazz trivia — Mixolydian and Dorian are the daily bread of rock, funk, and blues.`)
)}
${quiz([{q:'What changes between modes of the same parent scale?', options:['The notes','The tonal center (home)','The number of notes','The tuning'], answer:1, why:'Same seven notes; the root — and therefore all relationships — changes.'}])}
${summary(['Mode = same notes, new home','You already did this with relative minor','Brightness spectrum: Lydian brightest → Locrian darkest'])}
`});
MODE_DATA.forEach(m=>{
add({ id:'mode-'+m.id, part:'Part VII — Modes', title:`${m.name} — mode ${m.deg}`, minutes:9, content: `
${objectives([`Play ${m.root} ${m.name} and hear its color`,`Name its characteristic note`,'Use it over the right chord'])}
${p(`<strong>${m.name}</strong> is the C-major note set centered on <strong>${m.root}</strong>. ${m.color}`)}
${callout(`<strong>Characteristic sound:</strong> ${m.char}`)}
${visuals(patternFig(`${m.root} ${m.name} — one octave region (roots in blue)`, m.root, m.ints, m.degs, m.deg<=3?0+ (m.deg*2): 3, (m.deg<=3? m.deg*2+4 : 8), false))}
${p(`<strong>Where you\'ll hear it:</strong> ${m.use}`)}
${practice(p(`Drone ${m.root} (loop the open string or a pedal note) and play the mode over it, leaning on the characteristic note. Without the drone, modes collapse back into plain C major — the root context IS the mode.`))}
${summary([`${m.name} = major scale from degree ${m.deg}`, m.char, 'A mode only exists over its root context'])}
`});
});

/* ---------------- PART VIII — LEAD TECHNIQUE ---------------- */
const TECH = [
 {id:'phrasing', t:'Phrasing', min:12, body:`
${simple(p(`Phrasing is <em>how</em> you say notes, not which ones. The same five notes can sound like a shrug or a scream. The masters (B.B. King, Gilmour, Knopfler) are phrasing players first, note players second.`))}
${deep(p(`The toolkit: <strong>space</strong> (silence frames sound), <strong>dynamics</strong> (whisper→shout inside one lick), <strong>rhythm</strong> (start phrases off the beat; syncopate), <strong>contour</strong> (rise for questions, fall for answers), and <strong>repetition with variation</strong> (say it again, slightly differently — the oldest trick in melody).`))}
${practice(drill([['Sing a phrase, then play exactly what you sang','daily 5 min','Voice-first phrasing'],['One-bar phrase, one-bar rest, over a track','♩ = 90','Discipline of space'],['Play the same 3 notes 8 ways','free','Rhythm/dynamics variety']]))}
${summary(['Phrasing = space + dynamics + rhythm + contour','Sing first, play second','3 notes well said beat 30 notes sprayed'])}`},
 {id:'bending', t:'Bending', min:12, body:`
${simple(p(`Bending is the guitar's superpower: smoothly raising pitch by pushing the string — the closest an instrument gets to the human voice.`))}
${deep(p(`Rules of a pro bend: <strong>1)</strong> Bend TO a target pitch, always — a whole-step bend from D targets E; verify by playing the target fret first, then matching it. <strong>2)</strong> Use three fingers: ring bends, middle+index support behind it. <strong>3)</strong> Bend with wrist rotation, not finger strength. Common bends: half-step (1 fret), whole-step (2), and the expressive quarter-bend "curl" on blues 3rds.`))}
${practice(drill([['Whole-step bends, 7th fret G string (D→E): play E at 9, then bend 7 to match','♩ = 60','Pitch accuracy'],['Half-step bends B string 8th fret','♩ = 60','Don\'t overshoot'],['Bend + hold 4 beats without sagging','♩ = 60','Strength & control']]))}
${summary(['Every bend has a target pitch — match it','Three fingers, wrist rotation','In-tune bends separate pros from bedrooms'])}`},
 {id:'vibrato', t:'Vibrato', min:10, body:`
${simple(p(`Vibrato is a controlled, rhythmic wobble on a held note. It\'s your fingerprint — listeners identify players by vibrato alone.`))}
${deep(p(`Two schools: <strong>wrist vibrato</strong> (rotate like turning a doorknob, string bends slightly up and back — B.B. King's "butterfly") and <strong>finger vibrato</strong> (subtle, classical). Start SLOW and WIDE, in time with the song (e.g., 8th-note pulses). The cardinal sin is nervous, fast, shallow vibrato — it reads as anxiety. Delay it: land the note pure, hold, <em>then</em> add vibrato. That delay is instant maturity.`))}
${practice(drill([['Metronome vibrato: pulse in 8ths, then triplets','♩ = 60','Rhythmic control'],['Land → hold 1 beat → vibrato','♩ = 70','The delayed bloom'],['Vibrato on a bent (held) note','♩ = 60','The hardest & most vocal move']]))}
${summary(['Vibrato = your signature; develop it deliberately','Slow + wide + in-time; delay the onset','Practice vibrato on bends — the money technique'])}`},
 {id:'slides', t:'Slides', min:8, body:`
${p(`Slides connect notes by gliding along the string — the sound of the neck's geography. Types: legato slide (pick once, slide), shift slide (pick both ends), grace slide (quick slur into a note from a fret below), and the flashy scoop-into-nowhere. Slides are also your <em>position-change vehicle</em> from Part III — every horizontal move should be a musical slide, not a silent hop.`)}
${practice(drill([['Slide between C major Pos 1 and Pos 3 on the B string','♩ = 70','Land exactly on target fret'],['Grace-slides into every phrase-starting note','♩ = 90','Vocal entrances']]))}
${summary(['Slides = expression + transportation','Always know the destination fret before you leave'])}`},
 {id:'legato', t:'Legato — hammer-ons & pull-offs', min:12, body:`
${simple(p(`Legato means "connected": sounding notes with the fretting hand alone. <strong>Hammer-on</strong>: strike a higher fret with a fingertip. <strong>Pull-off</strong>: flick off a finger to sound a lower fret you're already holding.`))}
${deep(p(`Secrets: hammer with <em>speed</em>, not force — a fast small strike beats a slow smash. For pull-offs, pull slightly <em>downward</em> (toward the floor) as you release, actively plucking with the fretting finger. The pro sound is even volume between picked and legato notes; record yourself to check. Legato turns scale positions into liquid — Joe Satriani and Allan Holdsworth built careers on it.`))}
${practice(drill([['1-2-4 hammer pattern up all strings (e.g. frets 5-7-9... wait — use 5-7-8 in C major Pos 3)','♩ = 70','Even volume'],['Reverse with pull-offs','♩ = 70','Active downward flick'],['Trills (rapid hammer/pull) 30 sec per finger pair','timer','Endurance']]))}
${summary(['Hammer = speed not force; pull-off = tiny pluck','Target even volume with picked notes','Legato liquefies your scale boxes'])}`},
 {id:'alt-picking', t:'Alternate picking', min:12, body:`
${simple(p(`Strict down-up-down-up, no exceptions. It\'s the metronome inside your hand: downs on downbeats, ups on upbeats, so your picking hand always knows where the beat is.`))}
${deep(p(`Form checklist: pick grip relaxed (thumb + side of index), motion from wrist not elbow, tiny movements (2–3mm past the string), pick angled slightly (edge picking) for less resistance. The hard skill is <strong>string crossing</strong> — keep the alternation strict even when moving to a new string, including "outside" crossings that feel awkward. Slow metronome work here compounds for years.`))}
${practice(drill([['1 note per beat → 2 → 4 on one string','♩ = 60 → 120','Strict alternation'],['C major Pos 1, 8th notes','♩ = 80 → 120','Crossing strings cleanly'],['String-skip drill E→D→A→G','♩ = 60','Outside picking']]))}
${summary(['Down-up forever; downs on downbeats','Small wrist motion, edge-angled pick','String crossing is the real boss fight'])}`},
 {id:'economy', t:'Economy picking', min:8, body:`
${p(`Economy picking bends the alternate rule: when crossing to a higher string right after a downstroke, continue the same downward motion through both strings (a mini-sweep). Fewer motions, more speed, slightly looser feel. Use it deliberately: alternate picking for rhythmic precision, economy for velocity. Prerequisite: your alternate picking must already be clean, or economy becomes an excuse for sloppiness.`)}
${practice(drill([['3-notes-per-string C major, D-U-D → D on next string','♩ = 70','Continuous motion crossing'],['Compare same lick alternate vs economy','♩ = 90','Feel the difference']]))}
${summary(['Continue pick direction through string changes','Speed tool, not a precision tool','Earn it with clean alternate picking first'])}`},
 {id:'sweep', t:'Sweep picking', min:10, body:`
${p(`Sweeping rakes one continuous pick stroke across several strings — one note per string — producing arpeggio cascades (think Yngwie, Jason Becker). The trick is the <strong>fretting hand</strong>: each finger lifts as the next lands (a rolling motion) so notes never ring together. Start with 3-string triad shapes — your inversions from Part IV are literally the shapes.`)}
${practice(drill([['3-string C major arpeggio (inversion shapes), sweep down','♩ = 50','ONE note at a time, no chord blur'],['Add sweep up','♩ = 50','Rolling fretting hand'],['5-string A minor shape','♩ = 50, only when 3-string is clean','Patience']]))}
${summary(['One motion, one note per string','Fretting hand rolls — never let notes ring together','Built directly on Part IV inversions'])}`},
 {id:'hybrid', t:'Hybrid picking', min:8, body:`
${p(`Hybrid = pick + middle/ring fingers plucking. It gives you string skips for free, snappy country "cluck", and lets chord-tone ideas (double stops!) live inside single-note lines. Hold the pick normally; the middle finger handles the string above.`)}
${practice(drill([['Pick low note + finger-pluck high note, alternating','♩ = 70','Even volume between pick & finger'],['Banjo-roll pattern on G-B-e','♩ = 60','Rolling smoothness']]))}
${summary(['Pick + fingers = free string skips and snap','Great for double stops and country flavor'])}`},
 {id:'tapping', t:'Tapping', min:8, body:`
${p(`Tapping extends legato to the picking hand: hammer a fret with your picking-hand finger, pull off to fretting-hand notes. The classic Van Halen cell: tap 12 → pull to 5 → hammer 8 (an A minor triad across one string!). It\'s Part IV chord knowledge at light speed — choose tap notes that are chord tones and the flash becomes music.`)}
${practice(drill([['T12-P5-H8 triplet loop, B string','♩ = 60 → 120','Even triplets, muted idle strings'],['Move the cell through a chord progression (tap the changing chord tone)','♩ = 80','Harmony-aware flash']]))}
${summary(['Tapping = two-handed legato','Tap chord tones, not random frets','Mute everything you aren\'t playing'])}`},
];
TECH.forEach(x=>add({ id:x.id, part:'Part VIII — Lead Guitar', title:x.t, minutes:x.min, content:
  objectives([`Execute ${x.t.toLowerCase()} with correct form`,'Integrate it into phrases, not just drills']) + x.body +
  mistakes(['Practicing the move outside musical context — always graduate drills into phrases','Increasing tempo before the motion is clean and relaxed'])
}));

/* ---------------- PART IX — IMPROVISATION ---------------- */
add({ id:'over-chords', part:'Part IX — Improvisation', title:'Playing over chords', minutes:12, content: `
${objectives(['Shift from "key thinking" to "chord thinking"','Hear the progression inside your line'])}
${simple(p(`Beginner improv plays one scale over everything. Pro improv <em>follows the chords</em>: when the chord changes, your note choices subtly change with it, so the solo would imply the progression even played alone. This part teaches that shift.`))}
${deep(p(`You have every prerequisite: chord construction (Part IV) tells you each chord's notes; scale patterns (Parts II & V) put those notes under your fingers; degrees (Part II) name their functions. Improvisation is those three skills happening in real time.`))}
${visuals(D.flowSVG(['Know the chords','Find their tones in position','Target them on strong beats'],'The chord-following loop'))}
${summary(['Follow the chords, don\'t just ride the key','All prior parts converge here'])}
`});
add({ id:'target-notes', part:'Part IX — Improvisation', title:'Target notes', minutes:12, content: `
${objectives(['Land chord tones on beat 1 of each chord change','Plan targets one chord ahead'])}
${p(`The single highest-leverage improv skill: when the chord changes, <strong>land on one of its chord tones, on the downbeat</strong>. Everything between downbeats can be looser; the landings sell the whole line. Over C→Am→F→G, the simplest target map is the moving 3rds: E → C → A → B. Practice targets alone (whole notes only!) before adding motion.`)}
${practice(drill([['Whole-note targets over C-Am-F-G (3rds only)','♩ = 80','Land ON beat 1'],['Add one approach note before each target','♩ = 80','Aimed motion'],['Free improv, targets on every change','♩ = 90','Integration']]))}
${summary(['Chord tones on downbeats = instant competence','Plan one chord ahead','3rds are the juiciest targets'])}
`});
add({ id:'chord-tones', part:'Part IX — Improvisation', title:'Chord-tone soloing', minutes:12, content: `
${objectives(['See arpeggios inside your scale boxes','Solo using only chord tones, then re-add the scale'])}
${p(`Inside every scale position hide the arpeggios of every chord in the key. Learn to light them up: over C, see only C-E-G glowing in the box; over Am, see A-C-E. Drill by soloing with <em>chord tones only</em> — painful at first, transformative within weeks. Then reintroduce scale notes as connectors, and suddenly your "scale" playing has skeleton and intention.`)}
${visuals(patternFig('C major Position 4 with the C triad highlighted — R, 3, 5 glow; the rest are connectors','C',[0,4,7],['R','3','5'],7,10))}
${practice(drill([['Chord-tones-only solo, C-Am-F-G','♩ = 80','No scale filler allowed'],['50/50: chord tones on beats, scale between','♩ = 90','Skeleton + flesh']]))}
${summary(['Arpeggios live inside the boxes you know','Chord tones = skeleton; scale = connective tissue'])}
`});
add({ id:'passing-notes', part:'Part IX — Improvisation', title:'Passing notes & chromatics', minutes:10, content: `
${objectives(['Use non-scale notes safely','Apply the rule: tension in motion, rest on resolution'])}
${p(`Any of the 12 notes can appear in a solo — <em>if it\'s moving</em>. A chromatic passing note (e.g., E♭ between E and D over C major) adds slink and sophistication as long as it keeps walking and resolves to a scale or chord tone. The blues "blue note" (♭5 in the pentatonic) is exactly this: a passing color between 4 and 5, at home in motion, sour if parked on.`)}
${practice(drill([['Add one chromatic passing note per phrase','♩ = 90','Never stop on it'],['The blues lick: 4 → ♭5 → 5 in A minor pent (D→E♭→E)','♩ = 80','Classic slink']]))}
${summary(['Wrong notes are just notes that stopped moving','Chromatics connect; resolutions justify'])}
`});
add({ id:'tension-release', part:'Part IX — Improvisation', title:'Tension & release', minutes:10, content: `
${objectives(['Shape solos as arcs of tension','Control tension with register, density, dissonance, and dynamics'])}
${p(`Zoom out: a great solo is one long breath — build, peak, release. Your tension dials: <strong>register</strong> (climb = build), <strong>note density</strong> (faster = build), <strong>dissonance</strong> (tensions & chromatics = build), <strong>dynamics</strong> (louder = build), and <strong>repetition</strong> (an insistently repeated figure builds enormous pressure — release it by finally resolving to the root). Map a 12-bar solo: bars 1–4 low & sparse, 5–8 climbing & busier, 9–11 peak (high register, repeated figure, biggest bend), bar 12 release home.`)}
${summary(['Solos are arcs, not sequences of licks','Five dials: register, density, dissonance, dynamics, repetition','Peak late, release home'])}
`});
add({ id:'dynamics', part:'Part IX — Improvisation', title:'Dynamics', minutes:8, content: `
${objectives(['Play the same lick at 4 volume levels','Use pick attack and guitar volume as expression'])}
${p(`Dynamics are the most neglected dial because amps and distortion flatten them — but they survive in your <strong>pick attack</strong> (feather vs dig), <strong>fingers vs pick</strong>, and the <strong>guitar volume knob</strong> (roll back for verses, open up for the solo peak). A dynamically played line breathes like speech; a flat one drones like text-to-speech.`)}
${practice(drill([['One lick at pp, mp, f, ff','♩ = 80','4 distinct levels'],['Crescendo through an 8-bar phrase','♩ = 90','Gradual, controlled']]))}
${summary(['Dynamics live in your hands, not the amp','Whisper-to-shout inside one phrase = instant expressiveness'])}
`});

/* ---------------- PART X ---------------- */
add({ id:'functional-harmony', part:'Part X — Professional Concepts', title:'Functional harmony', minutes:14, content: `
${objectives(['Group chords into tonic / subdominant / dominant functions','Analyze progressions with Roman numerals'])}
${simple(p(`Every diatonic chord does one of three jobs: <strong>Tonic</strong> (home: I, vi, iii), <strong>Subdominant</strong> (leaving: IV, ii), <strong>Dominant</strong> (demanding return: V, vii°). Progressions are journeys: home → away → tension → home.`))}
${deep(
  table(['Function','Chords in C','Feeling'],[['Tonic','C, Am, (Em)','Rest'],['Subdominant','F, Dm','Motion away'],['Dominant','G, B°','Tension → must resolve']])+
  p(`Roman numerals make this portable: I–V–vi–IV is the same journey in every key ("the four-chord song"). Analyze songs this way and you\'ll find perhaps a dozen journeys underlie most popular music — this is the skeleton key for learning songs by ear (Part XII).`)
)}
${quiz([{q:'In functional terms, ii–V–I is…', options:['Home–home–home','Away–tension–home','Tension–away–home','Random'], answer:1, why:'Subdominant → dominant → tonic: the fundamental journey, beloved of jazz.'}])}
${summary(['Three jobs: tonic, subdominant, dominant','Roman numerals = portable analysis','Most songs are the same few journeys'])}
`});
add({ id:'secondary-dominants', part:'Part X — Professional Concepts', title:'Secondary dominants', minutes:10, content: `
${objectives(['Borrow a V7 for any diatonic chord','Spot and use V/V'])}
${p(`If V7→I is gravity, why not point that gravity at other chords? A <strong>secondary dominant</strong> is the V7 <em>of</em> a chord other than the tonic. Want to make Am arrive dramatically in C major? Precede it with its own dominant: E7 (V/vi). The A7 in a C-major song ("V of ii", pulling to Dm) and the D7 pulling to G ("V of V") are everywhere in The Beatles, country, and jazz. That "sweet unexpected chord" you\'ve heard a thousand times? Usually this.`)}
${visuals(D.flowSVG(['C','E7 (V/vi)','Am','D7 (V/V)','G7','C'],'Secondary dominants supercharging a progression'))}
${summary(['Any chord can be targeted by its own V7','Notation: V/x = "five of x"','The classic "magic chord" explained'])}
`});
add({ id:'modal-interchange', part:'Part X — Professional Concepts', title:'Modal interchange & borrowed chords', minutes:12, content: `
${objectives(['Borrow chords from the parallel minor','Use iv, ♭VI, ♭VII in a major key'])}
${p(`Parallel keys (C major / C minor — same root, different scale) are next-door apartments, and you may borrow furniture. The most-loved borrowings into a major key: <strong>iv</strong> (Fm in C — the "Beatles sigh" of Creep and countless bridges), <strong>♭VI</strong> (A♭) and <strong>♭VII</strong> (B♭ — the rock cadence ♭VII→I of "Sweet Child" and a thousand anthems). These chords import minor's melancholy into a major landscape for a moment — bittersweet by construction.`)}
${visuals(D.flowSVG(['C','F','Fm (borrowed iv)','C'],'The classic borrowed-iv sigh'))}
${summary(['Parallel minor = the lending library','iv, ♭VI, ♭VII = the big three borrowings','Bittersweet = major context + minor color'])}
`});
add({ id:'voice-leading-2', part:'Part X — Professional Concepts', title:'Advanced voice leading', minutes:10, content: `
${objectives(['Lead 7th-chord voices through ii–V–I','Track guide tones (3rds & 7ths)'])}
${p(`The pro secret of smooth harmony: track only the <strong>guide tones</strong> — each chord's 3rd and 7th. In a ii–V–I in C (Dm7–G7–Cmaj7), the guide tones move by half steps or stay put: F&C → F&B → E&B. Two lazy voices carry the entire harmonic story. Comp with guide-tone dyads on the D and G strings and you\'ll sound like a jazz veteran with two fingers.`)}
${visuals(D.flowSVG(['Dm7: F·C','G7: F·B','Cmaj7: E·B'],'Guide tones through ii–V–I — each voice moves ≤ 1 half step'))}
${summary(['3rds & 7ths = guide tones = the harmony\'s soul','They move by half step or not at all','Two-note comping that sounds complete'])}
`});
add({ id:'melody-construction', part:'Part X — Professional Concepts', title:'Melody construction', minutes:12, content: `
${objectives(['Build melodies with motif + variation','Balance steps and leaps','Write an 8-bar melody'])}
${p(`Melody is architecture: a <strong>motif</strong> (a 2–4 note cell) developed by <strong>repetition, sequence</strong> (repeat higher/lower), <strong>inversion</strong> (flip its direction), and <strong>augmentation</strong> (stretch its rhythm). Rule of balance: after a big leap, step back the other way. Rule of shape: one climax note per melody, placed about ⅔ through. Beethoven's 5th is four notes developed for seven minutes; your solo can be one motif developed for eight bars.`)}
${practice(drill([['Write a 3-note motif; play it, sequence it up, invert it','free','Development, not new ideas'],['Compose an 8-bar melody over C-Am-F-G with one climax','free','Targets on chord changes (Part IX!)'],['Transcribe (by ear) one vocal melody line','weekly','Melodic vocabulary']]))}
${summary(['Motif + development beats endless new ideas','Leap then step back; one climax, ⅔ through','Melody skills = solo skills = composition skills'])}
`});

/* ---------------- PARTS XI–XIII ---------------- */
add({ id:'ear-training', part:'Part XI — Ear Training', title:'Ear training — the professional\'s core skill', minutes:16, content: `
${objectives(['Recognize intervals by ear via reference songs','Identify chord qualities blind','Begin transcribing by ear'])}
${simple(p(`Everything you\'ve learned lives or dies by your ear. Ear training is not a talent — it\'s a muscle, and 10 focused minutes daily outperform any amount of theory reading.`))}
${deep(
  h3('The daily 10')+
  table(['Minutes','Drill','How'],[
    ['3','Interval singing','Play a root, sing the 3rd/5th/octave above, check on guitar'],
    ['3','Interval recognition','Play random 2-note pairs (or have an app do it); name the interval — anchor with songs: m3 = "Smoke on the Water" riff gap, P5 = "Star Wars", M6 = "My Bonnie"'],
    ['2','Chord quality','Strum random major/minor/dim/7th chords eyes closed; name the flavor'],
    ['2','Degree singing','Drone a root, sing "1-2-3…" up the scale; then sing called-out degrees cold'],
  ])+
  p(`Transcription is ear training's final boss and greatest teacher: pick a simple vocal melody, find it on one string by hunting, no tabs allowed. It will be slow. It is supposed to be slow. Every note you hunt down rewires your brain permanently.`)
)}
${practice(p('Non-negotiable: the daily 10, every day, before technique practice. In three months you will learn simple songs by ear in real time. That is not hype; it is arithmetic.'))}
${summary(['Ears are trainable muscle, not talent','Anchor intervals to songs you know','Transcription is the accelerator'])}
`});
add({ id:'song-analysis', part:'Part XII — Song Analysis', title:'Song analysis — reverse-engineering music', minutes:14, content: `
${objectives(['Find a song\'s key from its chords','Convert progressions to Roman numerals','Analyze one song per week'])}
${p(`The workflow, using everything you know: <strong>1) Find the key</strong> — the chord that feels like home (usually the last chord, often the first); confirm with the Circle of Fifths (the song\'s chords cluster around neighboring positions). <strong>2) Numeralize</strong> — convert each chord to its Roman numeral. <strong>3) Name the journeys</strong> — spot I–V–vi–IV, ii–V–I, 12-bar blues, borrowed iv, secondary dominants. <strong>4) Map the solo targets</strong> — write the 3rd of each chord; that\'s your target-note map from Part IX, ready to play.`)}
${deep(collapse('Worked example: "Let It Be" (verse)', p(`C – G – Am – F. Home = C. Numerals: I – V – vi – IV. The most common journey in pop. Solo targets (3rds): E → B → C → A. Now play those four notes as whole notes over the verse — you're already outlining the song.`)))}
${practice(p('Analyze one song per week: key, numerals, journeys, target map, then improvise over it. After ten songs, you\'ll predict chord changes before they happen — because you\'ll recognize the journey from its first steps.'))}
${summary(['Key → numerals → journeys → target map','Most songs reuse a dozen journeys','One analysis per week compounds fast'])}
`});
add({ id:'practice-routine', part:'Part XIII — Practice Routine', title:'The professional practice routine', minutes:12, content: `
${objectives(['Structure a 45–60 minute daily session','Balance ears, technique, vocabulary, and music-making','Track progress honestly'])}
${deep(
  table(['Block','Time','Content'],[
    ['Ears','10 min','The daily 10 (Part XI) — always first, while fresh'],
    ['Technique','15 min','ONE technique from Part VIII with a metronome; log tempos'],
    ['Vocabulary','10 min','Learn/transcribe one lick; move it to 3 keys and 2 positions'],
    ['Application','15 min','Improvise over a backing track using this week\'s focus concept'],
    ['Free play','5+ min','Reward: just make noise you love'],
  ])+
  p(`Principles: <strong>metronome always</strong> for technique (raise tempo only after 3 clean passes); <strong>one focus per week</strong> (e.g., "target notes" or "vibrato"), everything else maintains; <strong>log it</strong> — date, tempos, what broke down. What gets measured improves; what gets vaguely noodled stays vague.`)
)}
${callout('<strong>The daily challenge habit:</strong> end each session by improvising one 4-bar phrase that uses the day\'s focus, and hold the final note with your best vibrato. Small, daily, compounding.')}
${summary(['Ears → technique → vocabulary → application → play','One weekly focus; metronome and log always','Consistency beats intensity, forever'])}
`});

/* ---------------- RESOURCES & GLOSSARY ---------------- */
add({ id:'resources', part:'Reference', title:'Resources', minutes:4, content: `
${h3('Backing tracks')}
${p('Search any streaming/video platform for "backing track in [key]" — build a playlist covering all 12 keys, major and minor. Loop-pedal or DAW drones (a single low root note) are ideal for mode practice.')}
${h3('Tools')}
${p('A metronome (any app) is non-negotiable. A slow-downer app (transcription tool) makes ear training humane. A simple audio recorder — your phone — is the most honest teacher you own: record weekly, cringe, improve.')}
${h3('Listening curriculum')}
${p('Phrasing: B.B. King, David Gilmour, Derek Trucks. Pentatonic mastery: Angus Young, Bonamassa. Modes in the wild: Santana (Dorian), Vai/Satriani (Lydian). Chord-tone soloing: Chuck Berry, early jazz solos. Steal from all of them — that\'s the tradition.')}
`});
add({ id:'glossary', part:'Reference', title:'Glossary', minutes:6, content: `
${table(['Term','Meaning'],[
['Chord tone','A note belonging to the current chord (R, 3, 5, 7)'],
['Degree','A scale note\'s number relative to the root (1–7)'],
['Diatonic','Belonging to the current key/scale'],
['Dominant','The 5th degree, or the tense chord built on it'],
['Enharmonic','Same pitch, different name (C♯/D♭)'],
['Guide tones','The 3rd and 7th of a chord — its functional core'],
['Half step','Smallest interval; 1 fret'],
['Interval','Distance between two notes'],
['Inversion','A chord with a non-root note in the bass'],
['Leading tone','Degree 7, a half step below the tonic'],
['Mode','A scale re-centered on a different degree'],
['Motif','A short melodic cell developed through a piece'],
['Pentatonic','A five-note scale'],
['Relative keys','Major & minor sharing the same notes (C/Am)'],
['Parallel keys','Major & minor sharing the same root (C/Cm)'],
['Resolution','Tension moving to rest'],
['Root','The note a chord or scale is built from and named after'],
['Tonic','Degree 1; the home note/chord of a key'],
['Triad','Three-note chord: root + 3rd + 5th'],
['Tritone','6 half steps; maximum instability'],
['Voice leading','Moving chord voices by the smallest possible steps'],
['Whole step','2 half steps; 2 frets'],
])}
`});

window.FW_LESSONS = LESSONS;
})();
