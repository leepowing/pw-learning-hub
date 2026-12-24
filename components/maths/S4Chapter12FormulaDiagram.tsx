// Original textbook-style diagrams for the six approved S4 Chapter 12 cards.
const ids = new Set([
  "s4-c12-formula-01", "s4-c12-formula-02", "s4-c12-formula-03",
  "s4-c12-formula-04", "s4-c12-formula-05", "s4-c12-formula-06",
]);
const markedIds = new Set(["s4-c12-formula-01", "s4-c12-formula-03", "s4-c12-formula-04"]);

export function isS4Chapter12FormulaCard(id: string): boolean {
  return ids.has(id);
}

type Point = { x: number; y: number };
const A = { x: 190, y: 35 };
const B = { x: 75, y: 210 };
const C = { x: 350, y: 210 };

function along(origin: Point, toward: Point, radius: number): Point {
  const dx = toward.x - origin.x, dy = toward.y - origin.y;
  const length = Math.hypot(dx, dy);
  return { x: origin.x + radius * dx / length, y: origin.y + radius * dy / length };
}

// Both endpoints are at radius 40 from C, on CB and CA respectively.
// Screen coordinates: a positive cross product selects SVG clockwise sweep.
const radius = 40;
const from = along(C, B, radius);
const to = along(C, A, radius);
const sweep = (from.x - C.x) * (to.y - C.y) - (from.y - C.y) * (to.x - C.x) > 0 ? 1 : 0;
const anglePath = `M ${from.x} ${from.y} A ${radius} ${radius} 0 0 ${sweep} ${to.x} ${to.y}`;

const O = { x: 150, y: 195 };
const r = 140;
const theta = Math.PI / 3;
const sectorA = { x: O.x + r, y: O.y };
const sectorB = { x: O.x + r * Math.cos(theta), y: O.y - r * Math.sin(theta) };
const arcRadius = 33;
const sectorFrom = along(O, sectorA, arcRadius);
const sectorTo = along(O, sectorB, arcRadius);
const sectorPath = `M ${O.x} ${O.y} L ${sectorA.x} ${sectorA.y} A ${r} ${r} 0 0 0 ${sectorB.x} ${sectorB.y} Z`;
const sectorAnglePath = `M ${sectorFrom.x} ${sectorFrom.y} A ${arcRadius} ${arcRadius} 0 0 0 ${sectorTo.x} ${sectorTo.y}`;

export default function S4Chapter12FormulaDiagram({ id }: { id: string }) {
  if (!isS4Chapter12FormulaCard(id)) return null;
  const sector = id === "s4-c12-formula-06";
  const markC = markedIds.has(id);
  const label = sector ? "Sector OAB with equal radii r and central angle theta." :
    "Triangle ABC with sides a opposite A, b opposite B, and c opposite C." +
      (markC ? " Angle C is marked." : "");
  return (
    <svg role="img" aria-label={label} viewBox="0 0 420 255"
      style={{ display: "block", width: "100%", maxWidth: 340, height: "auto", margin: "8px auto", flexShrink: 0, color: "#111" }}
      xmlns="http://www.w3.org/2000/svg">
      <title>{label}</title>
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {sector ? <>
          <path d={sectorPath} />
          <path d={sectorAnglePath} strokeWidth="1.8" />
        </> : <>
          <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`} />
          {markC && <path d={anglePath} strokeWidth="1.8" />}
        </>}
      </g>
      <g fontFamily="Arial, Helvetica, sans-serif" fontSize="20" fill="currentColor" textAnchor="middle">
        {sector ? <>
          <text x="139" y="216">O</text>
          <text x="307" y="205">A</text>
          <text x={sectorB.x} y={sectorB.y - 11}>B</text>
          <g fontStyle="italic">
            <text x="221" y="219">r</text>
            <text x="171" y="130">r</text>
            <text x="200" y="170">θ</text>
          </g>
        </> : <>
          <text x="190" y="23">A</text>
          <text x="59" y="229">B</text>
          <text x="367" y="229">C</text>
          <g fontStyle="italic">
            <text x="212.5" y="238">a</text>
            <text x="285" y="116">b</text>
            <text x="120" y="116">c</text>
          </g>
        </>}
      </g>
    </svg>
  );
}
