import UpperSecondaryHomepage from "../_components/UpperSecondaryHomepage";

export default function S5MathematicsPage() {
  return (
    <UpperSecondaryHomepage
      level="S5"
      formulaPractice={{ available: false }}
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
