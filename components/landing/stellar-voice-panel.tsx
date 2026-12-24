"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { trackEvent } from "@/lib/google-analytics";
import { Icon } from "./icon";

/**
 * Pannello dell'hero di /stellar-reviews: la stessa recensione con la bozza in
 * tre stili. Al tocco di uno stile la risposta si riscrive parola per parola.
 * Client leaf: riceve solo stringhe già risolte nella lingua, nessuna chiamata
 * all'AI (i testi sono scritti a mano in landing-content.ts).
 *
 * L'animazione è solo CSS (.word-in in globals.css): ogni parola ha il suo
 * ritardo, quindi l'HTML del server contiene già il testo completo e con
 * prefers-reduced-motion compare tutto subito. Le tre bozze stanno impilate
 * nella stessa cella di griglia (quelle spente `invisible`): l'altezza è
 * sempre quella della più lunga e cambiare stile non sposta la pagina.
 */
export type VoicePanelView = {
  caption: string;
  review: { author: string; stars: string; text: string };
  styleLabel: string;
  draftLabel: string;
  copy: string;
  copied: string;
  copyNote: string;
  styles: { id: string; name: string; draft: string }[];
};

const COPIED_MS = 4000;

export function StellarVoicePanel({ view }: { view: VoicePanelView }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setCopied(false);
    trackEvent("stellar_style_try", { style: view.styles[index].id });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(view.styles[active].draft);
    } catch {
      return; // permesso negato: il bottone resta com'è, niente falsa conferma
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <figure>
      <div className="rounded-xl border border-line bg-white shadow-[0_24px_60px_-32px_rgba(21,21,26,0.35)]">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold">{view.review.author}</span>
            <span className="flex gap-0.5 text-[#b07800]">
              <span className="sr-only">{view.review.stars}</span>
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon
                  key={i}
                  icon="lucide:star"
                  width={16}
                  height={16}
                  className={i === 0 ? "[&_path]:fill-current" : undefined}
                />
              ))}
            </span>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{view.review.text}</p>
        </div>

        <div className="border-t border-line p-5 sm:p-6">
          <div role="group" aria-label={view.styleLabel} className="flex gap-2">
            {view.styles.map((style, i) => (
              <button
                key={style.id}
                type="button"
                aria-pressed={i === active}
                onClick={() => select(i)}
                className={`min-h-11 flex-1 rounded-lg border px-2 text-sm font-semibold transition-colors sm:flex-none sm:px-4 ${
                  i === active
                    ? "border-ink bg-ink text-white"
                    : "border-ink/20 bg-white text-ink hover:border-ink/50"
                }`}
              >
                {style.name}
              </button>
            ))}
          </div>

          <div className="mt-4 border-l-[3px] border-accent bg-[#f3f2ee] p-4">
            <p className="text-[13px] font-medium text-accent">{view.draftLabel}</p>
            <div className="mt-2 grid text-[15px] leading-relaxed" aria-live="polite">
              {view.styles.map((style, i) => (
                <Draft key={style.id} text={style.draft} active={i === active} />
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/20 bg-white px-4 text-sm font-semibold transition-colors hover:border-ink/50"
            >
              <Icon icon={copied ? "lucide:check" : "lucide:copy"} width={16} height={16} />
              <span aria-live="polite">{copied ? view.copied : view.copy}</span>
            </button>
            <span className="text-[13px] text-muted">{view.copyNote}</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">{view.caption}</figcaption>
    </figure>
  );
}

function Draft({ text, active }: { text: string; active: boolean }) {
  if (!active) {
    return (
      <p aria-hidden className="invisible col-start-1 row-start-1">
        {text}
      </p>
    );
  }
  return (
    <p className="col-start-1 row-start-1">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, i) => (
          <span key={i} className="word-in" style={{ "--i": i } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </span>
    </p>
  );
}
