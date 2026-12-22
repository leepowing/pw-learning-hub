// Only mounted on the ANSWER face of the two approved S4 Chapter 10 graph cards.
// Uses an original coordinate SVG, with curves calculated from the exponential function.
import type { ReactNode } from "react";

function curve(base: number): string {
  const segments: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = -3 + (6 * i) / 120;
    const y = Math.pow(base, x);
    // Plot with a clipped viewBox so extreme values never overflow.
    segments.push(`${i === 0 ? "M" : "L"}${(240 + 64 * x).toFixed(2)} ${(192 - 20 * y).toFixed(2)}`);
  }
  return segments.join(" ");
}

export default function S4Chapter10AnswerGraph({ id }: { id: string }): ReactNode {
  if (id !== "s4-c10-formula-11" && id !== "s4-c10-formula-12") return null;
  const reflect = id === "s4-c10-formula-12";
  const green = reflect ? "#047857" : "#047857";
  const blue = "#2563eb";
  return (
    <div style={{ width: "min(100%, 590px)", margin: "14px auto 0", textAlign: "center" }}>
      <svg viewBox="0 0 480 232" role="img"
        aria-label={reflect ? "Graph of y = 2 to the x and its reflection y = 2 to the minus x about the y-axis." : "Increasing exponential curve y = 2 to the x and decreasing exponential curve y = one half to the x."}
        style={{ width: "100%", height: "auto", maxHeight: 310 }}>
        <defs><clipPath id="s4-c10-answer-clip"><rect x="40" y="18" width="402" height="177"/></clipPath></defs>
        <rect x="34" y="12" width="418" height="198" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        {[-2,-1,0,1,2].map(n => <g key={`x-${n}`}>
          <line x1={240 + 64*n} x2={240 + 64*n} y1="20" y2="192" stroke="#e2e8f0"/>
          <text x={240+64*n} y="209" fontSize="12" fill="#475569" textAnchor="middle">{n}</text>
        </g>)}
        {[2,4,6,8].map(n=><g key={`y-${n}`}>
          <line x1="40" x2="442" y1={192-20*n} y2={192-20*n} stroke="#e2e8f0" />
          <text x="228" y={196-20*n} fontSize="11" textAnchor="end" fill="#475569">{n}</text>
        </g>)}
        <line x1="40" y1="192" x2="442" y2="192" stroke="#334155" strokeWidth="1.5"/>
        <line x1="240" y1="20" x2="240" y2="195" stroke="#334155" strokeWidth="1.7"/>
        <text x="447" y="190" fontSize="13" fill="#334155">x</text>
        <text x="248" y="23" fontSize="13" fill="#334155">y</text>
        <g clipPath="url(#s4-c10-answer-clip)">
          <path d={curve(2)} stroke={green} fill="none" strokeWidth="3.2" strokeLinecap="round"/>
          <path d={curve(0.5)} stroke={blue} fill="none" strokeWidth="3.2" strokeLinecap="round"/>
        </g>
        <circle cx="240" cy="172" r="4" fill="#d97706" stroke="white" strokeWidth="1.5" />
        <text x="250" y="166" fontSize="12" fill="#92400e">(0, 1)</text>
        {reflect && <>
          <circle cx="304" cy="152" r="3.5" fill={green}/>
          <circle cx="176" cy="152" r="3.5" fill={blue}/>
          <line x1="176" y1="152" x2="304" y2="152" stroke="#94a3b8" strokeDasharray="4 4"/>
        </>}
        <text x="340" y="31" fontSize="16" fontWeight="700" fill={green}>y = 2ˣ</text>
        <text x="43" y="31" fontSize="15" fontWeight="700" fill={blue}>y = 2⁻ˣ</text>
      </svg>
      <p style={{ fontSize: 14, color: "#475569", margin: "4px 4px 0" }}>
        {reflect ? "Reflection in the y-axis: (x, y) ↔ (−x, y)." : "Green: growth (a > 1). Blue: decay (0 < a < 1)."}
      </p>
    </div>
  );
}
