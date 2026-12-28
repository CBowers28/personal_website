// Everything else he has had a go at: one small drawing and one line each.
// The facts come from the project notes in lib/projects.ts. To add one,
// draw it in a 96 by 72 box with the classes in globals.css and give it
// one spot of colour. `left` is where the drawing starts, so it lines up with the text.
import type { ReactNode } from "react";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const hex = range(6).map((i) => [48 + 27 * Math.cos((i * Math.PI) / 3), 36 + 27 * Math.sin((i * Math.PI) / 3)].map((v) => +v.toFixed(1)));

const TRIED: { name: string; line: string; left: number; draw: ReactNode }[] = [
  {
    name: "Teaching a model to tutor",
    line: "I retrained Mistral-7B for my LLMs course, mostly to see how these models learn.",
    left: 5,
    draw: (
      <>
        {[14, 36, 58].flatMap((a) => [14, 36, 58].map((b) => <path key={`${a}${b}`} className="s-soft" d={`M12 ${a} L48 ${b}`} />))}
        {[14, 36, 58].map((b) => <path key={b} className="s-soft" d={`M48 ${b} L84 36`} />)}
        <path className="s-line s-orange" d="M12 58 L48 14 L84 36" />
        {[[12, 14], [12, 36], [48, 36], [48, 58]].map(([x, y]) => <circle key={`${x}${y}`} className="s-line f-bg" cx={x} cy={y} r={5} />)}
        {[[12, 58], [48, 14], [84, 36]].map(([x, y]) => <circle key={`${x}${y}`} className="f-orange" cx={x} cy={y} r={6} />)}
      </>
    ),
  },
  {
    name: "File sharing from scratch",
    line: "A BitTorrent-style network in Python, with six simulated computers swapping pieces.",
    left: 14,
    draw: (
      <>
        {hex.flatMap(([x, y], i) => hex.slice(i + 1).map(([p, q], j) => <path key={`${i}${j}`} className="s-soft" d={`M${x} ${y} L${p} ${q}`} />))}
        <path className="s-line s-blue" d={`M${hex[3]} L${hex[5]}`} />
        {hex.map(([x, y], i) => <circle key={i} className={i === 3 || i === 5 ? "f-blue" : "s-line f-bg"} cx={x} cy={y} r={6} />)}
      </>
    ),
  },
  {
    name: "Risk rules for a trading fund",
    line: "Stop-losses and alerts, so it could react to a bad market as it happened.",
    left: 5,
    draw: (
      <>
        <path className="s-soft s-dash" d="M6 52 H90" />
        <path className="s-line" d="M6 26 L18 16 L28 24 L40 10 L52 28 L60 22 L74 52" />
        <circle className="f-orange" cx={74} cy={52} r={6} />
      </>
    ),
  },
  {
    name: "Client reviews in C++",
    line: "A program for the quarterly reviews people had been putting together by hand.",
    left: 23,
    draw: (
      <>
        <rect className="s-soft f-bg" x={38} y={5} width={40} height={52} />
        <rect className="s-soft f-bg" x={31} y={10} width={40} height={52} />
        <rect className="s-line f-bg" x={24} y={15} width={40} height={52} />
        <path className="s-line" d="M32 26 H48 M32 34 H56" />
        {[8, 13, 18].map((h, i) => <rect key={h} className="f-blue" x={33 + i * 8} y={59 - h} width={5} height={h} />)}
      </>
    ),
  },
  {
    name: "Fuel plans by the hour",
    line: "Put in your workout and it tells you the carbs, fluid and sodium for each hour.",
    left: 34,
    draw: (
      <>
        <path className="f-orange" d="M35 40 H61 V62 Q61 66 57 66 H39 Q35 66 35 62 Z" />
        <path className="s-line" d="M35 26 Q35 20 41 18 H55 Q61 20 61 26 V62 Q61 66 57 66 H39 Q35 66 35 62 Z M41 18 V11 H55 V18 M45 11 V6 H51 V11" />
        <path className="s-line" d="M67 30 H73 M67 42 H73 M67 54 H73" />
      </>
    ),
  },
  {
    name: "Catching late orders",
    line: "My first model was mostly wrong, so I threw it out and checked the promised date instead.",
    left: 15,
    draw: (
      <>
        <rect className="s-line" x={16} y={20} width={46} height={44} />
        <path className="s-line" d="M16 33 H62 M39 20 V33" />
        <circle className="s-line s-blue f-bg" cx={65} cy={24} r={15} />
        <path className="s-line s-blue" d="M65 15 V24 L71 28" />
      </>
    ),
  },
  {
    name: "Putting products in order",
    line: "What someone buys again turned out to be the best clue by far.",
    left: 13,
    draw: (
      <>
        {[8, 38, 53].map((y, i) => <rect key={y} className="s-line" x={14} y={y} width={[46, 38, 30][i]} height={10} />)}
        <rect className="f-orange" x={24} y={23} width={46} height={10} />
        <path className="s-line s-orange" d="M82 40 V14 M76 20 L82 14 L88 20" />
      </>
    ),
  },
  {
    name: "AI that opens up",
    line: "A study of whether people trust an AI companion more when it tells them about itself.",
    left: 7,
    draw: (
      <>
        <path className="s-line" d="M12 8 H58 Q62 8 62 12 V32 Q62 36 58 36 H26 L18 44 V36 H12 Q8 36 8 32 V12 Q8 8 12 8 Z" />
        <path className="s-line" d="M17 18 H52 M17 26 H42" />
        <path className="f-blue" d="M46 44 H84 Q88 44 88 48 V58 Q88 62 84 62 H82 V69 L75 62 H46 Q42 62 42 58 V48 Q42 44 46 44 Z" />
      </>
    ),
  },
  {
    name: "What students make of AI",
    line: "Research on how they use it and where they trust it. I’m one of them too.",
    left: 7,
    draw: (
      <>
        {[1, 3, 2].flatMap((pick, r) => range(5).map((i) => (
          <circle key={`${r}${i}`} className={i === pick ? "f-orange" : "s-line"} cx={14 + i * 17} cy={14 + r * 22} r={i === pick ? 6.5 : 5.5} />
        )))}
      </>
    ),
  },
  {
    name: "A joke workout app",
    line: "It hands out cycling workouts no coach would sign off on.",
    left: 3,
    draw: (
      <>
        {[14, 22, 14, 26, 14].map((h, i) => <rect key={i} className="s-line" x={8 + i * 13} y={64 - h} width={9} height={h} />)}
        <rect className="f-blue" x={74} y={4} width={12} height={60} />
        <path className="s-line" d="M4 68 H92" />
      </>
    ),
  },
];

export default function Tried() {
  return (
    <ul className="fw-tried">
      {TRIED.map((t) => (
        <li key={t.name}>
          <svg viewBox={`${t.left} 0 96 72`} aria-hidden="true" focusable="false">{t.draw}</svg>
          <div>
            <h3>{t.name}</h3>
            <p>{t.line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
