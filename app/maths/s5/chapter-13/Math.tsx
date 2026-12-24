import katex from "katex";
import "katex/dist/katex.min.css";
export default function MathText({tex,display=false}:{tex:string;display?:boolean}){
  return <span className={display?"mathDisplay":undefined} style={display?{display:"block",overflowX:"auto",maxWidth:"100%",padding:"4px 0"}:undefined} dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{displayMode:display,throwOnError:false,strict:false})}}/>;
}
