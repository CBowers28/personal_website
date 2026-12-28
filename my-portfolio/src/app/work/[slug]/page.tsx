import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import Figure from "@/components/Figure";
import Mark from "@/components/Mark";
import { WORK } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => WORK.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = WORK.find((x) => x.slug === slug);
  return w ? { title: `${w.name}, Christopher Bowers`, description: w.desc } : {};
}

// Drop public/work/<slug>.(jpg|png|webp|mp4|...) and it replaces this page's drawing.
const IMAGE = ["webp", "jpg", "jpeg", "png", "gif"];
const VIDEO = ["mp4", "webm"];
function mediaFor(slug: string) {
  const ext = [...IMAGE, ...VIDEO].find((e) => fs.existsSync(path.join(process.cwd(), "public", "work", `${slug}.${e}`)));
  return ext ? { src: `/work/${slug}.${ext}`, video: VIDEO.includes(ext) } : null;
}

export default async function Project({ params }: Props) {
  const { slug } = await params;
  const i = WORK.findIndex((w) => w.slug === slug);
  if (i < 0) notFound();
  const w = WORK[i];
  const next = WORK[(i + 1) % WORK.length];
  const media = mediaFor(slug);

  return (
    <Shell>
      <article className="fw-project">
        <header>
          <h1>{w.name}</h1>
          <p>{w.desc}</p>
        </header>

        {media?.video && <video className="fw-media" src={media.src} controls muted loop playsInline />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {media && !media.video && <img className="fw-media" src={media.src} alt={w.name} />}
        {!media && <Figure slug={slug} caption />}

        <div className="fw-body">
          <dl className="fw-facts">
            <div><dt>Where</dt><dd><Mark name={w.place} />{w.org.includes(",") && w.org.slice(w.org.indexOf(","))}</dd></div>
            <div><dt>When</dt><dd>{w.period}</dd></div>
            <div><dt>Built with</dt><dd>{w.tech.join(", ")}</dd></div>
            {(w.github || w.pdf) && (
              <div>
                <dt>Links</dt>
                {w.pdf && <dd><a href={w.pdf} target="_blank" rel="noreferrer">Read the paper</a></dd>}
                {w.github && <dd><a href={w.github} target="_blank" rel="noreferrer">Code on GitHub</a></dd>}
              </div>
            )}
          </dl>
          <div className="fw-prose">{w.story.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </article>

      <nav className="fw-next" aria-label="More work">
        <Link href={`/work/${next.slug}`}><span>Next</span> <strong>{next.name}</strong></Link>
        <Link href="/#work">All work</Link>
      </nav>
    </Shell>
  );
}
