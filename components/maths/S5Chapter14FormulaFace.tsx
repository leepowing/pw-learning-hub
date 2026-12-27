import katex from "katex";
import { s5Chapter14FormulaSpecs } from "../../data/maths/flashcards/s5chapter14Formulas";

export function isS5Chapter14FormulaCard(id: string): boolean {
  return s5Chapter14FormulaSpecs.some(card => card.id === id);
}
function MathText({tex, display = false}: {tex: string; display?: boolean}) {
  return <span style={{display: display ? "block" : "inline-block"}} dangerouslySetInnerHTML={{
    __html: katex.renderToString(tex, {displayMode: display, throwOnError: true, strict: "error"}),
  }} />;
}
export default function S5Chapter14FormulaFace({id, face}: {id: string; face: "front" | "back"}) {
  const card = s5Chapter14FormulaSpecs.find(item => item.id === id);
  if (!card) return null;
  return <div style={{width:"100%", minWidth:0, maxWidth:640, margin:"0 auto", color:"#172d50", textAlign:"center"}}>
    <h2 style={{fontSize:"clamp(20px, 3.7vw, 25px)", margin:"6px 0 12px", lineHeight:1.25}}>{card.title}</h2>
    <div style={{fontSize:"clamp(12px, 2.8vw, 17px)", overflowX:"auto", color:"#263648"}}>
      <MathText tex={card.condition} display />
      <MathText tex={card.given} display />
    </div>
    {face === "front" ? <>
      {/* Trusted static SVG emitted by the approved mathematical graph generator. */}
      <div dangerouslySetInnerHTML={{__html:card.svg}} />
      <p style={{fontSize:16, fontWeight:700, margin:"14px 0 6px"}}>State the solution sets.</p>
      <div style={{display:"grid", gridTemplateColumns:"repeat(2,minmax(0,1fr))", gap:10, maxWidth:400, margin:"auto"}}>
        {card.rows.map(([question]) => <div key={question} style={{background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:10, padding:8}}><MathText tex={question} /></div>)}
      </div>
    </> : <div style={{overflowX:"auto", marginTop:20}}>
      <table aria-label="Solution sets" style={{borderCollapse:"collapse", width:"100%", background:"#fff", textAlign:"left", fontSize:"clamp(13px, 2.8vw, 17px)"}}>
        <thead><tr style={{background:"#f1f5f9"}}>
          <th scope="col" style={{border:"1px solid #e2e8f0", padding:"10px 8px"}}>Inequality</th>
          <th scope="col" style={{border:"1px solid #e2e8f0", padding:"10px 8px"}}>Solution set</th>
        </tr></thead>
        <tbody>{card.rows.map(([question,answer]) => <tr key={question}>
          <td style={{border:"1px solid #e2e8f0", padding:"12px 8px"}}><MathText tex={question}/></td>
          <td style={{border:"1px solid #e2e8f0", padding:"12px 8px"}}><MathText tex={answer}/></td>
        </tr>)}</tbody>
      </table>
    </div>}
  </div>;
}
