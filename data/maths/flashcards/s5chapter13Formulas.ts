import type { MathsFlashcard } from "./types";

// One parent-approved Core formula card (2026-12-27).
export const s5Chapter13FormulaCards: MathsFlashcard[] = [
  {
    id: "S5-CH13-FORMULA-13.3-TRIANGLE-INEQUALITIES",
    level: "s5",
    chapter: 13,
    chapterTitle: "Compound Linear Inequalities in One Unknown",
    section: "13.3A · Triangle Inequalities",
    type: "formula",
    prompt: "For a non-degenerate triangle with positive side lengths a, b and c, state the three triangle inequalities.",
    formula: String.raw`\begin{aligned}a+b&>c\\b+c&>a\\c+a&>b\end{aligned}`,
    explanation: "Positive side lengths; strict inequalities.",
  },
];
