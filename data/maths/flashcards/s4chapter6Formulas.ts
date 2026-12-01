import type { MathsFlashcard } from "./types";

// Parent approved: Chapter 6 v4, exactly 21 FORMULA ONLY cards.
// Deliberately excluded original 27-card slides 4-9 (reference angles and special-angle tables).
// Chapter Lesson Flashcards are a different collection and must not be imported here.
export const s4Chapter6FormulaCards: MathsFlashcard[] = [
  {
    "id": "s4-c6-formula-01",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.2 · Coordinate Trigonometric Ratios",
    "type": "formula",
    "prompt": "P(x, y) lies on the terminal side of θ, with OP = r. Express sin θ, cos θ and tan θ.",
    "formula": "\\sin\\theta=\\frac{y}{r},\\quad \\cos\\theta=\\frac{x}{r},\\quad \\tan\\theta=\\frac{y}{x}",
    "explanation": "r > 0; x ≠ 0 for tan θ."
  },
  {
    "id": "s4-c6-formula-02",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Pythagorean Identity",
    "type": "formula",
    "prompt": "For any angle θ, what is the relationship between sin²θ and cos²θ?",
    "formula": "\\sin^2\\theta+\\cos^2\\theta=1"
  },
  {
    "id": "s4-c6-formula-03",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Tangent Identity",
    "type": "formula",
    "prompt": "Express tan θ in terms of sin θ and cos θ.",
    "formula": "\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}",
    "explanation": "cos θ ≠ 0"
  },
  {
    "id": "s4-c6-formula-04",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Sine — 90° ± θ",
    "type": "formula",
    "prompt": "Express sin(90° − θ) and sin(90° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\sin(90^\\circ-\\theta)&=\\cos\\theta\\\\\\sin(90^\\circ+\\theta)&=\\cos\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-05",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Cosine — 90° ± θ",
    "type": "formula",
    "prompt": "Express cos(90° − θ) and cos(90° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\cos(90^\\circ-\\theta)&=\\sin\\theta\\\\\\cos(90^\\circ+\\theta)&=-\\sin\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-06",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Tangent — 90° ± θ",
    "type": "formula",
    "prompt": "Express tan(90° − θ) and tan(90° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\tan(90^\\circ-\\theta)&=\\frac1{\\tan\\theta}\\\\\\tan(90^\\circ+\\theta)&=-\\frac1{\\tan\\theta}\\end{aligned}",
    "explanation": "Defined only when tan θ ≠ 0 (and both tangent expressions exist)."
  },
  {
    "id": "s4-c6-formula-07",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Sine — 180° ± θ",
    "type": "formula",
    "prompt": "Express sin(180° − θ) and sin(180° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\sin(180^\\circ-\\theta)&=\\sin\\theta\\\\\\sin(180^\\circ+\\theta)&=-\\sin\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-08",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Cosine — 180° ± θ",
    "type": "formula",
    "prompt": "Express cos(180° − θ) and cos(180° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\cos(180^\\circ-\\theta)&=-\\cos\\theta\\\\\\cos(180^\\circ+\\theta)&=-\\cos\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-09",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Tangent — 180° ± θ",
    "type": "formula",
    "prompt": "Express tan(180° − θ) and tan(180° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\tan(180^\\circ-\\theta)&=-\\tan\\theta\\\\\\tan(180^\\circ+\\theta)&=\\tan\\theta\\end{aligned}",
    "explanation": "Where defined"
  },
  {
    "id": "s4-c6-formula-10",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Sine — 270° ± θ",
    "type": "formula",
    "prompt": "Express sin(270° − θ) and sin(270° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\sin(270^\\circ-\\theta)&=-\\cos\\theta\\\\\\sin(270^\\circ+\\theta)&=-\\cos\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-11",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Cosine — 270° ± θ",
    "type": "formula",
    "prompt": "Express cos(270° − θ) and cos(270° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\cos(270^\\circ-\\theta)&=-\\sin\\theta\\\\\\cos(270^\\circ+\\theta)&=\\sin\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-12",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Tangent — 270° ± θ",
    "type": "formula",
    "prompt": "Express tan(270° − θ) and tan(270° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\tan(270^\\circ-\\theta)&=\\frac1{\\tan\\theta}\\\\\\tan(270^\\circ+\\theta)&=-\\frac1{\\tan\\theta}\\end{aligned}",
    "explanation": "Defined only when tan θ ≠ 0 (and both tangent expressions exist)."
  },
  {
    "id": "s4-c6-formula-13",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Sine — 360° ± θ",
    "type": "formula",
    "prompt": "Express sin(360° − θ) and sin(360° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\sin(360^\\circ-\\theta)&=-\\sin\\theta\\\\\\sin(360^\\circ+\\theta)&=\\sin\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-14",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Cosine — 360° ± θ",
    "type": "formula",
    "prompt": "Express cos(360° − θ) and cos(360° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\cos(360^\\circ-\\theta)&=\\cos\\theta\\\\\\cos(360^\\circ+\\theta)&=\\cos\\theta\\end{aligned}"
  },
  {
    "id": "s4-c6-formula-15",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Tangent — 360° ± θ",
    "type": "formula",
    "prompt": "Express tan(360° − θ) and tan(360° + θ) in terms of θ.",
    "formula": "\\begin{aligned}\\tan(360^\\circ-\\theta)&=-\\tan\\theta\\\\\\tan(360^\\circ+\\theta)&=\\tan\\theta\\end{aligned}",
    "explanation": "Where defined"
  },
  {
    "id": "s4-c6-formula-16",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Negative Sine",
    "type": "formula",
    "prompt": "Express sin(−θ) in terms of sin θ.",
    "formula": "\\sin(-\\theta)=-\\sin\\theta"
  },
  {
    "id": "s4-c6-formula-17",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Negative Cosine",
    "type": "formula",
    "prompt": "Express cos(−θ) in terms of cos θ.",
    "formula": "\\cos(-\\theta)=\\cos\\theta"
  },
  {
    "id": "s4-c6-formula-18",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.3 · Negative Tangent",
    "type": "formula",
    "prompt": "Express tan(−θ) in terms of tan θ.",
    "formula": "\\tan(-\\theta)=-\\tan\\theta",
    "explanation": "Where defined"
  },
  {
    "id": "s4-c6-formula-19",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.4 · Sine Periodicity",
    "type": "formula",
    "prompt": "Express sin(θ + 360°) in terms of sin θ.",
    "formula": "\\sin(\\theta+360^\\circ)=\\sin\\theta"
  },
  {
    "id": "s4-c6-formula-20",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.4 · Cosine Periodicity",
    "type": "formula",
    "prompt": "Express cos(θ + 360°) in terms of cos θ.",
    "formula": "\\cos(\\theta+360^\\circ)=\\cos\\theta"
  },
  {
    "id": "s4-c6-formula-21",
    "level": "s4",
    "chapter": 6,
    "chapterTitle": "Trigonometric Functions and their Graphs",
    "section": "6.4 · Tangent Periodicity",
    "type": "formula",
    "prompt": "Express tan(θ + 180°) in terms of tan θ.",
    "formula": "\\tan(\\theta+180^\\circ)=\\tan\\theta",
    "explanation": "Where defined"
  }
];
