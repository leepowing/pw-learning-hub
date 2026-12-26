import { useId } from "react";
import type { Interval } from "./intervals";
export type GraphSpec = { polynomial?: number[]; wave?: boolean; label: string; x: [number,number]; y: [number,number]; xStep?:number; yStep?:number; k?:number; roots?: number[]; solution?:Interval[]; rootLabels?: string[]; domain?: [number,number]; };
export function value(g:GraphSpec,x:number){return g.wave?Math.sin(Math.PI*x/90):(g.polynomial??[]).reduce((a,b)=>a*x+b,0);}
const green="#167c54",orange="#b45309";
const ticks=(a:number,b:number,s:number)=>Array.from({length:Math.floor((b-a)/s+1e-8)+1},(_,i)=>Number((a+i*s).toFixed(8)));
const fmt=(v:number)=>String(Number(v.toFixed(2))).replace("-","−");
export default function Graph({g,reveal=false}:{g:GraphSpec;reveal?:boolean}){
 const id=useId().replace(/:/g,"_"),L=50,R=520,T=31,B=252;
 const X=(x:number)=>L+(x-g.x[0])/(g.x[1]-g.x[0])*(R-L);
 const Y=(y:number)=>B-(y-g.y[0])/(g.y[1]-g.y[0])*(B-T);
 const xAxis=Y(0),yAxis=X(0),k=g.k??0;
 const xs=ticks(g.x[0],g.x[1],g.xStep??1),ys=ticks(g.y[0],g.y[1],g.yStep??1);
 function curve(a:number,b:number){return Array.from({length:241},(_,i)=>{const x=a+(b-a)*i/240;return (i?"L":"M")+X(x).toFixed(3)+" "+Y(value(g,x)).toFixed(3)}).join(" ")}
 const roots=g.roots??[],ranges=g.solution??[];
 const included=(x:number)=>ranges.some(r=>(r.lo===null||x>r.lo||(x===r.lo&&r.lc))&&(r.hi===null||x<r.hi||(x===r.hi&&r.hc)));
 return <svg role="img" aria-label={reveal?"Solution graph of "+g.label:"Graph of "+g.label+(g.k!==undefined?", with horizontal line y = "+g.k:"") } viewBox="0 0 558 294" style={{width:"100%",maxWidth:680,height:"auto",display:"block",margin:"12px auto",background:"#fff"}} fontFamily="Arial, Helvetica, sans-serif">
 <defs><clipPath id={id}><rect x={L} y={T} width={R-L} height={B-T}/></clipPath></defs>
 <rect x={L} y={T} width={R-L} height={B-T} fill="#fff" stroke="#cbd5e1"/>
 <g clipPath={"url(#"+id+")"}>
 {(g.wave?ticks(g.x[0],g.x[1],5):ticks(g.x[0],g.x[1],(g.xStep??1)/5)).map(x=><path key={"minor"+x} d={`M ${X(x)} ${T} V ${B}`} stroke="#edf3f5" strokeWidth=".6"/>)}
 {xs.map(x=><path key={x} d={`M ${X(x)} ${T} V ${B}`} stroke="#dbe8ec" strokeWidth=".8"/>)}
 {ys.map(y=><path key={y} d={`M ${L} ${Y(y)} H ${R}`} stroke="#dbe8ec" strokeWidth=".8"/>)}
 {g.domain&&<><rect x={L} y={T} width={Math.max(0,X(g.domain[0])-L)} height={B-T} fill="#e2e8f0" opacity=".55"/><rect x={X(g.domain[1])} y={T} width={Math.max(0,R-X(g.domain[1]))} height={B-T} fill="#e2e8f0" opacity=".55"/></>}
 <path d={`M ${L} ${xAxis} H ${R} M ${yAxis} ${T} V ${B}`} stroke="#111827" strokeWidth="1.4"/>
 <path d={curve(g.x[0],g.x[1])} stroke={green} strokeWidth="2.1" fill="none"/>
 {g.k!==undefined&&<path d={`M ${L} ${Y(k)} H ${R}`} stroke={orange} strokeWidth="1.8"/>}
 {reveal&&ranges.map((r,i)=>{const a=Math.max(g.x[0],r.lo??g.x[0]),b=Math.min(g.x[1],r.hi??g.x[1]);return b>a?<path key={i} d={curve(a,b)} fill="none" stroke={orange} strokeWidth="3.4"/>:null})}
 {reveal&&roots.map((x,i)=><g key={i}><path d={`M ${X(x)} ${Y(k)} V ${xAxis}`} stroke="#475569" strokeDasharray="4 3"/><circle cx={X(x)} cy={Y(k)} r="3.2" fill={included(x)?orange:"#fff"} stroke={included(x)?orange:"#111827"} strokeWidth="1.4"/></g>)}
 </g>
 {xs.map(x=><g key={x}><path d={`M ${X(x)} ${xAxis-3} v 6`} stroke="#111827"/><text x={X(x)} y={B+17} fontSize="12" textAnchor="middle" fill="#111827">{fmt(x)}</text></g>)}
 {ys.map(y=><g key={y}><path d={`M ${yAxis-3} ${Y(y)} h 6`} stroke="#111827"/><text x={L-8} y={Y(y)+4} fontSize="12" textAnchor="end" fill="#111827">{fmt(y)}</text></g>)}
 <path d={`M ${R-7} ${xAxis-4} L ${R} ${xAxis} L ${R-7} ${xAxis+4} M ${yAxis-4} ${T+7} L ${yAxis} ${T} L ${yAxis+4} ${T+7}`} stroke="#111827" fill="none" strokeWidth="1.4"/>
 <text x={R+12} y={xAxis+4} fontStyle="italic" fontSize="15">x</text><text x={yAxis+8} y={T-8} fontStyle="italic" fontSize="15">y</text>
 <text x={L} y="17" fontSize="14" fontWeight="600" fill={green}>{g.label}</text>
 {g.k!==undefined&&<text x={R-5} y={Y(k)-6} textAnchor="end" fontSize="13" fill={orange}>y = {fmt(k)}</text>}
 {reveal&&roots.map((x,i)=><text key={i} x={X(x)} y={Math.min(B-6,Math.max(T+12,xAxis+((i%2)*14+17)))} fontSize="12" textAnchor="middle" fill="#111827" stroke="#fff" strokeWidth="3" paintOrder="stroke">{g.rootLabels?.[i]??fmt(x)}</text>)}
 {reveal&&<text x={L} y={B+36} fontSize="12" fill={orange}>{ranges.length?"Orange curve: selected values of x":"Marked points: intersections (if any)"}</text>}
 </svg>
}
