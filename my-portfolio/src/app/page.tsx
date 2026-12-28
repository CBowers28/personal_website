import Link from "next/link";
import Shell from "@/components/Shell";
import Figure from "@/components/Figure";
import Icon from "@/components/Icon";
import Mark from "@/components/Mark";
import Tried from "@/components/Tried";
import { LEAD_WORK, MORE_WORK, ROLES } from "@/lib/content";

export default function Home() {
  return (
    <Shell current="home">
      <section className="fw-hello">
        <h1>I&rsquo;m Chris</h1>
        <div className="fw-prose">
          <p>
            These days I&rsquo;m in Boulder at <Link href="/about#the-feed">The Feed</Link>, which sells
            nutrition to endurance athletes, a lot of them cyclists like me. I work on the operations software, and I
            like it because the result is physical: boxes out the door, hours saved, a shelf that doesn&rsquo;t run empty.
          </p>
          <p>
            I&rsquo;m finishing a master&rsquo;s in computer science at UF too. I don&rsquo;t call myself an AI engineer,
            I just want to understand how these models work.
          </p>
          <p>
            Off the clock I&rsquo;m usually on the bike, and I volunteer with a few charities.
          </p>
          <p><Link href="/about">How I got here</Link></p>
        </div>
        <ul className="fw-places" aria-label="Where I’ve worked">
          {ROLES.map((r) => (
            <li key={r.slug}>
              <Link href={`/about#${r.slug}`}>
                <Mark name={r.company} />
                <span className="fw-meta">{r.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="fw-sec" aria-labelledby="work-h">
        <h2 id="work-h">Things I&rsquo;ve worked on</h2>
        <ul className="fw-lead">
          {LEAD_WORK.map((w) => (
            <li key={w.slug}>
              <Link href={`/work/${w.slug}`}>
                <Figure slug={w.slug} />
                <h3>{w.name}</h3>
                <p>{w.desc}</p>
                <p className="fw-meta">{w.place}, {w.year.toLowerCase()}</p>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="fw-rows">
          {MORE_WORK.map((w) => (
            <li key={w.slug}>
              <Link href={`/work/${w.slug}`} className="fw-row">
                <h3>{w.name}</h3>
                <p>{w.desc}</p>
                <p className="fw-meta">{w.year}</p>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="fw-sec" aria-labelledby="tried-h">
        <h2 id="tried-h">Other things I&rsquo;ve tried</h2>
        <Tried />
      </section>
    </Shell>
  );
}
