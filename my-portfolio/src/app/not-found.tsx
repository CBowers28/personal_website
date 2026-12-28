import Link from "next/link";
import Shell from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <article className="fw-about">
        <h1>That page isn&rsquo;t here</h1>
        <div className="fw-prose">
          <p>It may have moved when I rebuilt the site. <Link href="/">Start from the home page</Link>.</p>
        </div>
      </article>
    </Shell>
  );
}
