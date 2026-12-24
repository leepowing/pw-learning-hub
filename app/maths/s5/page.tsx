import Link from "next/link";
import s from "./chapter-13/chapter.module.css";
export default function S5MathematicsPage(){
 return <main className={s.page}><Link className={s.back} href="/subjects/mathematics">← Back to Mathematics</Link><p className={s.eyebrow}>HONG KONG MATHEMATICS</p><h1>Mathematics - S5</h1><p className={s.intro}>Choose a chapter to study.</p>
 <article className={s.card}><div className={s.cardHead}><span className={s.badge}>13</span><span className={s.available}>Available</span></div><h2>Compound Linear Inequalities in One Unknown</h2><p>Sections 13.1–13.3 · Lessons, Checkpoint and Lesson Flashcards.</p><Link className={s.button} href="/maths/s5/chapter-13">Start →</Link></article>
 <article className={s.card+" "+s.blue}><h2>S5 Formula Flashcards</h2><p>Coming soon · No S5 formula cards have been approved yet.</p></article>
 </main>
}
