import type { MathsFlashcard } from "./types";

// Parent-approved Chapter 8 Formula Flashcards: original preview v3 Slides 1 and 6 only.
// Slides 2-5 were explicitly excluded; Chapter 8 Lesson Flashcards are unchanged.
export const s4Chapter8FormulaCards: MathsFlashcard[] = [
  {
    id: "s4-c8-formula-01",
    level: "s4",
    chapter: 8,
    chapterTitle: "Rational Functions",
    section: "8.1 · Highest Common Factor and Least Common Multiple",
    type: "formula",
    prompt: "For two non-zero monomials A and B, express the product of their H.C.F. and L.C.M.",
    formula: "\\operatorname{HCF}(A,B)\\times\\operatorname{LCM}(A,B)=AB",
    explanation: "Monomials with positive numerical coefficients.",
  },
  {
    id: "s4-c8-formula-02",
    level: "s4",
    chapter: 8,
    chapterTitle: "Rational Functions",
    section: "8.3 · Euclidean Algorithm",
    type: "formula",
    prompt: "When integer a is divided by positive integer b, given quotient q and remainder r, express a in terms of b, q and r.",
    formula: "a=bq+r,\\qquad 0\\le r<b",
    explanation: "a, b, q and r are integers; b > 0.",
  },
];
