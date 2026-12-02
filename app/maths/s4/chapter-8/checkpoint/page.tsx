"use client";
import {useState} from "react";
import Link from "next/link";
const statements=[
  {
    "topic": "8.1",
    "statement": "The H.C.F. uses highest powers of all factors.",
    "correct": false,
    "explanation": "H.C.F. uses the lowest shared powers."
  },
  {
    "topic": "8.1",
    "statement": "L.C.M.(6x², 9x³) = 18x³.",
    "correct": true,
    "explanation": "Use L.C.M.(6,9) and highest x power."
  },
  {
    "topic": "8.1",
    "statement": "For two monomials, the H.C.F. multiplied by the L.C.M. equals their product.",
    "correct": true,
    "explanation": "For two monomials this relationship holds."
  },
  {
    "topic": "8.2",
    "statement": "After cancelling (x−2)/(x−2), x = 2 is now allowed.",
    "correct": false,
    "explanation": "The original denominator was zero at x = 2."
  },
  {
    "topic": "8.2",
    "statement": "A common term connected by + may always be cancelled.",
    "correct": false,
    "explanation": "Only multiplicative factors may be cancelled."
  },
  {
    "topic": "8.2",
    "statement": "To divide by C/D, multiply by D/C, provided both expressions are defined and the divisor is non-zero.",
    "correct": true,
    "explanation": "Reciprocal method requires non-zero divisor."
  },
  {
    "topic": "8.2",
    "statement": "2/(x−1) − 1/(x−1) = 1/(x−1), where x ≠ 1.",
    "correct": true,
    "explanation": "Like denominators: subtract numerators."
  },
  {
    "topic": "8.3",
    "statement": "P(x)/Q(x) is zero whenever P(x)=0, even if Q(x)=0.",
    "correct": false,
    "explanation": "The denominator must also be non-zero."
  },
  {
    "topic": "8.3",
    "statement": "The last non-zero remainder in Euclid’s algorithm is the H.C.F.",
    "correct": true,
    "explanation": "It remains when the next remainder becomes zero."
  },
  {
    "topic": "8.3",
    "statement": "If a rational function is undefined at x = 2, it must have a zero at x = 2.",
    "correct": false,
    "explanation": "Undefined is different from zero."
  }
];
const questions=[
  {
    "topic": "8.1",
    "question": "Find H.C.F. of 8x³y and 12x²y².",
    "accepted": [
      "4x^2y",
      "4x²y"
    ],
    "explanation": "Lowest powers and gcd of coefficients."
  },
  {
    "topic": "8.1",
    "question": "Find L.C.M. of 6x² and 9x³.",
    "accepted": [
      "18x^3",
      "18x³"
    ],
    "explanation": "Highest power of x."
  },
  {
    "topic": "8.1",
    "question": "Find H.C.F. of x²−9 and x²−6x+9.",
    "accepted": [
      "x-3"
    ],
    "explanation": "Factorise both."
  },
  {
    "topic": "8.2",
    "question": "Simplify (x²−9)/(x²−3x). Give the simplified expression.",
    "accepted": [
      "(x+3)/x"
    ],
    "explanation": "Original restrictions x ≠ 0,3."
  },
  {
    "topic": "8.2",
    "question": "For (x²−9)/(x²−3x), give the two excluded x-values, comma-separated.",
    "accepted": [
      "0,3",
      "3,0"
    ],
    "explanation": "Original denominator x(x−3) = 0."
  },
  {
    "topic": "8.2",
    "question": "Simplify 2/(x−1) − 3/(x+1).",
    "accepted": [
      "(5-x)/(x^2-1)",
      "(5-x)/((x-1)(x+1))"
    ],
    "explanation": "Use a common denominator."
  },
  {
    "topic": "8.2",
    "question": "Simplify (x²−1)/(x+2) ÷ (x−1)/(x+2).",
    "accepted": [
      "x+1"
    ],
    "explanation": "x ≠ −2,1."
  },
  {
    "topic": "8.2",
    "question": "State the values excluded from 1/x + 1/(x+2), comma-separated.",
    "accepted": [
      "0,-2",
      "-2,0"
    ],
    "explanation": "Denominators x and x+2 cannot be zero."
  },
  {
    "topic": "8.2",
    "question": "Simplify (x²−4)/(x−2).",
    "accepted": [
      "x+2"
    ],
    "explanation": "x ≠ 2, even after cancellation."
  },
  {
    "topic": "8.3",
    "question": "For (x−3)/(x²−9), give excluded values, comma-separated.",
    "accepted": [
      "-3,3",
      "3,-3"
    ],
    "explanation": "Both roots of original denominator."
  },
  {
    "topic": "8.3",
    "question": "For (x²−4)/(x²+x−2), state the zero of the function.",
    "accepted": [
      "2"
    ],
    "explanation": "x = −2 is excluded, so only x=2 is a zero."
  },
  {
    "topic": "8.3",
    "question": "Find H.C.F.(102,72).",
    "accepted": [
      "6"
    ],
    "explanation": "102=72+30, 72=2(30)+12, 30=2(12)+6."
  },
  {
    "topic": "8.3",
    "question": "Find H.C.F.(84,30).",
    "accepted": [
      "6"
    ],
    "explanation": "84=2(30)+24, 30=24+6, 24=4(6)."
  }
];
const norm=(s:string)=>s.toLowerCase().replace(/\s+/g,"").replace(/−/g,"-").replace(/²/g,"^2").replace(/³/g,"^3");
export default function Checkpoint(){
const [checks,setChecks]=useState<Record<number,boolean>>({});
const [inputs,setInputs]=useState<Record<number,string>>({});
const [graded,setGraded]=useState(false);
const [showExplanation,setShowExplanation]=useState(false);
const correctA=statements.filter((s,i)=>Object.prototype.hasOwnProperty.call(checks,i)&&checks[i]===s.correct).length;
const correctB=questions.filter((q,i)=>q.accepted.some(a=>norm(a)===norm(inputs[i]||""))).length;
return <main className="cp"><Link href="/maths/s4/chapter-8">← Back to Chapter 8</Link><h1>Chapter 8 Checkpoint</h1><p>Part A checks key rules. Part B checks accurate algebraic work. Type your answer using / for fractions, ^ for powers, and commas for multiple exclusions.</p><h2>Part A — Correct or wrong</h2>{statements.map((s,i)=><article key={i}><small>SECTION {s.topic}</small><p>{i+1}. {s.statement}</p><div className="actions"><label><input type="radio" name={`a${i}`} checked={checks[i]===true} onChange={()=>{setChecks(o=>({...o,[i]:true}));setGraded(false)}}/> Correct</label><label><input type="radio" name={`a${i}`} checked={checks[i]===false} onChange={()=>{setChecks(o=>({...o,[i]:false}));setGraded(false)}}/> Wrong</label></div>{graded&&<p className={Object.prototype.hasOwnProperty.call(checks,i)&&checks[i]===s.correct?'pass':'fail'}>{Object.prototype.hasOwnProperty.call(checks,i)&&checks[i]===s.correct?'Correct':'Incorrect'} — {s.explanation}</p>}</article>)}
<h2>Part B — Algebraic calculations</h2>{questions.map((q,i)=><article key={i}><small>SECTION {q.topic}</small><p>{i+1}. {q.question}</p><input className="answer" aria-label={`Answer ${i+1}`} value={inputs[i]||''} placeholder="Enter answer" onChange={e=>{setInputs(o=>({...o,[i]:e.target.value}));setGraded(false)}}/>{graded&&<p className={q.accepted.some(a=>norm(a)===norm(inputs[i]||''))?'pass':'fail'}>{q.accepted.some(a=>norm(a)===norm(inputs[i]||''))?'Correct':'Check your answer'} — {q.explanation} {showExplanation&&<>Accepted: {q.accepted[0]}</>}</p>}</article>)}
<div className="controls"><button type="button" onClick={()=>{setGraded(true);setShowExplanation(true)}}>Check answers</button><button type="button" onClick={()=>{setChecks({});setInputs({});setGraded(false);setShowExplanation(false)}}>Reset and retry</button></div>{graded&&<h2 role="status">Score: {correctA+correctB} / {statements.length+questions.length}</h2>}
<style jsx>{`.cp{max-width:1020px;margin:40px auto 80px;padding:0 20px;color:#172338;font-family:Arial,sans-serif}a{color:#047857;font-weight:800}h1{font-size:clamp(32px,5vw,44px)}h2{margin-top:34px;font-size:29px}article{padding:21px 24px;margin:12px 0;background:#fff;border:1px solid #e2e8f0;border-radius:18px;font-size:18px}small{color:#047857;font-weight:800}p{line-height:1.6}.actions{display:flex;gap:20px;flex-wrap:wrap}.answer{width:min(100%,620px);padding:12px;border:1px solid #94a3b8;border-radius:9px;font-size:18px}.pass{color:#166534}.fail{color:#9a3412}.controls{display:flex;flex-wrap:wrap;gap:12px;margin:25px 0}button{background:#047857;color:white;border:0;border-radius:12px;padding:13px 20px;cursor:pointer;font-size:18px}`}</style></main>
}
