"use client";
import {useState} from "react";
import Link from "next/link";
import MathText from "../Math";
import Graph from "../Graph";
import {correct} from "./mark";
import {lessons,type SolutionStep} from "../lessonData";
import {truth,calc} from "./data";
import s from "../chapter.module.css";
export default function Checkpoint(){
  const [answers,setAnswers]=useState<Record<string,string>>({});const [submitted,setSubmitted]=useState(false);
  const total=truth.length+calc.length;const answered=[...truth,...calc].filter(q=>(answers[q.id]??"").trim()!=="").length;
  const graded=[...truth.map(q=>({id:q.id,topic:q.topic,ok:answers[q.id]===String(q.correct)})),...calc.map(q=>({id:q.id,topic:q.topic,ok:correct(q,answers[q.id]??"")}))];
  const score=graded.filter(q=>q.ok).length;const review=[...new Set(graded.filter(q=>!q.ok).map(q=>q.topic))];
  const set=(id:string,value:string)=>setAnswers(a=>({...a,[id]:value}));
  function feedback(ok:boolean,answer:string,reason:string,isMath:boolean,steps?:SolutionStep[]){return <div className={ok?s.answer:s.wrong}><strong>{ok?"Correct":"Incorrect"}</strong>{isMath?<MathText tex={answer} display/>:<p>Answer: {answer}</p>}{steps?steps.map((step,i)=><div className={s.step} key={i}><p>{step.text}</p>{step.tex&&<MathText tex={step.tex} display/>}</div>):reason.split("\n").map((line,i)=><p key={i}>{line}</p>)}</div>}
  return <main className={s.page}>
    <Link href="/maths/s5/chapter-15" className={s.back}>← Back to Chapter 15</Link><p className={s.eyebrow}>CHECKPOINT ACTIVITY</p><h1>Variations</h1><p className={s.intro}>Complete all {total} questions. Answer-only automatic marking; worked solutions are shown after submission.</p>
    <p className={s.progress} aria-live="polite">Answered {answered} of {total}</p>
    <section className={s.card}><h2>Part A · Correct or Wrong</h2>{truth.map((q,i)=><div className={s.question} key={q.id}><p><strong>{i+1}.</strong> {q.statement}</p>{q.tex&&<MathText tex={q.tex} display/>}<div className={s.choice}>{[true,false].map(v=><label key={String(v)}><input type="radio" name={q.id} value={String(v)} checked={answers[q.id]===String(v)} disabled={submitted} onChange={()=>set(q.id,String(v))}/>{v?"Correct":"Wrong"}</label>)}</div>{submitted&&feedback(answers[q.id]===String(q.correct),q.correct?"Correct":"Wrong",q.reason,false)}</div>)}</section>
    <section className={s.card}><h2>Part B · Complete the calculations</h2><p className={s.muted}>Enter a number or equivalent fraction such as 7/2. For percentage changes enter a signed percentage, e.g. -25 or -25%. Separate multiple roots with commas, or use ±. Choose one answer for multiple-choice questions.</p>
      {calc.map((q,i)=><div key={q.id} className={s.question}><p><strong>{i+1}.</strong> {q.prompt}</p>{q.tex&&<MathText tex={q.tex} display/>}{q.graph&&<Graph g={q.graph} reveal={false}/>}
       {q.kind==="mcq"?<div className={s.choice}>{q.choices.map((opt,j)=><label key={j}><input type="radio" name={q.id} disabled={submitted} checked={answers[q.id]===String(j)} onChange={()=>set(q.id,String(j))}/>{String.fromCharCode(65+j)}. <MathText tex={opt}/></label>)}</div>:<input className={s.input} aria-label={`Part B question ${i+1} answer`} placeholder={q.kind==="number"?"Enter a number":"Enter comma-separated values"} value={answers[q.id]??""} disabled={submitted} onChange={e=>set(q.id,e.target.value)}/>}
       {submitted&&<>{feedback(correct(q,answers[q.id]??""),q.answerTex,q.reason,true,q.steps)}</>}
      </div>)}
    </section>
    {submitted?<section className={s.card+" "+s.blue} aria-live="polite"><h2>Score: {score} / {total}</h2><p>{Math.round(100*score/total)}%</p><h3>Topics to review</h3>{review.length?<ul>{review.map(n=><li key={n}><Link href={"/maths/s5/chapter-15/"+(lessons.find(l=>l.number===n)?.slug??"")}>Section {n}</Link></li>)}</ul>:<p>All topics correct. Well done!</p>}<button className={s.button} onClick={()=>{setAnswers({});setSubmitted(false);window.scrollTo({top:0,behavior:"smooth"});}}>Try again</button></section>:<button className={s.button} disabled={answered!==total} onClick={()=>setSubmitted(true)}>Submit and mark →</button>}
    <Link href="/maths/s5/chapter-15" className={s.back}>← Back to Chapter 15</Link>
  </main>
}
