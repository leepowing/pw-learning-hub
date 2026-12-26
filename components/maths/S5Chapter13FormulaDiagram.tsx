const id13 = "S5-CH13-FORMULA-13.3-TRIANGLE-INEQUALITIES";

export function isS5Chapter13FormulaCard(id: string): boolean {
  return id === id13;
}

export default function S5Chapter13FormulaDiagram({ id }: { id: string }) {
  if (!isS5Chapter13FormulaCard(id)) return null;
  return (
    <svg
      viewBox="0 0 320 214"
      role="img"
      aria-label="Triangle ABC with side a opposite A, side b opposite B, and side c opposite C."
      style={{ display: "block", width: "100%", maxWidth: 295, height: "auto", maxHeight: 210, margin: "8px auto", background: "#fff", borderRadius: 12 }}
    >
      <path d="M 50 178 L 214 178 L 181 26 Z" fill="none" stroke="#151515" strokeWidth="2.2" strokeLinejoin="round" />
      <g fontFamily="Georgia, serif" fontSize="18" fill="#111" fontStyle="italic">
        <text x="180" y="17" textAnchor="middle">A</text>
        <text x="38" y="196" textAnchor="end">B</text>
        <text x="226" y="196">C</text>
        <text x="132" y="200" textAnchor="middle">a</text>
        <text x="211" y="101">b</text>
        <text x="103" y="94" textAnchor="end">c</text>
      </g>
    </svg>
  );
}
