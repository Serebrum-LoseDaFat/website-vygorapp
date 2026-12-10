"use client";

import { useEffect } from "react";

/**
 * Opens a <details> panel when the page link points at it.
 *
 * The creators page hides long content behind <details> (onboarding parts,
 * segments). A shared link such as /creators#stuck should land on that panel
 * already open, not on a closed heading. On load and on every hash change this
 * finds the element with the hash id; if it is a <details>, or sits inside one,
 * it opens it and scrolls it into view. Renders nothing.
 */
export function OpenDetailsFromHash() {
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      const details = target.tagName === "DETAILS" ? target : target.closest("details");
      if (!(details instanceof HTMLDetailsElement) || details.open) return;
      details.open = true;
      // Wait a frame so the opened content is laid out before scrolling.
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return null;
}
