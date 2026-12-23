"use client";

export default function TriangleDiagram({kind}:{kind:string}){

 if(kind==="none")return null;
 if(kind==="unit")return <svg viewBox="0 0 500 260" role="img" aria-label="Unit circle with all four quadrants, showing the angles of sine and cosine" style={{width:"100%",maxWidth:620,display:"block",margin:"12px auto"}}>
  <circle cx="250" cy="129" r="100" fill="#f8fafc" stroke="#334155" strokeWidth="2"/>
  <path d="M128 129H370M250 12V247" stroke="#64748b" strokeWidth="1.6"/>
  {[30,45,60,120,135,150,210,225,240,300,315,330].map(a=>{const r=a*Math.PI/180;const x=250+100*Math.cos(r),y=129-100*Math.sin(r);return <g key={a}><circle cx={x} cy={y} r="3.5" fill="#047857"/><text x={250+119*Math.cos(r)} y={129-119*Math.sin(r)} textAnchor="middle" fontSize="11" fill="#334155">{a}°</text></g>})}
  <text x="362" y="122" fontSize="13">x</text><text x="258" y="16" fontSize="13">y</text><text x="12" y="244" fontSize="12" fill="#475569">Reference angles are measured from the x-axis.</text>
 </svg>;
 if(kind==="sector")return <svg viewBox="0 0 500 250" role="img" aria-label="Circle sector with radius r and central angle theta" style={{width:"100%",maxWidth:620,display:"block",margin:"12px auto"}}><path d="M250 128L350 128A100 100 0 0 0 200 41Z" fill="#dbeafe" stroke="#047857" strokeWidth="2"/><line x1="250" y1="128" x2="350" y2="128" stroke="#047857" strokeWidth="2"/><line x1="250" y1="128" x2="200" y2="41" stroke="#047857" strokeWidth="2"/><path d="M280 128A30 30 0 0 0 235 102" fill="none" stroke="#d97706" strokeWidth="2"/><text x="267" y="112" fontSize="16" fill="#9a3412">θ</text><text x="300" y="121" fontSize="15">r</text><circle cx="250" cy="128" r="3"/><text x="238" y="148" fontSize="13">O</text></svg>;
 if(kind==="ssa")return <svg viewBox="0 0 540 270" role="img" aria-label="Two possible triangles in the SSA ambiguous case. The angle at A and side AC remain fixed, while the point B can take two different positions on the same ray from A." style={{width:"100%",maxWidth:680,display:"block",margin:"12px auto"}}>
  {[
    {label:"Candidate 1", bx:284},
    {label:"Candidate 2", bx:96}
  ].map(({label,bx},j)=>{const ox=j*250+10;const xA=ox+40,yA=208,xC=ox+170,yC=98,xB=ox+bx,yB=208;return <g key={label}>
      <path d={`M${xA} ${yA}L${xB} ${yB}L${xC} ${yC}Z`} fill="#ecfdf5" stroke="#047857" strokeWidth="2.4"/>
      <path d={`M${xA+30} ${yA}A30 30 0 0 0 ${xA+23} ${yA-20}`} fill="none" stroke="#d97706" strokeWidth="2.4"/>
      <text x={xA-12} y={yA+20} fontSize="14">A</text>
      <text x={xB+8} y={yB+14} fontSize="14">B</text>
      <text x={xC-4} y={yC-10} fontSize="14">C</text>
      <text x={xA+58} y={yA-58} fontSize="14" fill="#047857">b</text>
      <text x={(xB+xC)/2 + 8} y={(yB+yC)/2 - 6} fontSize="14" fill="#047857">a</text>
      <text x={ox+120} y="244" textAnchor="middle" fontSize="13" fill="#334155">{label}</text>
    </g>})}
  <text x="18" y="24" fontSize="12" fill="#475569">AC is fixed (side b), and BC = a. The two intersections give two possible positions for B.</text>
 </svg>;
 // Construct a correct triangle from two side lengths 5, 7 and included angle 60°.
 // Let C=(70,195), A=(70+5*35,195), B=(70+7*35*cos60,195-7*35*sin60).
 const C={x:96,y:215},A={x:271,y:215},B={x:218.5,y:2.82};
 return <svg viewBox="0 0 500 270" role="img" aria-label="Triangle ABC. Sides a, b, c are opposite angles A, B and C, respectively." style={{width:"100%",maxWidth:620,display:"block",margin:"12px auto"}}>
  <path d={`M${A.x} ${A.y}L${B.x} ${B.y}L${C.x} ${C.y}Z`} fill="#f0fdf4" stroke="#047857" strokeWidth="2.4"/>
  <circle cx={A.x} cy={A.y} r="3.5"/><circle cx={B.x} cy={B.y} r="3.5"/><circle cx={C.x} cy={C.y} r="3.5"/>
  <text x={A.x+9} y={A.y+19} fontSize="16">A</text><text x={B.x+8} y="20" fontSize="16">B</text><text x="75" y="234" fontSize="16">C</text>
  <text x="244" y="105" fontSize="16" fill="#047857">c</text><text x="177" y="244" fontSize="16" fill="#047857">b</text><text x="139" y="105" fontSize="16" fill="#047857">a</text>
  <path d="M128 215 A32 32 0 0 0 112 187" fill="none" stroke="#d97706" strokeWidth="2"/>
  <text x="130" y="193" fontSize="13" fill="#92400e">C</text>
  <text x="300" y="190" fontSize="13" fill="#475569">a opposite A</text><text x="300" y="208" fontSize="13" fill="#475569">b opposite B</text><text x="300" y="226" fontSize="13" fill="#475569">c opposite C</text>
 </svg>;
}
