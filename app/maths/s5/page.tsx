import UpperSecondaryHomepage from "../_components/UpperSecondaryHomepage";

export default function S5MathematicsPage() {
  return (
    <UpperSecondaryHomepage
      level="S5"
      formulaPractice={{ available: true, description: "Choose Chapters 13 and 14 to practise 7 approved formula cards.", href: "/maths/s5/flashcards" }}
      groups={[
        {
          title: "Maths beyond 5A",
          chapters: [
            {
              number: 13,
              title: "Compound Linear Inequalities in One Unknown",
              href: "/maths/s5/chapter-13",
            },
            {
              number: 14,
              title: "Solving Equations and Inequalities by Graphical Method",
              href: "/maths/s5/chapter-14",
            },
            {
              number: 15,
              title: "Variations",
              href: "/maths/s5/chapter-15",
            },
          ],
        },
      ]}
    />
  );
}
