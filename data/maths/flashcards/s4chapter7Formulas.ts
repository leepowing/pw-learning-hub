import type { MathsFlashcard } from "./types";

// Approved by parent: exactly 13 Chapter 7 formula cards from review v2.
// Slide 3 and 4 show the approved completed-square form in their prompts.
// Chapter Lesson Flashcards are deliberately not imported here.
export const s4Chapter7FormulaCards: MathsFlashcard[] = [
  {
    "id": "s4-c7-formula-01",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.1 · Completing the square",
    "type": "formula",
    "prompt": "Given x² + Bx, what is the completed-square identity?",
    "formula": "x^2+Bx+\\left(\\frac{B}{2}\\right)^2=\\left(x+\\frac{B}{2}\\right)^2"
  },
  {
    "id": "s4-c7-formula-02",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.1 · Vertex form general conversion",
    "type": "formula",
    "prompt": "Given y=ax²+bx+c (a≠0), express y in completed-square form.",
    "formula": "y=a\\left(x+\\frac{b}{2a}\\right)^2+\\frac{4ac-b^2}{4a}",
    "explanation": "a ≠ 0"
  },
  {
    "id": "s4-c7-formula-03",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.1 · Vertex coordinates",
    "type": "formula",

prompt: "Given the quadratic function below (a ≠ 0), what are the coordinates of the vertex?",
questionFormula: "y=a\\left(x+\\frac{b}{2a}\\right)^2-\\frac{b^2-4ac}{4a}",
formula: "\\left(-\\frac{b}{2a},\\frac{4ac-b^2}{4a}\\right)",
explanation: "a ≠ 0",
  },
  {
    "id": "s4-c7-formula-04",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.2 · Axis of quadratic",
    "type": "formula",

prompt: "Given the quadratic function below (a ≠ 0), what is the equation of the axis of symmetry?",
questionFormula: "y=a\\left(x+\\frac{b}{2a}\\right)^2-\\frac{b^2-4ac}{4a}",
formula: "x=-\\frac{b}{2a}",
explanation: "a ≠ 0",

  },
  {
    "id": "s4-c7-formula-05",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.3 · Sum of roots",
    "type": "formula",
    "prompt": "For ax²+bx+c=0 with roots α,β, what is α+β?",
    "formula": "\\alpha+\\beta=-\\frac{b}{a}",
    "explanation": "a ≠ 0"
  },
  {
    "id": "s4-c7-formula-06",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.3 · Product of roots",
    "type": "formula",
    "prompt": "For ax²+bx+c=0 with roots α,β, what is αβ?",
    "formula": "\\alpha\\beta=\\frac{c}{a}",
    "explanation": "a ≠ 0"
  },
  {
    "id": "s4-c7-formula-07",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.3 · Form equation from roots",
    "type": "formula",
    "prompt": "Given roots α and β, what monic equation has these roots?",
    "formula": "x^2-(\\alpha+\\beta)x+\\alpha\\beta=0"
  },
  {
    "id": "s4-c7-formula-08",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.3 · Root squares relation",
    "type": "formula",
    "prompt": "Given roots α and β, express α²+β² using sum and product.",
    "formula": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta"
  },
  {
    "id": "s4-c7-formula-09",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.4 · Imaginary unit",
    "type": "formula",
    "prompt": "What is the basic identity for i?",
    "formula": "i^2=-1"
  },
  {
    "id": "s4-c7-formula-10",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.4 · Quadratic complex roots",
    "type": "formula",
    "prompt": "For ax²+bx+c=0 where Δ<0, what is the complex root formula?",
    "formula": "x=\\frac{-b\\pm i\\sqrt{4ac-b^2}}{2a}",
    "explanation": "a ≠ 0 and Δ < 0"
  },
  {
    "id": "s4-c7-formula-11",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.5 · Complex multiplication",
    "type": "formula",
    "prompt": "Given (a+bi)(c+di), what is the expanded standard form?",
    "formula": "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
    "explanation": "a,b,c,d ∈ ℝ"
  },
  {
    "id": "s4-c7-formula-12",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.5 · Complex division",
    "type": "formula",
    "prompt": "Given (a+bi)/(c+di), how is the denominator rationalised?",
    "formula": "\\frac{a+bi}{c+di}=\\frac{(a+bi)(c-di)}{c^2+d^2}",
    "explanation": "c²+d² ≠ 0"
  },
  {
    "id": "s4-c7-formula-13",
    "level": "s4",
    "chapter": 7,
    "chapterTitle": "More about Quadratic Functions, Quadratic Equations and Complex Numbers",
    "section": "7.5 · Powers of i",
    "type": "formula",
    "prompt": "What is the 4-step cycle for powers of i?",
    "formula": "i^0=1,\\ i^1=i,\\ i^2=-1,\\ i^3=-i,\\ i^4=1",
    "explanation": "Powers repeat every 4"
  }
];
