import { existsSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { RESUME, ROLES, WORK } from "./content";
import { FEATURED, PROJECTS } from "./projects";

const inPublic = (path: string) => existsSync(new URL(`../../public${path}`, import.meta.url));

describe("FEATURED", () => {
    it("lists each project once, and only projects that exist", () => {
        const slugs = new Set(PROJECTS.map((p) => p.slug));
        expect(new Set(FEATURED).size).toBe(FEATURED.length);
        for (const slug of FEATURED) expect(slugs.has(slug), slug).toBe(true);
    });

    it("gives every listed project a page", () => {
        expect(WORK.map((w) => w.slug)).toEqual(FEATURED);
        expect(ROLES.length).toBeGreaterThan(0);
    });
});

describe("files the site links to", () => {
    it("has the résumé and every paper", () => {
        expect(inPublic(RESUME)).toBe(true);
        for (const p of PROJECTS) if (p.pdf) expect(inPublic(p.pdf), p.pdf).toBe(true);
    });
});
