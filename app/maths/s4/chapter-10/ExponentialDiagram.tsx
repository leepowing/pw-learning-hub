"use client";
const xs=Array.from({length:101},(_,i)=>-3+i*.06);
const point=(x:number,y:number)=>`${(86+(x+3)*72).toFixed(2)},${(244-y*25).toFixed(2)}`;
const line=(base:number)=>xs.map(x=>point(x,Math.pow(base,x))).join(" ");
export default function ExponentialDiagram({kind}:{kind:string}){
 if(!["growth","decay","both"].includes(kind))return null;
 const kinds=kind==="both"?[2,0.5]:kind==="growth"?[2]:[0.5];
 return <svg viewBox="0 0 620 295" style={{width:"100%",maxWidth:750,display:"block",margin:"16px auto"}} role="img" aria-label={kind==="growth"?"Accurately scaled increasing graph y equals two to the power x":kind==="decay"?"Accurately scaled decreasing graph y equals one half to the power x":"Increasing and decreasing exponential graphs reflected across the y-axis"}>
 <defs><clipPath id="s4chapter10expclip"><rect x="44" y="21" width="530" height="237"/></clipPath></defs><rect x="36" y="14" width="548" height="252" fill="#f8fafc" rx="12" stroke="#cbd5e1"/>
 {[0,1,2,3,4,5,6,7,8].map(y=><g key={'y'+y}><line x1="48" y1={244-y*25} x2="570" y2={244-y*25} stroke="#e2e8f0"/><text x="40" y={248-y*25} textAnchor="end" fontSize="12" fill="#475569">{y}</text></g>)}
 {[-3,-2,-1,0,1,2,3].map(x=><g key={'x'+x}><line x1={86+(x+3)*72} y1="22" x2={86+(x+3)*72} y2="253" stroke="#e2e8f0"/><text x={86+(x+3)*72} y="262" fontSize="12" textAnchor="middle" fill="#475569">{x}</text></g>)}
 <line x1="48" y1="244" x2="570" y2="244" stroke="#334155" strokeWidth="2"/><line x1="302" y1="22" x2="302" y2="255" stroke="#334155" strokeWidth="2"/>
 <g clipPath="url(#s4chapter10expclip)">{kinds.map(b=><polyline key={b} points={line(b)} fill="none" stroke={b===2?"#047857":"#2563eb"} strokeWidth="3" strokeLinejoin="round"/>)}</g>
 <circle cx="302" cy="219" r="4" fill="#d97706"/><text x="312" y="213" fontSize="13" fill="#7c2d12">(0, 1)</text>
 <text x="566" y="238" fontSize="14" fill="#334155">x</text><text x="310" y="35" fontSize="14" fill="#334155">y</text>
 {kinds.includes(2)&&<text x="386" y="37" fontSize="16" fill="#047857">y = 2ˣ</text>}{kinds.includes(.5)&&<text x="90" y="37" fontSize="16" fill="#2563eb">y = (½)ˣ</text>}
 </svg>
}
