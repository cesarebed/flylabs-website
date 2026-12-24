import type { Locale } from "@/lib/i18n";
import { landing } from "@/lib/landing-content";
import { Accordion } from "./accordion";

/**
 * Accordion invece di lista piatta: 9 voci con una hairline per riga
 * (`divide-y`) sono un data-dump, non un layout (design-taste-frontend §4.9).
 */
export function Faq({ lang }: { lang: Locale }) {
  const { section, items } = landing.faq;

  return (
    <section id="faq" className="border-y border-line bg-white py-16 md:py-24 lg:py-[120px]">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-12 text-center font-display text-4xl font-semibold">
          {section.title[lang]}
        </h2>
        <Accordion id="faq" items={items.map((item) => ({ q: item.q[lang], a: item.a[lang] }))} />
      </div>
    </section>
  );
}
