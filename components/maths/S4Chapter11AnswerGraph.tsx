// Original, mathematically scaled SVGs displayed only on the BACK of Chapter 11 cards 13–14.
// x and y share the same pixel scale (50 px / unit); the line y=x passes through (0,0).
import { useId } from "react";

const X0 = 191, Y0 = 216, S = 49;
const px = (x: number) => X0 + S * x;
const py = (y: number) => Y0 - S * y;

function curve(fn: (x: number) => number, from: number, to: number, samples = 240) {
  const parts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = from + ((to - from) * i) / samples;
    const y = fn(x);
    if (!Number.isFinite(y)) continue;
    parts.push(`${parts.length === 0 ? "M" : "L"}${px(x).toFixed(2)} ${py(y).toFixed(2)}`);
  }
  return parts.join(" ");
}

export default function S4Chapter11AnswerGraph({ id }: { id: string }) {
  const clipId = useId().replace(/:/g, "-");
  if (id !== "s4-c11-formula-13" && id !== "s4-c11-formula-14") return null;
  const reflection = id === "s4-c11-formula-14";
  return (
    <figure style={{ margin: "16px auto 0", maxWidth: 550, width: "100%", textAlign: "center" }}>
      <svg viewBox="0 0 460 347" role="img"
        aria-label={reflection
          ? "Exponential y equals two to the x and logarithm y equals log base two x, reflected across the line y equals x, with equal units on both axes."
          : "The graph y equals log base two x rises, while y equals log base one half x falls. Both cross the x axis at one."}
        style={{ display: "block", width: "100%", height: "auto", background: "#f8fafc", borderRadius: 12 }}>
        <defs><clipPath id={clipId}><rect x="35" y="22" width="396" height="280" /></clipPath></defs>
        <rect x="35" y="22" width="396" height="280" rx="9" fill="#f8fafc" stroke="#cbd5e1" />
        {[-3,-2,-1,0,1,2,3,4].map(n => <g key={`gridx-${n}`}>
          <line x1={px(n)} x2={px(n)} y1="22" y2="302" stroke="#e2e8f0" />
          <text x={px(n)} y="320" textAnchor="middle" fontSize="12" fill="#475569">{n}</text>
        </g>)}
        {[-1,0,1,2,3].map(n => <g key={`gridy-${n}`}>
          <line x1="35" x2="431" y1={py(n)} y2={py(n)} stroke="#e2e8f0" />
          {n !== 0 && <text x={px(0)-10} y={py(n)+5} textAnchor="end" fontSize="12" fill="#475569">{n}</text>}
        </g>)}
        <line x1="35" x2="431" y1={py(0)} y2={py(0)} stroke="#334155" strokeWidth="1.8" />
        <line x1={px(0)} x2={px(0)} y1="22" y2="302" stroke="#334155" strokeWidth="1.8" />
        <text x="435" y={py(0)-7} fontSize="15" fill="#334155">x</text>
        <text x={px(0)+8} y="17" fontSize="15" fill="#334155">y</text>
        <g clipPath={`url(#${clipId})`}>
          {reflection ? <>
            <path d={curve(x => x, -3.1, 4.8)} fill="none" stroke="#64748b" strokeDasharray="8 6" strokeWidth="2.2" />
            <path d={curve(x => Math.pow(2,x), -3.1, 2.4)} fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
            <path d={curve(x => Math.log2(x), 0.08, 4.85)} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          </> : <>
            <path d={curve(x => Math.log2(x), 0.08, 4.85)} fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
            <path d={curve(x => -Math.log2(x), 0.08, 4.85)} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
          </>}
        </g>
        {reflection ? <>
          <circle cx={px(0)} cy={py(1)} r="4" fill="#059669" stroke="white" strokeWidth="1.5" />
          <circle cx={px(1)} cy={py(0)} r="4" fill="#2563eb" stroke="white" strokeWidth="1.5" />
          <text x={px(0)-14} y={py(1)-10} textAnchor="end" fontSize="12" fill="#047857">(0, 1)</text>
          <text x={px(1)+9} y={py(0)+18} fontSize="12" fill="#1d4ed8">(1, 0)</text>
          <text x="273" y="139" fontSize="15" fill="#64748b">y = x</text>
          <text x="295" y="55" fontSize="16" fontWeight="700" fill="#047857">y = 2ˣ</text>
          <text x="302" y="151" fontSize="16" fontWeight="700" fill="#1d4ed8">y = log₂ x</text>
        </> : <>
          <circle cx={px(1)} cy={py(0)} r="4" fill="#d97706" stroke="white" strokeWidth="1.5" />
          <text x={px(1)+9} y={py(0)+19} fontSize="12" fill="#92400e">(1, 0)</text>
          <text x="298" y="57" fontSize="16" fontWeight="700" fill="#047857">y = log₂ x</text>
          <text x="287" y="259" fontSize="15" fontWeight="700" fill="#1d4ed8">y = log½ x</text>
        </>}
      </svg>
      <figcaption style={{ fontSize: 14, color: "#475569", lineHeight: 1.5, marginTop: 6 }}>
        {reflection
          ? "The same unit scale is used for both axes; reflecting (0, 1) across y = x gives (1, 0)."
          : "Both logarithmic curves pass through (1, 0); their domain is x > 0 and x = 0 is a vertical asymptote."}
      </figcaption>
    </figure>
  );
}
