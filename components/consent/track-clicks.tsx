"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/google-analytics";

// Un solo listener delegato per i click che contano nel funnel, così i link
// restano nei Server Component e non serve un handler su ognuno:
// - prenotazione: ogni link verso TidyCal (bookingUrl di siteSettings);
// - Stellar Reviews: ogni link verso la web app, con la pagina di arrivo
//   (/demo, /iscrizione, /prezzi);
// - caso studio: ogni link interno verso /<lang>/work/<slug>.
// `placement` dice da dove è partito il click: la <section> con id più vicina
// (hero, cta, lavori...) oppure header/footer.
const CASE_PATH = /^\/(?:it|en|es|fr)\/work\/([^/?#]+)/;

function placementOf(el: Element) {
  const landmark = el.closest("header, footer");
  if (landmark) return landmark.tagName.toLowerCase();
  return el.closest("section[id]")?.id || "page";
}

export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      const placement = placementOf(link);
      if (url.hostname.endsWith("tidycal.com")) {
        trackEvent("book_call_click", { placement });
        return;
      }
      if (url.hostname === "stellar.flylabs.ai") {
        trackEvent("stellar_click", { destination: url.pathname, placement });
        return;
      }
      const match = url.origin === window.location.origin && url.pathname.match(CASE_PATH);
      if (match) trackEvent("case_open", { case_slug: match[1], placement });
    };
    // capture: il click viene registrato anche se un altro handler ferma la propagazione
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
