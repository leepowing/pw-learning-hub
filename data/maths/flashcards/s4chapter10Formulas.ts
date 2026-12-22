import type { MathsFlashcard } from "./types";

// Twelve parent-approved S4 Chapter 10 Formula Flashcards.
// Card IDs are stable and do not overlap with Chapter Lesson Flashcards.
// Slides 11 and 12 show diagrams on the BACK only, in FormulaFlashcards.tsx.
export const s4Chapter10FormulaCards: MathsFlashcard[] = [
  {
    "id": "s4-c10-formula-01",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Express the rational index in radical form.",
    "formula": "a^{\\frac{m}{n}}=\\sqrt[n]{a^m}=\\left(\\sqrt[n]{a}\\right)^m",
    "questionFormula": "a^{\\frac{m}{n}}\\quad(a>0,\\ n\\in\\mathbb{N}_{>0})",
    "explanation": "m is an integer and n is a positive integer."
  },
  {
    "id": "s4-c10-formula-02",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Simplify the product using the index law.",
    "formula": "a^m\\times a^n=a^{m+n}",
    "questionFormula": "a^m\\times a^n",
    "explanation": "Assume a > 0 for rational indices."
  },
  {
    "id": "s4-c10-formula-03",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Simplify the quotient using the index law.",
    "formula": "\\frac{a^m}{a^n}=a^{m-n}",
    "questionFormula": "\\frac{a^m}{a^n}",
    "explanation": "a > 0 for rational indices."
  },
  {
    "id": "s4-c10-formula-04",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Simplify the expression.",
    "formula": "\\left(a^m\\right)^n=a^{mn}",
    "questionFormula": "\\left(a^m\\right)^n",
    "explanation": "Assume a > 0 for rational indices."
  },
  {
    "id": "s4-c10-formula-05",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Expand the power.",
    "formula": "\\left(ab\\right)^n=a^n b^n",
    "questionFormula": "\\left(ab\\right)^n",
    "explanation": "For rational n, assume a,b > 0."
  },
  {
    "id": "s4-c10-formula-06",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Expand the power.",
    "formula": "\\left(\\frac{a}{b}\\right)^n=\\frac{a^n}{b^n}",
    "questionFormula": "\\left(\\frac{a}{b}\\right)^n",
    "explanation": "For rational n, assume a,b > 0."
  },
  {
    "id": "s4-c10-formula-07",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Find the value of the expression.",
    "formula": "a^0=1",
    "questionFormula": "a^0\\quad(a\\ne0)"
  },
  {
    "id": "s4-c10-formula-08",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.1 · Laws of Rational Indices",
    "type": "formula",
    "prompt": "Express using a positive index.",
    "formula": "a^{-n}=\\frac{1}{a^n}",
    "questionFormula": "a^{-n}\\quad(a\\ne0)"
  },
  {
    "id": "s4-c10-formula-09",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.2 · Equations Involving Indices",
    "type": "formula",
    "prompt": "Given equal powers of the same positive base, what can you conclude?",
    "formula": "M=N",
    "questionFormula": "a^M=a^N\\quad(a>0,\\ a\\ne1)"
  },
  {
    "id": "s4-c10-formula-10",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.3 · Exponential Functions",
    "type": "formula",
    "prompt": "State the general form of an exponential function.",
    "formula": "y=a^x\\quad(a>0,\\ a\\ne1)"
  },
  {
    "id": "s4-c10-formula-11",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.3 · Exponential Functions",
    "type": "formula",
    "prompt": "For the exponential function below, identify the conditions for growth and decay.",
    "formula": "a>1:\\ \\text{growth}\\qquad 0<a<1:\\ \\text{decay}",
    "questionFormula": "y=a^x\\quad(a>0,\\ a\\ne1)",
    "explanation": "Both curves pass through (0, 1), stay positive, and approach the x-axis."
  },
  {
    "id": "s4-c10-formula-12",
    "level": "s4",
    "chapter": 10,
    "chapterTitle": "Exponential Functions",
    "section": "10.3 · Exponential Functions",
    "type": "formula",
    "prompt": "Express the reflection of the graph about the y-axis.",
    "formula": "y=a^{-x}=\\left(\\frac{1}{a}\\right)^x",
    "questionFormula": "y=a^x\\quad(a>0,\\ a\\ne1)",
    "explanation": "Reflect by replacing x with -x. Both graphs pass through (0, 1)."
  }
];
