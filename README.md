# Portugese Band — Interactive Guitar Theory Course

Intermediate → professional lead guitar. 74 lessons across 13 parts, with interactive SVG fretboards (tap to hear notes), a clickable Circle of Fifths, quizzes, flashcards, and a localStorage progress tracker.

## Run
Open `index.html` in any browser. No build step, no dependencies.

## Structure
- `index.html` — app shell
- `assets/css/styles.css` — design tokens + components (dark premium theme)
- `assets/js/diagrams.js` — SVG generators (fretboard, keyboard, Circle of Fifths, step ladders, chord stacks, flowcharts)
- `assets/js/lessons.js` — full curriculum as data (scale patterns computed from interval math)
- `assets/js/app.js` — hash router, sidebar, progress, quizzes, flashcards, audio

## Color contract
Root = blue · Third = green · Fifth = orange · Seventh = purple · Extensions = yellow
