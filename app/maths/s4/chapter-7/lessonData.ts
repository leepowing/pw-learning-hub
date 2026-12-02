export type Topic={name:string;info:string;formula:string;q:string;steps:string[];reason:string;diagram:string};
export type Lesson={number:string;slug:string;title:string;description:string;topics:Topic[];mistake:string;correction:string;practice:{q:string;a:string}[];summary:string[]};
export const lessons:Lesson[] = [
  {
    "number": "7.1",
    "slug": "quadratic-functions",
    "title": "More about Quadratic Functions",
    "description": "Complete the square and convert quadratic functions into vertex form.",
    "topics": [
      {
        "name": "Completing the square",
        "info": "Half the coefficient of x, square it, then add and subtract that square to preserve equality.",
        "formula": "x^2+Bx+\\left(\\frac B2\\right)^2=\\left(x+\\frac B2\\right)^2",
        "q": "Complete the square for x² − 8x + 3.",
        "steps": [
          "x^2-8x+3=(x^2-8x+16)-16+3",
          "=(x-4)^2-13"
        ],
        "reason": "Adding and subtracting 16 leaves the expression unchanged.",
        "diagram": "square"
      },
      {
        "name": "Standard to vertex form",
        "info": "For non-zero a, factor a out of the x² and x terms before completing the square.",
        "formula": "ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+\\frac{4ac-b^2}{4a}",
        "q": "Convert y = −2x² + 12x − 7 to vertex form.",
        "steps": [
          "y=-2(x^2-6x)-7",
          "y=-2\\left((x-3)^2-9\\right)-7",
          "y=-2(x-3)^2+11"
        ],
        "reason": "The vertex is (3,11); a < 0, so this is a maximum.",
        "diagram": "quadratic-negative"
      },
      {
        "name": "Vertex and optimum value",
        "info": "The vertex (h,k) is a minimum if a>0 and a maximum if a<0.",
        "formula": "y=a(x-h)^2+k,\\quad\\text{vertex }(h,k)",
        "q": "Find the vertex and minimum value of y = 3x² + 6x + 8.",
        "steps": [
          "y=3(x^2+2x)+8",
          "=3(x+1)^2+5",
          "\\text{vertex }(-1,5),\\quad\\min y=5"
        ],
        "reason": "Since 3 > 0, the parabola opens upwards.",
        "diagram": "quadratic-positive"
      }
    ],
    "mistake": "Completing the square without first factoring out the coefficient of x².",
    "correction": "For ax²+bx+c with a ≠ 1, factor out a before adding the square.",
    "practice": [
      {
        "q": "Complete the square: x² + 10x + 7.",
        "a": "(x+5)²−18"
      },
      {
        "q": "Find the vertex of y = −(x−2)²+9.",
        "a": "(2,9), maximum 9"
      },
      {
        "q": "Write 2x²−8x+1 in vertex form.",
        "a": "2(x−2)²−7"
      }
    ],
    "summary": [
      "Completing the square",
      "Standard to vertex form",
      "Vertex and optimum value",
      "For ax²+bx+c with a ≠ 1, factor out a before adding the square."
    ]
  },
  {
    "number": "7.2",
    "slug": "practical-problems",
    "title": "Practical Problems Involving Quadratic Functions",
    "description": "Model real situations with quadratics, optimise, and reject impossible values.",
    "topics": [
      {
        "name": "Maximum height of a projectile",
        "info": "Use the vertex of the height-time quadratic. State the time and height with units.",
        "formula": "h(t)=at^2+bt+c,\\quad t_\\mathrm{vertex}=-\\frac b{2a}",
        "q": "A ball follows h(t) = −5t² + 20t + 1 metres. Find the maximum height and when it occurs.",
        "steps": [
          "t=-\\frac{20}{2(-5)}=2\\text{ s}",
          "h(2)=-5(2)^2+20(2)+1=21",
          "h_{\\mathrm{max}}=21\\,\\mathrm{m}"
        ],
        "reason": "The coefficient of t² is negative and the vertex occurs within the physical time domain.",
        "diagram": "projectile"
      },
      {
        "name": "Maximum area with a fixed fence",
        "info": "Define dimensions, form an area function and optimise within positive lengths.",
        "formula": "A(x)=x(P-2x),\\quad 0<x<\\frac P2",
        "q": "A 30 m fence forms three sides of a rectangle against a wall. Find the greatest area.",
        "steps": [
          "2x+y=30,\\quad y=30-2x",
          "A=x(30-2x)=-2(x-7.5)^2+112.5",
          "\\text{Maximum area}=112.5\\text{ m}^2"
        ],
        "reason": "The optimal dimensions are x = 7.5 m and y = 15 m.",
        "diagram": "rectangle"
      },
      {
        "name": "Testing a maximum claim",
        "info": "A negative discriminant can show that a target output is unattainable.",
        "formula": "ax^2+bx+c=T,\\quad\\Delta=b^2-4a(c-T)",
        "q": "A shop revenue is R(x)=−2x²+40x+100. Can revenue equal 350?",
        "steps": [
          "-2x^2+40x+100=350",
          "x^2-20x+125=0",
          "\\Delta=(-20)^2-4(125)=-100<0"
        ],
        "reason": "No real x achieves 350; the maximum revenue is 300.",
        "diagram": "revenue"
      }
    ],
    "mistake": "Giving a mathematically valid negative time or length as an answer.",
    "correction": "Specify the feasible interval before optimising; include units and check physical constraints.",
    "practice": [
      {
        "q": "A(t)=−t²+8t+5. Find its maximum.",
        "a": "21 at t=4"
      },
      {
        "q": "Find the maximum of A=x(24−2x), x>0.",
        "a": "72 at x=6"
      },
      {
        "q": "Can −x²+6x+2 reach 15?",
        "a": "No; maximum = 11"
      }
    ],
    "summary": [
      "Maximum height of a projectile",
      "Maximum area with a fixed fence",
      "Testing a maximum claim",
      "Specify the feasible interval before optimising; include units and check physical constraints."
    ]
  },
  {
    "number": "7.3",
    "slug": "roots-and-coefficients",
    "title": "Relations between Roots and Coefficients of Quadratic Equations",
    "description": "Use the sum and product of roots to form equations and solve coefficient problems.",
    "topics": [
      {
        "name": "Sum and product of roots",
        "info": "If α and β are roots of ax²+bx+c=0, use coefficient relationships without solving.",
        "formula": "\\alpha+\\beta=-\\frac ba,\\quad\\alpha\\beta=\\frac ca",
        "q": "For 3x²−12x+5=0, find the sum and product of the roots.",
        "steps": [
          "\\alpha+\\beta=-\\frac{-12}{3}=4",
          "\\alpha\\beta=\\frac53"
        ],
        "reason": "These relations hold for complex roots as well as real roots.",
        "diagram": "none"
      },
      {
        "name": "Expressions involving both roots",
        "info": "Use symmetric identities to calculate expressions without finding individual roots.",
        "formula": "\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta",
        "q": "For roots of 2x²−6x+1=0, find α²+β².",
        "steps": [
          "\\alpha+\\beta=3,\\quad\\alpha\\beta=\\frac12",
          "\\alpha^2+\\beta^2=3^2-2\\left(\\frac12\\right)=8"
        ],
        "reason": "Use the algebraic identity rather than the quadratic formula.",
        "diagram": "none"
      },
      {
        "name": "Forming a quadratic from two roots",
        "info": "The monic quadratic whose roots are α and β follows directly from their sum and product.",
        "formula": "x^2-(\\alpha+\\beta)x+\\alpha\\beta=0",
        "q": "Form the quadratic equation with roots 3 and −2.",
        "steps": [
          "\\alpha+\\beta=1,\\quad\\alpha\\beta=-6",
          "x^2-x-6=0"
        ],
        "reason": "Expand (x−3)(x+2) to verify.",
        "diagram": "none"
      },
      {
        "name": "Unknown coefficients",
        "info": "Substitute a given sum or product into the coefficient formula and check a ≠ 0.",
        "formula": "\\text{sum}=-\\frac ba,\\quad\\text{product}=\\frac ca",
        "q": "The sum of roots of kx²−8x+3=0 is 4. Find k and the product.",
        "steps": [
          "\\frac8k=4\\implies k=2",
          "\\alpha\\beta=\\frac32"
        ],
        "reason": "k must be non-zero so the equation is quadratic.",
        "diagram": "none"
      }
    ],
    "mistake": "Using +b/a instead of −b/a for the sum.",
    "correction": "For ax²+bx+c=0, the sum is −b/a; the product is c/a.",
    "practice": [
      {
        "q": "Find the sum and product for x²+7x+10=0.",
        "a": "−7 and 10"
      },
      {
        "q": "Form the monic quadratic with roots −4 and 5.",
        "a": "x²−x−20=0"
      },
      {
        "q": "If α+β=6 and αβ=8, find α²+β².",
        "a": "20"
      }
    ],
    "summary": [
      "Sum and product of roots",
      "Expressions involving both roots",
      "Forming a quadratic from two roots",
      "Unknown coefficients",
      "For ax²+bx+c=0, the sum is −b/a; the product is c/a."
    ]
  },
  {
    "number": "7.4",
    "slug": "complex-roots",
    "title": "Solving Quadratic Equations Involving Complex Roots",
    "description": "Recognise negative discriminants and express complex roots in a+bi form.",
    "topics": [
      {
        "name": "Discriminant and non-real roots",
        "info": "A negative discriminant yields two non-real complex roots when a,b,c are real and a ≠ 0.",
        "formula": "\\Delta=b^2-4ac<0\\quad\\Rightarrow\\quad\\text{two non-real roots}",
        "q": "Determine the nature of roots of x²+4x+13=0.",
        "steps": [
          "\\Delta=4^2-4(1)(13)=-36",
          "\\Delta<0\\Rightarrow\\text{two non-real complex roots}"
        ],
        "reason": "There are no real x-intercepts, but two complex solutions exist.",
        "diagram": "complex-no-real"
      },
      {
        "name": "Solving with the imaginary unit",
        "info": "Use i²=−1 and simplify square roots of negative numbers.",
        "formula": "i^2=-1,\\quad\\sqrt{-k}=i\\sqrt{k}\\ (k>0)",
        "q": "Solve x²+4x+13=0 and express roots in standard form.",
        "steps": [
          "x=\\frac{-4\\pm\\sqrt{16-52}}2",
          "=\\frac{-4\\pm6i}2",
          "x=-2+3i\\quad\\text{or}\\quad x=-2-3i"
        ],
        "reason": "Both roots are conjugates because the polynomial has real coefficients.",
        "diagram": "none"
      },
      {
        "name": "Completing the square with complex roots",
        "info": "An equation can be rearranged into a square equal to a negative constant.",
        "formula": "(x-h)^2=-k\\Rightarrow x=h\\pm i\\sqrt{k}\\quad(k>0)",
        "q": "Solve x²−6x+13=0 by completing the square.",
        "steps": [
          "(x-3)^2+4=0",
          "(x-3)^2=-4",
          "x=3\\pm2i"
        ],
        "reason": "The quadratic has no real roots but it still has two complex roots.",
        "diagram": "none"
      }
    ],
    "mistake": "Saying there are no solutions because the discriminant is negative.",
    "correction": "State no REAL roots, then find two complex roots if the question permits them.",
    "practice": [
      {
        "q": "Solve x²+9=0.",
        "a": "x = ±3i"
      },
      {
        "q": "Find the discriminant of 2x²+2x+5=0.",
        "a": "−36"
      },
      {
        "q": "Solve x²−2x+5=0.",
        "a": "x=1±2i"
      }
    ],
    "summary": [
      "Discriminant and non-real roots",
      "Solving with the imaginary unit",
      "Completing the square with complex roots",
      "State no REAL roots, then find two complex roots if the question permits them."
    ]
  },
  {
    "number": "7.5",
    "slug": "complex-operations",
    "title": "Operations of Complex Numbers",
    "description": "Add, multiply, divide and simplify powers of complex numbers.",
    "topics": [
      {
        "name": "Real and imaginary parts",
        "info": "Write a complex number in standard form a+bi, with real a,b and i²=−1.",
        "formula": "z=a+bi,\\quad\\Re(z)=a,\\quad\\Im(z)=b",
        "q": "Identify the real and imaginary parts of −5+2i.",
        "steps": [
          "\\Re(z)=-5",
          "\\Im(z)=2"
        ],
        "reason": "The imaginary part is the real coefficient of i, not 2i.",
        "diagram": "complex-point-negative"
      },
      {
        "name": "Addition and subtraction",
        "info": "Group real terms and imaginary terms separately.",
        "formula": "(a+bi)\\pm(c+di)=(a\\pm c)+(b\\pm d)i",
        "q": "Calculate (3+5i)−(7−2i).",
        "steps": [
          "3+5i-7+2i",
          "=-4+7i"
        ],
        "reason": "Subtract both parts inside the second bracket.",
        "diagram": "none"
      },
      {
        "name": "Multiplication",
        "info": "Expand brackets and replace every i² by −1.",
        "formula": "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
        "q": "Calculate (2+3i)(4−i).",
        "steps": [
          "=8-2i+12i-3i^2",
          "=11+10i"
        ],
        "reason": "i² = −1 changes the real term.",
        "diagram": "none"
      },
      {
        "name": "Division using conjugates",
        "info": "Multiply the numerator and denominator by the conjugate of the denominator.",
        "formula": "\\frac{a+bi}{c+di}=\\frac{(a+bi)(c-di)}{c^2+d^2}",
        "q": "Simplify (3+2i)/(1−i).",
        "steps": [
          "\\frac{3+2i}{1-i}\\cdot\\frac{1+i}{1+i}",
          "=\\frac{1+5i}{2}",
          "=\\frac12+\\frac52i"
        ],
        "reason": "The denominator 1−i times 1+i equals 2, a non-zero real number.",
        "diagram": "none"
      },
      {
        "name": "Powers of the imaginary unit",
        "info": "Powers of i repeat in a cycle of four.",
        "formula": "i^0=1,\\ i^1=i,\\ i^2=-1,\\ i^3=-i,\\ i^4=1",
        "q": "Simplify i²³.",
        "steps": [
          "23=4(5)+3",
          "i^{23}=i^3=-i"
        ],
        "reason": "Reduce the exponent modulo four.",
        "diagram": "none"
      }
    ],
    "mistake": "Confusing the imaginary part of −3+4i with 4i or treating i² as +1.",
    "correction": "The imaginary part is 4; always replace i² by −1.",
    "practice": [
      {
        "q": "Simplify (4−i)+(3+5i).",
        "a": "7+4i"
      },
      {
        "q": "Simplify (1+i)².",
        "a": "2i"
      },
      {
        "q": "Simplify (2+i)/(1+i).",
        "a": "3/2−i/2"
      }
    ],
    "summary": [
      "Real and imaginary parts",
      "Addition and subtraction",
      "Multiplication",
      "Division using conjugates",
      "Powers of the imaginary unit",
      "The imaginary part is 4; always replace i² by −1."
    ]
  }
];
