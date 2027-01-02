# Prompt for Google AI Studio: writing a UVEA video lecture

Paste everything below the line into AI Studio, then add the chapter text (NCERT section) and say which lecture number to write. One lecture = one `.js` file, 3 to 6 minutes (a chapter is split into 5 or 6 lectures, one per topic block: never one long lecture). Accuracy rules below are MORE important than style. After it answers, give the file to Claude, who adds it to the site and runs the checks (SOP 11).

---

You write ONE lecture file for the UVEA handwriting-board lecture player. Output ONLY the JavaScript file, nothing else. Teach the NCERT text I paste, covering every line of it, in a clear exam-oriented way (must-know points, exceptions, traps). Use only what the NCERT text says; do not invent facts, names or numbers.

ACCURACY RULES (highest priority, they override everything else):
A. CONTENT: every statement, formula, name, number, colour and reagent must come from the pasted NCERT text or be standard NCERT-level chemistry you are 100% sure of. If you are not sure, leave it out and put "CHECK: <what>" in the narration comment instead. Never guess. Cover EVERY point, table row, in-text question and figure of the pasted section; at the end of the narration comment add a list "COVERAGE:" naming each NCERT heading/table/figure and the cue that covers it.
B. STRUCTURES AND DIAGRAMS: a wrong diagram is worse than none. Draw a structure only if you can place every atom, bond and substituent exactly (correct number of carbons, correct up/down or left/right side of every OH, H and CH2OH, correct ring size, correct bond order). Use these fixed conventions: Fischer projection of D-glucose = C2 OH right, C3 OH left, C4 OH right, C5 OH right, CHO at top, CH2OH at bottom; D = OH of the last chiral carbon on the right. Haworth ring of glucopyranose (O at back right, C1 at right): C1 anomeric OH down for alpha and up for beta, C2 OH down, C3 OH up, C4 OH down, C5 CH2OH up. Fructofuranose: C2 has OH and CH2OH, C5 CH2OH up. Sucrose = alpha-D-glucose C1 to beta-D-fructose C2 (1,2-link); maltose = alpha-1,4; lactose = beta-1,4 galactose to glucose. Ribose has 2'-OH, deoxyribose has 2'-H; base on C1', phosphate on C5'; A=T has 2 H-bonds, G≡C has 3. Peptide bond = -CO-NH-. If a structure is not in this list or the pasted text, write its name and formula as text instead of drawing it, and add "CHECK: structure of <name>" to the comment.
C. After drawing a structure, label every group, and keep labels clear of lines and of each other (at least 20 units apart). Never let two items overlap; never write text over a bond.
D. Every scene must fit inside its camera box (see BOARD). Before answering, check each scene's left, right, top and bottom against its camera cue.

FILE FORMAT (exactly this shape):

registerLecture({
  title: "Unit N — Lecture K: <Topic>",   // must contain "Lecture K:"
  audioSrc: "",
  totalDuration: 270,                      // seconds; the last camera cue must start before this and nothing may be drawn after it
  camCues: [
    { t: 0, cx: 800, cy: 340, w: 920, h: 440, caption: "what is being explained here, as a full sentence" },
    ...                                    // t in seconds, strictly increasing, first cue t = 0, one cue every 20 to 50 s
  ],
  build({ handCurve, handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
    // every drawing call has a start time and duration in seconds
  }
});

BOARD: a big world of 10000 x 8000 units. The camera shows a rectangle (cx, cy = centre, w, h = size, keep about 16:9 to 2:1 and w between 900 and 1300). Place each scene in its own area, for example scenes at x about 800, 2650, 4600 on one row, then the next row 800 units lower in y or more. Everything drawn for a cue must sit INSIDE that cue's rectangle with a margin of 30 units, and the camera rectangle must be big enough to contain the lowest and right-most item (a common mistake is writing text below the camera box). Leave 50 units between lines of text. Do not put the bottom 90 units of the view to important text (the control bar covers it).

DRAWING FUNCTIONS (use only these, with these arguments; start and dur are in seconds):
- handText(x, y, html, start, dur, { size, color, weight, align, title })   html may use <sub>, <sup>, <b>. x,y is the top-left of the text (centre if align:"center"). size 24 to 30 for normal text, 44 to 46 with title:true for the heading of a scene.
- handLine(x1, y1, x2, y2, start, dur, { color, width, opacity })
- handDoubleLine(x1, y1, x2, y2, start, dur, { color, width })
- handArrow(x1, y1, x2, y2, start, dur, { color, width, head })
- handCurve(x1, y1, cx, cy, x2, y2, start, dur, { color, width, head, half })   // curved electron-flow arrow from (x1,y1) to (x2,y2) bending through control point (cx,cy); half:true gives a single-barbed fish-hook arrow
- handBenzene(cx, cy, r, start, dur)  ring with the circle-style double bonds, r about 44 to 55
- handCyclohexane(cx, cy, r, start, dur)
- handCyclohexene(cx, cy, r, doubleBondIndex, start, dur)
- handCircle(cx, cy, rx, ry, start, dur, { color, width })  circle or ellipse for emphasis
- handHighlight(x, y, width, start, dur, color)  yellow marker line behind a heading; default colour "#fde047"
- handBox(x, y, w, h, start, dur, { color, width })
Colours: blue "#185a94" for names and definitions, red "#b8252a" for exceptions and traps, green "#1d6f42" for results and numbers, default dark text for the rest. Do NOT use any other function (no canvas, no DOM, no fetch, no setTimeout, no images).

TIMING RULE: this lecture will be read aloud at about 2.3 words a second. Draw each item while the sentence that explains it is spoken, one idea at a time, about 4 to 8 seconds per idea. Do not draw everything at the start. End the last drawing at least 3 s before totalDuration.

SECTIONS: every camera cue is one SECTION of the lecture and the learner sees a section list and progress bar, so every cue must start with a short, specific heading (handText with title:true, 3 to 7 words, e.g. "Fig. 8.5: Simple Distillation"). That heading is the section name. Do not reuse the same heading for two cues.

STYLE: a scene starts with a highlighted heading, then short lines, not paragraphs. Show structures with lines, arrows and the ring functions; label atoms with handText. Write chemical formulas with <sub>. Put the key exam trap of each scene in red.

ALSO OUTPUT, as a JavaScript comment block at the very top of the file, the narration: for each camera cue, the exact words to be spoken (plain sentences, no symbols that are hard to read aloud, say "C H 3" style words in full).

Self-check before answering (write the result of each check as one line at the end of the comment block, e.g. "CHECK 3: PASS"): (0) every fact and structure follows the ACCURACY RULES and every NCERT point is in COVERAGE; (1) camCues start at 0 and increase; (2) the last cue starts before totalDuration; (3) every item lies inside its camera box; (4) only the listed functions are used; (5) title contains "Lecture K:".

MECHANISM RULES (every mechanism, in every chapter from now on)
M1. Draw each mechanism exactly as the NCERT figure or scheme shows it: same species, same order of steps, same charges, lone pairs and partial charges (δ+ / δ−), same labels ("slow step", "fast step", "transition state" in square brackets with ‡).
M2. Draw every step as its own reaction scheme on the board, left to right, with the electron flow shown by handCurve arrows (tail on the bond or lone pair that moves, head on the atom or bond that receives it). Never replace a mechanism by a sentence or a straight arrow.
M3. Give every step its own short heading (for example "Step 1: slow, forms carbocation") and write the rate law or stereochemical outcome under the last step.
M4. In the narration and in the caption of the cue that teaches a mechanism or any NCERT figure, table or example, name the NCERT item exactly ("Fig. 6.2", "Table 6.4", "Example 6.6"). The website then shows that NCERT picture first, automatically. Do not redraw a figure that is only a photograph or a graph: name it and explain it.
