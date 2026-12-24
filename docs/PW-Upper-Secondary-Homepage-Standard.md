# Upper Secondary Mathematics Homepage Standard
Approved 2026-12-25 — supplement to PW Maths S4–S6 development instructions v6.2.

S4 is the visual reference for S5 and future S6 grade homepages. Keep S4 itself unchanged.
Use `app/maths/_components/UpperSecondaryHomepage.tsx` and its CSS module
for S5 and S6; the original S4 CSS values are the reference for page width,
typography, spacing, purple Formula Practice card and horizontal white chapter cards.

- Grade title: S5 Mathematics / S6 Mathematics.
- Subtitle: Hong Kong Secondary 5/6 Mathematics · Compulsory Part.
- Back to mathematics courses leads to /subjects/mathematics.
- Purple grade-specific Formula Practice at top. Show a static Coming soon
  status until approved formula cards and a working grade-only route exist.
  Then pass available: true, the accurate approved card count/description,
  and the actual grade-only formula route. Never use lesson flashcards as formula cards.
- Group chapters by actual textbook volume (e.g. Maths beyond 5A).
  Show chapter number, CHAPTER N, English title and Start on the right.
  Only set href to a completed chapter route. Without href, show Coming soon.
- The complete chapter card is one link; the Start label is not a separate link.
- Preserve the scoped responsive styling, including the 620px mobile breakpoint.
- When S6 is developed, use the same component and add real chapter groups.
  Do not create or enable an empty S6 route before it is ready.
- Check existing auth requirements, routes, formula registry, counts and desktop/iPad
  layout separately before release. This component does not change auth or registry.
