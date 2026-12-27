import Link from "next/link";
import MathText from "./Math";
import Graph from "./Graph";
import {lessons} from "./lessonData";
import s from "./chapter.module.css";
const base="/maths/s5/chapter-15";
export default function Lesson({index}:{index:number}){
 const l=lessons[index];
 return <main className={s.page}><Link href={base} className={s.back}>← Back to Chapter 15</Link><p className={s.eyebrow}>SECTION {l.number}</p><h1>{l.title}</h1><p className={s.intro}>{l.intro}</p>
 {l.topics.map(t=><article key={t.title} className={s.card}><h2>{t.title}</h2><p>{t.text}</p>{t.tex&&<MathText tex={t.tex} display/>}{t.table&&<div style={{overflowX:"auto"}}><table className={s.values}><tbody>{t.table.map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th key={j} scope="row">{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody></table></div>}<Graph g={t.graph}/></article>)}
 {l.examples.map((e,i)=><article key={e.title} className={s.card}><p className={s.tag}>WORKED EXAMPLE {l.number}.{i+1}</p><h2>{e.title}</h2><p>{e.prompt}</p><MathText tex={e.tex} display/>{e.steps.map((step,j)=><div className={s.step} key={j}><p>{step.text}</p>{step.tex&&<MathText tex={step.tex} display/>}</div>)}<Graph g={e.graph}/><div className={s.answer}><strong>Answer</strong><MathText tex={e.answer} display/></div></article>)}
 <section className={s.card+" "+s.yellow}><h2>Common mistakes</h2><ul>{l.mistakes.map(x=><li key={x}>{x}</li>)}</ul></section>
 <section className={s.card}><h2>Short practice</h2>{l.practice.map((q,i)=><div className={s.question} key={i}><p>{i+1}. {q.prompt}</p><MathText tex={q.tex} display/><details><summary>Show solution</summary>{q.steps?q.steps.map((step,j)=><div className={s.step} key={j}><p>{step.text}</p>{step.tex&&<MathText tex={step.tex} display/>}</div>):<p>{q.work}</p>}<MathText tex={q.answer} display/></details></div>)}</section>
 <section className={s.card+" "+s.blue}><h2>Section summary</h2>{l.summary.map(x=><MathText key={x} tex={x} display/>)}</section>
 <nav className={s.nav}><Link href={index?base+"/"+lessons[index-1].slug:base}>← {index?"Section "+lessons[index-1].number:"Chapter homepage"}</Link><Link href={index<lessons.length-1?base+"/"+lessons[index+1].slug:base+"/checkpoint"}>{index<lessons.length-1?"Section "+lessons[index+1].number:"Checkpoint"} →</Link></nav></main>
}
