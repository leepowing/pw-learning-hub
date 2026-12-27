import type { MathsFlashcard } from "./types";

// Parent-approved preview v2, 2026-12-28. Preserve all six stable IDs.
export const s5Chapter14FormulaSpecs = [
  {
    "id": "S5-CH14-FORMULA-14.1-DISTINCT-ROOTS",
    "title": "Two distinct real roots · Opens upwards",
    "condition": "f(x)=ax^2+bx+c,\\quad a>0",
    "given": "\\Delta>0,\\quad \\alpha<\\beta\\text{ are the real roots}",
    "type": "distinct",
    "rows": [
      [
        "f(x)>0",
        "x<\\alpha\\ \\text{or}\\ x>\\beta"
      ],
      [
        "f(x)\\ge0",
        "x\\le\\alpha\\ \\text{or}\\ x\\ge\\beta"
      ],
      [
        "f(x)<0",
        "\\alpha<x<\\beta"
      ],
      [
        "f(x)\\le0",
        "\\alpha\\le x\\le\\beta"
      ]
    ],
    "sign": 1,
    "svg": "<svg style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto 4px\" viewBox=\"0 0 330 196\" role=\"img\" aria-label=\"Upward-opening parabola crossing the x-axis at alpha and beta.\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"196\" fill=\"white\"/><g stroke=\"#121212\" fill=\"none\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 19 120 H 312 M 160 183 V 10\"/><path d=\"M 305 116 L 312 120 L 305 124 M 156 17 L 160 10 L 164 17\"/><path d=\"M 34.000000000000014 47.620000000000005 Q 160 274.98 286 63.300000000000026\" stroke-width=\"2.3\"/><path d=\"M 83.5 117 v 6\"/><path d=\"M 245.5 117 v 6\"/></g><g fill=\"#111\" font-family=\"Georgia,serif\" font-size=\"16\" font-style=\"italic\"><text x=\"315\" y=\"125\">x</text><text x=\"168\" y=\"16\">y</text><text x=\"144\" y=\"138\">O</text><text x=\"237\" y=\"17\">y = f(x)</text><text x=\"83.5\" y=\"139\" text-anchor=\"middle\">α</text><text x=\"245.5\" y=\"139\" text-anchor=\"middle\">β</text></g></svg>"
  },
  {
    "id": "S5-CH14-FORMULA-14.1-DISTINCT-ROOTS-DOWNWARD",
    "title": "Two distinct real roots · Opens downwards",
    "condition": "f(x)=ax^2+bx+c,\\quad a<0",
    "given": "\\Delta>0,\\quad \\alpha<\\beta\\text{ are the real roots}",
    "type": "distinct",
    "rows": [
      [
        "f(x)>0",
        "\\alpha<x<\\beta"
      ],
      [
        "f(x)\\ge0",
        "\\alpha\\le x\\le\\beta"
      ],
      [
        "f(x)<0",
        "x<\\alpha\\ \\text{or}\\ x>\\beta"
      ],
      [
        "f(x)\\le0",
        "x\\le\\alpha\\ \\text{or}\\ x\\ge\\beta"
      ]
    ],
    "sign": -1,
    "svg": "<svg style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto 4px\" viewBox=\"0 0 330 196\" role=\"img\" aria-label=\"Downward-opening parabola crossing the x-axis at alpha and beta.\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"196\" fill=\"white\"/><g stroke=\"#121212\" fill=\"none\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 19 76 H 312 M 160 183 V 10\"/><path d=\"M 305 72 L 312 76 L 305 80 M 156 17 L 160 10 L 164 17\"/><path d=\"M 34.000000000000014 148.38 Q 160 -78.97999999999999 286 132.7\" stroke-width=\"2.3\"/><path d=\"M 83.5 73 v 6\"/><path d=\"M 245.5 73 v 6\"/></g><g fill=\"#111\" font-family=\"Georgia,serif\" font-size=\"16\" font-style=\"italic\"><text x=\"315\" y=\"81\">x</text><text x=\"168\" y=\"16\">y</text><text x=\"144\" y=\"94\">O</text><text x=\"237\" y=\"17\">y = f(x)</text><text x=\"83.5\" y=\"95\" text-anchor=\"middle\">α</text><text x=\"245.5\" y=\"95\" text-anchor=\"middle\">β</text></g></svg>"
  },
  {
    "id": "S5-CH14-FORMULA-14.1-NO-REAL-ROOTS",
    "title": "No real roots · Opens upwards",
    "condition": "f(x)=ax^2+bx+c,\\quad a>0",
    "given": "\\Delta<0",
    "type": "none",
    "rows": [
      [
        "f(x)>0",
        "x\\in\\mathbb{R}"
      ],
      [
        "f(x)\\ge0",
        "x\\in\\mathbb{R}"
      ],
      [
        "f(x)<0",
        "\\text{No solution}"
      ],
      [
        "f(x)\\le0",
        "\\text{No solution}"
      ]
    ],
    "sign": 1,
    "svg": "<svg style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto 4px\" viewBox=\"0 0 330 196\" role=\"img\" aria-label=\"Upward-opening parabola entirely above the x-axis.\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"196\" fill=\"white\"/><g stroke=\"#121212\" fill=\"none\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 19 120 H 312 M 160 183 V 10\"/><path d=\"M 305 116 L 312 120 L 305 124 M 156 17 L 160 10 L 164 17\"/><path d=\"M 65.5 18.5 Q 172.375 184.75 279.25 35.125\" stroke-width=\"2.3\"/></g><g fill=\"#111\" font-family=\"Georgia,serif\" font-size=\"16\" font-style=\"italic\"><text x=\"315\" y=\"125\">x</text><text x=\"168\" y=\"16\">y</text><text x=\"144\" y=\"138\">O</text><text x=\"237\" y=\"17\">y = f(x)</text></g></svg>"
  },
  {
    "id": "S5-CH14-FORMULA-14.1-NO-REAL-ROOTS-DOWNWARD",
    "title": "No real roots · Opens downwards",
    "condition": "f(x)=ax^2+bx+c,\\quad a<0",
    "given": "\\Delta<0",
    "type": "none",
    "rows": [
      [
        "f(x)>0",
        "\\text{No solution}"
      ],
      [
        "f(x)\\ge0",
        "\\text{No solution}"
      ],
      [
        "f(x)<0",
        "x\\in\\mathbb{R}"
      ],
      [
        "f(x)\\le0",
        "x\\in\\mathbb{R}"
      ]
    ],
    "sign": -1,
    "svg": "<svg style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto 4px\" viewBox=\"0 0 330 196\" role=\"img\" aria-label=\"Downward-opening parabola entirely below the x-axis.\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"196\" fill=\"white\"/><g stroke=\"#121212\" fill=\"none\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 19 76 H 312 M 160 183 V 10\"/><path d=\"M 305 72 L 312 76 L 305 80 M 156 17 L 160 10 L 164 17\"/><path d=\"M 65.5 177.5 Q 172.375 11.25 279.25 160.875\" stroke-width=\"2.3\"/></g><g fill=\"#111\" font-family=\"Georgia,serif\" font-size=\"16\" font-style=\"italic\"><text x=\"315\" y=\"81\">x</text><text x=\"168\" y=\"16\">y</text><text x=\"144\" y=\"94\">O</text><text x=\"237\" y=\"17\">y = f(x)</text></g></svg>"
  },
  {
    "id": "S5-CH14-FORMULA-14.1-REPEATED-ROOT",
    "title": "Repeated real root · Opens upwards",
    "condition": "f(x)=ax^2+bx+c,\\quad a>0",
    "given": "\\Delta=0,\\quad \\alpha\\text{ is the repeated root}",
    "type": "repeated",
    "rows": [
      [
        "f(x)>0",
        "x\\ne\\alpha"
      ],
      [
        "f(x)\\ge0",
        "x\\in\\mathbb{R}"
      ],
      [
        "f(x)<0",
        "\\text{No solution}"
      ],
      [
        "f(x)\\le0",
        "x=\\alpha"
      ]
    ],
    "sign": 1,
    "svg": "<svg style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto 4px\" viewBox=\"0 0 330 196\" role=\"img\" aria-label=\"Upward-opening parabola touching the x-axis at alpha.\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"196\" fill=\"white\"/><g stroke=\"#121212\" fill=\"none\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 19 120 H 312 M 160 183 V 10\"/><path d=\"M 305 116 L 312 120 L 305 124 M 156 17 L 160 10 L 164 17\"/><path d=\"M 70 21.685000000000002 Q 179.125 201.62 288.25 52.239999999999995\" stroke-width=\"2.3\"/><path d=\"M 189.25 117 v 6\"/></g><g fill=\"#111\" font-family=\"Georgia,serif\" font-size=\"16\" font-style=\"italic\"><text x=\"315\" y=\"125\">x</text><text x=\"168\" y=\"16\">y</text><text x=\"144\" y=\"138\">O</text><text x=\"237\" y=\"17\">y = f(x)</text><text x=\"189.25\" y=\"139\" text-anchor=\"middle\">α</text></g></svg>"
  },
  {
    "id": "S5-CH14-FORMULA-14.1-REPEATED-ROOT-DOWNWARD",
    "title": "Repeated real root · Opens downwards",
    "condition": "f(x)=ax^2+bx+c,\\quad a<0",
    "given": "\\Delta=0,\\quad \\alpha\\text{ is the repeated root}",
    "type": "repeated",
    "rows": [
      [
        "f(x)>0",
        "\\text{No solution}"
      ],
      [
        "f(x)\\ge0",
        "x=\\alpha"
      ],
      [
        "f(x)<0",
        "x\\ne\\alpha"
      ],
      [
        "f(x)\\le0",
        "x\\in\\mathbb{R}"
      ]
    ],
    "sign": -1,
    "svg": "<svg style=\"display:block;width:100%;max-width:390px;height:auto;margin:8px auto 4px\" viewBox=\"0 0 330 196\" role=\"img\" aria-label=\"Downward-opening parabola touching the x-axis at alpha.\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"330\" height=\"196\" fill=\"white\"/><g stroke=\"#121212\" fill=\"none\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 19 76 H 312 M 160 183 V 10\"/><path d=\"M 305 72 L 312 76 L 305 80 M 156 17 L 160 10 L 164 17\"/><path d=\"M 70 174.315 Q 179.125 -5.6200000000000045 288.25 143.76\" stroke-width=\"2.3\"/><path d=\"M 189.25 73 v 6\"/></g><g fill=\"#111\" font-family=\"Georgia,serif\" font-size=\"16\" font-style=\"italic\"><text x=\"315\" y=\"81\">x</text><text x=\"168\" y=\"16\">y</text><text x=\"144\" y=\"94\">O</text><text x=\"237\" y=\"17\">y = f(x)</text><text x=\"189.25\" y=\"95\" text-anchor=\"middle\">α</text></g></svg>"
  }
] as const;

export const s5Chapter14FormulaCards: MathsFlashcard[] = s5Chapter14FormulaSpecs.map(card => ({
  id: card.id,
  level: "s5",
  chapter: 14,
  chapterTitle: "Solving Equations and Inequalities by Graphical Method",
  section: "14.1 · Solving Quadratic Inequalities Using the Graph of Quadratic Function",
  type: "formula",
  prompt: "State the solution sets.",
  formula: String.raw`\begin{array}{l|l}\text{Inequality}&\text{Solution set}\\\hline ` + card.rows.map(([q, a]) => q + "&" + a).join(String.raw`\\`) + String.raw`\end{array}`,
}));
