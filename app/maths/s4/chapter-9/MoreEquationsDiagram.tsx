"use client";
export default function MoreEquationsDiagram({kind}:{kind:string}){
if(!["intersection","tangent","threecases","restriction"].includes(kind)) return null;
if(kind==="threecases") return <svg viewBox="0 0 660 205" style={{width:"100%",maxWidth:700,height:"auto",display:"block",margin:"12px auto"}} role="img" aria-label="Three separate parabola and horizontal line diagrams showing two intersections, one tangent intersection, or no intersections">
{[0,1,2].map(i=><g key={i} transform={`translate(${i*220},0)`}><rect x="5" y="8" width="208" height="184" rx="12" fill="#f8fafc" stroke="#cbd5e1"/><line x1="20" y1="136" x2="198" y2="136" stroke="#475569"/><line x1="109" y1="28" x2="109" y2="163" stroke="#475569"/><path d="M 55 45 Q 109 203 163 45" fill="none" stroke="#047857" strokeWidth="3"/><line x1="22" x2="198" y1={i===0?105:i===1?124:142} y2={i===0?105:i===1?124:142} stroke="#2563eb" strokeWidth="3"/>{i===0&&<><circle cx="70" cy="105" r="4" fill="#d97706"/><circle cx="148" cy="105" r="4" fill="#d97706"/></>}{i===1&&<circle cx="109" cy="124" r="4" fill="#d97706"/>}<text x="109" y="182" fontSize="16" textAnchor="middle" fill="#172338">{i===0?"Δ > 0 · two":i===1?"Δ = 0 · one":"Δ < 0 · zero"}</text></g>)}</svg>;
if(kind==="restriction")return <svg viewBox="0 0 560 95" style={{width:"100%",maxWidth:600,display:"block",margin:"12px auto"}} role="img" aria-label="Original denominator restrictions must be checked"><rect x="8" y="8" width="544" height="79" rx="12" fill="#fff7ed" stroke="#fdba74"/><text x="22" y="37" fill="#7c2d12" fontSize="18">Check the ORIGINAL equation</text><text x="22" y="65" fill="#7c2d12" fontSize="16">Denominator ≠ 0; verify roots after squaring.</text></svg>;
const W=560,H=310,scale=40,ox=185,oy=222;
const pt=(x:number,y:number)=>`${ox+x*scale},${oy-y*scale}`;
const curve=(f:(x:number)=>number)=>Array.from({length:241},(_,i)=>{const x=-3.75+i*.0375;return pt(x,f(x))}).join(" ");
const parabola=(x:number)=>x*x-2*x;
const line=kind==="tangent"?(x:number)=>2*x-4:(x:number)=>x;
const dots=kind==="tangent"?[[2,0]]:[[0,0],[3,3]];
return <svg viewBox="0 0 560 310" style={{width:"100%",maxWidth:700,height:"auto",display:"block",margin:"12px auto"}} role="img" aria-label={kind==="tangent"?"Parabola and tangent line meet at (2,0)":"Parabola and straight line intersect at (0,0) and (3,3)"}>
<defs><clipPath id="s4c9graphclip"><rect x="45" y="18" width="465" height="266"/></clipPath></defs><rect x="30" y="10" width="496" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>
{[-3,-2,-1,0,1,2,3,4,5,6,7].map(x=><line key={'v'+x} x1={ox+x*scale} y1="20" x2={ox+x*scale} y2="282" stroke="#e2e8f0"/>)}
{[-1,0,1,2,3,4,5].map(y=><line key={'h'+y} x1="42" y1={oy-y*scale} x2="511" y2={oy-y*scale} stroke="#e2e8f0"/>)}
<line x1="42" x2="511" y1={oy} y2={oy} stroke="#334155" strokeWidth="2"/><line x1={ox} x2={ox} y1="18" y2="283" stroke="#334155" strokeWidth="2"/>
<g clipPath="url(#s4c9graphclip)"><polyline points={curve(parabola)} fill="none" stroke="#047857" strokeWidth="3"/><polyline points={curve(line)} fill="none" stroke="#2563eb" strokeWidth="3"/></g>
{dots.map(([x,y],i)=><g key={i}><circle cx={ox+x*scale} cy={oy-y*scale} r="5" fill="#d97706" stroke="white" strokeWidth="2"/><text x={ox+x*scale+8} y={oy-y*scale-11} fontSize="15" fill="#7c2d12">({x},{y})</text></g>)}
<text x="499" y={oy+20} fill="#334155" fontSize="16">x</text><text x={ox+9} y="27" fill="#334155" fontSize="16">y</text><text x="320" y="32" fill="#047857" fontSize="16">y = x² − 2x</text><text x="360" y="55" fill="#2563eb" fontSize="16">{kind==="tangent"?"y = 2x − 4":"y = x"}</text>
</svg>;
}
