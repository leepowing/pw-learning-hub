export type Topic={name:string;info:string;formula:string;q:string;steps:string[];reason:string;diagram:string};
export type Lesson={number:string;slug:string;title:string;description:string;topics:Topic[];mistake:string;correction:string;practice:{q:string;a:string}[];summary:string[]};
export const lessons:Lesson[] = [
  {
    "number": "8.1",
    "slug": "hcf-and-lcm",
    "title": "Highest Common Factor and Least Common Multiple",
    "description": "Find the H.C.F. and L.C.M. of monomials and polynomials by factorisation.",
    "topics": [
      {
        "name": "H.C.F. of monomials",
        "info": "Factorise the coefficients, then take every factor shared by all terms with its lowest power.",
        "formula": "\\operatorname{HCF}(12x^3y^2,18x^2y^4)=6x^2y^2",
        "q": "Find the H.C.F. of 12x³y² and 18x²y⁴.",
        "steps": [
          "12x^3y^2=2^2\\cdot3\\cdot x^3y^2",
          "18x^2y^4=2\\cdot3^2\\cdot x^2y^4",
          "\\operatorname{HCF}=2\\cdot3\\cdot x^2y^2=6x^2y^2"
        ],
        "reason": "Choose common prime factors at the lowest exponent.",
        "diagram": "factor"
      },
      {
        "name": "L.C.M. of monomials",
        "info": "Include all factors appearing in either expression at their highest power.",
        "formula": "\\operatorname{LCM}(12x^3y^2,18x^2y^4)=36x^3y^4",
        "q": "Find the L.C.M. of 12x³y² and 18x²y⁴.",
        "steps": [
          "\\operatorname{LCM}(12,18)=36",
          "\\max(3,2)=3,\\qquad\\max(2,4)=4",
          "\\operatorname{LCM}=36x^3y^4"
        ],
        "reason": "Use the highest exponent for each prime or algebraic factor.",
        "diagram": "factor"
      },
      {
        "name": "H.C.F. and L.C.M. of polynomials",
        "info": "Factorise each polynomial completely before comparing the factors. The H.C.F. uses lowest common powers; the L.C.M. uses highest powers.",
        "formula": "\\begin{aligned}x^2-1&=(x-1)(x+1)\\\\x^2+2x+1&=(x+1)^2\\end{aligned}",
        "q": "Find the H.C.F. and L.C.M. of x² − 1 and x² + 2x + 1.",
        "steps": [
          "x^2-1=(x-1)(x+1)",
          "x^2+2x+1=(x+1)^2",
          "\\operatorname{HCF}=x+1",
          "\\operatorname{LCM}=(x-1)(x+1)^2"
        ],
        "reason": "Compare factors after factorising; do not add or subtract the original polynomials.",
        "diagram": "factor"
      }
    ],
    "mistake": "Assuming that the product of the H.C.F. and L.C.M. always equals the product for three or more polynomials.",
    "correction": "The product identity applies to two non-zero monomials (up to units in a polynomial ring); it is not a general formula for three or more polynomials.",
    "practice": [
      {
        "q": "Find H.C.F.(8a³b, 12a²b⁴).",
        "a": "4a^2b"
      },
      {
        "q": "Find L.C.M.(6x²y, 15xy³).",
        "a": "30x^2y^3"
      },
      {
        "q": "Find H.C.F. of x²−9 and x²−6x+9.",
        "a": "x-3"
      }
    ],
    "summary": [
      "H.C.F.: lowest powers of factors shared by every expression.",
      "L.C.M.: highest powers of every factor appearing.",
      "Factorise polynomials first; check non-zero and unit factors."
    ]
  },
  {
    "number": "8.2",
    "slug": "rational-functions",
    "title": "Rational Functions",
    "description": "Multiply, divide, add, subtract and simplify rational algebraic expressions while recording all excluded values.",
    "topics": [
      {
        "name": "Rational functions and restrictions",
        "info": "A rational function is a quotient of two polynomials. Its original denominator must not be zero.",
        "formula": "R(x)=\\frac{P(x)}{Q(x)},\\qquad Q(x)\\ne0",
        "q": "Simplify (x²−9)/(x²−3x), and state the excluded values.",
        "steps": [
          "\\frac{x^2-9}{x^2-3x}=\\frac{(x-3)(x+3)}{x(x-3)}",
          "=\\frac{x+3}{x}",
          "x\\ne0,\\qquad x\\ne3"
        ],
        "reason": "Cancelled factors do not remove restrictions from the original denominator.",
        "diagram": "domain"
      },
      {
        "name": "Multiplication of rational functions",
        "info": "Factorise fully, cancel common factors across multiplication, and keep the restrictions from every original denominator.",
        "formula": "\\frac AB\\times\\frac CD=\\frac{AC}{BD}\\quad(BD\\ne0)",
        "q": "Simplify (x²−4)/(x²−x−2) × (x−2)/(x+2).",
        "steps": [
          "\\frac{x^2-4}{x^2-x-2}\\times\\frac{x-2}{x+2}",
          "=\\frac{(x-2)(x+2)}{(x-2)(x+1)}\\times\\frac{x-2}{x+2}",
          "=\\frac{x-2}{x+1}",
          "x\\ne2,-1,-2"
        ],
        "reason": "The original denominators require x ≠ 2, −1 and −2.",
        "diagram": "none"
      },
      {
        "name": "Division of rational functions",
        "info": "Multiply by the reciprocal of the divisor; also require that the divisor itself is non-zero.",
        "formula": "\\frac AB\\div\\frac CD=\\frac{AD}{BC}\\quad(B,C,D\\ne0)",
        "q": "Simplify (x²−1)/(x+2) ÷ (x−1)/(x+2).",
        "steps": [
          "\\frac{x^2-1}{x+2}\\div\\frac{x-1}{x+2}",
          "=\\frac{(x-1)(x+1)}{x+2}\\times\\frac{x+2}{x-1}",
          "=x+1",
          "x\\ne-2,1"
        ],
        "reason": "x = 1 makes the divisor zero; x = −2 makes original denominators zero.",
        "diagram": "none"
      },
      {
        "name": "Addition and subtraction of rational functions",
        "info": "Use the least common denominator and keep brackets around the whole numerator when subtracting.",
        "formula": "\\frac AB\\pm\\frac CD=\\frac{AD\\pm BC}{BD}\\quad(BD\\ne0)",
        "q": "Simplify 2/(x−1) − 3/(x+1).",
        "steps": [
          "\\frac{2}{x-1}-\\frac{3}{x+1}",
          "=\\frac{2(x+1)-3(x-1)}{(x-1)(x+1)}",
          "=\\frac{5-x}{x^2-1}",
          "x\\ne1,-1"
        ],
        "reason": "Subtraction applies to the entire second numerator.",
        "diagram": "lcd"
      },
      {
        "name": "Mixed operations and order",
        "info": "Perform multiplication and division before addition or subtraction unless brackets change the order. Apply algebraic factorisation before cancellation.",
        "formula": "\\frac{1}{x}+\\frac{1}{x+1}=\\frac{2x+1}{x(x+1)}",
        "q": "Simplify (1/x + 1/(x+1)) ÷ (2x+1)/x.",
        "steps": [
          "\\left(\\frac1x+\\frac1{x+1}\\right)\\div\\frac{2x+1}{x}",
          "=\\frac{2x+1}{x(x+1)}\\times\\frac{x}{2x+1}",
          "=\\frac{1}{x+1}",
          "x\\ne0,-1,-\\frac12"
        ],
        "reason": "The original divisor must be defined and non-zero, even when its factors cancel.",
        "diagram": "lcd"
      }
    ],
    "mistake": "Cancelling a term connected by + or − instead of cancelling a common factor, or forgetting excluded values after simplification.",
    "correction": "Only cancel factors joined by multiplication. Record every restriction from the original denominators and any divisor.",
    "practice": [
      {
        "q": "Simplify x/(x−2) − 2/(x−2).",
        "a": "1\\quad(x\\ne2)"
      },
      {
        "q": "Simplify (x²−4)/(x−2). State restrictions.",
        "a": "x+2\\quad(x\\ne2)"
      },
      {
        "q": "Simplify 1/x + 1/(x+2).",
        "a": "\\frac{2(x+1)}{x(x+2)}\\quad(x\\ne0,-2)"
      },
      {
        "q": "Simplify (x²−1)/(x+1) × 1/(x−1).",
        "a": "1\\quad(x\\ne-1,1)"
      }
    ],
    "summary": [
      "A denominator equal to zero makes the original expression undefined.",
      "Factorise first; cancel only factors, not terms joined by + or −.",
      "For addition/subtraction, use a common denominator.",
      "Keep every original restriction even if the final expression simplifies."
    ]
  },
  {
    "number": "8.3",
    "slug": "more-rational-functions",
    "title": "Superfood in Mathematics: More about Rational Functions",
    "description": "Investigate undefined and zero values of rational functions and use the Euclidean algorithm for H.C.F.",
    "topics": [
      {
        "name": "Undefined values and zeros of rational functions",
        "info": "Undefined values arise when the original denominator equals zero. A rational function is zero only when its numerator is zero and its denominator is non-zero.",
        "formula": "\\frac{P(x)}{Q(x)}=0\\iff P(x)=0\\ \\text{and}\\ Q(x)\\ne0",
        "q": "For (x²−4)/(x²+x−2), find the zeros and undefined values.",
        "steps": [
          "\\frac{x^2-4}{x^2+x-2}=\\frac{(x-2)(x+2)}{(x+2)(x-1)}",
          "\\text{Undefined: }x=-2,1",
          "\\text{Zero: }x=2\\quad(\\text{allowed})"
        ],
        "reason": "x = −2 cancels algebraically but remains excluded from the original domain.",
        "diagram": "domain"
      },
      {
        "name": "Euclidean algorithm for integers",
        "info": "Divide the larger integer by the smaller and repeat using the divisor and remainder, until the remainder becomes zero.",
        "formula": "a=bq+r,\\qquad 0\\le r<b",
        "q": "Use the Euclidean algorithm to find H.C.F.(102,72).",
        "steps": [
          "102=1\\times72+30",
          "72=2\\times30+12",
          "30=2\\times12+6",
          "12=2\\times6+0",
          "\\operatorname{HCF}(102,72)=6"
        ],
        "reason": "The last non-zero remainder is the H.C.F.",
        "diagram": "euclid"
      },
      {
        "name": "Euclidean algorithm for polynomials",
        "info": "Divide one polynomial by another, then repeat with the divisor and remainder. Stop when the remainder is zero; the last non-zero remainder gives the H.C.F. up to a non-zero constant.",
        "formula": "P(x)=Q(x)S(x)+R(x),\\quad\\deg R<\\deg Q",
        "q": "Find the H.C.F. of x²−1 and x²−3x+2.",
        "steps": [
          "x^2-1=(x-1)(x+1)",
          "x^2-3x+2=(x-1)(x-2)",
          "\\operatorname{HCF}=x-1"
        ],
        "reason": "Both polynomials have factor x − 1; Euclidean division leads to the same H.C.F.",
        "diagram": "euclid"
      }
    ],
    "mistake": "Claiming x = −2 is a zero of a rational function when x = −2 also makes its denominator zero.",
    "correction": "Always check the original denominator before accepting a root of the numerator.",
    "practice": [
      {
        "q": "For (x−3)/(x²−9), which values are undefined?",
        "a": "x=-3,3"
      },
      {
        "q": "For (x−3)/(x²−9), are there any zeros?",
        "a": "\\text{No zeros (}x=3\\text{ is excluded).}"
      },
      {
        "q": "Find H.C.F.(84,30) using Euclidean division.",
        "a": "6"
      }
    ],
    "summary": [
      "Zeros: numerator zero while denominator is non-zero.",
      "Excluded values persist after any algebraic cancellation.",
      "Euclidean algorithm: last non-zero remainder gives the H.C.F.",
      "Section 8.3 is enrichment content."
    ]
  }
];
