import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/Shell";
import Icon from "@/components/Icon";
import Mark from "@/components/Mark";
import OpenFromHash from "@/components/OpenFromHash";
import Portrait from "@/components/Portrait";
import { RESUME, ROLES } from "@/lib/content";

export const metadata: Metadata = { title: "About, Christopher Bowers" };

export default function About() {
  return (
    <Shell current="about">
      <OpenFromHash />
      <article className="fw-about">
        <h1>How I got here</h1>
        <Portrait />
        <div className="fw-prose">
          <p>
            I started in finance because I liked the idea of decisions made purely by the numbers. That got me
            to <a href="#morgan-stanley">Morgan Stanley</a> and <a href="#algogators">AlgoGators</a>, UF&rsquo;s
            student trading fund.
          </p>
          <p>
            Research came next: eye tracking for a <Link href="/work/nasa-eye-tracking">NASA-funded project</Link> and
            shared-gaze AR studies at the <a href="#ruiz-hci-lab">Ruiz HCI Lab</a>, which turned into
            a <a href="/papers/self-gaze-ar.pdf" target="_blank" rel="noreferrer">paper at IEEE ISMAR 2025</a>.
          </p>
          <p>
            Now I&rsquo;m at <a href="#the-feed">The Feed</a>, finishing the master&rsquo;s alongside it. The formal
            version of all this is in the <a href={RESUME} target="_blank" rel="noreferrer">résumé</a>.
          </p>
        </div>
      </article>

      <section id="experience" className="fw-sec" aria-labelledby="exp-h">
        <h2 id="exp-h">Where I&rsquo;ve worked</h2>
        <div className="fw-rows">
          {ROLES.map((r) => (
            <details key={r.slug} id={r.slug} className="fw-role">
              <summary className="fw-row">
                <h3><Mark name={r.company} /></h3>
                <span>{r.role}</span>
                <span className="fw-meta">{r.period}</span>
                <Icon name="plus" />
              </summary>
              <div className="fw-role-body">
                <p>{r.summary}</p>
                {r.work.length > 0 && (
                  <p className="fw-role-work">
                    {r.work.map((w) => <Link key={w.slug} href={`/work/${w.slug}`}>{w.name}</Link>)}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>
    </Shell>
  );
}
