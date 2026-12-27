import {lessons,type SolutionStep} from "../lessonData";
export type LessonCard={id:string;section:string;kind:string;prompt:string;tex?:string;answer:string;explanation:string;graph?:string;steps?:SolutionStep[]};
const concepts:{section:string;prompt:string;answer:string;explanation:string;graph?:string}[]=[
 {section:"15.1",prompt:"What type of variation does the graph show?",answer:String.raw`y\propto x`,explanation:"A straight line through the origin has constant gradient.",graph:"direct"},
 {section:"15.1",prompt:"Can a direct variation constant be negative?",answer:String.raw`k<0\text{ is allowed}`,explanation:"The line slopes downwards through the origin.",graph:"negativeDirect"},
 {section:"15.2",prompt:"Which relationship does this curve illustrate?",answer:String.raw`xy=k,\quad y=\frac{k}{x}`,explanation:"The axes are never crossed; the product is constant.",graph:"inverse"},
 {section:"15.2",prompt:"Why is the origin excluded when y is plotted against 1/x?",answer:String.raw`\frac1x\ne0`,explanation:"No finite non-zero x has reciprocal zero.",graph:"inverseLine"},
 {section:"15.3",prompt:"Does joint variation add or multiply its varying factors?",answer:String.raw`z=kxy`,explanation:"Multiply the factors using one non-zero constant."},
 {section:"15.3",prompt:"Find the factor by which z changes when x triples and y doubles, if z varies directly as x and inversely as y.",answer:String.raw`\frac32`,explanation:"The direct factor is 3, and the inverse factor is 1/2."},
 {section:"15.4",prompt:"Which variation has a fixed term and a directly proportional term?",answer:String.raw`y=h+kx`,explanation:"Partial variation is a sum; the intercept represents the fixed term.",graph:"partial"},
 {section:"15.4",prompt:"How many independent equations are needed to find two unknown variation constants?",answer:String.raw`2`,explanation:"Use two independent sets of data and solve simultaneously."},
];
export const s5Chapter15LessonCards:LessonCard[]=lessons.flatMap(l=>[
 ...l.examples.map((e,i)=>({id:`S5-CH15-LESSON-${l.number}-EX${i+1}`,section:l.number,kind:"Worked example",prompt:e.prompt,tex:e.tex,answer:e.answer,explanation:e.steps.map(v=>v.text).join(" "),steps:e.title.toLowerCase().includes("percentage change")?e.steps:undefined})),
 ...l.practice.map((q,i)=>({id:`S5-CH15-LESSON-${l.number}-PR${i+1}`,section:l.number,kind:"Practice",prompt:q.prompt,tex:q.tex,answer:q.answer,explanation:q.work,steps:q.steps})),
 ...concepts.filter(c=>c.section===l.number).map((c,i)=>({...c,kind:"Concept",id:`S5-CH15-LESSON-${l.number}-CO${i+1}`}))
]);
