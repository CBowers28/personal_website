// ─── What the pages show ────────────────────────────────────────────
// Everything comes from projects.ts; this file only picks and tidies it.
import { EXPERIENCE, FEATURED, PROJECTS } from "@/lib/projects";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Start of "May 2026 – Present" as a number that sorts by date. */
const startOf = (period: string) => {
  const [month, year] = period.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month);
};

/** Curly apostrophes for display; the data keeps straight ones. */
const curl = (s: string) => s.replace(/(^|[\s(,])'/g, "$1‘").replace(/'/g, "’");

/** "May 2024 – Aug 2024" reads as "May to Aug 2024", and "Present" as "now". */
const clean = (period: string) =>
  period.replace(/\s*[–—]\s*/, " to ").replace("Present", "now").replace(/^(\w+) (20\d\d) to (\w+ \2)$/, "$1 to $3");

/** The write-up as three short paragraphs: what it was, how it works, how it turned out. */
function paragraphs(text: string): string[] {
  const s = curl(text).split(/(?<=[.?!]) (?=[A-Z])/);
  return s.length < 3 ? s : [s[0], s.slice(1, -1).join(" "), s[s.length - 1]];
}

/** "Since 2024" for something still going, "2024" for something finished. */
const span = (period: string) => {
  const first = period.match(/20\d\d/)?.[0] ?? "";
  return period.includes("Present") ? `Since ${first}` : first;
};

export type Work = {
  slug: string; name: string; desc: string; story: string[];
  place: string; org: string; period: string; year: string;
  tech: string[]; github: string | null; pdf: string | null;
};

/** The published projects, best first. The list itself is FEATURED in projects.ts. */
export const WORK: Work[] = FEATURED.flatMap((slug) => PROJECTS.filter((p) => p.slug === slug)).map((p) => {
  return {
    slug: p.slug, name: p.name, desc: curl(p.desc), story: paragraphs(p.fullDescription),
    org: p.org, place: p.org.split(",")[0].replace(" Investment Fund", ""),
    period: clean(p.period), year: span(p.period),
    tech: p.tech, github: p.showGithub !== false && p.github ? p.github : null, pdf: p.pdf ?? null,
  };
});

/** Shown large with a drawing on the home page. The rest follow as rows. */
const LEAD = ["feed-warehouse-expansion", "strava-recommender", "nasa-eye-tracking", "self-gaze-ar"];
export const LEAD_WORK = LEAD.flatMap((slug) => WORK.filter((w) => w.slug === slug));
export const MORE_WORK = WORK.filter((w) => !LEAD.includes(w.slug));

export type Role = {
  slug: string; company: string; role: string; period: string; year: string; summary: string;
  work: { slug: string; name: string }[];
};

/** Places he has worked, newest first, each with its published projects. */
export const ROLES: Role[] = [...EXPERIENCE]
  .sort((a, b) => startOf(b.period) - startOf(a.period))
  .map((e) => ({
    slug: e.slug, company: e.company, role: e.role, period: clean(e.period), year: span(e.period), summary: curl(e.summary),
    work: WORK.filter((w) => e.relatedProjects.includes(w.slug)).map(({ slug, name }) => ({ slug, name })),
  }));

export const LINKEDIN = "https://linkedin.com/in/christopherjbowers";
export const GITHUB = "https://github.com/CBowers28";
export const RESUME = "/resume.pdf";
