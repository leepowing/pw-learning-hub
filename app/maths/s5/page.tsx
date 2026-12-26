import UpperSecondaryHomepage from "../_components/UpperSecondaryHomepage";

export default function S5MathematicsPage() {
  return (
    <UpperSecondaryHomepage
      level="S5"
      formulaPractice={{ available: true, description: "Choose Chapter 13 to practise 1 approved formula card.", href: "/maths/s5/flashcards" }}
      groups={[
        {
          title: "Maths beyond 5A",
          chapters: [
            {
              number: 13,
              title: "Compound Linear Inequalities in One Unknown",
              href: "/maths/s5/chapter-13",
            },
          ],
        },
      ]}
    />
  );
}
