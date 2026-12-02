"use client";
import { useId } from "react";

type QuadraticSpec = {a:number;b:number;c:number;minX:number;maxX:number;minY:number;maxY:number;xName?:string;yName?:string;vertex?:boolean;label:string};
const GREEN="#047857", INK="#334155", FAINT="#cbd5e1";

function QuadraticPlot({spec}:{spec:QuadraticSpec}){
 const id=useId().replace(/:/g,"");
 const X=(x:number)=>55+(x-spec.minX)/(spec.maxX-spec.minX)*330;
 const Y=(y:number)=>203-(y-spec.minY)/(spec.maxY-spec.minY)*173;
 const f=(x:number)=>spec.a*x*x+spec.b*x+spec.c;
 const pts=Array.from({length:241},(_,i)=>{const x=spec.minX+(spec.maxX-spec.minX)*i/240;return `${i===0?"M":"L"}${X(x).toFixed(2)} ${Y(f(x)).toFixed(2)}`}).join(" ");
 const vx=-spec.b/(2*spec.a),vy=f(vx);
 const ticks=Array.from({length:7},(_,i)=>spec.minX+(spec.maxX-spec.minX)*i/6);
 return <svg role="img" aria-label={spec.label} viewBox="0 0 440 250" style={{width:"100%",maxWidth:600,height:"auto"}}>
  <defs><clipPath id={id}><rect x="55" y="20" width="330" height="183"/></clipPath></defs>
  <rect x="55" y="20" width="330" height="183" fill="#f8fafc" stroke={FAINT}/>
  {ticks.map((t,i)=><g key={i}><line x1={X(t)} x2={X(t)} y1="20" y2="203" stroke={FAINT} strokeOpacity=".4"/><text x={X(t)} y="220" fontSize="10" textAnchor="middle" fill={INK}>{Number(t.toFixed(1))}</text></g>)}
  {Array.from({length:5},(_,i)=>spec.minY+(spec.maxY-spec.minY)*i/4).map((t,i)=><g key={i}><line x1="55" x2="385" y1={Y(t)} y2={Y(t)} stroke={FAINT} strokeOpacity=".4"/><text x="49" y={Y(t)+4} fontSize="10" textAnchor="end" fill={INK}>{Number(t.toFixed(1))}</text></g>)}
  {spec.minY<=0&&spec.maxY>=0&&<line x1="55" x2="385" y1={Y(0)} y2={Y(0)} stroke={INK} strokeWidth="1.6"/>}
  {spec.minX<=0&&spec.maxX>=0&&<line x1={X(0)} x2={X(0)} y1="20" y2="203" stroke={INK} strokeWidth="1.6"/>}
  <g clipPath={`url(#${id})`}><path d={pts} stroke={GREEN} strokeWidth="2.8" fill="none" strokeLinejoin="round"/>{spec.vertex&&<line x1={X(vx)} x2={X(vx)} y1="20" y2="203" stroke="#64748b" strokeDasharray="5 4"/>}</g>
  {spec.vertex&&vx>=spec.minX&&vx<=spec.maxX&&vy>=spec.minY&&vy<=spec.maxY&&<><circle cx={X(vx)} cy={Y(vy)} r="3.6" fill={GREEN}/><text x={Math.min(355,Math.max(70,X(vx)+9))} y={Math.max(31,Y(vy)-10)} fill={INK} fontSize="12">({Number(vx.toFixed(2))}, {Number(vy.toFixed(2))})</text></>}
  <text x="387" y="216" fill={INK} fontSize="12">{spec.xName||"x"}</text><text x="37" y="17" fill={INK} fontSize="12">{spec.yName||"y"}</text>
 </svg>;
}

/** Textbook-style overview. Coordinates are calculated from each quadratic,
 * not copied from any textbook artwork. Both cases have actual x-intercepts. */
function QuadraticShapeOverview(){
 const shapeCases=[
  {a:1,h:1,k:-2,title:"Case 1 · a > 0",optimum:"Minimum at the vertex",description:"Opens upwards"},
  {a:-1,h:1,k:2,title:"Case 2 · a < 0",optimum:"Maximum at the vertex",description:"Opens downwards"},
 ];
 return <div style={{width:"100%",maxWidth:660,margin:"0 auto 18px"}}>
  <p style={{fontWeight:700,color:INK,margin:"0 0 8px"}}>Quadratic functions: opening direction and vertex</p>
  {shapeCases.map((c,idx)=>{
   const x0=188,y0=107,sx=48,sy=27;
   const X=(x:number)=>x0+x*sx;
   const Y=(y:number)=>y0-y*sy;
   const f=(x:number)=>c.a*(x-c.h)*(x-c.h)+c.k;
   const roots=[c.h-Math.sqrt(-c.k/c.a),c.h+Math.sqrt(-c.k/c.a)];
   const path=Array.from({length:161},(_,i)=>{const x=-2.75+i*5.5/160;return `${i===0?"M":"L"}${X(x).toFixed(2)} ${Y(f(x)).toFixed(2)}`}).join(" ");
   const vx=X(c.h),vy=Y(c.k), interceptY=Y(f(0));
   const clip=`shape-overview-${idx}`;
   return <div key={c.title} style={{border:"1px solid #dbe4ec",borderRadius:12,padding:"10px 8px",marginBottom:12,background:"#f8fafc"}}>
    <p style={{margin:"0 0 3px",fontWeight:700,color:GREEN}}>{c.title} — {c.description}; {c.optimum.toLowerCase()}</p>
    <svg viewBox="0 0 570 250" role="img" aria-label={`${c.title}: parabola with vertex (${c.h}, ${c.k}), axis x=${c.h}, two x-intercepts and y-intercept`} style={{width:"100%",height:"auto",maxWidth:600}}>
     <defs><clipPath id={clip}><rect x="25" y="18" width="355" height="207"/></clipPath></defs>
     <line x1="25" x2="383" y1={y0} y2={y0} stroke={INK} strokeWidth="1.6"/>
     <line x1={x0} x2={x0} y1="18" y2="227" stroke={INK} strokeWidth="1.6"/>
     <g clipPath={`url(#${clip})`}><path d={path} fill="none" stroke={GREEN} strokeWidth="2.7"/><line x1={vx} x2={vx} y1="18" y2="225" stroke="#64748b" strokeDasharray="5 4"/></g>
     <circle cx={vx} cy={vy} r="4" fill={GREEN}/>
     {roots.map((x,j)=><circle key={j} cx={X(x)} cy={y0} r="3.5" fill="#2563eb"/>)}
     <circle cx={x0} cy={interceptY} r="3.5" fill="#be123c"/>
     <g fill={INK} fontSize="12">
      <text x="388" y={y0+4}>x</text><text x={x0+6} y="16">y</text><text x={x0-15} y={y0+16}>O</text>
      <text x="396" y="49">Axis of symmetry</text><text x="397" y="66">x = h</text>
      <text x="396" y="99">Vertex (h, k)</text><text x="396" y="115">{c.optimum}</text>
      <text x="396" y="149">x-intercepts</text><text x="396" y="184">y-intercept</text>
      <text x={Math.max(45,Math.min(330,vx-25))} y={c.a>0?Math.min(218,vy+20):Math.max(31,vy-12)}>({c.h}, {c.k})</text>
     </g>
     <path d={`M 396 71 L ${vx+5} ${Math.max(20,Math.min(205,vy-25))}`} fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 4"/>
     <path d={`M 395 153 L ${X(roots[1])+4} ${y0+3}`} fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 4"/>
     <path d={`M 395 187 L ${x0+5} ${interceptY}`} fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 4"/>
    </svg>
    <p style={{margin:"3px 5px",fontSize:13,color:INK}}>Illustrative example: y = {c.a<0?"−":""}(x − 1)² {c.k<0?"−":"+"} {Math.abs(c.k)}. The labelled features agree with this equation.</p>
   </div>
  })}
 </div>;
}

function CompleteSquare(){
 const s=21,ox=102,oy=35;
 return <svg role="img" aria-label="Area model: x squared, two strips each width B/2, and a missing corner square (B/2) squared" viewBox="0 0 440 240" style={{width:"100%",maxWidth:520,height:"auto"}}>
 <rect x={ox} y={oy} width="145" height="145" fill="#d1fae5" stroke={GREEN} strokeWidth="2"/>
 <rect x={ox+145} y={oy} width="54" height="145" fill="#bfdbfe" stroke={GREEN}/>
 <rect x={ox} y={oy+145} width="145" height="54" fill="#bfdbfe" stroke={GREEN}/>
 <rect x={ox+145} y={oy+145} width="54" height="54" fill="#fef3c7" stroke={GREEN} strokeDasharray="4 3"/>
 <g fill={INK} fontSize="15" textAnchor="middle"><text x={ox+72} y={oy+74}>x²</text><text x={ox+173} y={oy+74}>Bx/2</text><text x={ox+72} y={oy+175}>Bx/2</text><text x={ox+172} y={oy+170} fontSize="13">(B/2)²</text><text x={ox+72} y="25">x</text><text x={ox+172} y="25">B/2</text><text x="87" y={oy+78}>x</text><text x="74" y={oy+174}>B/2</text></g>
 </svg>;
}
function Enclosure(){return <svg role="img" aria-label="Rectangular fence beside a wall: two equal sides x and opposite side y, so 2x + y = 30 m" viewBox="0 0 440 230" style={{width:"100%",maxWidth:520,height:"auto"}}>
 <line x1="45" y1="31" x2="397" y2="31" stroke="#64748b" strokeWidth="7"/>
 <path d="M 105 33 V 165 H 335 V 33" stroke={GREEN} strokeWidth="3" fill="none"/>
 <line x1="105" y1="165" x2="335" y2="165" stroke={GREEN} strokeWidth="3"/>
 <rect x="106" y="34" width="228" height="129" fill="#ecfdf5" opacity=".65"/>
 <g fill={INK} fontSize="15"><text x="196" y="21">Wall (no fence)</text><text x="87" y="105">x</text><text x="345" y="105">x</text><text x="219" y="188" textAnchor="middle">y</text><text x="219" y="218" textAnchor="middle">2x + y = 30 m</text></g>
 </svg>}
function ComplexPlane(){
 const x=-5,y=2,scale=20, ox=236,oy=117;
 return <svg role="img" aria-label="Complex plane: z equals negative five plus two i, point at negative five on real axis and positive two on imaginary axis" viewBox="0 0 440 230" style={{width:"100%",maxWidth:500,height:"auto"}}>
 <line x1="55" x2="402" y1={oy} y2={oy} stroke={INK} strokeWidth="2"/><line x1={ox} x2={ox} y1="23" y2="205" stroke={INK} strokeWidth="2"/>
 <line x1={ox} y1={oy} x2={ox+x*scale} y2={oy-y*scale} stroke={GREEN} strokeWidth="2.5"/><line x1={ox+x*scale} y1={oy-y*scale} x2={ox+x*scale} y2={oy} stroke={FAINT} strokeDasharray="4 4"/>
 <circle cx={ox+x*scale} cy={oy-y*scale} r="5" fill={GREEN}/><g fill={INK} fontSize="13"><text x={ox+x*scale-5} y={oy-y*scale-12}>z = −5 + 2i</text><text x={ox+x*scale-8} y={oy+17}>−5</text><text x={ox+7} y={oy-y*scale+5}>2i</text><text x="392" y={oy-8}>Re</text><text x={ox+8} y="21">Im</text><text x={ox+5} y={oy+15}>O</text></g>
 </svg>
}
export default function QuadraticComplexDiagram({kind}:{kind:string}){
 if(kind==="none")return null;
 if(kind==="quadratic-negative")return <><QuadraticShapeOverview/><QuadraticPlot spec={{a:-2,b:12,c:-7,minX:-1,maxX:7,minY:-25,maxY:14,vertex:true,label:"Graph y = -2x squared + 12x - 7, vertex (3, 11), opening down"}}/></>;
 if(kind==="square")return <CompleteSquare/>;
 if(kind==="rectangle")return <Enclosure/>;
 if(kind==="complex-point-negative")return <ComplexPlane/>;
 const plots:Record<string,QuadraticSpec>={
 "quadratic-negative":{a:-2,b:12,c:-7,minX:-1,maxX:7,minY:-25,maxY:14,vertex:true,label:"Graph y = -2x squared + 12x - 7, vertex (3, 11), opening down"},
 "quadratic-positive":{a:3,b:6,c:8,minX:-4,maxX:2,minY:0,maxY:34,vertex:true,label:"Graph y = 3x squared + 6x + 8, vertex (-1, 5), opening up"},
 "projectile":{a:-5,b:20,c:1,minX:0,maxX:4.2,minY:0,maxY:25,vertex:true,xName:"t (s)",yName:"h (m)",label:"Height h(t)=-5t squared+20t+1, maximum at (2 seconds, 21 metres)"},
 "revenue":{a:-2,b:40,c:100,minX:0,maxX:20,minY:0,maxY:330,vertex:true,xName:"x",yName:"R",label:"Revenue R(x)=-2x squared+40x+100, maximum 300 at x=10, so 350 is impossible"},
 "complex-no-real":{a:1,b:4,c:13,minX:-6,maxX:2,minY:-1,maxY:26,vertex:true,label:"Graph y=x squared+4x+13, vertex (-2,9), wholly above x-axis and no real x-intercepts"}
 };
 const spec=plots[kind];
 return spec?<QuadraticPlot spec={spec}/>:null;
}
