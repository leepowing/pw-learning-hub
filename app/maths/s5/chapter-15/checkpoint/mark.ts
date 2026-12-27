import type {Calc} from "./data";
const decimal=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
export function numberValue(value:string,percent=false):number|null{
 let v=value.trim().replace(/−/g,"-");if(percent&&v.endsWith("%"))v=v.slice(0,-1).trim();
 const parts=v.split("/").map(x=>x.trim());if(parts.length>2||parts.some(x=>!decimal.test(x)))return null;
 const n=parts.length===2?Number(parts[0])/Number(parts[1]):Number(parts[0]);return Number.isFinite(n)?n:null;
}
const same=(a:number,b:number)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b));
export function correct(q:Calc,value:string):boolean{
 if(q.kind==="mcq")return value===String(q.expected);
 if(q.kind==="number"){const n=numberValue(value,q.percent);return n!==null&&same(n,q.expected);}
 const v=value.trim().replace(/^x\s*=\s*/i,"");let raw:number[]|null=null;
 if(v.startsWith("±")||v.startsWith("+/-")){const n=numberValue(v.replace(/^(?:±|\+\/-)/,""));if(n!==null&&n>=0)raw=[-n,n];}
 else{const parts=v.split(/[,;，]|\s+or\s+/i).map(s=>numberValue(s));if(parts.every(s=>s!==null))raw=parts as number[];}
 return !!raw&&raw.length===q.expected.length&&raw.sort((a,b)=>a-b).every((n,i)=>same(n,[...q.expected].sort((a,b)=>a-b)[i]));
}
