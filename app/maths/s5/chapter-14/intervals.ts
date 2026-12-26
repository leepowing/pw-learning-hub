export type Interval = { lo: number | null; hi: number | null; lc?: boolean; hc?: boolean };
export const interval = (lo: number | null, hi: number | null, lc = false, hc = false): Interval => ({lo,hi,lc:lo!==null&&lc,hc:hi!==null&&hc});
export const whole = [interval(null,null)];
const lower = (r:Interval)=>r.lo??-Infinity;
const upper = (r:Interval)=>r.hi??Infinity;
export function normalize(ranges:Interval[]):Interval[] {
  const sorted = ranges.filter(r=>lower(r)<upper(r)||(lower(r)===upper(r)&&r.lc&&r.hc)).map(r=>interval(r.lo,r.hi,!!r.lc,!!r.hc)).sort((a,b)=>lower(a)-lower(b)||Number(b.lc)-Number(a.lc));
  const out:Interval[]=[];
  for(const r of sorted){
    const last=out[out.length-1];
    if(!last || lower(r)>upper(last) || (lower(r)===upper(last)&&!last.hc&&!r.lc)){out.push({...r});continue;}
    if (upper(r)>upper(last)){last.hi=r.hi;last.hc=r.hc;} else if(upper(r)===upper(last)){last.hc=!!last.hc||!!r.hc;}
  }
  return out;
}
export function intersect(a:Interval[],b:Interval[]):Interval[]{
  const result:Interval[]=[];
  for(const x of a)for(const y of b){
    const lo=Math.max(lower(x),lower(y)),hi=Math.min(upper(x),upper(y));
    const lc=(lo!==lower(x)||!!x.lc)&&(lo!==lower(y)||!!y.lc);
    const hc=(hi!==upper(x)||!!x.hc)&&(hi!==upper(y)||!!y.hc);
    if(lo<hi||(lo===hi&&lc&&hc))result.push(interval(lo===-Infinity?null:lo,hi===Infinity?null:hi,lc,hc));
  }
  return normalize(result);
}
export function numberValue(s:string):number|null{
  const p=s.trim().replace(/−/g,"-");
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(p))return null;
  const [n,d]=p.split("/").map(Number);const v=d===undefined?n:n/d;return Number.isFinite(v)?v:null;
}
const opReverse:Record<string,string>={"<":">",">":"<","<=":">=",">=":"<=","=":"="};
function atom(s:string):Interval[]|null{
  const m=s.match(/^(.+?)(<=|>=|<|>|=)(.+)$/);if(!m)return null;
  let [,a,op,b]=m; if(a!=="x"&&b==="x"){[a,b]=[b,a];op=opReverse[op];}
  if(a!=="x")return null;const n=numberValue(b);if(n===null)return null;
  if(op==="=")return [interval(n,n,true,true)];
  if(op.startsWith("<"))return [interval(null,n,false,op==="<=")];
  return [interval(n,null,op===">=",false)];
}
export function parseSet(raw:string):Interval[]|null{
  const s=raw.trim().toLowerCase().replace(/−/g,"-").replace(/≤/g,"<=").replace(/≥/g,">=").replace(/\s+/g,"").replace(/∪/g,"or").replace(/∩/g,"and").replace(/\\leq?/g,"<=").replace(/\\geq?/g,">=");
  if(["nosolution","none","∅","emptyset"].includes(s))return [];
  if(["allrealnumbers","allreal","r","ℝ","allreals"].includes(s))return whole;
  if(!s||s.length>160)return null;
  const excluded=s.match(/^x(?:!=|≠)(.+)$/);
  if(excluded){const n=numberValue(excluded[1]);return n===null?null:[interval(null,n),interval(n,null)];}
  if(s==="x∈ℝ"||s==="x∈r"||s==="x\\in\\mathbb{r}")return whole;
  const branches=s.split("or");let out:Interval[]=[];
  for(const branch of branches){let range=whole;
    for(const term of branch.split("and")){
      const im=term.match(/^([\[(])([^,]+),([^,]+)([\])])$/);
      let piece:Interval[]|null;
      if(im){const lo=im[2]==="-∞"||im[2]==="-infinity"?null:numberValue(im[2]),hi=["∞","+∞","infinity","+infinity"].includes(im[3])?null:numberValue(im[3]);if((lo===null&&!["-∞","-infinity"].includes(im[2]))||(hi===null&&!["∞","+∞","infinity","+infinity"].includes(im[3])))return null;if((lo===null&&im[1]==="[")||(hi===null&&im[4]==="]"))return null;piece=[interval(lo,hi,im[1]==="[",im[4]==="]")];}
      else{const chain=term.match(/^(.+?)(<=|>=|<|>)x(<=|>=|<|>)(.+)$/);
        if(chain){const a=atom(chain[1]+chain[2]+"x"),b=atom("x"+chain[3]+chain[4]);piece=a&&b?intersect(a,b):null;}else piece=atom(term);}
      if(piece===null)return null;range=intersect(range,piece);
    }out=out.concat(range);
  }return normalize(out);
}
export function equalSets(a:Interval[],b:Interval[]){
  const x=normalize(a),y=normalize(b);return x.length===y.length&&x.every((r,i)=>{const s=y[i];return (r.lo===s.lo||(r.lo!==null&&s.lo!==null&&Math.abs(r.lo-s.lo)<1e-9))&&(r.hi===s.hi||(r.hi!==null&&s.hi!==null&&Math.abs(r.hi-s.hi)<1e-9))&&!!r.lc===!!s.lc&&!!r.hc===!!s.hc;});
}
