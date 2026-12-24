import type { Interval } from "./intervals";
type Row = { title: string; ranges: Interval[] };
export default function NumberLine({rows,ticks,alt,variable="x"}:{rows:Row[];ticks?:{value:number;label:string}[];alt:string;variable?:string}){
  const vals=rows.flatMap(row=>row.ranges.flatMap(r=>[r.lo,r.hi])).filter((n):n is number=>n!==null);
  const labels=ticks??Array.from(new Set([0,...vals])).sort((a,b)=>a-b).map(value=>({value,label:String(value)}));
  const min=Math.min(-1,...vals,...labels.map(t=>t.value)),max=Math.max(1,...vals,...labels.map(t=>t.value));
  const pad=Math.max((max-min)*.19,.65), low=min-pad, high=max+pad;
  const px=(n:number)=>62+(n-low)/(high-low)*444;const yAxis=38+rows.length*39;const h=yAxis+62;
  return <svg role="img" aria-label={alt} viewBox={`0 0 550 ${h}`} style={{width:"100%",maxWidth:640,height:"auto",display:"block",margin:"12px auto"}} xmlns="http://www.w3.org/2000/svg">
    <rect width="550" height={h} rx="10" fill="#fff"/>
    {rows.map((row,i)=>{const y=28+i*39;return <g key={i} fontFamily="Arial" fontSize="14">
      <text x="5" y={y+4} fill="#334155">{row.title}</text>
      {row.ranges.length===0&&<text x="280" y={y+4} textAnchor="middle" fill="#64748b">No solution</text>}
      {row.ranges.map((r,j)=>{const x1=r.lo===null?62:px(r.lo),x2=r.hi===null?506:px(r.hi);return <g key={j} stroke="#087f5b" strokeWidth="2.5" fill="none">
        <line x1={x1} y1={y} x2={x2} y2={y}/>
        {r.lo===null?<path d={`M ${x1+9} ${y-5} L ${x1} ${y} L ${x1+9} ${y+5}`}/>:<circle cx={x1} cy={y} r="4.8" fill={r.lc?"#087f5b":"white"}/>}
        {r.hi===null?<path d={`M ${x2-9} ${y-5} L ${x2} ${y} L ${x2-9} ${y+5}`}/>:<circle cx={x2} cy={y} r="4.8" fill={r.hc?"#087f5b":"white"}/>}
      </g>})}
    </g>})}
    <path d={`M 51 ${yAxis} H 517 M 59 ${yAxis-4} L 51 ${yAxis} L 59 ${yAxis+4} M 509 ${yAxis-4} L 517 ${yAxis} L 509 ${yAxis+4}`} stroke="#111" strokeWidth="1.5" fill="none"/>
    {labels.map((t,i)=><g key={t.value}><line x1={px(t.value)} y1={yAxis-6} x2={px(t.value)} y2={yAxis+6} stroke="#111"/>{t.label.includes("/")?<g transform={`translate(${px(t.value)} ${yAxis+17+(i>0&&px(t.value)-px(labels[i-1].value)<31?16:0)})`} textAnchor="middle" fontSize="13" fill="#111"><text y="0">{t.label.split("/")[0]}</text><line x1="-10" x2="10" y1="4" y2="4" stroke="#111"/><text y="17">{t.label.split("/")[1]}</text></g>:<text x={px(t.value)} y={yAxis+21+(i>0&&px(t.value)-px(labels[i-1].value)<31?16:0)} textAnchor="middle" fontSize="15" fill="#111">{t.label}</text>}</g>)}<text x="533" y={yAxis+4} fontSize="15" fontStyle="italic" fill="#111">{variable}</text>
  </svg>
}
