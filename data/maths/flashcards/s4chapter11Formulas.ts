import type { MathsFlashcard } from "./types";

// Fourteen parent-approved S4 Chapter 11 Formula Flashcards.
// Formula cards are separate from Chapter 11 Lesson Flashcards.
// Answer-only SVGs for cards 13 and 14 are rendered in FormulaFlashcards.tsx.
export const s4Chapter11FormulaCards: MathsFlashcard[] = [
  {
    "id": "s4-c11-formula-01",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.1 · The Concept of Logarithm",
    "type": "formula",
    "prompt": "Convert this exponential equation into logarithmic form.",
    "formula": "\\log_a y=x",
    "explanation": "a > 0, a ≠ 1, y > 0",
    "questionFormula": "a^x=y"
  },
  {
    "id": "s4-c11-formula-02",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.1 · The Concept of Logarithm",
    "type": "formula",
    "prompt": "Convert this logarithmic equation into exponential form.",
    "formula": "a^x=y",
    "explanation": "a > 0, a ≠ 1, y > 0",
    "questionFormula": "\\log_a y=x"
  },
  {
    "id": "s4-c11-formula-03",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.1 · The Concept of Logarithm",
    "type": "formula",
    "prompt": "Write the common logarithm with its base shown.",
    "formula": "\\log x=\\log_{10}x",
    "explanation": "x > 0",
    "questionFormula": "\\log x"
  },
  {
    "id": "s4-c11-formula-04",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.2 · Properties of Logarithm",
    "type": "formula",
    "prompt": "Find the logarithm of the base to itself.",
    "formula": "\\log_a a=1",
    "explanation": "a > 0, a ≠ 1",
    "questionFormula": "\\log_a a"
  },
  {
    "id": "s4-c11-formula-05",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.2 · Properties of Logarithm",
    "type": "formula",
    "prompt": "Find the logarithm of 1.",
    "formula": "\\log_a 1=0",
    "explanation": "a > 0, a ≠ 1",
    "questionFormula": "\\log_a 1"
  },
  {
    "id": "s4-c11-formula-06",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.2 · Properties of Logarithm",
    "type": "formula",
    "prompt": "Expand the logarithm of a product.",
    "formula": "\\log_a(MN)=\\log_a M+\\log_a N",
    "explanation": "M,N > 0; a > 0, a ≠ 1",
    "questionFormula": "\\log_a(MN)"
  },
  {
    "id": "s4-c11-formula-07",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.2 · Properties of Logarithm",
    "type": "formula",
    "prompt": "Expand the logarithm of a quotient.",
    "formula": "\\log_a\\left(\\frac{M}{N}\\right)=\\log_a M-\\log_a N",
    "explanation": "M,N > 0; a > 0, a ≠ 1",
    "questionFormula": "\\log_a\\left(\\frac{M}{N}\\right)"
  },
  {
    "id": "s4-c11-formula-08",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.2 · Properties of Logarithm",
    "type": "formula",
    "prompt": "Bring the exponent outside the logarithm.",
    "formula": "\\log_a(M^r)=r\\log_a M",
    "explanation": "M > 0; r real; a > 0, a ≠ 1",
    "questionFormula": "\\log_a(M^r)"
  },
  {
    "id": "s4-c11-formula-09",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.2 · Properties of Logarithm",
    "type": "formula",
    "prompt": "Write this logarithm using a new base b.",
    "formula": "\\log_a M=\\frac{\\log_b M}{\\log_b a}",
    "explanation": "a,b > 0; a,b ≠ 1; M > 0",
    "questionFormula": "\\log_a M"
  },
  {
    "id": "s4-c11-formula-10",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.3 · Equations Involving Logarithms",
    "type": "formula",
    "prompt": "What follows when two logarithms with the same base are equal?",
    "formula": "M=N",
    "explanation": "M,N > 0; a > 0, a ≠ 1",
    "questionFormula": "\\log_a M=\\log_a N"
  },
  {
    "id": "s4-c11-formula-11",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.4 · Graphs of Logarithmic Functions",
    "type": "formula",
    "prompt": "State the form and domain of the logarithmic function.",
    "formula": "y=\\log_a x,\\qquad x>0",
    "explanation": "a > 0, a ≠ 1"
  },
  {
    "id": "s4-c11-formula-12",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.4 · Graphs of Logarithmic Functions",
    "type": "formula",
    "prompt": "State the x-intercept and vertical asymptote.",
    "formula": "\\text{x-intercept }(1,0),\\qquad \\text{asymptote }x=0",
    "explanation": "No y-intercept; x > 0; a > 0, a ≠ 1",
    "questionFormula": "y=\\log_a x"
  },
  {
    "id": "s4-c11-formula-13",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.4 · Graphs of Logarithmic Functions",
    "type": "formula",
    "prompt": "State the base conditions for increasing and decreasing curves.",
    "formula": "a>1:\\ \\text{increasing}\\qquad 0<a<1:\\ \\text{decreasing}",
    "explanation": "Graph appears on the answer side.",
    "questionFormula": "y=\\log_a x"
  },
  {
    "id": "s4-c11-formula-14",
    "level": "s4",
    "chapter": 11,
    "chapterTitle": "Logarithm and Logarithmic Functions",
    "section": "11.4 · Graphs of Logarithmic Functions",
    "type": "formula",
    "prompt": "State the line of reflection between these graphs.",
    "formula": "y=x",
    "explanation": "The graphs reflect across y = x. Graph appears on the answer side.",
    "questionFormula": "y=a^x\\qquad y=\\log_a x"
  }
];
