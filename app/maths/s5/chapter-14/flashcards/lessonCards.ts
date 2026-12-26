import {lessons} from "../lessonData";
import {graphs as G} from "../graphs";
import type {GraphSpec} from "../Graph";
export type LessonCard={id:string;section:string;kind:string;prompt:string;tex?:string;answer:string;explanation:string;graph?:GraphSpec};
const c=(section:string,id:number,kind:string,prompt:string,answer:string,explanation:string,tex?:string,graph?:GraphSpec):LessonCard=>({id:"S5-CH14-LESSON-"+section+"-"+String(id).padStart(3,"0"),section,kind,prompt,answer,explanation,tex,graph});
export const s5Chapter14LessonCards:LessonCard[]=[
...lessons.flatMap(l=>l.topics.flatMap(t=>t.examples).map((e,i)=>c(l.number,i+1,"Worked Example Recall",e.question,e.answer,e.steps.join(" "),e.tex,e.g))),
c("14.1",11,"Common Mistake","A student says a negative discriminant means every quadratic inequality has no solution. Is this correct?","\\text{No}","For an upward parabola with no real roots, f(x)>0 is true everywhere.",undefined,G.positive),
c("14.1",12,"Short Practice","Solve the inequality.","x\\ne4","A square is positive everywhere except at its root.","(x-4)^2>0"),
c("14.1",13,"Concept","For a downward parabola with distinct roots α<β, where is the function positive?","\\alpha<x<\\beta","The graph is above the x-axis between its roots."),
c("14.1",14,"Common Mistake","Do the endpoints belong in the solution?","\\text{No}","Strict inequalities exclude the roots.","x^2-9<0"),
c("14.2",11,"Short Practice","Use the given graph on −3≤x≤3 to solve f(x)<1.","-3\\le x<-2\\ \\text{or}\\ 0<x<2","Read regions below the orange line. The left domain endpoint is included.",undefined,{...G.cubic,solution:[{lo:-3,hi:-2,lc:true},{lo:0,hi:2}]}),
c("14.2",12,"Concept","What coordinates give the solutions of f(x)=k?","x\\text{-coordinates}","Read the horizontal coordinates of intersections of y=f(x) and y=k."),
c("14.2",13,"Common Mistake","May you extend an arbitrary given graph's solution beyond its displayed domain?","\\text{No}","Only draw conclusions within the supplied domain unless additional information justifies extrapolation."),
c("14.2",14,"Short Practice","Find the physical domain of the open-box model.","0<x<5","Height and base side must both be strictly positive.","V=x(10-2x)^2")
];
