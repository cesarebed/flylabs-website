import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/landing/accordion";
import { WithArrow } from "@/components/landing/closing-cta";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { landing } from "@/lib/landing-content";
import { buildMetadata, getSiteUrl } from "@/lib/seo";
import { stellarAppUrl } from "@/lib/stellar-app";
import { siteBreadcrumbLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/landing/icon";
import { PageShell } from "@/components/landing/page-shell";
import { Reveal } from "@/components/landing/reveal";
import { StellarVoicePanel } from "@/components/landing/stellar-voice-panel";

export const revalidate = 3600;

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Avviso per lo screen reader: il link apre una nuova scheda. */
function NewTabNote({ lang }: { lang: Locale }) {
  return <span className="sr-only"> {landing.shell.newTab[lang]}</span>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = isLocale(locale) ? locale : defaultLocale;
  const m = landing.stellarReviews.meta[lang];
  return buildMetadata(lang, {
    title: m.title,
    description: m.description,
    path: "/stellar-reviews",
    ogImage: `/products/stellar-reviews/og-${lang}.png`,
    ogImageAlt: landing.stellarReviews.ogAlt[lang],
  });
}

export default async function StellarReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang: Locale = isLocale(locale) ? locale : defaultLocale;
  const {
    title,
    logo,
    hero,
    voicePanel,
    app,
    platforms,
    how,
    screens,
    negative,
    featuresTitle,
    features,
    origin,
    pricing,
    faqTitle,
    faq,
    closing,
  } = landing.stellarReviews;
  const siteUrl = await getSiteUrl();
  const appLink = (link: { path: string }) => ({
    href: stellarAppUrl(link.path, lang),
    ...EXTERNAL,
  });

  return (
    <PageShell lang={lang}>
      <JsonLd
        data={siteBreadcrumbLd(siteUrl, lang, [
          { name: landing.products.kicker[lang], path: "/products" },
          { name: title[lang], path: "/stellar-reviews" },
        ])}
      />

      <section id="hero" className="dot-paper border-b border-line py-10 md:py-14">
        <div className="mx-auto grid max-w-[1120px] items-center gap-x-14 gap-y-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="flex items-center gap-3">
              <Image src={logo} alt="" width={36} height={36} />
              <span className="font-display text-lg font-semibold">{title[lang]}</span>
            </p>
            <h1 className="mt-6 text-balance font-display text-[2.25rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[2.875rem]">
              {hero.before[lang]}
              <span className="mark">{hero.mark[lang]}</span>
              {hero.after[lang]}
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">{hero.intro[lang]}</p>
            <div className="mt-7 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
              <a
                {...appLink(app.signup)}
                className="btn-accent rounded-lg px-6 py-3.5 text-center text-base font-semibold"
              >
                {app.signup.label[lang]}
                <NewTabNote lang={lang} />
              </a>
              <a
                {...appLink(app.demo)}
                className="py-2.5 text-center text-base font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {app.demo.label[lang]}
                <NewTabNote lang={lang} />
              </a>
            </div>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted">{hero.note[lang]}</p>
          </div>

          <StellarVoicePanel
            view={{
              caption: voicePanel.caption[lang],
              review: {
                author: voicePanel.review.author,
                stars: voicePanel.review.stars[lang],
                text: voicePanel.review.text[lang],
              },
              styleLabel: voicePanel.styleLabel[lang],
              draftLabel: voicePanel.draftLabel[lang],
              copy: voicePanel.copy[lang],
              copied: voicePanel.copied[lang],
              copyNote: voicePanel.copyNote[lang],
              styles: voicePanel.styles.map((style) => ({
                id: style.id,
                name: style.name[lang],
                draft: style.draft[lang],
              })),
            }}
          />
        </div>
      </section>

      <section id="platforms" className="border-b border-line bg-white py-10 md:py-12">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="text-balance text-[15px] font-medium text-muted">{platforms.title[lang]}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:flex lg:justify-between">
            {platforms.today.map((name) => (
              <li key={name} className="font-display text-xl font-semibold text-ink/75">
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[88ch] text-[15px] leading-relaxed text-ink/80">{platforms.disclaimer[lang]}</p>
          <p className="mt-3 text-[13px] text-muted">{platforms.coming[lang]}</p>
        </div>
      </section>

      {/* Tre passi su una linea a sinistra, la schermata vera a destra che esce
          dal bordo della griglia; sotto lg la schermata è quella da telefono. */}
      <section id="how" className="overflow-hidden bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-[1120px] items-center gap-x-14 gap-y-12 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal>
            <h2 className="text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">
              {how.title[lang]}
            </h2>
            <ol className="mt-8 border-l-2 border-accent/25">
              {how.steps.map((step) => (
                <li key={step.title.it} className="relative pb-8 pl-7 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -left-[7px] top-[7px] h-3 w-3 rounded-full border-2 border-accent bg-paper"
                  />
                  <h3 className="font-display text-lg font-semibold">{step.title[lang]}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{step.body[lang]}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <figure>
            <div className="hidden w-[calc(100%+4rem)] overflow-hidden rounded-xl border border-line bg-paper p-2 shadow-[0_30px_70px_-40px_rgba(21,21,26,0.45)] lg:block">
              <Image
                src={screens.desktop.src[lang]}
                alt={screens.desktop.alt[lang]}
                width={2300}
                height={1150}
                sizes="800px"
                className="h-auto w-full"
              />
            </div>
            <div className="mx-auto w-[270px] overflow-hidden rounded-[26px] border-[5px] border-ink bg-white shadow-lg lg:hidden">
              <Image
                src={screens.mobile.src[lang]}
                alt={screens.mobile.alt[lang]}
                width={780}
                height={1688}
                sizes="270px"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 text-center text-[13px] text-muted lg:text-left">
              {screens.caption[lang]}
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="negative" className="dark-section py-16 text-white md:py-24">
        <div className="mx-auto grid max-w-[1120px] items-center gap-x-16 gap-y-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <h2 className="text-balance max-w-[14ch] font-display text-4xl font-semibold leading-[1.08] md:text-5xl">
              {negative.title[lang]}
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/70">
              {negative.body[lang]}
            </p>
          </Reveal>
          <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-xl bg-paper p-2 lg:mr-0">
            <Image
              src={screens.queue.src[lang]}
              alt={screens.queue.alt[lang]}
              width={652}
              height={912}
              sizes="(min-width: 1024px) 460px, 400px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="text-balance max-w-[20ch] font-display text-3xl font-semibold leading-tight md:text-4xl">
            {featuresTitle[lang]}
          </h2>
          <ul className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
            {features.map((f) => (
              <li key={f.title.it} className="flex gap-4">
                <Icon icon={f.icon} width={24} height={24} className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <h3 className="font-display text-lg font-semibold">{f.title[lang]}</h3>
                  <p className="mt-1.5 max-w-[44ch] text-[15px] leading-relaxed text-muted">
                    {f.body[lang]}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Reveal className="mt-16 grid items-center gap-x-14 gap-y-6 border-t border-line pt-12 md:mt-20 md:grid-cols-[auto_1fr]">
            <p>
              <span className="block font-display text-6xl font-semibold leading-none text-accent md:text-7xl">
                {origin.value}
              </span>
              <span className="mt-2 block text-[15px] text-muted">{origin.valueLabel[lang]}</span>
            </p>
            <div>
              <h2 className="text-balance font-display text-2xl font-semibold leading-snug">{origin.title[lang]}</h2>
              <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-muted">
                {origin.body[lang]}
              </p>
              <Link
                href={`/${lang}${origin.href}`}
                className="mt-2 inline-block py-2 text-[15px] font-semibold text-accent underline-offset-4 hover:underline"
              >
                <WithArrow>{origin.link[lang]}</WithArrow>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="pricing" className="dot-paper border-y border-line py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="text-balance max-w-[22ch] font-display text-3xl font-semibold leading-tight md:text-4xl">
            {pricing.title[lang]}
          </h2>
          <div className="mt-10 grid overflow-hidden rounded-xl border border-line bg-white md:grid-cols-[0.8fr_1.2fr]">
            {[pricing.free, pricing.paid].map((plan, i) => (
              <div
                key={plan.price.it}
                className={`p-7 md:p-9 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""}`}
              >
                <h3 className={`font-display text-3xl font-semibold ${i > 0 ? "text-accent" : ""}`}>
                  {plan.price[lang]}
                </h3>
                <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-muted">
                  {plan.body[lang]}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-x-8 gap-y-5 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink/80">{pricing.trial[lang]}</p>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
              <a {...appLink(app.signup)} className="btn-ink rounded-lg px-5 py-3 text-[15px] font-semibold">
                {app.signup.label[lang]}
                <NewTabNote lang={lang} />
              </a>
              <a
                {...appLink(app.pricing)}
                className="py-2.5 text-[15px] font-semibold text-accent underline-offset-4 hover:underline"
              >
                <WithArrow>{app.pricing.label[lang]}</WithArrow>
                <NewTabNote lang={lang} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-balance mb-10 font-display text-3xl font-semibold md:text-4xl">{faqTitle[lang]}</h2>
          <Accordion
            id="stellar-faq"
            items={faq.map((item) => ({
              q: item.q[lang],
              a: (
                <>
                  {item.a[lang]}
                  {item.link && (
                    <>
                      {" "}
                      <a
                        {...(item.link.path ? appLink({ path: item.link.path }) : { href: item.link.href })}
                        className="font-medium text-accent underline underline-offset-2"
                      >
                        {item.link.label[lang]}
                      </a>
                    </>
                  )}
                </>
              ),
            }))}
          />
        </div>
      </section>

      <section id="start" className="dark-section py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="text-balance max-w-[18ch] font-display text-4xl font-semibold leading-[1.08] md:text-5xl">
            {closing.title[lang]}
          </h2>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-white/70">{closing.body[lang]}</p>
          <div className="mt-8 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
            <a
              {...appLink(app.signup)}
              className="btn-accent btn-accent-dark rounded-lg px-6 py-3.5 text-center text-base font-semibold"
            >
              {app.signup.label[lang]}
                <NewTabNote lang={lang} />
            </a>
            <a
              {...appLink(app.demo)}
              className="py-2.5 text-center text-base font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              {app.demo.label[lang]}
                <NewTabNote lang={lang} />
            </a>
          </div>
          <p className="mt-12 max-w-[70ch] border-t border-white/15 pt-6 text-[15px] leading-relaxed text-white/70">
            {closing.custom[lang]}{" "}
            <Link
              href={`/${lang}#cta`}
              className="font-medium text-peri underline-offset-2 hover:underline"
            >
              {closing.customCta[lang]}
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
