import Link from "next/link";
import s from "./UpperSecondaryHomepage.module.css";

type Chapter = {
  number: number;
  title: string;
  href?: string;
};

type ChapterGroup = {
  title: string;
  chapters: readonly Chapter[];
};

type FormulaPractice =
  | { available: false }
  | { available: true; description: string; href: string };

type Props = {
  level: "S5" | "S6";
  formulaPractice: FormulaPractice;
  groups: readonly ChapterGroup[];
};

export default function UpperSecondaryHomepage({ level, formulaPractice, groups }: Props) {
  return (
    <main className={s.page}>
      <Link className={s.back} href="/subjects/mathematics">← Back to mathematics courses</Link>
      <h1>{level} Mathematics</h1>
      <p className={s.subtitle}>Hong Kong Secondary {level.slice(1)} Mathematics · Compulsory Part</p>

      <section className={s.flashcardsHold} aria-label={level + " Formula Flashcards"}>
        <div className={s.holdIcon} aria-hidden="true">▣</div>
        <div className={s.holdCopy}>
          <p className={s.holdEyebrow}>FORMULA PRACTICE</p>
          <h2>{level} Formula Flashcards</h2>
          <p>{formulaPractice.available ? formulaPractice.description : "Formula flashcards will be available after approval."}</p>
        </div>
        {formulaPractice.available ? (
          <Link className={s.holdStatus} href={formulaPractice.href}>Choose chapters →</Link>
        ) : (
          <span className={s.holdPending}>Coming soon</span>
        )}
      </section>

      {groups.map(group => (
        <section className={s.group} key={group.title}>
          <h2>{group.title}</h2>
          <div className={s.chapters}>
            {group.chapters.map(chapter => {
              const info = (
                <>
                  <span className={s.number}>{chapter.number}</span>
                  <span className={s.details}>
                    <span className={s.label}>CHAPTER {chapter.number}</span>
                    <strong>{chapter.title}</strong>
                  </span>
                </>
              );
              return chapter.href ? (
                <Link key={chapter.number} className={s.chapter} href={chapter.href}>
                  {info}<span className={s.start}>Start →</span>
                </Link>
              ) : (
                <div key={chapter.number} className={s.chapter + " " + s.pendingChapter}>
                  {info}<span className={s.comingSoon}>Coming soon</span>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {groups.length === 0 && <p className={s.note}>Chapters will be added as their lessons are developed.</p>}
    </main>
  );
}
