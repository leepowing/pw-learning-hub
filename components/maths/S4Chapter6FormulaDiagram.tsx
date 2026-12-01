import Image from "next/image";

/** Only card 1 benefits from a coordinate sketch; other cards intentionally remain text-only. */
export default function S4Chapter6FormulaDiagram({ id }: { id: string }) {
  if (id !== "s4-c6-formula-01") return null;
  return (
    <div style={{ width: "100%", maxWidth: 520, margin: "0 auto 10px" }}>
      <Image
        src="/maths/s4/chapter-6/formula-diagrams/S4-C6-F01.svg"
        alt="Coordinate axes with P(x,y), OP labelled r, and angle theta"
        width={520}
        height={285}
        style={{ width: "100%", height: "auto", objectFit: "contain" }}
        unoptimized
      />
    </div>
  );
}
