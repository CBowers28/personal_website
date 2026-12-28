/* eslint-disable @next/next/no-img-element -- small fixed-size logos, nothing to optimise */

// A company's name set with its real logo. Companies whose logo is a word use
// the word itself; the others get their symbol in front of the name.
// To drop a logo, delete its line here: the plain name shows instead.
// Heights are in em, so a mark always fits the text it sits in.
type Logo = { src: string; w: number; h: number; em: number; drop?: number; word?: boolean };
const LOGOS: Record<string, Logo> = {
  "The Feed": { src: "/logos/the-feed.svg", w: 164, h: 30, em: 0.8, word: true },
  "Morgan Stanley": { src: "/logos/morgan-stanley.svg", w: 1000, h: 144, em: 0.98, drop: 0.23, word: true },
  "Digital Markets Initiative": { src: "/logos/uf.svg", w: 166, h: 113, em: 0.8, drop: 0.03 },
  "Ruiz HCI Lab": { src: "/logos/ruiz-hci-lab.png", w: 104, h: 270, em: 1.3, drop: 0.26 },
  AlgoGators: { src: "/logos/algogators.svg", w: 100, h: 115, em: 0.95, drop: 0.08 },
};

export default function Mark({ name }: { name: string }) {
  const logo = LOGOS[name] ?? LOGOS[name.replace(" Investment Fund", "")];
  if (!logo) return <>{name}</>;
  const { src, w, h, em, drop = 0, word } = logo;
  const img = <img src={src} alt={word ? name : ""} width={w} height={h} style={{ height: `${em}em`, verticalAlign: `${-drop}em` }} />;
  return word ? <span className="fw-mark">{img}</span> : <span className="fw-mark"><span className="fw-symbol">{img}</span>{name}</span>;
}
