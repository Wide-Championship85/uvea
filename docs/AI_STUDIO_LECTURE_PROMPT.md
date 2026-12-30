# Prompt for Google AI Studio: writing a UVEA video lecture

Paste everything below the line into AI Studio, then add the chapter text (NCERT section) and say which lecture number to write. One lecture = one `.js` file, 3 to 6 minutes. After it answers, give the file to Claude, who adds it to the site and runs the checks (SOP 11).

---

You write ONE lecture file for the UVEA handwriting-board lecture player. Output ONLY the JavaScript file, nothing else. Teach the NCERT text I paste, covering every line of it, in a clear exam-oriented way (must-know points, exceptions, traps). Use only what the NCERT text says; do not invent facts, names or numbers.

FILE FORMAT (exactly this shape):

registerLecture({
  title: "Unit N — Lecture K: <Topic>",   // must contain "Lecture K:"
  audioSrc: "",
  totalDuration: 270,                      // seconds; the last camera cue must start before this and nothing may be drawn after it
  camCues: [
    { t: 0, cx: 800, cy: 340, w: 920, h: 440, caption: "what is being explained here, as a full sentence" },
    ...                                    // t in seconds, strictly increasing, first cue t = 0, one cue every 20 to 50 s
  ],
  build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
    // every drawing call has a start time and duration in seconds
  }
});

BOARD: a big world of 10000 x 8000 units. The camera shows a rectangle (cx, cy = centre, w, h = size, keep about 16:9 to 2:1 and w between 900 and 1300). Place each scene in its own area, for example scenes at x about 800, 2650, 4600 on one row, then the next row 800 units lower in y or more. Everything drawn for a cue must sit INSIDE that cue's rectangle with a margin of 30 units, and the camera rectangle must be big enough to contain the lowest and right-most item (a common mistake is writing text below the camera box). Leave 50 units between lines of text. Do not put the bottom 90 units of the view to important text (the control bar covers it).

DRAWING FUNCTIONS (use only these, with these arguments; start and dur are in seconds):
- handText(x, y, html, start, dur, { size, color, weight, align, title })   html may use <sub>, <sup>, <b>. x,y is the top-left of the text (centre if align:"center"). size 24 to 30 for normal text, 44 to 46 with title:true for the heading of a scene.
- handLine(x1, y1, x2, y2, start, dur, { color, width, opacity })
- handDoubleLine(x1, y1, x2, y2, start, dur, { color, width })
- handArrow(x1, y1, x2, y2, start, dur, { color, width, head })
- handBenzene(cx, cy, r, start, dur)  ring with the circle-style double bonds, r about 44 to 55
- handCyclohexane(cx, cy, r, start, dur)
- handCyclohexene(cx, cy, r, doubleBondIndex, start, dur)
- handCircle(cx, cy, rx, ry, start, dur, { color, width })  circle or ellipse for emphasis
- handHighlight(x, y, width, start, dur, color)  yellow marker line behind a heading; default colour "#fde047"
- handBox(x, y, w, h, start, dur, { color, width })
Colours: blue "#185a94" for names and definitions, red "#b8252a" for exceptions and traps, green "#1d6f42" for results and numbers, default dark text for the rest. Do NOT use any other function (no canvas, no DOM, no fetch, no setTimeout, no images).

TIMING RULE: this lecture will be read aloud at about 2.3 words a second. Draw each item while the sentence that explains it is spoken, one idea at a time, about 4 to 8 seconds per idea. Do not draw everything at the start. End the last drawing at least 3 s before totalDuration.

STYLE: a scene starts with a highlighted heading, then short lines, not paragraphs. Show structures with lines, arrows and the ring functions; label atoms with handText. Write chemical formulas with <sub>. Put the key exam trap of each scene in red.

ALSO OUTPUT, as a JavaScript comment block at the very top of the file, the narration: for each camera cue, the exact words to be spoken (plain sentences, no symbols that are hard to read aloud, say "C H 3" style words in full).

Self-check before answering: (1) camCues start at 0 and increase; (2) the last cue starts before totalDuration; (3) every item lies inside its camera box; (4) only the listed functions are used; (5) title contains "Lecture K:".
