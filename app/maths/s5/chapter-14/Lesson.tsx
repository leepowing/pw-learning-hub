import Link from "next/link";
import MathText from "./Math";
import NumberLine from "./NumberLine";
import Graph from "./Graph";
import {lessons} from "./lessonData";
import s from "./chapter.module.css";
function BoxNet(){return <svg role="img" aria-label="Square card with four equal corner squares removed, and a square base between four flaps." viewBox="0 0 230 210" style={{display:"block",width:"100%",maxWidth:330,margin:"12px auto"}}><rect x="35" y="22" width="160" height="160" fill="#fff" stroke="#111"/>{[[35,22],[155,22],[35,142],[155,142]].map(([x,y],i)=><rect key={i} x={x} y={y} width="40" height="40" fill="#e2e8f0" stroke="#111" strokeDasharray="4 3"/>)}<rect x="75" y="62" width="80" height="80" fill="#fef3c7" stroke="#111"/><path d="M75 22V62 M155 22V62 M35 62H75 M155 62H195 M35 142H75 M155 142H195 M75 142V182 M155 142V182" stroke="#111" strokeDasharray="4 3"/><g fontSize="13" textAnchor="middle" fill="#111"><text x="55" y="47">x</text><text x="175" y="47">x</text><text x="115" y="106">4 − 2x</text><text x="115" y="199">4 cm</text></g></svg>}
const stepMath:Record<string,Record<number,string>>={
 "Fractional roots":{0:"2x^2-3x-2>0",1:"(2x+1)(x-2)>0,\\quad x=-\\frac12,2"},
 "Exact surd roots":{0:"x^2-2x-1<0",1:"x=\\frac{2\\pm\\sqrt8}{2}=1\\pm\\sqrt2"},
 "Always positive":{0:"\\Delta=(-4)^2-4(1)(5)=-4<0",1:"x^2-4x+5=(x-2)^2+1"},
 "One included point":{0:"(x+1)^2\\le0"},
 "Open-box volume":{0:"0<x<2,\\quad V=x(4-2x)^2"}
};
export default function Lesson({index}:{index:number}){
 const l=lessons[index];
 return <main className={s.page}><Link href="/maths/s5/chapter-14" className={s.back}>← Back to Chapter 14</Link><p className={s.eyebrow}>SECTION {l.number}</p><h1>{l.title}</h1><p className={s.intro}>{l.intro}</p>
 {l.topics.map((t,ti)=><section key={t.title}><article className={s.card}><div className={s.cardHead}><span className={s.badge}>{ti+1}</span></div><h2>{t.title}</h2><p>{t.text}</p>{t.tex&&<MathText tex={t.tex} display/>}<Graph g={t.g}/></article>
 {t.examples.map((e,ei)=><article key={e.title} className={s.card}><p className={s.tag}>WORKED EXAMPLE {l.number}.{l.topics.slice(0,ti).reduce((n,t)=>n+t.examples.length,0)+ei+1}</p><h2>{e.title}</h2><p>{e.question}</p><MathText tex={e.tex} display/>{e.title==="Open-box volume"&&<BoxNet/>}{e.steps.map((step,i)=><div className={s.step} key={i}><p>{step}</p>{stepMath[e.title]?.[i]&&<MathText tex={stepMath[e.title][i]} display/>}</div>)}<Graph g={e.g} reveal/>{e.range&&<NumberLine rows={[{title:"Solution",ranges:e.range}]} ticks={e.ticks} alt={"Graphical solution for "+e.title}/>}<div className={s.answer}><strong>Answer</strong><MathText tex={e.answer} display/></div></article>)}</section>)}
 <section className={s.card+" "+s.yellow}><h2>Common mistakes</h2><ul>{l.mistakes.map(x=><li key={x}>{x}</li>)}</ul></section>
 <section className={s.card}><h2>Short practice</h2>{l.practice.map((q,i)=><div className={s.question} key={i}><p>{i+1}. {q.prompt}</p><MathText tex={q.tex} display/>{q.g&&<Graph g={q.g}/>}<details><summary>Show solution</summary><p>{q.work}</p>{q.g&&<Graph g={q.g} reveal/>}<MathText tex={q.answer} display/></details></div>)}</section>
 <section className={s.card+" "+s.blue}><h2>Section summary</h2><ul>{l.summary.map(x=><li key={x}>{x}</li>)}</ul></section><nav className={s.nav}><Link href={index===0?"/maths/s5/chapter-14":"/maths/s5/chapter-14/quadratic-inequalities"}>← {index===0?"Chapter homepage":"Section 14.1"}</Link><Link href={index===0?"/maths/s5/chapter-14/graphical-method":"/maths/s5/chapter-14/checkpoint"}>{index===0?"Section 14.2":"Checkpoint"} →</Link></nav></main>
}
