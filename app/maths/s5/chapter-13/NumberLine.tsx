import type { Interval } from "./intervals";

type Row = { title: string; ranges: Interval[] };
type Tick = { value: number; label: string };
type Props = { rows: Row[]; ticks?: Tick[]; alt: string; variable?: string };

const green = "#167c54";
const left = 46;
const right = 500;
const axisLeft = 36;
const axisRight = 514;

function labelNumber(n: number) {
  if (Number.isInteger(n)) return String(n);
  // Display exact simple rational endpoints as stacked fractions.
  for (let d = 2; d <= 100; d++) {
    const numerator = Math.round(n * d);
    if (Math.abs(n - numerator / d) < 1e-10) return numerator + "/" + d;
  }
  return String(Number(n.toFixed(8)));
}

function Arrow({ x, y, direction, color = green }: {x:number;y:number;direction:1|-1;color?:string}) {
  return <path d={`M ${x-direction*8} ${y-4} L ${x} ${y} L ${x-direction*8} ${y+4}`} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />;
}

// Draw true diagonal hatching entirely inside each band without document-global SVG IDs.
function Hatch({ x1, x2, top, bottom }: {x1:number;x2:number;top:number;bottom:number}) {
  if (x2 <= x1) return null;
  const height = bottom - top;
  const paths: string[] = [];
  for(let k=x1-height;k<=x2;k+=5){
    const start=Math.max(x1,k),end=Math.min(x2,k+height);
    if(end>start) paths.push(`M ${start} ${bottom-(start-k)} L ${end} ${bottom-(end-k)}`);
  }
  return <g data-shaded-region="true"><rect x={x1} y={top} width={x2-x1} height={height} fill="#edf7f0"/><path d={paths.join(" ")} stroke="#77a88a" strokeWidth=".65" fill="none"/></g>;
}

export default function NumberLine({rows,ticks,alt,variable="x"}:Props) {
  const endpoints=rows.flatMap(row=>row.ranges.flatMap(r=>[r.lo,r.hi])).filter((n):n is number=>n!==null);
  const values=Array.from(new Set([0,...endpoints,...(ticks??[]).map(t=>t.value)])).sort((a,b)=>a-b);
  const custom=new Map((ticks??[]).map(t=>[t.value,t.label]));
  const labels=values.map(value=>({value,label:custom.get(value)??labelNumber(value)}));
  const min=Math.min(-1,...values),max=Math.max(1,...values);
  const pad=Math.max((max-min)*.18,.65),low=min-pad,high=max+pad;
  const px=(n:number)=>left+(n-low)/(high-low)*(right-left);
  const multi=rows.length>1;
  const result=rows[rows.length-1]??{title:"Solution",ranges:[]};
  const conditions=multi?rows.slice(0,-1):[];
  // Assign label lanes so closely spaced endpoints do not overlap.
  const laneEnds:number[]=[];
  const placed=labels.map(t=>{
    const x=px(t.value);
    const labelWidth=Math.max(28,...t.label.split("/").map(part=>part.length*9+10));
    let lane=laneEnds.findIndex(end=>end+8<x-labelWidth/2);
    if(lane<0)lane=laneEnds.length;
    laneEnds[lane]=x+labelWidth/2;
    return {...t,x,lane};
  });
  const labelDepth=Math.max(1,laneEnds.length)*43;
  const helpAxis=48+conditions.length*34;
  const finalTitle=multi?helpAxis+labelDepth+35:22;
  const finalAxis=finalTitle+53;
  const height=finalAxis+labelDepth+7;

  function Axis({y}:{y:number}) {
    return <g>
      <path d={`M ${axisLeft} ${y} H ${axisRight}`} stroke="#171717" strokeWidth="1.3"/>
      <Arrow x={axisLeft} y={y} direction={-1} color="#171717"/>
      <Arrow x={axisRight} y={y} direction={1} color="#171717"/>
      {placed.map(t=>{
        const ty=y+18+t.lane*43;
        const [numerator,denominator]=t.label.split("/");
        return <g key={t.value}>
          <path d={`M ${t.x} ${y-4} v 8`} stroke="#171717" strokeWidth="1"/>
          {denominator?<g transform={`translate(${t.x} ${ty})`} fontSize="14" textAnchor="middle" fill="#171717">
            <text y="0">{numerator}</text><path d={`M ${-Math.max(numerator.length,denominator.length)*4-3} 4 H ${Math.max(numerator.length,denominator.length)*4+3}`} stroke="#171717" strokeWidth="1"/><text y="18">{denominator}</text>
          </g>:<text x={t.x} y={ty+3} textAnchor="middle" fontSize="15" fill="#171717">{t.label.replace(/-/g,"−")}</text>}
        </g>;
      })}
      <text x="530" y={y+5} fill="#171717" fontSize="16" fontStyle="italic">{variable}</text>
    </g>;
  }

  function Ranges({ranges,y,axisY,answer=false}:{ranges:Interval[];y:number;axisY:number;answer?:boolean}) {
    return <g>
      {ranges.map((r,i)=>{
        const a=r.lo===null?left:px(r.lo),b=r.hi===null?right:px(r.hi);
        const single=r.lo!==null&&r.hi!==null&&r.lo===r.hi;
        const endpointsHere=single?[{x:a,closed:!!r.lc&&!!r.hc}]:[
          ...(r.lo!==null?[{x:a,closed:!!r.lc}]:[]),
          ...(r.hi!==null?[{x:b,closed:!!r.hc}]:[])
        ];
        return <g key={i} stroke={green} strokeWidth="1.7" fill="none">
          {endpointsHere.map((p,j)=><path key={j} d={`M ${p.x} ${y} V ${axisY}`} strokeWidth="1.15"/>)}
          {!single&&<path d={`M ${a} ${y} H ${b}`}/>}
          {r.lo===null&&<Arrow x={a} y={y} direction={-1}/>}
          {r.hi===null&&<Arrow x={b} y={y} direction={1}/>}
          {answer&&r.lo!==null&&r.hi!==null&&b-a>70&&<>
            <Arrow x={a+(b-a)*.43} y={y} direction={1}/>
            <Arrow x={a+(b-a)*.57} y={y} direction={-1}/>
          </>}
          {endpointsHere.map((p,j)=><circle key={j} cx={p.x} cy={y} r="3.9" fill={p.closed?green:"#fff"} strokeWidth="1.7" data-endpoint={p.closed?"closed":"open"}/>)}
        </g>;
      })}
    </g>;
  }

  return <svg role="img" aria-label={alt} viewBox={`0 0 550 ${height}`} style={{width:"100%",maxWidth:620,height:"auto",display:"block",margin:"12px auto"}} xmlns="http://www.w3.org/2000/svg" fontFamily="Arial, Helvetica, sans-serif">
    <rect width="550" height={height} rx="8" fill="#fff"/>
    {multi&&<g data-diagram="help">
      <text x="275" y="21" fontSize="15" fontWeight="700" fill="#334155" textAnchor="middle">Help Diagram</text>
      {result.ranges.map((r,i)=>{
        const a=r.lo===null?left:px(r.lo),b=r.hi===null?right:px(r.hi);
        return a===b?<path key={i} d={`M ${a} ${helpAxis-31} V ${helpAxis}`} stroke={green} strokeWidth="2.5"/>:<Hatch key={i} x1={a} x2={b} top={37+(conditions.length-1)*34} bottom={helpAxis}/>;
      })}
      {conditions.map((row,i)=><Ranges key={i} ranges={row.ranges} y={37+i*34} axisY={helpAxis}/>)}
      {result.ranges.length===0&&<text x="275" y={helpAxis-10} textAnchor="middle" fontSize="14" fill="#475569">No common region</text>}
      <Axis y={helpAxis}/>
    </g>}
    <g data-diagram={result.title==="Given"?"given":"solution"}>
      <text x="275" y={finalTitle} fontSize="15" fontWeight="700" fill="#334155" textAnchor="middle">{result.title==="Given"?"Given Graph":result.title==="Bounds"?"Graphical Bounds":"Graphical Solution"}</text>
      {result.ranges.length===0?<text x="275" y={finalAxis-17} textAnchor="middle" fontSize="15" fill="#475569">No solution</text>:<Ranges ranges={result.ranges} y={finalAxis-27} axisY={finalAxis} answer/>}
      <Axis y={finalAxis}/>
    </g>
  </svg>;
}
