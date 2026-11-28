"use client";

import React from "react";

/** Chapter 6.4 only: both trig curves on the same axes, in degrees. */
export default function SineCosineCombinedGraph() {
  const left = 55;
  const right = 625;
  const originY = 143;
  const amplitude = 93;
  const xFor = (degrees: number) => left + ((right - left) * degrees) / 360;
  const yFor = (value: number) => originY - amplitude * value;
  const pathFor = (fn: (radians: number) => number) =>
    Array.from({ length: 361 }, (_, degrees) => {
      const x = xFor(degrees).toFixed(2);
      const y = yFor(fn((degrees * Math.PI) / 180)).toFixed(2);
      return `${degrees === 0 ? "M" : "L"}${x} ${y}`;
    }).join(" ");

  return (
    <figure style={{ maxWidth: 760, margin: "22px auto", width: "100%" }}>
      <div style={{ width: "100%", overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <svg
          viewBox="0 0 680 307"
          role="img"
          aria-label="Combined graph of y equals sine theta and y equals cosine theta from zero to 360 degrees"
          style={{ display: "block", width: "100%", minWidth: 540, height: "auto" }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>Sine and cosine on the same axes, 0°–360°</title>
          <desc>The sine curve starts at 0. The cosine curve starts at 1. Both have period 360° and range from −1 to 1.</desc>
          {([0, 90, 180, 270, 360] as const).map((degrees) => (
            <g key={degrees}>
              <line x1={xFor(degrees)} x2={xFor(degrees)} y1="31" y2="246" stroke="#e2e8f0" strokeWidth="1" />
              <line x1={xFor(degrees)} x2={xFor(degrees)} y1={originY - 5} y2={originY + 5} stroke="#334155" strokeWidth="1.5" />
              <text x={xFor(degrees)} y="265" fill="#334155" textAnchor="middle" fontSize="15">{degrees}°</text>
            </g>
          ))}
          {([-1, 0, 1] as const).map((value) => (
            <g key={value}>
              {value !== 0 && <line x1={left} x2={right} y1={yFor(value)} y2={yFor(value)} stroke="#e2e8f0" />}
              <text x="40" y={yFor(value) + 5} textAnchor="end" fontSize="15" fill="#334155">{value}</text>
            </g>
          ))}
          <line x1={left} x2="647" y1={originY} y2={originY} stroke="#334155" strokeWidth="1.7" />
          <line x1={left} x2={left} y1="26" y2="246" stroke="#334155" strokeWidth="1.7" />
          <text x="660" y={originY + 5} fill="#334155" fontSize="16">θ</text>
          <text x="47" y="20" fill="#334155" fontSize="16">y</text>
          <path d={pathFor(Math.sin)} stroke="#047857" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={pathFor(Math.cos)} stroke="#2563eb" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g fontSize="16" fontWeight="600">
            <line x1="120" x2="155" y1="293" y2="293" stroke="#047857" strokeWidth="4" />
            <text x="163" y="298" fill="#047857">y = sin θ</text>
            <line x1="366" x2="401" y1="293" y2="293" stroke="#2563eb" strokeWidth="4" />
            <text x="409" y="298" fill="#2563eb">y = cos θ</text>
          </g>
        </svg>
      </div>
      <figcaption style={{ color: "#475569", textAlign: "center", fontSize: 14, marginTop: 10 }}>
        θ is measured in degrees. Both curves have period 360° and range −1 to 1.
      </figcaption>
    </figure>
  );
}
