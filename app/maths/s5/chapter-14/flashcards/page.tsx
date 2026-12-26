"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {recordMathsFlashcardAnswer,syncMathsFlashcardProgress} from "@/lib/studentStorage";
import {s5Chapter14LessonCards as cards,type LessonCard} from "./lessonCards";
import MathText from "../Math";
import Graph from "../Graph";
import s from "../chapter.module.css";
const sections=["14.1","14.2"];
export default function Flashcards(){
 const [selected,setSelected]=useState(sections),[size,setSize]=useState("all"),[queue,setQueue]=useState<LessonCard[]|null>(null),[original,setOriginal]=useState<LessonCard[]>([]),[flipped,setFlipped]=useState(false),[remembered,setRemembered]=useState(0),[practice,setPractice]=useState(0),[ready,setReady]=useState(false),[saving,setSaving]=useState(false),[notice,setNotice]=useState("");
 const lock=useRef(false),startX=useRef<number|null>(null),dragged=useRef(false);
 useEffect(()=>{let active=true;syncMathsFlashcardProgress().catch(()=>{if(active)setNotice("Progress sync unavailable; check your connection.");}).finally(()=>{if(active)setReady(true);});return()=>{active=false};},[]);
 const available=cards.filter(c=>selected.includes(c.section));
 function start(){const deck=[...available];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}const chosen=deck.slice(0,size==="all"?deck.length:Number(size));setOriginal(chosen);reset(chosen);}
 function reset(deck:LessonCard[]){setQueue([...deck]);setFlipped(false);setRemembered(0);setPractice(0);}
 const current=queue?.[0];
 async function grade(result:"correct"|"practice"){if(!current||!flipped||lock.current)return;lock.current=true;setSaving(true);setNotice("");try{const ok=await recordMathsFlashcardAnswer(current.id,result);setNotice(ok?"Progress saved.":"Progress not yet synced. The existing progress system will retry.");}catch{setNotice("Progress could not be synced. Check your connection.");}finally{setQueue(q=>q?result==="correct"?q.slice(1):[...q.slice(1),q[0]]:q);if(result==="correct")setRemembered(n=>n+1);else setPractice(n=>n+1);setFlipped(false);setSaving(false);lock.current=false;}}
 return <main className={s.page}><Link className={s.back} href="/maths/s5/chapter-14">← Back to Chapter 14</Link><p className={s.eyebrow}>S5 · CHAPTER 14 · LESSON FLASHCARDS</p><h1>Solving Equations and Inequalities by Graphical Method</h1><p className={s.intro}>Revise the lesson methods and graphical solutions. These cards are separate from Formula Flashcards and Formula Smart Review.</p>
 {notice&&<p role="status" className={s.muted}>{notice}</p>}
 {!ready?<p>Syncing progress…</p>:queue===null?<section className={s.card}><h2>Choose sections to practise</h2><div className={s.choice}>{sections.map(v=><label key={v}><input type="checkbox" checked={selected.includes(v)} onChange={()=>setSelected(a=>a.includes(v)?a.filter(x=>x!==v):[...a,v])}/> Section {v} · {cards.filter(c=>c.section===v).length} cards</label>)}</div><h2>Session size</h2><div className={s.choice}>{["10","20","30","all"].map(v=><label key={v}><input type="radio" name="size" checked={size===v} onChange={()=>setSize(v)}/>{v==="all"?"All selected":v}</label>)}</div><p>{available.length} lesson cards available. Sessions are shuffled.</p><button className={s.button+" "+s.indigo} disabled={!available.length} onClick={start}>Start Lesson Flashcards →</button></section>:<>
 <div className={s.actions}><button className={s.button} disabled={saving} onClick={()=>setQueue(null)}>← Change sections</button><strong>{queue.length} remaining · {remembered} remembered · {practice} practice attempts</strong></div>
 {current?<><article className={s.card} style={{marginTop:16,touchAction:"pan-y",cursor:"pointer",textAlign:"center"}} role="button" tabIndex={0} aria-label={flipped?"Show question":"Reveal answer"} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!saving)setFlipped(v=>!v);}}} onPointerDown={e=>{startX.current=e.clientX;dragged.current=false;}} onPointerUp={e=>{if(startX.current!==null){const dx=e.clientX-startX.current;startX.current=null;if(flipped&&Math.abs(dx)>90){dragged.current=true;void grade(dx<0?"correct":"practice");}}}} onPointerCancel={()=>{startX.current=null;}} onClick={()=>{if(!dragged.current&&!saving)setFlipped(v=>!v);dragged.current=false;}}>
 <p className={s.tag}>{current.section} · {current.kind}</p>{!flipped?<><h2>{current.prompt}</h2>{current.tex&&<MathText tex={current.tex} display/>}{current.graph&&<Graph g={current.graph}/>}<p className={s.muted}>Tap to reveal answer</p></>:<><h2>Answer</h2><MathText tex={current.answer} display/><p>{current.explanation}</p>{current.graph&&<Graph g={current.graph} reveal/>}<p className={s.muted}>Tap to show question · Swipe left if remembered, right to practise.</p></>}</article>
 <div className={s.actions}><button className={s.button} disabled={!flipped||saving} onClick={()=>void grade("correct")}>I remembered</button><button className={s.button+" "+s.purple} disabled={!flipped||saving} onClick={()=>void grade("practice")}>I need more practice</button></div></>:<section className={s.card+" "+s.blue}><h2>Session complete</h2><p>{remembered} cards remembered · Accuracy {Math.round(100*remembered/Math.max(1,remembered+practice))}%</p><button className={s.button} onClick={()=>reset(original)}>Practise again</button></section>}</>}
 </main>
}
