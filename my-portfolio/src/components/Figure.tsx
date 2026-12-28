// One small drawing per lead project. Each explains something the write-up
// says, so the page works without photos or screenshots. They draw only with
// the theme's tokens. Colour marks only the point of each drawing.
import type { ReactNode } from "react";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Capacity doubled (24 bays, then 24 more); an order takes 30% less time. Blue is the new part. */
function Warehouse() {
  const bays = (x0: number, cls: string) =>
    range(24).map((i) => <rect key={i} className={cls} x={x0 + (i % 6) * 32} y={42 + Math.floor(i / 6) * 24} width={26} height={18} />);
  return (
    <>
      <g>{bays(40, "f-mid")}</g>
      <g>{bays(254, "f-blue")}</g>
      <text x={40} y={158}>Capacity before</text>
      <text x={254} y={158}>Added</text>
      <text x={40} y={204}>Time per order, before</text>
      <rect className="f-mid" x={40} y={212} width={400} height={10} />
      <text x={40} y={250}>Now</text>
      <rect className="f-blue" x={40} y={258} width={280} height={10} />
    </>
  );
}

/** Three things we may know about a person become one ranked list. */
function Recommender() {
  return (
    <>
      <text x={34} y={95}>Strava profile</text>
      <text x={34} y={155}>Preferences</text>
      <text x={34} y={215}>Past orders</text>
      <path className="s-line" d="M168 90 C200 90 200 150 226 150 M168 150 H226" />
      <path className="s-line s-dash" d="M168 210 C200 210 200 150 226 150" />
      <circle className="f-ink" cx={240} cy={150} r={14} />
      <path className="s-line" d="M254 150 H284 M277 143 L284 150 L277 157" />
      <text x={306} y={62}>Ranked list</text>
      {[136, 108, 84, 62, 44].map((w, i) => (
        <rect key={w} className={i === 0 ? "f-orange" : "f-mid"} x={306} y={78 + i * 34} width={w} height={16} />
      ))}
    </>
  );
}

const MARKERS = ["1011010011100101", "0110110100111010", "1100011110010110", "0101101011001011"];
/** Cockpit instruments with markers round them, and one path of glances across. */
function Gaze() {
  const at = [[92, 62], [352, 62], [92, 202], [352, 202]];
  const path = [[172, 118, 6], [212, 172, 9], [262, 124, 5], [306, 150, 13], [270, 208, 7]];
  return (
    <>
      <rect className="s-line" x={76} y={46} width={328} height={208} />
      <circle className="s-soft" cx={194} cy={150} r={46} />
      <path className="s-soft" d="M194 150 L162 132 M194 112 V104 M156 150 H148 M232 150 H240 M194 188 V196" />
      <rect className="s-soft" x={266} y={106} width={76} height={88} />
      <path className="s-soft" d="M280 128 H328 M280 150 H328 M280 172 H328" />
      {at.map(([x, y], m) => (
        <g key={m}>
          <rect className="f-ink" x={x} y={y} width={36} height={36} />
          {range(16).map((i) => MARKERS[m][i] === "1" && <rect key={i} className="f-bg f-sharp" x={x + 6 + (i % 4) * 6} y={y + 6 + Math.floor(i / 4) * 6} width={6} height={6} />)}
        </g>
      ))}
      <polyline className="s-line s-orange" points={path.map(([x, y]) => `${x},${y}`).join(" ")} />
      {path.map(([x, y, r]) => <circle key={x} className="f-orange" cx={x} cy={y} r={r} />)}
    </>
  );
}

/** The study: a pair either side of a table, sorting what moves along it. */
function SelfGaze() {
  const table = (x: number, both: boolean) => (
    <g>
      <text x={x} y={32}>{both ? "Both gazes" : "Partner’s gaze"}</text>
      <circle className="s-line s-blue" cx={x + 90} cy={74} r={14} />
      <text x={x + 114} y={79}>Partner</text>
      <rect className="s-line" x={x} y={104} width={180} height={112} />
      {range(8).map((i) => <rect key={i} className="f-mid" x={x + 16 + (i % 4) * 41 + (i > 3 ? 5 : 0)} y={i > 3 ? 176 : 124} width={20} height={20} />)}
      <circle className="f-orange" cx={x + 90} cy={246} r={15} />
      <text x={x + 114} y={251}>You</text>
      <path className="s-line s-blue" d={`M${x + 97} 86 L${x + 134} 121`} />
      <circle className="s-line s-blue" cx={x + 149} cy={134} r={19} />
      {both && <path className="s-line s-dash s-orange" d={`M${x + 82} 233 L${x + 48} 198`} />}
      {both && <circle className="s-line s-dash s-orange" cx={x + 31} cy={186} r={19} />}
    </g>
  );
  return <g transform="translate(0 6)">{table(34, false)}{table(266, true)}</g>;
}

const FIGURES: Record<string, { draw: () => ReactNode; alt: string; caption: string }> = {
  "feed-warehouse-expansion": { draw: Warehouse, alt: "Two equal blocks of storage bays, capacity before and the same again added, above two bars showing time per order before and now, the second 30% shorter.", caption: "Twice the capacity, and an order goes out in about 30% less time." },
  "strava-recommender": { draw: Recommender, alt: "Strava profile, preferences and past orders lead into one point, which leads to a ranked list.", caption: "What we know about someone goes in, and a ranked list of categories and brands comes out. Past orders count too, when there are any." },
  "nasa-eye-tracking": { draw: Gaze, alt: "A cockpit display with a square marker in each corner and a line joining five glances across its instruments.", caption: "The markers tell the software where the display is, so it can work out where on it the pilot is looking." },
  "self-gaze-ar": { draw: SelfGaze, alt: "Two tables with a partner on one side and you on the other. In the first only the partner’s gaze is drawn, in the second both are.", caption: "Pairs sorted virtual recycling as it moved along a table between them. The study compared seeing only your partner’s gaze with seeing your own as well." },
};

/** With `caption`, it is a real figure. Without, it is decoration beside text that says the same thing. */
export default function Figure({ slug, caption = false }: { slug: string; caption?: boolean }) {
  const fig = FIGURES[slug];
  if (!fig) return null;
  const label = caption ? { role: "img", "aria-label": fig.alt } : { "aria-hidden": true };
  const drawing = <div className="fw-fig"><svg viewBox="0 0 480 300" focusable="false" {...label}>{fig.draw()}</svg></div>;
  return caption ? <figure>{drawing}<figcaption>{fig.caption}</figcaption></figure> : drawing;
}
