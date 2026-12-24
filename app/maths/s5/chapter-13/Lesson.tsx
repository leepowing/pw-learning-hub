import Link from "next/link";
import MathText from "./Math";
import NumberLine from "./NumberLine";
import { lessons } from "./lessonData";
import s from "./chapter.module.css";

export function Triangle({generic=false}:{generic?:boolean}){
  // Exact representative 6-8-7 triangle. x is a variable; representative x=7 only determines the schematic.
  const B={x:40,y:170}, C={x:264,y:170}, scale=28;
  const bx=(7*7+8*8-6*6)/(2*8), height=Math.sqrt(7*7-bx*bx);
  const A={x:B.x+bx*scale,y:B.y-height*scale};
  return <svg role="img" aria-label={generic?"Triangle ABC: sides BC a, AC b, AB c.":"Triangle ABC, sides AB x centimetres, AC 6 centimetres and BC 8 centimetres; schematic."} viewBox="0 0 310 205" className={s.figure}>
    <path d={`M${A.x} ${A.y} L${B.x} ${B.y} L${C.x} ${C.y} Z`} stroke="#111" fill="none" strokeWidth="2"/>
    <g fill="#111" fontSize="16" textAnchor="middle"><text x={A.x} y={A.y-10}>A</text><text x={B.x-11} y={B.y+17}>B</text><text x={C.x+11} y={C.y+17}>C</text><text x={(A.x+B.x)/2-20} y={(A.y+B.y)/2-4}>{generic?"c":"x cm"}</text><text x={(A.x+C.x)/2+24} y={(A.y+C.y)/2}>{generic?"b":"6 cm"}</text><text x={(B.x+C.x)/2} y={B.y+23}>{generic?"a":"8 cm"}</text></g>
  </svg>;
}
export default function Lesson({index}:{index:number}){
 const lesson=lessons[index];
 return <main className={s.page}>
  <Link href="/maths/s5/chapter-13" className={s.back}>← Back to Chapter 13</Link>
  <p className={s.eyebrow}>SECTION {lesson.number}</p><h1>{lesson.title}</h1><p className={s.intro}>{lesson.intro}</p>
  {lesson.topics.map((topic,ti)=><section key={topic.title}><article className={s.card}>
    <div className={s.cardHead}><span className={s.badge}>{ti+1}</span></div><h2>{topic.title}</h2><p>{topic.text}</p>
    {topic.tex&&<MathText tex={topic.tex} display/>}
    {topic.rows&&<NumberLine rows={topic.rows} alt={topic.title+" diagram"}/>}
    {topic.triangle&&<Triangle generic/>}
  </article>{topic.examples.map((ex,ei)=><article className={s.card} key={ex.title}>
    <p className={s.tag}>WORKED EXAMPLE {lesson.number}.{lesson.topics.slice(0,ti).reduce((n,t)=>n+t.examples.length,0)+ei+1}</p><h2>{ex.title}</h2><p>{ex.question}</p>{ex.tex&&<MathText tex={ex.tex} display/>}{ex.triangle&&<Triangle/>}
    {ex.steps.map((step,i)=><div className={s.step} key={i}>{step.tex&&<MathText tex={step.tex} display/>}{step.text.split("\n").map((line,j)=><p key={j}>{line}</p>)}</div>)}
    {ex.rows&&<NumberLine rows={ex.rows} ticks={ex.ticks} variable={ex.variable} alt={"Solution diagram for "+ex.title}/>}
    <div className={s.answer}><strong>Answer</strong><MathText tex={ex.answer} display/></div>
  </article>)}</section>)}
  <section className={s.card+" "+s.yellow}><h2>Common mistakes</h2><ul>{lesson.mistakes.map(x=><li key={x}>{x}</li>)}</ul></section>
  <section className={s.card}><h2>Short practice</h2>{lesson.practice.map((q,i)=><div key={i} className={s.question}><p>{i+1}. {q.prompt}</p>{q.tex&&<MathText tex={q.tex} display/>}<details><summary>Show solution</summary><p>{q.work}</p><MathText tex={q.answer} display/></details></div>)}</section>
  <section className={s.card+" "+s.blue}><h2>Section summary</h2><ul>{lesson.summary.map(t=><li key={t}>{t}</li>)}</ul></section>
  <nav className={s.nav}>{index>0?<Link href={"/maths/s5/chapter-13/"+lessons[index-1].slug}>← Section {lessons[index-1].number}</Link>:<Link href="/maths/s5/chapter-13">← Chapter homepage</Link>}{index<2?<Link href={"/maths/s5/chapter-13/"+lessons[index+1].slug}>Section {lessons[index+1].number} →</Link>:<Link href="/maths/s5/chapter-13/checkpoint">Checkpoint →</Link>}</nav>
 </main>
}
