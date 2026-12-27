export type SolutionStep={text:string;tex:string};
export type Topic={title:string;text:string;tex:string;graph:string|null;table:string[][]|null};
export type Example={title:string;prompt:string;tex:string;steps:SolutionStep[];answer:string;graph:string|null};
export type Lesson={number:string;slug:string;title:string;intro:string;topics:Topic[];examples:Example[];mistakes:string[];practice:{prompt:string;tex:string;work:string;answer:string;steps?:SolutionStep[]}[];summary:string[]};
export const lessons:Lesson[]=[
  {
    "number": "15.1",
    "slug": "direct-variations",
    "title": "Direct Variations",
    "intro": "Recognise direct variation, find its constant and compare changes in powers.",
    "topics": [
      {
        "title": "Direct variation",
        "text": "The ratio y/x is constant whenever x is non-zero. The graph of y against x is a straight line through the origin. Its gradient is k, which may be positive or negative.",
        "tex": "y\\propto x\\iff y=kx,\\quad k\\ne0",
        "graph": "direct",
        "table": [
          [
            "x",
            "−2",
            "0",
            "2",
            "4"
          ],
          [
            "y",
            "−6",
            "0",
            "6",
            "12"
          ]
        ]
      },
      {
        "title": "Negative constant",
        "text": "Direct variation does not mean both quantities must increase. A negative constant produces a descending line through the origin.",
        "tex": "y=-2x",
        "graph": "negativeDirect",
        "table": null
      },
      {
        "title": "Powers and roots",
        "text": "A quantity can vary directly as a power or root of another variable. The graph of y against x need not be a straight line. Respect the real domain of the power.",
        "tex": "y\\propto x^n\\iff y=kx^n,\\quad k\\ne0",
        "graph": "square",
        "table": null
      },
      {
        "title": "Comparing two values",
        "text": "For non-zero denominators, the ratios are equal. If the input is multiplied by m>0, the output is multiplied by the corresponding power of m (where defined).",
        "tex": "\\frac{y_1}{x_1^n}=\\frac{y_2}{x_2^n}=k,\\qquad y_2=m^ny_1",
        "graph": null,
        "table": null
      }
    ],
    "examples": [
      {
        "title": "Find a constant and complete a table",
        "prompt": "Given that y varies directly as x and y = 15 when x = 5, find the equation and y when x = −4.",
        "tex": "y\\propto x",
        "steps": [
          {
            "text": "Introduce the non-zero variation constant.",
            "tex": "y=kx"
          },
          {
            "text": "Substitute known values.",
            "tex": "15=5k\\Rightarrow k=3"
          },
          {
            "text": "Use the equation with the new input.",
            "tex": "y=3(-4)=-12"
          }
        ],
        "answer": "y=3x,\\quad y=-12",
        "graph": "direct"
      },
      {
        "title": "Direct variation as a square",
        "prompt": "When x = 4, y = 48. Find y when x = 6, then all real x when y = 27.",
        "tex": "y\\propto x^2",
        "steps": [
          {
            "text": "Use the square, not x.",
            "tex": "y=kx^2"
          },
          {
            "text": "Find k.",
            "tex": "48=16k\\Rightarrow k=3"
          },
          {
            "text": "Find the new y.",
            "tex": "y=3(6)^2=108"
          },
          {
            "text": "Use the same equation to solve for x.",
            "tex": "27=3x^2\\Rightarrow x^2=9\\Rightarrow x=\\pm3"
          }
        ],
        "answer": "y=108,\\quad x=\\pm3",
        "graph": "square"
      },
      {
        "title": "Ratio method without finding k",
        "prompt": "Given y varies directly as the square root of x, y = 12 when x = 9. Find y when x = 25.",
        "tex": "y\\propto\\sqrt{x}",
        "steps": [
          {
            "text": "Equate the ratios.",
            "tex": "\\frac{12}{\\sqrt9}=\\frac{y}{\\sqrt{25}}"
          },
          {
            "text": "Multiply by the new square root.",
            "tex": "y=\\frac{12}{3}\\times5=20"
          }
        ],
        "answer": "y=20",
        "graph": null
      },
      {
        "title": "Percentage change",
        "prompt": "The area of similar tiles varies directly as the square of their side length. Find the percentage increase in area if side length increases by 20%.",
        "tex": "A\\propto s^2",
        "steps": [
          {
            "text": "Since the variation is direct, write the equation, where k is a non-zero constant.",
            "tex": "A=ks^2"
          },
          {
            "text": "Let A₁ and s₁ be the original values of A and s respectively.",
            "tex": "A_1=ks_1^2"
          },
          {
            "text": "Let A₂ and s₂ be the new values of A and s respectively.",
            "tex": "A_2=ks_2^2"
          },
          {
            "text": "Express the new input in terms of the original input.",
            "tex": "s_2=s_1(1+20\\%)=1.2s_1"
          },
          {
            "text": "Substitute and express the new output in terms of the original output.",
            "tex": "\\begin{aligned}A_2&=k(1.2s_1)^2\\\\&=1.2^2ks_1^2\\\\&=1.44A_1\\end{aligned}"
          },
          {
            "text": "Calculate the percentage change using the original output as the denominator.",
            "tex": "\\begin{aligned}\\text{Percentage change in }A&=\\frac{A_2-A_1}{A_1}\\times100\\%\\\\&=\\frac{1.44A_1-A_1}{A_1}\\times100\\%\\\\&=0.44\\times100\\%\\\\&=44\\%\\end{aligned}"
          },
          {
            "text": "Therefore, the area increases by 44%.",
            "tex": ""
          }
        ],
        "answer": "44\\%\\text{ increase}",
        "graph": null
      }
    ],
    "mistakes": [
      "An increasing straight line that misses the origin is not direct variation as x.",
      "A constant ratio, not a constant difference, is the test.",
      "When solving x² = a, consider both roots unless the context restricts x.",
      "For percentage-change questions, define original and new values, substitute into the variation equation, then calculate (new − original) ÷ original × 100%. Do not skip straight to the multiplier shortcut."
    ],
    "practice": [
      {
        "prompt": "Find k if y = −12 when x = 4.",
        "tex": "y\\propto x",
        "work": "Divide −12 by 4.",
        "answer": "k=-3"
      },
      {
        "prompt": "Find y at x = 5 if y = 24 at x = 2.",
        "tex": "y\\propto x^3",
        "work": "Use 24/8 = 3; multiply by 125.",
        "answer": "y=375"
      },
      {
        "prompt": "Find the percentage change if x decreases by 10%.",
        "tex": "y\\propto x^3",
        "work": "Use the original and new values to calculate the percentage change.",
        "answer": "27.1\\%\\text{ decrease}",
        "steps": [
          {
            "text": "Since the variation is direct, write the equation, where k is a non-zero constant.",
            "tex": "y=kx^3"
          },
          {
            "text": "Let y₁ and x₁ be the original values of y and x respectively.",
            "tex": "y_1=kx_1^3"
          },
          {
            "text": "Let y₂ and x₂ be the new values of y and x respectively.",
            "tex": "y_2=kx_2^3"
          },
          {
            "text": "Express the new input in terms of the original input.",
            "tex": "x_2=x_1(1-10\\%)=0.9x_1"
          },
          {
            "text": "Substitute and express the new output in terms of the original output.",
            "tex": "\\begin{aligned}y_2&=k(0.9x_1)^3\\\\&=0.9^3kx_1^3\\\\&=0.729y_1\\end{aligned}"
          },
          {
            "text": "Calculate the percentage change using the original output as the denominator.",
            "tex": "\\begin{aligned}\\text{Percentage change in }y&=\\frac{y_2-y_1}{y_1}\\times100\\%\\\\&=\\frac{0.729y_1-y_1}{y_1}\\times100\\%\\\\&=-0.271\\times100\\%\\\\&=-27.1\\%\\end{aligned}"
          },
          {
            "text": "Therefore, y decreases by 27.1%.",
            "tex": ""
          }
        ]
      }
    ],
    "summary": [
      "y=kx,\\quad k=\\frac yx\\ (x\\ne0)",
      "y=kx^n,\\quad \\frac{y_1}{x_1^n}=\\frac{y_2}{x_2^n}",
      "\\text{Percentage change}=\\frac{y_2-y_1}{y_1}\\times100\\%"
    ]
  },
  {
    "number": "15.2",
    "slug": "inverse-variations",
    "title": "Inverse Variations",
    "intro": "Use reciprocal relationships, inverse powers and percentage changes.",
    "topics": [
      {
        "title": "Inverse variation",
        "text": "The product xy is constant. Neither variable is zero. For k>0 the two branches lie in quadrants I and III; for k<0 they lie in II and IV. The graph never meets either axis.",
        "tex": "y\\propto\\frac1x\\iff y=\\frac{k}{x},\\quad xy=k\\ne0",
        "graph": "inverse",
        "table": null
      },
      {
        "title": "Negative constant",
        "text": "The signs of x and y are opposite when k<0.",
        "tex": "y=-\\frac6x",
        "graph": "negativeInverse",
        "table": null
      },
      {
        "title": "A straight-line transformation",
        "text": "Plot y against 1/x to obtain a line of gradient k. The origin is excluded: there is no finite x with 1/x = 0.",
        "tex": "y=k\\left(\\frac1x\\right)",
        "graph": "inverseLine",
        "table": null
      },
      {
        "title": "Inverse powers",
        "text": "If y varies inversely as x raised to a power, put the power in the denominator. Use real, non-zero denominators.",
        "tex": "y=\\frac{k}{x^n},\\qquad y_1x_1^n=y_2x_2^n",
        "graph": null,
        "table": null
      }
    ],
    "examples": [
      {
        "title": "Find the constant",
        "prompt": "Given y = 10 when x = 6, find the equation and y when x = −15.",
        "tex": "y\\propto\\frac1x",
        "steps": [
          {
            "text": "Write the inverse equation.",
            "tex": "y=\\frac{k}{x}"
          },
          {
            "text": "Use the known pair.",
            "tex": "k=6(10)=60"
          },
          {
            "text": "Substitute the new x.",
            "tex": "y=\\frac{60}{-15}"
          }
        ],
        "answer": "y=\\frac{60}{x},\\quad y=-4",
        "graph": null
      },
      {
        "title": "Inverse square",
        "prompt": "Given y = 36 when x = 2, find all real x when y = 9.",
        "tex": "y\\propto\\frac1{x^2}",
        "steps": [
          {
            "text": "Write the inverse-square equation.",
            "tex": "y=\\frac{k}{x^2}"
          },
          {
            "text": "Find k.",
            "tex": "k=36(2^2)=144"
          },
          {
            "text": "Solve for x, respecting the domain.",
            "tex": "9=\\frac{144}{x^2}\\Rightarrow x^2=16"
          }
        ],
        "answer": "x=\\pm4",
        "graph": null
      },
      {
        "title": "Inverse cube root",
        "prompt": "When x = 8, y = 15. Find y when x = 125.",
        "tex": "y\\propto\\frac1{\\sqrt[3]{x}}",
        "steps": [
          {
            "text": "Equate the constant products.",
            "tex": "15\\sqrt[3]{8}=y\\sqrt[3]{125}"
          },
          {
            "text": "Substitute cube roots.",
            "tex": "30=5y"
          }
        ],
        "answer": "y=6",
        "graph": null
      },
      {
        "title": "Percentage change",
        "prompt": "Find the percentage change in y if x increases by 21%. Give the answer to 3 significant figures.",
        "tex": "y\\propto\\frac1{\\sqrt{x}}",
        "steps": [
          {
            "text": "Write the variation equation, where k is a non-zero constant.",
            "tex": "y=\\frac{k}{\\sqrt{x}}"
          },
          {
            "text": "Let y₁ and x₁ be the original values of y and x respectively.",
            "tex": "y_1=\\frac{k}{\\sqrt{x_1}}"
          },
          {
            "text": "Let y₂ and x₂ be the new values of y and x respectively.",
            "tex": "y_2=\\frac{k}{\\sqrt{x_2}}"
          },
          {
            "text": "Express the new input in terms of the original input.",
            "tex": "x_2=x_1(1+21\\%)=1.21x_1"
          },
          {
            "text": "Substitute and express the new output in terms of the original output.",
            "tex": "\\begin{aligned}y_2&=\\frac{k}{\\sqrt{1.21x_1}}\\\\&=\\frac{1}{1.1}\\cdot\\frac{k}{\\sqrt{x_1}}\\\\&=\\frac{10}{11}y_1\\end{aligned}"
          },
          {
            "text": "Calculate the percentage change using the original output as the denominator.",
            "tex": "\\begin{aligned}\\text{Percentage change in }y&=\\frac{y_2-y_1}{y_1}\\times100\\%\\\\&=\\frac{\\frac{10}{11}y_1-y_1}{y_1}\\times100\\%\\\\&=-\\frac1{11}\\times100\\%\\\\&\\approx-9.09\\%\\quad(3\\text{ s.f.})\\end{aligned}"
          },
          {
            "text": "Therefore, y decreases by 9.09% (3 significant figures).",
            "tex": ""
          }
        ],
        "answer": "9.09\\%\\text{ decrease}",
        "graph": null
      }
    ],
    "mistakes": [
      "A decreasing quantity alone does not prove inverse variation.",
      "Use xy = k, not y/x = k.",
      "The graph against 1/x excludes the origin; never divide by zero.",
      "For percentage-change questions, define original and new values, substitute into the variation equation, then calculate (new − original) ÷ original × 100%. Do not skip straight to the multiplier shortcut."
    ],
    "practice": [
      {
        "prompt": "Find y when x = 12, given y = 18 when x = 4.",
        "tex": "y\\propto\\frac1x",
        "work": "The constant product is 72.",
        "answer": "y=6"
      },
      {
        "prompt": "Find y when x = 5, given y = 8 when x = 10.",
        "tex": "y\\propto\\frac1{x^2}",
        "work": "k = 800; divide by 25.",
        "answer": "y=32"
      },
      {
        "prompt": "Find the percentage change when x increases by 25%.",
        "tex": "y\\propto\\frac1{x^2}",
        "work": "Use the original and new values to calculate the percentage change.",
        "answer": "36\\%\\text{ decrease}",
        "steps": [
          {
            "text": "Write the variation equation, where k is a non-zero constant.",
            "tex": "y=\\frac{k}{x^2}"
          },
          {
            "text": "Let y₁ and x₁ be the original values of y and x respectively.",
            "tex": "y_1=\\frac{k}{x_1^2}"
          },
          {
            "text": "Let y₂ and x₂ be the new values of y and x respectively.",
            "tex": "y_2=\\frac{k}{x_2^2}"
          },
          {
            "text": "Express the new input in terms of the original input.",
            "tex": "x_2=x_1(1+25\\%)=1.25x_1"
          },
          {
            "text": "Substitute and express the new output in terms of the original output.",
            "tex": "\\begin{aligned}y_2&=\\frac{k}{(1.25x_1)^2}\\\\&=\\frac{1}{1.25^2}\\cdot\\frac{k}{x_1^2}\\\\&=0.64y_1\\end{aligned}"
          },
          {
            "text": "Calculate the percentage change using the original output as the denominator.",
            "tex": "\\begin{aligned}\\text{Percentage change in }y&=\\frac{y_2-y_1}{y_1}\\times100\\%\\\\&=\\frac{0.64y_1-y_1}{y_1}\\times100\\%\\\\&=-0.36\\times100\\%\\\\&=-36\\%\\end{aligned}"
          },
          {
            "text": "Therefore, y decreases by 36%.",
            "tex": ""
          }
        ]
      }
    ],
    "summary": [
      "y=\\frac{k}{x},\\quad xy=k\\ne0",
      "y=\\frac{k}{x^n},\\quad y_1x_1^n=y_2x_2^n",
      "\\frac{y_2}{y_1}=\\frac1{m^n}\\quad (x_2=mx_1,\\ m>0)",
      "\\text{Percentage change}=\\frac{y_2-y_1}{y_1}\\times100\\%"
    ]
  },
  {
    "number": "15.3",
    "slug": "joint-variations",
    "title": "Joint Variations",
    "intro": "Model a product of quantities, including combinations of direct and inverse variation.",
    "topics": [
      {
        "title": "Joint variation",
        "text": "A quantity varies jointly as two or more quantities if it varies directly as their product. One non-zero variation constant connects the whole product.",
        "tex": "z\\propto xy\\iff z=kxy,\\quad k\\ne0",
        "graph": null,
        "table": null
      },
      {
        "title": "Direct and inverse together",
        "text": "Place direct factors in the numerator and inverse factors in the denominator. Each factor can be a power or root. Denominators must not be zero.",
        "tex": "z=\\frac{kx^m}{y^n}",
        "graph": null,
        "table": null
      },
      {
        "title": "Invariants and multipliers",
        "text": "For non-zero factors as required, rearrange to isolate k. Compare two sets of values by multiplying all direct multipliers and dividing by inverse multipliers.",
        "tex": "\\frac{zy^n}{x^m}=k,\\qquad\\frac{z_2}{z_1}=\\frac{(x_2/x_1)^m}{(y_2/y_1)^n}",
        "graph": null,
        "table": null
      }
    ],
    "examples": [
      {
        "title": "Joint product with powers",
        "prompt": "When x = 2 and y = 3, z = 54. Find z when x = 4 and y = 2.",
        "tex": "z\\propto xy^2",
        "steps": [
          {
            "text": "Form the equation.",
            "tex": "z=kxy^2"
          },
          {
            "text": "Find the single constant.",
            "tex": "54=k(2)(9)\\Rightarrow k=3"
          },
          {
            "text": "Substitute both new inputs.",
            "tex": "z=3(4)(4)=48"
          }
        ],
        "answer": "z=48",
        "graph": null
      },
      {
        "title": "Direct and inverse square",
        "prompt": "A quantity F varies directly as m and inversely as d². F = 12 when m = 8 and d = 2. Find F for m = 15 and d = 3.",
        "tex": "F\\propto\\frac{m}{d^2}",
        "steps": [
          {
            "text": "Write the equation.",
            "tex": "F=\\frac{km}{d^2}"
          },
          {
            "text": "Find k.",
            "tex": "12=\\frac{8k}{4}\\Rightarrow k=6"
          },
          {
            "text": "Use the new values.",
            "tex": "F=\\frac{6(15)}{9}=10"
          }
        ],
        "answer": "F=10",
        "graph": null
      },
      {
        "title": "Combined percentage change",
        "prompt": "If x doubles and y triples, find the percentage change in z to 3 significant figures.",
        "tex": "z\\propto\\frac{x^2}{y}",
        "steps": [
          {
            "text": "Since z varies directly as x² and inversely as y, write the equation, where k is a non-zero constant.",
            "tex": "z=\\frac{kx^2}{y}"
          },
          {
            "text": "Let z₁, x₁ and y₁ be the original values of z, x and y respectively.",
            "tex": "z_1=\\frac{kx_1^2}{y_1}"
          },
          {
            "text": "Let z₂, x₂ and y₂ be the new values of z, x and y respectively.",
            "tex": "z_2=\\frac{kx_2^2}{y_2}"
          },
          {
            "text": "Express each new input in terms of its original value.",
            "tex": "x_2=2x_1,\\qquad y_2=3y_1"
          },
          {
            "text": "Substitute and express the new value of z in terms of its original value.",
            "tex": "\\begin{aligned}z_2&=\\frac{k(2x_1)^2}{3y_1}\\\\&=\\frac43\\cdot\\frac{kx_1^2}{y_1}\\\\&=\\frac43z_1\\end{aligned}"
          },
          {
            "text": "Calculate the percentage change using the original value of z as the denominator.",
            "tex": "\\begin{aligned}\\text{Percentage change in }z&=\\frac{z_2-z_1}{z_1}\\times100\\%\\\\&=\\frac{\\frac43z_1-z_1}{z_1}\\times100\\%\\\\&=\\frac13\\times100\\%\\\\&\\approx33.3\\%\\quad(3\\text{ s.f.})\\end{aligned}"
          },
          {
            "text": "Therefore, z increases by 33.3% (3 significant figures).",
            "tex": ""
          }
        ],
        "answer": "33.3\\%\\text{ increase}",
        "graph": null
      },
      {
        "title": "Find a constant expression",
        "prompt": "Which expression must be constant for non-zero x, positive y and z varying directly as x³ and inversely as the square root of y?",
        "tex": "z=\\frac{kx^3}{\\sqrt y}",
        "steps": [
          {
            "text": "Isolate k.",
            "tex": "\\frac{z\\sqrt y}{x^3}=k"
          },
          {
            "text": "Square both sides to remove the root.",
            "tex": "\\frac{z^2y}{x^6}=k^2"
          }
        ],
        "answer": "\\frac{z^2y}{x^6}\\text{ is constant}",
        "graph": null
      }
    ],
    "mistakes": [
      "Joint variation uses multiplication, not addition.",
      "Do not use different constants for each factor in a single joint product.",
      "Apply powers to the multipliers, not to their percentage changes.",
      "For percentage-change questions, define original and new values, substitute into the variation equation, then calculate (new − original) ÷ original × 100%. Do not skip straight to the multiplier shortcut."
    ],
    "practice": [
      {
        "prompt": "Find z when x = 5, y = 4, given z = 18 at x = 2, y = 3.",
        "tex": "z\\propto xy",
        "work": "k = 3; multiply by 20.",
        "answer": "z=60"
      },
      {
        "prompt": "Find z when x = 8, y = 2, given z = 9 at x = 4, y = 4.",
        "tex": "z\\propto\\frac{x}{y}",
        "work": "k = 9; the new ratio is 4.",
        "answer": "z=36"
      },
      {
        "prompt": "Find the multiplier of z when x doubles and y halves.",
        "tex": "z\\propto x^2y",
        "work": "Multiply 4 by 1/2.",
        "answer": "2"
      }
    ],
    "summary": [
      "z=kxy,\\quad k=\\frac{z}{xy}\\ (xy\\ne0)",
      "z=\\frac{kx^m}{y^n}",
      "\\frac{z_2}{z_1}=\\frac{(x_2/x_1)^m}{(y_2/y_1)^n}",
      "\\text{Percentage change}=\\frac{z_2-z_1}{z_1}\\times100\\%"
    ]
  },
  {
    "number": "15.4",
    "slug": "partial-variations",
    "title": "Partial Variations",
    "intro": "Express sums of varying parts and solve simultaneous equations to find their constants.",
    "topics": [
      {
        "title": "Partial variation",
        "text": "A quantity is a sum of two or more parts, each constant or varying. Use a separate non-zero constant for each varying part. Do not write one proportionality symbol for the sum.",
        "tex": "z=k_1x+k_2y",
        "graph": null,
        "table": null
      },
      {
        "title": "Constant plus direct variation",
        "text": "A fixed part and a part varying directly as x form a straight line with intercept h, not in general through the origin.",
        "tex": "y=h+kx,\\quad h,k\\ne0",
        "graph": "partial",
        "table": null
      },
      {
        "title": "Constant plus inverse variation",
        "text": "A fixed part may also be added to an inverse term. Set up two independent simultaneous equations from the known pairs.",
        "tex": "y=h+\\frac{k}{x},\\quad x\\ne0",
        "graph": null,
        "table": null
      },
      {
        "title": "Multiple varying parts",
        "text": "A partial variation can involve powers, roots and inverse terms. Use enough independent data to determine all constants.",
        "tex": "z=k_1x+\\frac{k_2}{y^2},\\quad y\\ne0",
        "graph": null,
        "table": null
      }
    ],
    "examples": [
      {
        "title": "Fixed part plus direct part",
        "prompt": "y is partly constant and partly varies as x. y = 7 when x = 2; y = 19 when x = 6. Find y when x = 8.",
        "tex": "y=h+kx",
        "steps": [
          {
            "text": "Form simultaneous equations.",
            "tex": "7=h+2k\\quad(1),\\qquad19=h+6k\\quad(2)"
          },
          {
            "text": "Subtract (1) from (2).",
            "tex": "12=4k\\Rightarrow k=3"
          },
          {
            "text": "Substitute into (1).",
            "tex": "7=h+6\\Rightarrow h=1"
          },
          {
            "text": "Substitute x = 8.",
            "tex": "y=1+3(8)=25"
          }
        ],
        "answer": "y=1+3x,\\quad y=25",
        "graph": "partial"
      },
      {
        "title": "Fixed part plus inverse part",
        "prompt": "y is partly constant and partly inversely proportional to x. y = 14 when x = 2 and y = 8 when x = 4. Find y at x = 8.",
        "tex": "y=h+\\frac{k}{x}",
        "steps": [
          {
            "text": "Use the two pairs.",
            "tex": "14=h+\\frac{k}{2},\\qquad8=h+\\frac{k}{4}"
          },
          {
            "text": "Subtract.",
            "tex": "6=\\frac{k}{4}\\Rightarrow k=24"
          },
          {
            "text": "Solve for h.",
            "tex": "h=8-6=2"
          },
          {
            "text": "Substitute the new input.",
            "tex": "y=2+\\frac{24}{8}=5"
          }
        ],
        "answer": "y=2+\\frac{24}{x},\\quad y=5",
        "graph": null
      },
      {
        "title": "Two varying parts",
        "prompt": "z partly varies directly as x and partly inversely as y². z = 5 for (x,y) = (1,1) and z = 7 for (2,1). Find all real y when x = 1 and z = 14.",
        "tex": "z=ax+\\frac{b}{y^2}",
        "steps": [
          {
            "text": "Form the equations.",
            "tex": "5=a+b,\\qquad7=2a+b"
          },
          {
            "text": "Solve by subtraction.",
            "tex": "a=2,\\quad b=3"
          },
          {
            "text": "Substitute the new condition.",
            "tex": "14=2+\\frac3{y^2}\\Rightarrow y^2=\\frac14"
          },
          {
            "text": "Both roots are non-zero.",
            "tex": "y=\\pm\\frac12"
          }
        ],
        "answer": "z=2x+\\frac3{y^2},\\quad y=\\pm\\frac12",
        "graph": null
      },
      {
        "title": "Fixed and variable production costs",
        "prompt": "The cost C (in dollars) of making n badges is partly fixed and partly proportional to n. Ten cost $85; twenty cost $125. Is a total cost of $102 possible?",
        "tex": "C=h+kn",
        "steps": [
          {
            "text": "Set up equations.",
            "tex": "85=h+10k,\\quad125=h+20k"
          },
          {
            "text": "Find the constants.",
            "tex": "40=10k\\Rightarrow k=4,\\quad h=45"
          },
          {
            "text": "Solve for the number of badges.",
            "tex": "102=45+4n\\Rightarrow n=\\frac{57}{4}=14.25"
          },
          {
            "text": "A number of badges must be a non-negative integer.",
            "tex": ""
          }
        ],
        "answer": "\\text{Not possible}",
        "graph": null
      },
      {
        "title": "Exam-style application: similar models",
        "prompt": "The cost C (dollars) of making a solid model is partly fixed and partly directly proportional to its volume V (cm³). Models of volumes 20 cm³ and 40 cm³ cost $90 and $150 respectively. Find the cost of a similar model whose surface area is 9 times that of the 20 cm³ model.",
        "tex": "C=h+kV",
        "steps": [
          {
            "text": "Use the costs to form two equations.",
            "tex": "90=h+20k,\\quad150=h+40k"
          },
          {
            "text": "Subtract to determine the rate, then find the fixed cost.",
            "tex": "60=20k\\Rightarrow k=3,\\quad h=30"
          },
          {
            "text": "The length scale is the square root of the area scale; cube it for volume.",
            "tex": "\\sqrt9=3,\\quad V_2=20(3^3)=540"
          },
          {
            "text": "Substitute the larger volume in the cost model.",
            "tex": "C=30+3(540)=1650"
          }
        ],
        "answer": "\\$1650",
        "graph": null
      }
    ],
    "mistakes": [
      "Partial variation adds terms; joint variation multiplies factors.",
      "Do not use y/x as a constant if y = h + kx and h is non-zero.",
      "Check restrictions on roots, denominators and integer counts."
    ],
    "practice": [
      {
        "prompt": "Find y at x = 5 for the given equation.",
        "tex": "y=6+2x",
        "work": "Substitute x = 5.",
        "answer": "y=16"
      },
      {
        "prompt": "Find h and k if y = 11 at x = 2 and y = 20 at x = 5.",
        "tex": "y=h+kx",
        "work": "Subtract 11 = h+2k from 20 = h+5k.",
        "answer": "h=5,\\quad k=3"
      },
      {
        "prompt": "Find all real x when y = 17.",
        "tex": "y=5+3x^2",
        "work": "Solve x² = 4.",
        "answer": "x=\\pm2"
      }
    ],
    "summary": [
      "z=k_1x+k_2y",
      "y=h+kx\\quad\\text{or}\\quad y=h+\\frac{k}{x}",
      "\\text{Solve independent simultaneous equations.}"
    ]
  }
];
