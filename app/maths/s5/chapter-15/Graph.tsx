type Spec={xmin:number;xmax:number;ymin:number;ymax:number;f:(x:number)=>number;split?:boolean;open?:boolean;axis?:string;label:string};
const specs:Record<string,Spec>={
 direct:{xmin:-4,xmax:4,ymin:-12,ymax:12,f:x=>3*x,label:"y = 3x"},
 negativeDirect:{xmin:-4,xmax:4,ymin:-8,ymax:8,f:x=>-2*x,label:"y = −2x"},
 square:{xmin:-4,xmax:4,ymin:-6,ymax:48,f:x=>3*x*x,label:"y = 3x²"},
 inverse:{xmin:-6,xmax:6,ymin:-12,ymax:12,f:x=>6/x,split:true,label:"y = 6/x"},
 negativeInverse:{xmin:-6,xmax:6,ymin:-12,ymax:12,f:x=>-6/x,split:true,label:"y = −6/x"},
 inverseLine:{xmin:-4,xmax:4,ymin:-12,ymax:12,f:x=>3*x,open:true,axis:"1/x",label:"y = 3(1/x)"},
 partial:{xmin:-4,xmax:4,ymin:-12,ymax:14,f:x=>1+3*x,label:"y = 1 + 3x"},
};
export default function Graph({g,reveal=true}:{g?:string|null;reveal?:boolean}){
 if(!g||!specs[g])return null;const q=specs[g],L=44,R=328,T=26,B=242;
 const X=(x:number)=>L+(x-q.xmin)/(q.xmax-q.xmin)*(R-L),Y=(y:number)=>B-(y-q.ymin)/(q.ymax-q.ymin)*(B-T);
 const spans=q.split?[[q.xmin,-.001],[.001,q.xmax]]:[[q.xmin,q.xmax]];
 const lines=spans.map(([a,b])=>{let path="",seen=false;for(let j=0;j<=800;j++){const x=a+(b-a)*j/800,y=q.f(x);if(y<q.ymin||y>q.ymax||!Number.isFinite(y)){seen=false;continue;}path+=(seen?"L":"M")+X(x).toFixed(2)+" "+Y(y).toFixed(2)+" ";seen=true;}return path;});
 const tx=Array.from({length:Math.floor(q.xmax-q.xmin)+1},(_,i)=>q.xmin+i),dy=q.ymax-q.ymin>30?12:4,ty=Array.from({length:Math.floor(q.ymax/dy)-Math.ceil(q.ymin/dy)+1},(_,i)=>(Math.ceil(q.ymin/dy)+i)*dy);
 return <figure style={{margin:"12px auto",maxWidth:500}}><svg role="img" aria-label={reveal?q.label:"Graph with labelled coordinate axes"} viewBox="0 0 360 270" style={{width:"100%",height:"auto",display:"block"}}>
 <rect x={L} y={T} width={R-L} height={B-T} fill="#f8fafc"/>
 {tx.map(x=><line key={x} x1={X(x)} x2={X(x)} y1={T} y2={B} stroke="#e1e8ee"/>)}
 {ty.map(y=><line key={y} x1={L} x2={R} y1={Y(y)} y2={Y(y)} stroke="#e1e8ee"/>)}
 <g stroke="#17202a" strokeWidth="1.4" fill="none"><path d={`M${L-5} ${Y(0)}H${R+8}l-6 -3m6 3l-6 3 M${X(0)} ${B+5}V${T-9}l-3 6m3 -6l3 6`}/></g>
 <g fill="#17202a" fontSize="10" textAnchor="middle">{tx.filter(x=>x!==0&&x%2===0).map(x=><g key={x}><path d={`M${X(x)} ${Y(0)-3}v6`} stroke="#17202a"/><text x={X(x)} y={Y(0)+15}>{x}</text></g>)}{ty.filter(y=>y!==0).map(y=><g key={y}><path d={`M${X(0)-3} ${Y(y)}h6`} stroke="#17202a"/><text textAnchor="end" x={X(0)-7} y={Y(y)+3}>{y}</text></g>)}<text x={X(0)-10} y={Y(0)+14}>O</text><text x={R+15} y={Y(0)-7}>{q.axis||"x"}</text><text x={X(0)+11} y={T-10}>y</text></g>
 {lines.map((d,i)=><path key={i} d={d} stroke="#087a60" strokeWidth="2.7" fill="none" strokeLinecap="round"/>)}{q.open&&<circle cx={X(0)} cy={Y(0)} r="4" fill="white" stroke="#087a60" strokeWidth="2"/>}
 {reveal&&<text x={R-2} y="15" fill="#17202a" fontSize="12" textAnchor="end">{q.label}</text>}
 </svg></figure>
}
