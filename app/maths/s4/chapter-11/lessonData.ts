export type Topic={name:string;info:string;formula:string;q:string;questionFormula:string;steps:string[];reason:string;diagram:string};
export type Lesson={number:string;slug:string;title:string;description:string;topics:Topic[];mistake:string;correction:string;practice:{prompt:string;formula:string;answer:string}[];summary:string[];enrichment:boolean};
export const lessons:Lesson[] = [
  {
    "number": "11.1",
    "slug": "concept-of-logarithm",
    "title": "The Concept of Logarithm",
    "description": "Convert powers and logarithms, use common logarithms, and solve unknown-index or unknown-base equations.",
    "topics": [
      {
        "name": "Logarithm as an inverse exponent",
        "info": "A logarithm gives the exponent needed to obtain a positive number from a positive base other than 1.",
        "formula": "a^x=N\\iff x=\\log_a N\\quad(a>0,\\ a\\ne1,\\ N>0)",
        "q": "Rewrite the exponential equation in logarithmic form.",
        "questionFormula": "2^5=32",
        "steps": [
          "\\log_2 32=5"
        ],
        "reason": "The base stays 2 and 5 is the exponent.",
        "diagram": "inverse"
      },
      {
        "name": "Common logarithms",
        "info": "A logarithm without a written base means base 10. The argument must be positive.",
        "formula": "\\log N=\\log_{10}N",
        "q": "Evaluate exactly.",
        "questionFormula": "\\log 1000",
        "steps": [
          "1000=10^3",
          "\\log 1000=3"
        ],
        "reason": "Use 10 as the implicit base.",
        "diagram": "none"
      },
      {
        "name": "Unknown index and unknown base",
        "info": "For unknown indices use logarithms. For an unknown base, check the base is positive and not 1.",
        "formula": "a^x=N\\iff x=\\frac{\\log N}{\\log a}",
        "q": "Solve for the positive base.",
        "questionFormula": "a^3=64",
        "steps": [
          "a=\\sqrt[3]{64}=4",
          "a>0,\\ a\\ne1"
        ],
        "reason": "The possible base must satisfy the logarithm definition.",
        "diagram": "none"
      }
    ],
    "mistake": "Writing a logarithm of zero or a negative number.",
    "correction": "For real logarithms, require a positive argument and a positive base different from 1.",
    "practice": [
      {
        "prompt": "Evaluate exactly.",
        "formula": "\\log_5 125",
        "answer": "3"
      },
      {
        "prompt": "Rewrite as a logarithm.",
        "formula": "4^3=64",
        "answer": "\\log_4 64=3"
      }
    ],
    "summary": [
      "Use valid bases and positive logarithm arguments.",
      "Logarithms reverse exponentiation.",
      "Common logarithms have base 10."
    ],
    "enrichment": false
  },
  {
    "number": "11.2",
    "slug": "properties-of-logarithm",
    "title": "Properties of Logarithm",
    "description": "Apply product, quotient, power and change-of-base rules with domain restrictions.",
    "topics": [
      {
        "name": "Product and quotient laws",
        "info": "The product becomes a sum; the quotient becomes a difference. Both arguments are positive.",
        "formula": "\\log_a(MN)=\\log_a M+\\log_a N\\\\\\log_a\\frac MN=\\log_a M-\\log_a N",
        "q": "Simplify.",
        "questionFormula": "\\log_2 8+\\log_2 4",
        "steps": [
          "\\log_2(8\\times4)=\\log_2 32=5"
        ],
        "reason": "Both logarithms use the same base.",
        "diagram": "none"
      },
      {
        "name": "Power law",
        "info": "An exponent on the argument can move in front, provided the argument is positive.",
        "formula": "\\log_a(M^k)=k\\log_a M",
        "q": "Evaluate without a calculator.",
        "questionFormula": "\\log_3 81",
        "steps": [
          "\\log_3(3^4)=4\\log_3 3",
          "=4"
        ],
        "reason": "The power law reduces the expression to a known logarithm.",
        "diagram": "none"
      },
      {
        "name": "Change of base",
        "info": "Use common logarithms or another convenient base to evaluate a logarithm.",
        "formula": "\\log_a M=\\frac{\\log_b M}{\\log_b a}",
        "q": "Evaluate using a new base.",
        "questionFormula": "\\log_2 8",
        "steps": [
          "\\frac{\\log 8}{\\log 2}=\\frac{3\\log2}{\\log2}=3"
        ],
        "reason": "The base of both logarithms in the quotient must agree.",
        "diagram": "none"
      }
    ],
    "mistake": "Treating log(M+N) as log M + log N.",
    "correction": "The product rule is for log(MN), not log(M+N). Check both arguments before simplifying.",
    "practice": [
      {
        "prompt": "Evaluate.",
        "formula": "\\log_2 4+\\log_2 16",
        "answer": "6"
      },
      {
        "prompt": "Simplify.",
        "formula": "\\log_3 27-\\log_3 9",
        "answer": "1"
      }
    ],
    "summary": [
      "Product becomes sum; quotient becomes difference.",
      "Powers become multipliers.",
      "Change of base uses one consistent auxiliary base."
    ],
    "enrichment": false
  },
  {
    "number": "11.3",
    "slug": "equations-involving-logarithms",
    "title": "Equations Involving Logarithms",
    "description": "Solve logarithmic and exponential equations while excluding invalid arguments and bases.",
    "topics": [
      {
        "name": "Same-base logarithmic equations",
        "info": "An equality of logarithms with the same valid base implies equality of their positive arguments.",
        "formula": "\\log_a U=\\log_a V\\iff U=V\\quad(U,V>0)",
        "q": "Solve and check the domain.",
        "questionFormula": "\\log_2(x+3)=4",
        "steps": [
          "x+3=16\\Rightarrow x=13",
          "x+3>0\\quad\\checkmark"
        ],
        "reason": "Checking the logarithm argument is essential.",
        "diagram": "none"
      },
      {
        "name": "Combine logarithms before solving",
        "info": "The product law may turn a logarithmic equation into an algebraic one. Reject candidates giving non-positive arguments.",
        "formula": "\\log_a U+\\log_a V=\\log_a(UV)",
        "q": "Solve over the real numbers.",
        "questionFormula": "\\log_2 x+\\log_2(x-2)=3",
        "steps": [
          "x(x-2)=8",
          "x^2-2x-8=0\\Rightarrow x=4\\text{ or }-2",
          "x>2\\Rightarrow x=4"
        ],
        "reason": "The rejected root violates the original logarithm domain.",
        "diagram": "none"
      },
      {
        "name": "Different bases and exponential equations",
        "info": "Apply change of base, or take logarithms of both sides of a positive exponential equation.",
        "formula": "a^x=b\\iff x=\\frac{\\log b}{\\log a}",
        "q": "Express the exact solution.",
        "questionFormula": "3^x=20",
        "steps": [
          "x\\log3=\\log20",
          "x=\\frac{\\log20}{\\log3}"
        ],
        "reason": "The logarithm arguments are positive.",
        "diagram": "none"
      }
    ],
    "mistake": "Keeping every algebraic root without checking the original arguments.",
    "correction": "Substitute each candidate into every original log argument; reject non-positive arguments.",
    "practice": [
      {
        "prompt": "Solve for x.",
        "formula": "\\log_3(x+2)=2",
        "answer": "x=7"
      },
      {
        "prompt": "Solve and check the domain.",
        "formula": "\\log_2(x-1)=3",
        "answer": "x=9"
      }
    ],
    "summary": [
      "State the domain before solving.",
      "Combine logs with valid laws.",
      "Check every candidate in the original equation."
    ],
    "enrichment": false
  },
  {
    "number": "11.4",
    "slug": "logarithmic-graphs",
    "title": "Graphs of Logarithmic Functions",
    "description": "Read logarithmic graphs, reflections, intercepts and linearised representations.",
    "topics": [
      {
        "name": "Logarithmic graph for a>1",
        "info": "The graph increases through (1,0), has x>0 and approaches the y-axis without crossing it.",
        "formula": "y=\\log_2 x\\quad(x>0)",
        "q": "Find three exact points on the graph.",
        "questionFormula": "y=\\log_2x",
        "steps": [
          "(1,0),\\ (2,1),\\ (4,2)"
        ],
        "reason": "Use 2 to the power y equals x.",
        "diagram": "log"
      },
      {
        "name": "Graph for 0<a<1",
        "info": "The logarithmic graph decreases. The two reciprocal-base graphs reflect across the x-axis.",
        "formula": "\\log_{\\frac12}x=-\\log_2x",
        "q": "Identify the reflection.",
        "questionFormula": "y=\\log_2x,\\qquad y=\\log_{\\frac12}x",
        "steps": [
          "\\text{Reflection in the }x\\text{-axis}"
        ],
        "reason": "Their y-values have opposite signs for each positive x.",
        "diagram": "log"
      },
      {
        "name": "Inverse graph and linearisation",
        "info": "Exponential and logarithmic graphs are inverse functions; they reflect in y=x. Log-transforming an exponential law produces a straight line.",
        "formula": "y=Ax^k\\Rightarrow\\log y=k\\log x+\\log A",
        "q": "Find the gradient of the transformed line.",
        "questionFormula": "y=10x^3,\\quad\\text{plot }\\log y\\text{ against }\\log x",
        "steps": [
          "\\log y=3\\log x+1",
          "\\text{Gradient}=3"
        ],
        "reason": "The gradient is the exponent k.",
        "diagram": "inverse"
      }
    ],
    "mistake": "Claiming that a logarithmic graph crosses the y-axis.",
    "correction": "The domain is x>0. x=0 is excluded, giving a vertical asymptote.",
    "practice": [
      {
        "prompt": "Find the intercept with the x-axis.",
        "formula": "y=\\log_5 x",
        "answer": "(1,0)"
      },
      {
        "prompt": "State the domain.",
        "formula": "y=\\log_{\\frac13}x",
        "answer": "x>0"
      }
    ],
    "summary": [
      "Domain x>0; x-intercept (1,0); no y-intercept.",
      "Increasing if a>1 and decreasing if 0<a<1.",
      "The inverse exponential and logarithmic functions reflect in y=x."
    ],
    "enrichment": false
  },
  {
    "number": "11.5",
    "slug": "applications-of-logarithms",
    "title": "Applications of Logarithms",
    "description": "Solve compound-interest, sound-intensity and Richter-scale models.",
    "topics": [
      {
        "name": "Compound interest",
        "info": "The exponent counts the number of compounding periods. Apply logarithms when time is unknown.",
        "formula": "A=P\\left(1+\\frac rn\\right)^{nt}",
        "q": "Find the time in years (exact form).",
        "questionFormula": "1500=1000(1.05)^t",
        "steps": [
          "(1.05)^t=1.5",
          "t=\\frac{\\log1.5}{\\log1.05}"
        ],
        "reason": "Interest must use a matching compounding interval.",
        "diagram": "none"
      },
      {
        "name": "Loudness of sound",
        "info": "Sound level is measured in decibels; I and the reference intensity have the same units.",
        "formula": "L=10\\log\\frac I{I_0}\\quad(I_0=10^{-12}\\,\\mathrm{W/m^2})",
        "q": "Find the increase in decibels.",
        "questionFormula": "I_2=100I_1",
        "steps": [
          "L_2-L_1=10\\log100",
          "=20\\,\\mathrm{dB}"
        ],
        "reason": "Only the intensity ratio matters for a difference.",
        "diagram": "none"
      },
      {
        "name": "Richter magnitude and released energy",
        "info": "The model in the textbook uses base-10 logarithms and E in joules.",
        "formula": "\\log E=4.8+1.5M",
        "q": "Find the energy ratio for a magnitude increase of 2.",
        "questionFormula": "M_2-M_1=2",
        "steps": [
          "\\log\\frac{E_2}{E_1}=1.5(2)=3",
          "\\frac{E_2}{E_1}=10^3=1000"
        ],
        "reason": "Subtract the two logarithmic model equations.",
        "diagram": "none"
      }
    ],
    "mistake": "Confusing an intensity ratio of 10 with an increase of 10 dB in every logarithmic model.",
    "correction": "For sound, intensity multiplied by 10 increases the level by exactly 10 dB; other models have different coefficients.",
    "practice": [
      {
        "prompt": "Find the time in years, in exact form.",
        "formula": "2000=1000(1.1)^t",
        "answer": "t=\\frac{\\log2}{\\log1.1}"
      },
      {
        "prompt": "Find the sound-level increase.",
        "formula": "I_2=10I_1",
        "answer": "10\\,\\mathrm{dB}"
      }
    ],
    "summary": [
      "Compound interest time is found using logarithms.",
      "Sound level uses a base-10 intensity ratio.",
      "Richter magnitude differences imply energy ratios."
    ],
    "enrichment": false
  },
  {
    "number": "11.6",
    "slug": "history-of-logarithms",
    "title": "Superfood in Mathematics: Historical Development of the Concept of Logarithms and the Logarithm Table",
    "description": "Enrichment: understand how logarithm tables convert multiplication into addition.",
    "topics": [
      {
        "name": "Multiplication using common logarithms",
        "info": "Before electronic calculators, logarithm tables reduced multiplication to addition of logarithms.",
        "formula": "\\log(ab)=\\log a+\\log b",
        "q": "Rewrite the product using logarithms.",
        "questionFormula": "12\\times25",
        "steps": [
          "\\log(12\\times25)=\\log12+\\log25",
          "=\\log300"
        ],
        "reason": "The argument is positive, so the product law applies.",
        "diagram": "none"
      },
      {
        "name": "Approximation and inverse lookup",
        "info": "A logarithm table gives approximate values. The inverse lookup (antilogarithm) returns the original positive value.",
        "formula": "\\log x=t\\iff x=10^t",
        "q": "Find x.",
        "questionFormula": "\\log x=2.5",
        "steps": [
          "x=10^{2.5}=100\\sqrt{10}"
        ],
        "reason": "Keep the exact form unless a decimal approximation is requested.",
        "diagram": "none"
      }
    ],
    "mistake": "Treating rounded table values as exact.",
    "correction": "State the precision of the table and reserve exact equality for exact expressions.",
    "practice": [
      {
        "prompt": "Evaluate exactly.",
        "formula": "\\log(10^4)",
        "answer": "4"
      },
      {
        "prompt": "Write in exponential form.",
        "formula": "\\log x=3",
        "answer": "x=10^3=1000"
      }
    ],
    "summary": [
      "Logarithm tables turn multiplication into addition.",
      "Table approximations have limited precision."
    ],
    "enrichment": true
  }
];
