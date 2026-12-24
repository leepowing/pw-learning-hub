import Link from "next/link";
import {lessons} from "./lessonData";
import {s5Chapter13LessonCards} from "./flashcards/lessonCards";
import s from "./chapter.module.css";
export default function Chapter13Page(){
 return <main className={s.page}>
  <Link className={s.back} href="/maths/s5">← Back to S5 Mathematics</Link>
  <p className={s.eyebrow}>S5 MATHEMATICS</p>
  <h1>Chapter 13 · Compound Linear Inequalities in One Unknown</h1>
  <p className={s.intro}>Solve compound inequalities using number lines and apply them to geometry and real-life problems.</p>
  <div className={s.grid}>{lessons.map(l=><article className={s.card} key={l.slug}><div className={s.cardHead}><span className={s.badge}>{l.number}</span><span className={s.available}>Available</span></div><h2>{l.title}</h2><p className={s.muted}>{l.intro}</p><Link className={s.button} href={"/maths/s5/chapter-13/"+l.slug}>Start →</Link></article>)}</div>
  <article className={s.card}><h2>Chapter 13 Lesson Flashcards</h2><p>{s5Chapter13LessonCards.length} lesson cards · Choose sections and recall worked examples, rules and common mistakes.</p><Link className={s.button+" "+s.indigo} href="/maths/s5/chapter-13/flashcards">Start Flashcards →</Link></article>
  <article className={s.card+" "+s.yellow}><h2>Checkpoint Activity</h2><p>Complete Sections 13.1–13.3 before testing your understanding.</p><Link className={s.button+" "+s.purple} href="/maths/s5/chapter-13/checkpoint">Start →</Link></article>
 </main>
}
