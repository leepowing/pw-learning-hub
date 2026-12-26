"use client";
import {useState} from "react";
import Link from "next/link";
import MathText from "../Math";
import NumberLine from "../NumberLine";
import Graph from "../Graph";
import {equalSets,numberValue,parseSet} from "../intervals";
import {truth,calc,type Calc} from "./data";
import s from "../chapter.module.css";
function correct(q:Calc,value:string){
  if(q.kind==="set"){if(q.expected.length===1&&q.expected[0].lo!==null&&q.expected[0].lo===q.expected[0].hi&&q.expected[0].lc&&q.expected[0].hc){const n=numberValue(value);if(n!==null)return Math.abs(n-q.expected[0].lo)<1e-9;}const parsed=parseSet(q.id==="b9"?value.replace(/k/gi,"x"):value);return parsed!==null&&equalSets(parsed,q.expected);}
  if(q.kind==="mcq")return value===String(q.expected);
  if(q.kind==="list"){const raw=value.trim().replace(/^x\s*=\s*/i,"").split(/[,;，]|\s+or\s+/i).map(numberValue);if(raw.some(n=>n===null)||raw.length!==q.expected.length)return false;return (raw as number[]).sort((a,b)=>a-b).every((n,i)=>Math.abs(n-[...q.expected].sort((a,b)=>a-b)[i])<1e-9);}
  const n=numberValue(value);return n!==null&&Math.abs(n-q.expected)<1e-9;
}
export default function Checkpoint(){
  const [answers,setAnswers]=useState<Record<string,string>>({});const [submitted,setSubmitted]=useState(false);
  const total=truth.length+calc.length;const answered=[...truth,...calc].filter(q=>(answers[q.id]??"").trim()!=="").length;
  const graded=[...truth.map(q=>({id:q.id,topic:q.topic,ok:answers[q.id]===String(q.correct)})),...calc.map(q=>({id:q.id,topic:q.topic,ok:correct(q,answers[q.id]??"")}))];
  const score=graded.filter(q=>q.ok).length;const review=[...new Set(graded.filter(q=>!q.ok).map(q=>q.topic))];
  const set=(id:string,value:string)=>setAnswers(a=>({...a,[id]:value}));
  function feedback(ok:boolean,answer:string,reason:string,isMath:boolean){return <div className={ok?s.answer:s.wrong}><strong>{ok?"Correct":"Incorrect"}</strong>{isMath?<MathText tex={answer} display/>:<p>Answer: {answer}</p>}{reason.split("\n").map((line,i)=><p key={i}>{line}</p>)}</div>}
  return <main className={s.page}>
    <Link href="/maths/s5/chapter-14" className={s.back}>← Back to Chapter 14</Link><p className={s.eyebrow}>CHECKPOINT ACTIVITY</p><h1>Solving Equations and Inequalities by Graphical Method</h1><p className={s.intro}>Complete all {total} questions. Answer-only automatic marking; worked solutions are shown after submission.</p>
    <p className={s.progress} aria-live="polite">Answered {answered} of {total}</p>
    <section className={s.card}><h2>Part A · Correct or Wrong</h2>{truth.map((q,i)=><div className={s.question} key={q.id}><p><strong>{i+1}.</strong> {q.statement}</p>{q.tex&&<MathText tex={q.tex} display/>}<div className={s.choice}>{[true,false].map(v=><label key={String(v)}><input type="radio" name={q.id} value={String(v)} checked={answers[q.id]===String(v)} disabled={submitted} onChange={()=>set(q.id,String(v))}/>{v?"Correct":"Wrong"}</label>)}</div>{submitted&&feedback(answers[q.id]===String(q.correct),q.correct?"Correct":"Wrong",q.reason,false)}</div>)}</section>
    <section className={s.card}><h2>Part B · Complete the calculations</h2><p className={s.muted}>For ranges, enter inequalities such as 2&lt;=x&lt;5 or x&lt;-2 or x&gt;=3. Fractions such as 3/2, intervals, “no solution” and “all real numbers” are accepted. For a single number, enter only the number. For a list, separate the values with commas. Use k instead of x when asked for k.</p>
      {calc.map((q,i)=><div key={q.id} className={s.question}><p><strong>{i+1}.</strong> {q.prompt}</p>{q.tex&&<MathText tex={q.tex} display/>}{q.graph&&<Graph g={q.graph}/>}
       {q.kind==="mcq"?<div className={s.choice}>{q.choices.map((opt,j)=><label key={j}><input type="radio" name={q.id} disabled={submitted} checked={answers[q.id]===String(j)} onChange={()=>set(q.id,String(j))}/>{String.fromCharCode(65+j)}. <MathText tex={opt}/></label>)}</div>:<input className={s.input} aria-label={`Part B question ${i+1} answer`} placeholder={q.kind==="number"?"Enter a number":q.kind==="list"?"Enter comma-separated values":"Enter solution range"} value={answers[q.id]??""} disabled={submitted} onChange={e=>set(q.id,e.target.value)}/>}
       {submitted&&<>{feedback(correct(q,answers[q.id]??""),q.answerTex,q.reason,true)}{q.solutionGraph&&<Graph g={q.solutionGraph} reveal/>}{q.kind==="set"&&<NumberLine rows={[{title:"Solution",ranges:q.expected}]} variable={q.id==="b9"?"k":"x"} alt={"Correct solution number line for question "+(i+1)}/>}</>}
      </div>)}
    </section>
    {submitted?<section className={s.card+" "+s.blue} aria-live="polite"><h2>Score: {score} / {total}</h2><p>{Math.round(100*score/total)}%</p><h3>Topics to review</h3>{review.length?<ul>{review.map(n=><li key={n}><Link href={"/maths/s5/chapter-14/"+(n==="14.1"?"quadratic-inequalities":"graphical-method")}>Section {n}</Link></li>)}</ul>:<p>All topics correct. Well done!</p>}<button className={s.button} onClick={()=>{setAnswers({});setSubmitted(false);window.scrollTo({top:0,behavior:"smooth"});}}>Try again</button></section>:<button className={s.button} disabled={answered!==total} onClick={()=>setSubmitted(true)}>Submit and mark →</button>}
    <Link href="/maths/s5/chapter-14" className={s.back}>← Back to Chapter 14</Link>
  </main>
}
