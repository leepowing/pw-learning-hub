import Link from "next/link";
import {lessons} from "./lessonData";
import {s5Chapter14LessonCards} from "./flashcards/lessonCards";
import s from "./chapter.module.css";
export default function Chapter14Page(){
 return <main className={s.page}>
  <Link className={s.back} href="/maths/s5">← Back to S5 Mathematics</Link>
  <p className={s.eyebrow}>S5 MATHEMATICS</p>
  <h1>Chapter 14 · Solving Equations and Inequalities by Graphical Method</h1>
  <p className={s.intro}>Read quadratic graphs and intersections to solve equations and inequalities.</p>
  <div className={s.grid}>{lessons.map(l=><article className={s.card} key={l.slug}><div className={s.cardHead}><span className={s.badge}>{l.number}</span><span className={s.available}>Available</span></div><h2>{l.title}</h2><p className={s.muted}>{l.intro}</p><Link className={s.button} href={"/maths/s5/chapter-14/"+l.slug}>Start →</Link></article>)}</div>
  <article className={s.card}><h2>Chapter 14 Lesson Flashcards</h2><p>{s5Chapter14LessonCards.length} lesson cards · Choose sections and recall worked examples, rules and common mistakes.</p><Link className={s.button+" "+s.indigo} href="/maths/s5/chapter-14/flashcards">Start Flashcards →</Link></article>
  <article className={s.card+" "+s.yellow}><h2>Checkpoint Activity</h2><p>Complete Sections 14.1–14.2 before testing your understanding.</p><Link className={s.button+" "+s.purple} href="/maths/s5/chapter-14/checkpoint">Start →</Link></article>
 </main>
}
