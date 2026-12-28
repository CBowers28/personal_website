import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

const file = (name: string) => path.join(process.cwd(), "public", name);

/**
 * Put a photo at public/me.jpg (or .png, .webp) and it appears here. Until then, nothing does.
 * The date in the address makes a replaced photo show at once.
 */
export default function Portrait() {
  const name = ["me.jpg", "me.jpeg", "me.png", "me.webp"].find((n) => fs.existsSync(file(n)));
  if (!name) return null;
  return (
    <div className="fw-portrait">
      <Image src={`/${name}?v=${Math.round(fs.statSync(file(name)).mtimeMs)}`} alt="Christopher Bowers" fill priority sizes="(max-width: 760px) 100vw, 540px" />
    </div>
  );
}
