"use client";
import {useState} from "react";
import Link from "next/link";
import katex from "katex";
import type {Lesson} from "./lessonData";
import ExponentialDiagram from "./ExponentialDiagram";
const math=(s:string)=>({__html:katex.renderToString(s,{throwOnError:false,displayMode:true,strict:"ignore"})});
// Only explicitly marked $...$ spans are rendered as mathematics;
// the surrounding instructional English remains ordinary React text.
function InlineMath({text}:{text:string}){
 const parts=text.split(/(\$[^$]+\$)/g);
 return <>{parts.map((part,i)=>part.startsWith("$")&&part.endsWith("$")
   ? <span key={i} className="katex-inline" dangerouslySetInnerHTML={{__html:katex.renderToString(part.slice(1,-1),{throwOnError:false,displayMode:false,strict:"ignore"})}}/>
   : <span key={i}>{part}</span>)}</>;
}
export default function S4ExponentialLesson({lesson}:{lesson:Lesson}){
 const [shown,setShown]=useState<number[]>([]);
 return <main className="lesson"><Link href="/maths/s4/chapter-10" className="back">&larr; Back to Chapter 10</Link><p className="tag">S4 MATHEMATICS · SECTION {lesson.number}</p><h1>{lesson.title}</h1><p className="intro">{lesson.description}</p>
 {lesson.topics.map((t,i)=><section key={t.name} className="tile"><div className="heading"><span className="number">{i+1}</span><div><p className="tag">LEARNING CARD</p><h2>{t.name}</h2></div></div><p><InlineMath text={t.info}/></p><div className="math" dangerouslySetInnerHTML={math(t.formula)}/><ExponentialDiagram kind={t.diagram}/><div className="worked"><p className="tag">WORKED EXAMPLE</p><h3>{t.q}</h3><div className="math" dangerouslySetInnerHTML={math(t.qMath)}/>{t.steps.map((s,j)=><div key={j} className="step"><b>Step {j+1}</b><div className="math" dangerouslySetInnerHTML={math(s)}/></div>)}<p><b>Reason:</b> <InlineMath text={t.reason}/></p></div></section>)}
 <section className="tile warning"><h2>Common mistakes</h2><p><InlineMath text={lesson.mistake}/></p><p><b>Correction:</b> <InlineMath text={lesson.correction}/></p></section>
 <section className="tile"><h2>Short practice</h2>{lesson.practice.map((p,i)=><div className="practice" key={i}><p>{i+1}. {p.q}</p><div className="math" dangerouslySetInnerHTML={math(p.math)}/><button type="button" onClick={()=>setShown(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}>{shown.includes(i)?"Hide answer":"Check answer"}</button>{shown.includes(i)&&<div className="math solution" dangerouslySetInnerHTML={math(p.a)}/>}</div>)}</section>
 <section className="tile"><h2>Section Summary</h2><ul>{lesson.summary.map((s,i)=><li key={i}><InlineMath text={s}/></li>)}</ul></section><Link href="/maths/s4/chapter-10" className="back">&larr; Back to Chapter 10</Link>
 <style jsx>{`.lesson{max-width:1100px;width:calc(100% - 40px);margin:42px auto 75px;color:#172338;font-size:19px;line-height:1.65}.back{color:#047857;font-weight:800;text-decoration:none}.tag{color:#047857;font-size:14px;font-weight:900;letter-spacing:.08em;margin:0 0 6px}h1{font-size:clamp(32px,5vw,44px);line-height:1.18;margin:18px 0}.intro{font-size:20px;color:#64748b}.tile{background:white;border:1px solid #e2e8f0;border-radius:22px;padding:30px;margin:25px 0;min-width:0}.heading{display:flex;align-items:center;gap:17px}.number{display:grid;place-items:center;background:#ecfdf5;border-radius:13px;color:#047857;width:57px;height:57px;font-weight:900;font-size:24px;flex-shrink:0}h2{font-size:27px;margin:0 0 14px}h3{font-size:22px}.heading h2{margin:0}.math{overflow-x:auto;max-width:100%;padding:12px 0;font-size:1.05rem}.worked{background:#eff6ff;border-left:5px solid #3b82f6;border-radius:10px;padding:24px;margin:24px 0 0}.step{padding:8px 0;border-bottom:1px solid #dbeafe}.step b{font-size:13px;color:#475569}.warning{background:#fffbeb;border-color:#fde68a}.practice{border-top:1px solid #e2e8f0;padding:14px 0}.practice button{padding:10px 15px;border:1px solid #059669;background:white;color:#047857;font-weight:800;border-radius:10px;cursor:pointer}.solution{background:#ecfdf5;padding:10px 14px;border-radius:8px}.tile li{margin:8px 0}.trigdiagram{display:block} @media(max-width:760px){.lesson{width:calc(100% - 24px);font-size:17px}.tile{padding:20px}.worked{padding:16px}h2{font-size:24px}}`}</style></main>
}
