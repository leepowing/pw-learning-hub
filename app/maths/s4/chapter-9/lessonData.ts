export type Topic={name:string;info:string;formula:string;q:string;steps:string[];reason:string;diagram:string};
export type Lesson={number:string;slug:string;title:string;description:string;topics:Topic[];mistake:string;correction:string;practice:{q:string;a:string}[];summary:string[]};
export const lessons:Lesson[] = [
  {
    "number": "9.1",
    "slug": "graphical-method",
    "title": "Solving Simultaneous Equations by Graphical Method",
    "description": "Read solutions from the intersection(s) of a straight line and a parabola.",
    "topics": [
      {
        "name": "Intersection means a common solution",
        "info": "A pair (x,y) solves both equations exactly when it lies on both graphs.",
        "formula": "\\begin{cases}y=x^2-2x\\\\y=x\\end{cases}",
        "q": "Find the intersections of $y=x^2-2x$ and $y=x$.",
        "steps": [
          "x^2-2x=x",
          "x^2-3x=x(x-3)=0",
          "(x,y)=(0,0)\\ \\mathrm{or}\\ (3,3)"
        ],
        "reason": "Both equations hold at each intersection.",
        "diagram": "intersection"
      },
      {
        "name": "Tangency gives one solution",
        "info": "A straight line may touch a parabola once; treat that contact as one solution.",
        "formula": "\\begin{cases}y=x^2-2x\\\\y=2x-4\\end{cases}",
        "q": "Find the point where $y=2x-4$ touches $y=x^2-2x$.",
        "steps": [
          "x^2-2x=2x-4",
          "(x-2)^2=0",
          "(x,y)=(2,0)"
        ],
        "reason": "The repeated x-root corresponds to one intersection.",
        "diagram": "tangent"
      },
      {
        "name": "Graphical answers are estimates",
        "info": "Read intersections using labelled axes and an appropriate scale; a sketch alone cannot justify extra decimal places.",
        "formula": "\\mathrm{Intersections}\\ \\longleftrightarrow\\ \\mathrm{common\\ solutions}",
        "q": "What does a graphical solution represent?",
        "steps": [
          "\\text{Find each point where the graphs meet.}",
          "\\text{Read both coordinates from the axes.}"
        ],
        "reason": "Graphical readings may be approximate.",
        "diagram": "intersection"
      }
    ],
    "mistake": "Treating the x-intercepts of the parabola as the solutions to every simultaneous system.",
    "correction": "The solutions are intersections of BOTH specified graphs, not necessarily intersections with the x-axis.",
    "practice": [
      {
        "q": "Solve $y=x^2-2x$ and $y=0$.",
        "a": "(0,0),\\ (2,0)"
      },
      {
        "q": "How many solutions when $y=x^2-2x$ and $y=2x-4$?",
        "a": "1"
      }
    ],
    "summary": [
      "A common solution satisfies both equations.",
      "Two, one or no real intersections are possible.",
      "Label axes and state whether an answer is approximate."
    ]
  },
  {
    "number": "9.2",
    "slug": "algebraic-method",
    "title": "Solving Simultaneous Equations by Algebraic Method",
    "description": "Use substitution and the discriminant to identify and check pairs of solutions.",
    "topics": [
      {
        "name": "Substitution into a quadratic",
        "info": "Rearrange the linear equation before substituting into the quadratic equation.",
        "formula": "\\begin{cases} y=x^2-4x+2\\\\y=2x-6\\end{cases}",
        "q": "Solve the system exactly.",
        "steps": [
          "x^2-4x+2=2x-6",
          "x^2-6x+8=(x-2)(x-4)=0",
          "(x,y)=(2,-2)\\ \\mathrm{or}\\ (4,2)"
        ],
        "reason": "Substitute each x back into the linear equation.",
        "diagram": "none"
      },
      {
        "name": "Number of real solutions",
        "info": "After elimination, use the discriminant of the resulting quadratic.",
        "formula": "\\Delta=b^2-4ac",
        "q": "How many real solutions can a linear–quadratic system have?",
        "steps": [
          "\\Delta>0\\Rightarrow 2",
          "\\Delta=0\\Rightarrow 1",
          "\\Delta<0\\Rightarrow 0"
        ],
        "reason": "Assumes the reduced equation is genuinely quadratic (a ≠ 0).",
        "diagram": "threecases"
      },
      {
        "name": "A tangent-line parameter",
        "info": "One solution corresponds to a repeated real root.",
        "formula": "\\begin{cases}y=x^2\\\\y=4x-k\\end{cases}",
        "q": "Find k for exactly one real solution.",
        "steps": [
          "x^2-4x+k=0",
          "\\Delta=16-4k=0",
          "k=4"
        ],
        "reason": "Tangency occurs when the discriminant is zero.",
        "diagram": "none"
      }
    ],
    "mistake": "Reporting the roots of the eliminated quadratic as full (x,y) solutions.",
    "correction": "Substitute each admissible x back into an original equation and give both coordinates.",
    "practice": [
      {
        "q": "Solve $y=x^2$ and $y=3x$.",
        "a": "(0,0),\\ (3,9)"
      },
      {
        "q": "For $x^2-6x+k=0$ to have one real root, find k.",
        "a": "9"
      }
    ],
    "summary": [
      "Choose a variable that avoids unnecessary fractions.",
      "Use Δ to classify zero, one or two real intersections.",
      "Always substitute back to obtain ordered pairs."
    ]
  },
  {
    "number": "9.3",
    "slug": "reducible-quadratics",
    "title": "Equations Reducible to Quadratic Equations",
    "description": "Clear fractions and use substitutions carefully, rejecting forbidden or extraneous roots.",
    "topics": [
      {
        "name": "Fractional equations",
        "info": "Record original excluded values before multiplying through by denominators.",
        "formula": "\\left(4+\\frac{3}{x}\\right)(x-1)=10,\\quad x\\ne0",
        "q": "Solve the equation.",
        "steps": [
          "4x^2-11x-3=0",
          "(4x+1)(x-3)=0",
          "x=3\\ \\mathrm{or}\\ x=-\\frac14"
        ],
        "reason": "Both roots satisfy $x\\\\ne0$ and the original equation.",
        "diagram": "restriction"
      },
      {
        "name": "Even powers by substitution",
        "info": "For a biquadratic equation, set $u=x^2$ and solve the resulting quadratic.",
        "formula": "x^4-5x^2+4=0",
        "q": "Solve exactly over the real numbers.",
        "steps": [
          "\\text{Let }u=x^2\\ (u\\ge0).",
          "u^2-5u+4=(u-1)(u-4)=0",
          "x=\\pm1,\\ \\pm2"
        ],
        "reason": "Return from u to x and check that u is non-negative.",
        "diagram": "none"
      },
      {
        "name": "Radicals and extraneous solutions",
        "info": "When squaring both sides, the new equation may admit roots not in the original.",
        "formula": "\\sqrt{x+6}=x",
        "q": "Solve and check in the original equation.",
        "steps": [
          "x\\ge0",
          "x+6=x^2\\Rightarrow(x-3)(x+2)=0",
          "x=3\\quad(\\text{reject }-2)"
        ],
        "reason": "The original square root is non-negative.",
        "diagram": "restriction"
      }
    ],
    "mistake": "Accepting every candidate root after clearing denominators or squaring.",
    "correction": "Check the original denominator and substitute every candidate into the ORIGINAL equation.",
    "practice": [
      {
        "q": "Solve $x^4-10x^2+9=0$.",
        "a": "x=\\pm1,\\ \\pm3"
      },
      {
        "q": "Solve $\\\\sqrt{x+2}=x$.",
        "a": "x=2"
      }
    ],
    "summary": [
      "Write excluded values before clearing rational denominators.",
      "When u=x², require u ≥ 0 for real roots.",
      "Squaring is not reversible without checking original solutions."
    ]
  },
  {
    "number": "9.4",
    "slug": "practical-problems",
    "title": "Practical Problems",
    "description": "Construct quadratic or simultaneous models from real contexts and reject impossible results.",
    "topics": [
      {
        "name": "Sharing a fixed cost",
        "info": "Define the original number of people and compare the before/after cost per person.",
        "formula": "\\frac{1680}{x-2}=\\frac{1680}{x}+20",
        "q": "Two people miss a £1680 party. Each remaining person pays £20 more. Find the original number.",
        "steps": [
          "x>2,\\quad\\frac{1680}{x-2}-\\frac{1680}{x}=20",
          "x^2-2x-168=(x-14)(x+12)=0",
          "x=14\\quad(\\text{reject }-12)"
        ],
        "reason": "A number of people must be a positive whole number exceeding 2.",
        "diagram": "none"
      },
      {
        "name": "Speed and time",
        "info": "Distance divided by speed is time. Convert any minute difference into hours.",
        "formula": "\\frac{10}{x}-\\frac{10}{x+2}=\\frac16",
        "q": "A 10 km journey is 10 minutes quicker at 2 km/h faster. Find the original speed.",
        "steps": [
          "x>0,\\quad\\frac{10}{x}-\\frac{10}{x+2}=\\frac16",
          "x^2+2x-120=(x-10)(x+12)=0",
          "x=10\\ \\mathrm{km/h}"
        ],
        "reason": "The negative root cannot represent a speed.",
        "diagram": "none"
      },
      {
        "name": "Two workers acting together",
        "info": "Add work rates, not completion times.",
        "formula": "\\frac1{x}+\\frac1{x-5}=\\frac16",
        "q": "Two workers finish in 6 days. One alone needs 5 days more than the other; find the slower time.",
        "steps": [
          "x>5",
          "x^2-17x+30=(x-15)(x-2)=0",
          "x=15\\ \\text{days (slower); the other needs 10 days}"
        ],
        "reason": "Reject x=2 because it makes the other time negative.",
        "diagram": "none"
      },
      {
        "name": "Two-digit number modelling",
        "info": "Use the tens digit and units digit as separate unknowns.",
        "formula": "N=10a+b",
        "q": "A two-digit number increases by 45 when its digits are reversed; their product is 24. Find the number.",
        "steps": [
          "10b+a-(10a+b)=45\\Rightarrow b-a=5",
          "ab=24\\Rightarrow(a,b)=(3,8)",
          "N=38"
        ],
        "reason": "Digits are whole numbers from 0 to 9 and the tens digit is nonzero.",
        "diagram": "none"
      }
    ],
    "mistake": "Leaving a negative length, speed, time or number of people as a valid answer because it solves the quadratic.",
    "correction": "Interpret the variables and reject mathematically valid roots that violate the original story.",
    "practice": [
      {
        "q": "A 12 km trip is 30 minutes quicker at 2 km/h faster. Find original speed.",
        "a": "6\\ \\mathrm{km/h}"
      },
      {
        "q": "Two numbers differ by 5 and have product 24; find positive numbers.",
        "a": "3,\\ 8"
      }
    ],
    "summary": [
      "Define variables with units and domain restrictions.",
      "Form an equation before solving.",
      "Substitute back; reject invalid contextual roots."
    ]
  }
];
