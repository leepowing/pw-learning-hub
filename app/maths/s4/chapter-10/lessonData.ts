export type Topic={name:string;info:string;formula:string;q:string;qMath:string;steps:string[];reason:string;diagram:string};
export type Lesson={number:string;slug:string;title:string;description:string;topics:Topic[];mistake:string;correction:string;practice:{q:string;math:string;a:string}[];summary:string[]};
export const lessons:Lesson[] = [
  {
    "number": "10.1",
    "slug": "rational-indices",
    "title": "Laws of Rational Indices",
    "description": "Interpret nth roots, rational indices and index laws with valid real-number conditions.",
    "topics": [
      {
        "name": "The nth root and principal square root",
        "info": "For even $n$, a negative number has no real $n$th root. The radical $\\sqrt{a}$ is the non-negative square root, not both roots of $x^2=a$.",
        "formula": "\\sqrt{16}=4,\\quad x^2=16\\Rightarrow x=\\pm4",
        "q": "Find the real cube root and all real solutions.",
        "steps": [
          "\\sqrt[3]{-125}=-5",
          "x=\\pm\\sqrt{16}=\\pm4"
        ],
        "reason": "Odd roots preserve a negative sign; squaring permits both positive and negative solutions.",
        "diagram": "roots",
        "qMath": "\\sqrt[3]{-125},\\qquad x^2=16"
      },
      {
        "name": "Rational indices",
        "info": "For a>0 and integers m,n with n>0, a rational power is defined using an nth root.",
        "formula": "a^{\\frac{m}{n}}=\\sqrt[n]{a^m}=(\\sqrt[n]{a})^m",
        "q": "Evaluate exactly.",
        "steps": [
          "16^{\\frac34}=(\\sqrt[4]{16})^3",
          "=2^3=8"
        ],
        "reason": "Evaluate the positive fourth root first, then raise it to the third power.",
        "diagram": "none",
        "qMath": "16^{\\frac{3}{4}}"
      },
      {
        "name": "Seven index laws",
        "info": "For positive bases, powers multiply by adding exponents and divide by subtracting them; powers of powers multiply exponents. Also recall product, quotient, zero and negative exponent laws.",
        "formula": "\\begin{gathered}a^p a^q=a^{p+q},\\quad \\frac{a^p}{a^q}=a^{p-q},\\quad (a^p)^q=a^{pq}\\\\(ab)^p=a^pb^p,\\quad(\\frac ab)^p=\\frac{a^p}{b^p},\\quad a^0=1,\\quad a^{-p}=\\frac1{a^p}\\end{gathered}",
        "q": "Simplify both expressions.",
        "steps": [
          "2^{\\frac53}2^{\\frac13}=2^2=4",
          "3^{-2}=\\frac1{3^2}=\\frac19"
        ],
        "reason": "Use the same-base multiplication rule and the negative-index law.",
        "diagram": "none",
        "qMath": "2^{\\frac{5}{3}}\\times 2^{\\frac{1}{3}},\\qquad 3^{-2}"
      }
    ],
    "mistake": "Confusing $\\sqrt{16}$ with $\\pm4$, or treating $a^{-2}$ as $-a^2$.",
    "correction": "$\\sqrt{16}=4$ is the principal root; solving $x^2=16$ gives $x=\\pm4$. A negative exponent means a reciprocal for non-zero $a$.",
    "practice": [
      {
        "q": "Evaluate exactly.",
        "a": "9",
        "math": "27^{\\frac23}"
      },
      {
        "q": "Evaluate.",
        "a": "\\frac98",
        "math": "5^0+2^{-3}"
      }
    ],
    "summary": [
      "A positive even root is the principal root; odd roots of negative numbers are real.",
      "Keep the domain and non-zero base restrictions in view.",
      "Use the seven index laws with rational exponents."
    ]
  },
  {
    "number": "10.2",
    "slug": "equations-indices",
    "title": "Equations Involving Indices",
    "description": "Solve rational-index and exponential equations, including substitutions and rejected roots.",
    "topics": [
      {
        "name": "Solving equations with rational indices",
        "info": "Raise both sides to the reciprocal power only after examining the permitted domain; the parity of a numerator or denominator matters.",
        "formula": "x^{\\frac23}=9",
        "q": "Solve over the real numbers.",
        "steps": [
          "(\\sqrt[3]{x})^2=9",
          "\\sqrt[3]{x}=\\pm3",
          "x=\\pm27"
        ],
        "reason": "Cubing both values gives two real solutions; verify both in the original equation.",
        "diagram": "roots",
        "qMath": "x^{\\frac{2}{3}}=9"
      },
      {
        "name": "Equations with the unknown in the exponent",
        "info": "When positive equal bases are not 1, equal powers have equal exponents.",
        "formula": "a^M=a^N\\Rightarrow M=N\\quad(a>0,\\ a\\ne1)",
        "q": "Solve the exponential equation.",
        "steps": [
          "2^{2x-1}=2^3",
          "2x-1=3",
          "x=2"
        ],
        "reason": "The exponential function is one-to-one for a positive base other than 1.",
        "diagram": "growth",
        "qMath": "2^{2x-1}=8"
      },
      {
        "name": "Substitution for exponential quadratics",
        "info": "Set $u=a^x>0$ when an equation contains both $a^{2x}$ and $a^x$. Reject any non-positive $u$.",
        "formula": "2^{2x}-5\\cdot2^x+4=0",
        "q": "Solve the equation using substitution.",
        "steps": [
          "\\text{Let }u=2^x>0: \\quad u^2-5u+4=0",
          "(u-1)(u-4)=0\\Rightarrow u=1\\text{ or }4",
          "2^x=1\\text{ or }4\\Rightarrow x=0\\text{ or }2"
        ],
        "reason": "Only positive values of $u$ can equal $2^x$; both candidates verify.",
        "diagram": "none",
        "qMath": "2^{2x}-5\\cdot 2^x+4=0"
      }
    ],
    "mistake": "Discarding the negative solution of $x^{\\frac{2}{3}}=9$, or accepting a negative $u=2^x$.",
    "correction": "Check the actual definition: $x^{\\frac{2}{3}}$ is real for negative $x$, but $2^x$ is always positive.",
    "practice": [
      {
        "q": "Solve.",
        "a": "3",
        "math": "3^{x+1}=81"
      },
      {
        "q": "Solve.",
        "a": "x=0\\text{ or }x=2",
        "math": "3^{2x}-10\\cdot3^x+9=0"
      }
    ],
    "summary": [
      "Check domains and confirm every candidate in the original equation.",
      "Equal positive bases other than 1 allow exponents to be equated.",
      "For exponential quadratics use $u=a^x>0$."
    ]
  },
  {
    "number": "10.3",
    "slug": "exponential-functions",
    "title": "Exponential Functions",
    "description": "Read accurate growth and decay graphs, compare their features and model exponential change.",
    "topics": [
      {
        "name": "Growth: base greater than one",
        "info": "For $a>1$, $y=a^x$ increases, passes through $(0,1)$, stays positive and has the $x$-axis as a horizontal asymptote.",
        "formula": "y=2^x\\quad(2>1)",
        "q": "Find the corresponding values of y.",
        "steps": [
          "2^{-2}=\\frac14",
          "2^0=1",
          "2^3=8"
        ],
        "reason": "Apply negative, zero and positive powers to locate exact graph points.",
        "diagram": "growth",
        "qMath": "y=2^x,\\qquad x=-2,0,3"
      },
      {
        "name": "Decay and reflection",
        "info": "If $0<a<1$, $y=a^x$ decreases and is always positive. Graphs $y=a^x$ and $y=\\left(\\frac{1}{a}\\right)^x$ reflect in the $y$-axis.",
        "formula": "\\left(\\frac12\\right)^x=2^{-x}",
        "q": "Give three exact points on the curve.",
        "steps": [
          "x=-1\\Rightarrow y=2",
          "x=0\\Rightarrow y=1",
          "x=2\\Rightarrow y=\\frac14"
        ],
        "reason": "The identity $\\left(\\frac12\\right)^x=2^{-x}$ changes $x$ to $-x$.",
        "diagram": "decay",
        "qMath": "y=\\left(\\frac12\\right)^x"
      },
      {
        "name": "Domain, range and intercepts",
        "info": "An exponential function $y=a^x$ requires $a>0$ and $a\\ne1$ for the standard growth/decay models.",
        "formula": "\\mathrm{Domain}=\\mathbb R,\\quad\\mathrm{Range}=(0,\\infty)",
        "q": "State the x- and y-intercepts.",
        "steps": [
          "3^0=1\\Rightarrow (0,1)",
          "3^x>0\\ \\forall x\\in\\mathbb R\\Rightarrow\\text{no x-intercept}"
        ],
        "reason": "All real powers of a positive base are positive.",
        "diagram": "both",
        "qMath": "y=3^x"
      },
      {
        "name": "Exponential growth and decay models",
        "info": "Interpret the starting value and the repeated multiplier in $a^x$. Distinguish increasing and decreasing quantities.",
        "formula": "N(t)=500(1.2)^t",
        "q": "Find the initial value and the value after two years.",
        "steps": [
          "N(0)=500(1.2)^0=500",
          "N(2)=500\\times1.44=720"
        ],
        "reason": "A 20% increase per year multiplies by 1.2 each year.",
        "diagram": "growth",
        "qMath": "N(t)=500(1.2)^t"
      }
    ],
    "mistake": "Sketching a curve that touches the $x$-axis, or assuming $y=a^x$ can be negative.",
    "correction": "For $a>0$, $a\\ne1$, the graph has range $y>0$ and approaches but never meets $y=0$.",
    "practice": [
      {
        "q": "Evaluate.",
        "a": "8",
        "math": "\\left(\\frac12\\right)^{-3}"
      },
      {
        "q": "Evaluate exactly.",
        "a": "128",
        "math": "200(0.8)^2"
      }
    ],
    "summary": [
      "For $y=a^x$: $a>1$ means growth; $0<a<1$ means decay.",
      "Every graph passes through $(0,1)$, with no $x$-intercept.",
      "Use plotted points calculated from the stated base and scale."
    ]
  },
  {
    "number": "10.4",
    "slug": "index-laws-proof",
    "title": "Superfood in Mathematics: Proof of Index Laws for Rational Indices",
    "description": "Enrichment: justify rational index laws from properties of radicals.",
    "topics": [
      {
        "name": "Product and quotient of positive radicals",
        "info": "For a,b>0 and positive integer n, the positive nth root preserves products and quotients.",
        "formula": "\\sqrt[n]{ab}=\\sqrt[n]a\\sqrt[n]b,\\quad \\sqrt[n]{\\frac ab}=\\frac{\\sqrt[n]a}{\\sqrt[n]b}",
        "q": "Simplify using the product property.",
        "steps": [
          "\\sqrt{9\\times16}=\\sqrt9\\sqrt{16}",
          "=3\\times4=12"
        ],
        "reason": "Both positive roots multiply to the positive square root of the product.",
        "diagram": "none",
        "qMath": "\\sqrt{9\\times16}"
      },
      {
        "name": "Derive the product law for rational indices",
        "info": "Express rational powers with a common denominator and use properties of roots.",
        "formula": "a^p\\cdot a^q=a^{p+q}\\quad(a>0)",
        "q": "Prove the identity.",
        "steps": [
          "a^{\\frac12}a^{\\frac12}=\\sqrt a\\sqrt a",
          "=a=a^{\\frac12+\\frac12}"
        ],
        "reason": "The non-negative square root multiplied by itself equals a.",
        "diagram": "none",
        "qMath": "a^{\\frac12}\\times a^{\\frac12}=a\\quad(a>0)"
      },
      {
        "name": "Negative powers and reciprocals",
        "info": "Divide equal powers of a non-zero base to obtain the zero and negative exponent rules.",
        "formula": "a^{-p}=\\frac1{a^p},\\quad a^0=1",
        "q": "Prove the identity.",
        "steps": [
          "2^{-3}=\\frac{2^0}{2^3}",
          "=\\frac1{8}"
        ],
        "reason": "Subtract the exponents when dividing non-zero equal bases.",
        "diagram": "none",
        "qMath": "2^{-3}=\\frac18"
      }
    ],
    "mistake": "Claiming $\\sqrt{ab}=\\sqrt a\\sqrt b$ for arbitrary negative $a$ and $b$ in real arithmetic.",
    "correction": "The real radical proof here assumes positive a and b; domain assumptions are essential.",
    "practice": [
      {
        "q": "Simplify.",
        "a": "6",
        "math": "\\sqrt[3]{8\\times27}"
      },
      {
        "q": "Simplify.",
        "a": "a",
        "math": "a^{\\frac13}a^{\\frac23}\\quad(a>0)"
      }
    ],
    "summary": [
      "This section is enrichment: justify, not merely memorize, index laws.",
      "State domain assumptions before manipulating radicals.",
      "Use positive real bases for the general rational-index proofs."
    ]
  }
];
