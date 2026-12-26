import type { GraphSpec } from "./Graph";
import {interval as I,whole} from "./intervals";
export const Q=(poly:number[],label:string,x:GraphSpec["x"],y:GraphSpec["y"],roots:number[],solution:GraphSpec["solution"],rootLabels?:string[]):GraphSpec=>({polynomial:poly,label,x,y,roots,solution,rootLabels,yStep:2});
export const graphs={
 distinct:Q([1,1,-6],"y = x² + x − 6",[-5,4],[-8,10],[-3,2],[I(-3,2,true,true)]),
 down:Q([-1,0,4],"y = 4 − x²",[-4,4],[-8,6],[-2,2],[I(null,-2),I(2,null)]),
 fractional:Q([2,-3,-2],"y = 2x² − 3x − 2",[-3,4],[-6,12],[-.5,2],[I(null,-.5),I(2,null)],["−½","2"]),
 surd:Q([1,-2,-1],"y = x² − 2x − 1",[-3,5],[-4,10],[1-Math.sqrt(2),1+Math.sqrt(2)],[I(1-Math.sqrt(2),1+Math.sqrt(2))],["1−√2","1+√2"]),
 positive:Q([1,-4,5],"y = x² − 4x + 5",[-1,5],[-2,10],[],whole),
 tangent:Q([1,2,1],"y = (x + 1)²",[-4,3],[-2,10],[-1],[I(-1,-1,true,true)]),
 negTangent:Q([-1,4,-4],"y = −(x − 2)²",[-2,5],[-12,2],[2],[I(null,2),I(2,null)]),
 integer:Q([1,-1,-12],"y = x² − x − 12",[-5,6],[-14,12],[-3,4],[I(-3,4)]),
 cubic:{polynomial:[1,0,-4,1],label:"y = x³ − 4x + 1",x:[-3,3],y:[-7,9],yStep:2,k:1,roots:[-2,0,2],solution:[I(-2,0,true,true),I(2,3,true,true)]} as GraphSpec,
 cube:{polynomial:[1,0,0,0],label:"y = x³",x:[-3,3],y:[-10,10],yStep:2,k:8,roots:[2],solution:[I(2,null)]} as GraphSpec,
 wave:{wave:true,label:"y = f(x)",x:[0,360],y:[-1.5,1.5],xStep:45,yStep:.5,k:.5,roots:[15,75,195,255],solution:[I(15,75,true,true),I(195,255,true,true)]} as GraphSpec,
 domain:{polynomial:[1,-2,0],label:"y = x² − 2x",x:[0,4],y:[-2,10],k:0,roots:[0,2],solution:[I(0,2,true,false)]} as GraphSpec,
 box:{polynomial:[4,-16,16,0],label:"V = x(4 − 2x)²",x:[0,3],y:[-1,8],xStep:.5,yStep:1,k:4,roots:[(3-Math.sqrt(5))/2,1,(3+Math.sqrt(5))/2],rootLabels:["0.4","1.0","2.6"],solution:[I((3-Math.sqrt(5))/2,1)],domain:[0,2]} as GraphSpec,
 } satisfies Record<string,GraphSpec>;
