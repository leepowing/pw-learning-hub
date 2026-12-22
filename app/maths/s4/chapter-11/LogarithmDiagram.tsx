"use client";
const xs=Array.from({length:155},(_,i)=>0.25+i*0.05);
const pt=(x:number,y:number)=>`${(88+x*57).toFixed(2)},${(158-y*41).toFixed(2)}`;
const poly=(base:number)=>xs.map(x=>pt(x,Math.log(x)/Math.log(base))).join(" ");
export default function LogarithmDiagram({kind}:{kind:string}){
 if(kind!=="log"&&kind!=="inverse") return null;
 if(kind==="inverse"){
  const cx=278,cy=203,scale=39;
  const point=(x:number,y:number)=>`${(cx+x*scale).toFixed(2)},${(cy-y*scale).toFixed(2)}`;
  const ex=Array.from({length:131},(_,i)=>-2.4+i*.042).map(x=>point(x,Math.pow(2,x))).join(" ");
  const lg=Array.from({length:151},(_,i)=>.12+i*.034).map(x=>point(x,Math.log2(x))).join(" ");
  return <svg viewBox="0 0 620 310" style={{width:"100%",maxWidth:760,display:"block",margin:"20px auto"}} role="img" aria-label="Exponential y equals two to x and logarithm base two x, mirrored in line y equals x">
   <defs><clipPath id="ch11inverseclip"><rect x="72" y="20" width="503" height="258"/></clipPath></defs><rect x="60" y="15" width="530" height="280" fill="#f8fafc" stroke="#cbd5e1" rx="12"/>
   <line x1="73" y1={cy} x2="580" y2={cy} stroke="#334155" strokeWidth="2"/><line x1={cx} y1="22" x2={cx} y2="280" stroke="#334155" strokeWidth="2"/>
   <g clipPath="url(#ch11inverseclip)"><line x1={cx-165} y1={cy+165} x2={cx+210} y2={cy-210} stroke="#94a3b8" strokeDasharray="6 5" strokeWidth="2"/><polyline points={ex} fill="none" stroke="#059669" strokeWidth="3"/><polyline points={lg} fill="none" stroke="#2563eb" strokeWidth="3"/></g>
   <circle cx={cx} cy={cy-scale} r="3.5" fill="#059669"/><circle cx={cx+scale} cy={cy} r="3.5" fill="#2563eb"/>
   <text x="400" y="40" fontSize="16" fill="#059669">y = 2ˣ</text><text x="391" y="265" fontSize="15" fill="#2563eb">y = log₂ x</text><text x="456" y="87" fontSize="13" fill="#64748b">y = x</text>
   <text x="571" y={cy-8} fontSize="13" fill="#334155">x</text><text x={cx+8} y="31" fontSize="13" fill="#334155">y</text>
  </svg>;
 }
 return <svg viewBox="0 0 620 310" style={{width:"100%",maxWidth:760,display:"block",margin:"20px auto"}} role="img" aria-label={kind==="log"?"Logarithm graphs base two and one half, mathematically plotted, reflect across x-axis":"Exponential and logarithm inverse functions reflect across the line y equals x"}>
 <defs><clipPath id="ch11plot"><rect x="60" y="24" width="510" height="260"/></clipPath></defs><rect x="50" y="15" width="540" height="282" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
 {[-3,-2,-1,0,1,2,3].map(y=><g key={y}><line x1="65" x2="575" y1={158-y*41} y2={158-y*41} stroke="#e2e8f0"/><text x="77" y={154-y*41} fill="#475569" fontSize="11" textAnchor="end">{y}</text></g>)}
 {[1,2,3,4,5,6,7,8].map(x=><g key={x}><line x1={88+x*57} x2={88+x*57} y1="29" y2="280" stroke="#e2e8f0"/><text x={88+x*57} y="175" fill="#475569" textAnchor="middle" fontSize="11">{x}</text></g>)}
 <line x1="72" x2="573" y1="158" y2="158" stroke="#334155" strokeWidth="2"/><line x1="88" x2="88" y1="28" y2="279" stroke="#334155" strokeWidth="2"/>
 <g clipPath="url(#ch11plot)"><polyline points={poly(2)} fill="none" stroke="#047857" strokeWidth="3"/><polyline points={poly(.5)} fill="none" stroke="#2563eb" strokeWidth="3"/></g>
 <circle cx="145" cy="158" r="4" fill="#d97706"/><text x="147" y="147" fill="#92400e" fontSize="13">(1, 0)</text>
 <text x="490" y="42" fill="#047857" fontSize="16">y = log₂ x</text><text x="475" y="274" fill="#2563eb" fontSize="15">y = log₍½₎ x</text>
 <text x="570" y="149" fill="#334155" fontSize="14">x</text><text x="96" y="35" fill="#334155" fontSize="14">y</text>
 </svg>
}
