export type Topic={name:string;info:string;formula:string;q:string;questionFormula:string;steps:string[];reason:string;diagram:string};
export type Lesson={number:string;slug:string;title:string;description:string;topics:Topic[];mistake:string;correction:string;practice:{prompt:string;formula:string;answer:string}[];summary:string[];enrichment:boolean};
export const lessons:Lesson[] = [
  {
    "number": "12.1",
    "slug": "area-of-triangle",
    "title": "Area of a Triangle",
    "description": "Find triangle areas using two sides and their included angle, including obtuse triangles and sectors.",
    "topics": [
      {
        "name": "Included-angle area",
        "info": "Use the angle between two known sides, even for an obtuse triangle.",
        "formula": "K=\\frac12 ab\\sin C=\\frac12 bc\\sin A=\\frac12 ac\\sin B",
        "q": "Find the area of the triangle.",
        "questionFormula": "a=8\\text{ cm},\\ b=5\\text{ cm},\\ C=60^\\circ",
        "steps": [
          "K=\\frac12(8)(5)\\sin60^\\circ",
          "K=10\\sqrt3\\ \\mathrm{cm}^2"
        ],
        "reason": "The sides a and b meet at angle C.",
        "diagram": "area"
      },
      {
        "name": "Area and unknown angle",
        "info": "An area can determine two supplementary included angles because sin θ=sin(180°−θ).",
        "formula": "\\sin C=\\frac{2K}{ab}",
        "q": "Find the possible included angles.",
        "questionFormula": "K=12\\ \\mathrm{cm}^2,\\quad a=6\\text{ cm},\\ b=5\\text{ cm}",
        "steps": [
          "\\sin C=\\frac{24}{30}=\\frac45",
          "C\\approx53.1^\\circ\\text{ or }126.9^\\circ"
        ],
        "reason": "Both angles lie between zero and 180 degrees.",
        "diagram": "area"
      },
      {
        "name": "Area of a sector",
        "info": "The central angle is a fraction of a full turn.",
        "formula": "K_{\\mathrm{sector}}=\\frac{\\theta}{360^\\circ}\\pi r^2",
        "q": "Find the sector area.",
        "questionFormula": "r=6\\text{ cm},\\quad\\theta=120^\\circ",
        "steps": [
          "K=\\frac{120}{360}\\pi(6)^2",
          "K=12\\pi\\ \\mathrm{cm}^2"
        ],
        "reason": "Use degrees consistently.",
        "diagram": "sector"
      }
    ],
    "mistake": "Using a non-included angle in the area formula or assuming an inverse sine produces only one angle.",
    "correction": "Mark the included angle on the diagram; check the supplementary angle when solving sin C = k.",
    "practice": [
      {
        "prompt": "Find the area exactly.",
        "formula": "a=10,\\ b=4,\\ C=30^\\circ",
        "answer": "10"
      },
      {
        "prompt": "Find the possible angles.",
        "formula": "\\sin C=\\frac12,\\quad0^\\circ<C<180^\\circ",
        "answer": "30^\\circ\\text{ or }150^\\circ"
      }
    ],
    "summary": [
      "A pair of sides and the included angle determines the area.",
      "When recovering an angle from its sine, check both valid triangle angles."
    ],
    "enrichment": false
  },
  {
    "number": "12.2",
    "slug": "sine-formula",
    "title": "Sine Formula",
    "description": "Use the sine rule for ASA, AAS and SSA; distinguish zero, one and two possible triangles.",
    "topics": [
      {
        "name": "Sine rule",
        "info": "Lowercase letters denote sides opposite the corresponding uppercase angles.",
        "formula": "\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}",
        "q": "Find the missing side.",
        "questionFormula": "A=30^\\circ,\\ C=90^\\circ,\\ a=5\\text{ cm}",
        "steps": [
          "\\frac{c}{\\sin90^\\circ}=\\frac5{\\sin30^\\circ}",
          "c=10\\text{ cm}"
        ],
        "reason": "Each side is paired with its opposite angle.",
        "diagram": "sine"
      },
      {
        "name": "SSA ambiguous case",
        "info": "If an acute angle A and the opposite side a are known with another side b, the second angle may have two possible values.",
        "formula": "\\sin B=\\frac{b\\sin A}{a}",
        "q": "Determine all possible B values.",
        "questionFormula": "A=30^\\circ,\\quad a=6,\\quad b=8",
        "steps": [
          "\\sin B=\\frac{8\\sin30^\\circ}{6}=\\frac23",
          "B\\approx41.8^\\circ\\text{ or }138.2^\\circ",
          "A+B<180^\\circ\\text{ in both cases}"
        ],
        "reason": "Check the angle sum separately for each candidate.",
        "diagram": "ssa"
      },
      {
        "name": "Continuous sine ratio",
        "info": "The proportions of triangle sides equal those of the sines of opposite angles.",
        "formula": "a:b:c=\\sin A:\\sin B:\\sin C",
        "q": "Write the side ratio.",
        "questionFormula": "A=30^\\circ,\\ B=60^\\circ,\\ C=90^\\circ",
        "steps": [
          "a:b:c=\\frac12:\\frac{\\sqrt3}2:1",
          "a:b:c=1:\\sqrt3:2"
        ],
        "reason": "This is the sine rule expressed as a ratio.",
        "diagram": "sine"
      }
    ],
    "mistake": "Accepting the obtuse SSA angle without checking the triangle angle sum.",
    "correction": "For SSA evaluate both arcsin candidates and reject any that make A+B at least 180°.",
    "practice": [
      {
        "prompt": "Find the missing side.",
        "formula": "a=7,\\ A=30^\\circ,\\ B=90^\\circ",
        "answer": "b=14"
      },
      {
        "prompt": "Find possible angle values.",
        "formula": "\\sin B=\\frac12,\\ 0^\\circ<B<180^\\circ",
        "answer": "30^\\circ,\\ 150^\\circ"
      }
    ],
    "summary": [
      "ASA/AAS gives one valid triangle.",
      "SSA can have 0, 1 or 2 triangles; always validate candidate angles."
    ],
    "enrichment": false
  },
  {
    "number": "12.3",
    "slug": "cosine-formula",
    "title": "Cosine Formula",
    "description": "Apply both forms of the cosine rule in SAS and SSS triangles.",
    "topics": [
      {
        "name": "Find a side (SAS)",
        "info": "The cosine rule works with an acute or obtuse included angle.",
        "formula": "c^2=a^2+b^2-2ab\\cos C",
        "q": "Find the side opposite the included angle.",
        "questionFormula": "a=5\\text{ cm},\\ b=7\\text{ cm},\\ C=60^\\circ",
        "steps": [
          "c^2=25+49-70\\cos60^\\circ=39",
          "c=\\sqrt{39}\\text{ cm}"
        ],
        "reason": "The subtraction term contains the included angle C.",
        "diagram": "cosine"
      },
      {
        "name": "Find an angle (SSS)",
        "info": "The rearranged cosine rule returns the angle opposite the named side.",
        "formula": "\\cos C=\\frac{a^2+b^2-c^2}{2ab}",
        "q": "Find angle C.",
        "questionFormula": "a=3,\\quad b=4,\\quad c=5",
        "steps": [
          "\\cos C=\\frac{9+16-25}{24}=0",
          "C=90^\\circ"
        ],
        "reason": "Check the computed cosine lies between −1 and 1.",
        "diagram": "cosine"
      }
    ],
    "mistake": "Using c²=a²+b²+2ab cos C instead of the minus sign.",
    "correction": "The correct formula subtracts 2ab cos C and gives Pythagoras when C=90°.",
    "practice": [
      {
        "prompt": "Find c exactly.",
        "formula": "a=7,\\ b=7,\\ C=60^\\circ",
        "answer": "c=7"
      },
      {
        "prompt": "Find angle C.",
        "formula": "a=5,\\ b=12,\\ c=13",
        "answer": "C=90^\\circ"
      }
    ],
    "summary": [
      "Use the first form for two sides and the included angle.",
      "Use the rearranged form for an SSS angle."
    ],
    "enrichment": false
  },
  {
    "number": "12.4",
    "slug": "solutions-of-a-triangle",
    "title": "Solutions of a Triangle",
    "description": "Choose the correct method for ASA/AAS, SSA, SAS or SSS and verify every solution.",
    "topics": [
      {
        "name": "Angle sum and AAS",
        "info": "Find the third angle first, then apply the sine rule.",
        "formula": "A+B+C=180^\\circ",
        "q": "Solve the missing angle and a side.",
        "questionFormula": "A=45^\\circ,\\ B=75^\\circ,\\ a=6\\text{ cm}",
        "steps": [
          "C=180^\\circ-45^\\circ-75^\\circ=60^\\circ",
          "c=\\frac{6\\sin60^\\circ}{\\sin45^\\circ}=3\\sqrt6\\text{ cm}"
        ],
        "reason": "The sine rule links sides and opposite angles.",
        "diagram": "sine"
      },
      {
        "name": "SAS triangle",
        "info": "Find the opposite side before the remaining angles.",
        "formula": "c^2=a^2+b^2-2ab\\cos C",
        "q": "Solve for the third side.",
        "questionFormula": "a=8,\\ b=6,\\ C=60^\\circ",
        "steps": [
          "c^2=64+36-96\\cdot\\frac12=52",
          "c=2\\sqrt{13}"
        ],
        "reason": "Cosine rule is the natural first step for SAS.",
        "diagram": "cosine"
      },
      {
        "name": "SSS triangle",
        "info": "Start with the largest angle, opposite the longest side.",
        "formula": "\\cos C=\\frac{a^2+b^2-c^2}{2ab}",
        "q": "Find the largest angle.",
        "questionFormula": "a=6,\\ b=8,\\ c=10",
        "steps": [
          "\\cos C=\\frac{36+64-100}{96}=0",
          "C=90^\\circ"
        ],
        "reason": "The largest angle is opposite the longest side.",
        "diagram": "cosine"
      }
    ],
    "mistake": "Rounding intermediate lengths and angles before completing the triangle.",
    "correction": "Retain full precision until final values; state units and rounding requested.",
    "practice": [
      {
        "prompt": "Find the third angle.",
        "formula": "A=37^\\circ,\\ B=68^\\circ",
        "answer": "C=75^\\circ"
      },
      {
        "prompt": "Find the side using SAS.",
        "formula": "a=3,\\ b=4,\\ C=90^\\circ",
        "answer": "c=5"
      }
    ],
    "summary": [
      "Choose sine rule for AAS/ASA and validated SSA.",
      "Choose cosine rule first for SAS and SSS."
    ],
    "enrichment": false
  },
  {
    "number": "12.5",
    "slug": "herons-formula",
    "title": "Heron's Formula",
    "description": "Find an area from three sides; check triangle inequality first.",
    "topics": [
      {
        "name": "Semi-perimeter",
        "info": "Heron’s formula uses half the perimeter of the triangle.",
        "formula": "s=\\frac{a+b+c}{2}",
        "q": "Find the semi-perimeter.",
        "questionFormula": "a=13,\\ b=14,\\ c=15",
        "steps": [
          "s=\\frac{13+14+15}{2}=21"
        ],
        "reason": "Use the three actual side lengths.",
        "diagram": "heron"
      },
      {
        "name": "Heron's area formula",
        "info": "No angle is required when all three sides are known.",
        "formula": "K=\\sqrt{s(s-a)(s-b)(s-c)}",
        "q": "Find the triangle area exactly.",
        "questionFormula": "a=13\\text{ cm},\\ b=14\\text{ cm},\\ c=15\\text{ cm}",
        "steps": [
          "s=21",
          "K=\\sqrt{21(8)(7)(6)}=84\\ \\mathrm{cm}^2"
        ],
        "reason": "Check the sides form a non-degenerate triangle first.",
        "diagram": "heron"
      }
    ],
    "mistake": "Applying Heron’s formula to lengths which do not form a triangle.",
    "correction": "Verify a+b>c, b+c>a and c+a>b; otherwise there is no non-degenerate triangle.",
    "practice": [
      {
        "prompt": "Find the area exactly.",
        "formula": "a=3,\\ b=4,\\ c=5",
        "answer": "K=6"
      },
      {
        "prompt": "Find the semi-perimeter.",
        "formula": "a=7,\\ b=8,\\ c=9",
        "answer": "s=12"
      }
    ],
    "summary": [
      "Semi-perimeter is half of the sum of all three sides.",
      "All triangle inequalities must hold."
    ],
    "enrichment": false
  },
  {
    "number": "12.6",
    "slug": "trigonometric-equations",
    "title": "More about Trigonometric Equations",
    "description": "Reduce trig equations to quadratics; select every angle in the required degree interval.",
    "topics": [
      {
        "name": "Quadratic in a trigonometric expression",
        "info": "Let u=sin θ or cos θ to solve a quadratic in u before finding angles.",
        "formula": "\\sin^2\\theta+\\cos^2\\theta=1",
        "q": "Find all solutions in the given interval.",
        "questionFormula": "2\\sin^2\\theta-\\sin\\theta-1=0,\\quad0^\\circ\\le\\theta<360^\\circ",
        "steps": [
          "(2\\sin\\theta+1)(\\sin\\theta-1)=0",
          "\\sin\\theta=1\\text{ or }-\\frac12",
          "\\theta=90^\\circ,210^\\circ,330^\\circ"
        ],
        "reason": "Each retained sine value lies in [−1,1], and each angle lies in the required interval.",
        "diagram": "unit"
      },
      {
        "name": "Convert mixed sine and cosine terms",
        "info": "Use the Pythagorean identity to obtain a single trigonometric variable.",
        "formula": "\\sin^2\\theta+\\cos^2\\theta=1",
        "q": "Solve the equation.",
        "questionFormula": "\\sin^2\\theta=\\cos^2\\theta,\\quad0^\\circ\\le\\theta<360^\\circ",
        "steps": [
          "1-\\cos^2\\theta=\\cos^2\\theta",
          "\\cos^2\\theta=\\frac12",
          "\\theta=45^\\circ,135^\\circ,225^\\circ,315^\\circ"
        ],
        "reason": "Both positive and negative cosine values must be considered.",
        "diagram": "unit"
      },
      {
        "name": "Trig identity and tangent",
        "info": "For cos θ≠0, divide sin θ by cos θ to obtain tan θ.",
        "formula": "\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}",
        "q": "Find all solutions for tan θ.",
        "questionFormula": "\\tan\\theta=1,\\quad0^\\circ\\le\\theta<360^\\circ",
        "steps": [
          "\\theta=45^\\circ\\text{ or }225^\\circ"
        ],
        "reason": "Tangent has a period of 180 degrees; angles where cosine is zero require care.",
        "diagram": "unit"
      }
    ],
    "mistake": "Losing solutions by taking the positive square root, or including 360° when the upper endpoint is excluded.",
    "correction": "Solve all valid sign branches and state the complete angle set in the given interval.",
    "practice": [
      {
        "prompt": "Solve in degrees.",
        "formula": "\\sin\\theta=0,\\quad0^\\circ\\le\\theta<360^\\circ",
        "answer": "0^\\circ,180^\\circ"
      },
      {
        "prompt": "Solve in degrees.",
        "formula": "\\cos\\theta=-1,\\quad0^\\circ\\le\\theta<360^\\circ",
        "answer": "180^\\circ"
      }
    ],
    "summary": [
      "Use identities to reduce to a polynomial in one trig function.",
      "Reject values outside [−1,1] and check all reference-angle solutions."
    ],
    "enrichment": false
  }
];
