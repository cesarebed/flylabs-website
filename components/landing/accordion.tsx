"use client";

import { useState, type ReactNode } from "react";

/**
 * Accordion delle domande frequenti (home e pagine prodotto). Una voce aperta
 * alla volta, altezza animata via CSS grid-rows (nessuna misura JS, rispetta
 * prefers-reduced-motion tramite motion-safe:). Pattern accordion APG: domanda
 * in un <h3> che contiene il bottone, pannello chiuso `inert` (con la sola
 * altezza 0 lo screen reader leggeva comunque tutte le risposte, e i link
 * dentro restavano raggiungibili col Tab). `id` distingue più accordion.
 */
export function Accordion({
  id,
  items,
}: {
  id: string;
  items: { q: string; a: ReactNode }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${id}-a-${i}`}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="text-lg font-bold">{item.q}</span>
                <span
                  aria-hidden
                  className={`motion-safe:transition-transform motion-safe:duration-300 shrink-0 text-xl text-accent ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${id}-a-${i}`}
              inert={!isOpen}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[60ch] pb-6 text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
