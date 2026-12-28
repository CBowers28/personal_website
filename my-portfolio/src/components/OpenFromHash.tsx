"use client";

import { useEffect } from "react";

/** Opens the role a link points at (/#the-feed), so nobody lands on a closed row. */
export default function OpenFromHash() {
  useEffect(() => {
    const open = () => {
      const el = document.getElementById(location.hash.slice(1));
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView();
      }
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, []);
  return null;
}
