import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/landing/accordion";
import { WithArrow } from "@/components/landing/closing-cta";
import { isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { landing } from "@/lib/landing-content";
import { buildMetadata, getSiteUrl } from "@/lib/seo";
import { siteBreadcrumbLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/landing/page-header";
import { PageShell } from "@/components/landing/page-shell";
import { Reveal } from "@/components/landing/reveal";
import { Icon } from "@/components/landing/icon";
import { TechBadges } from "@/components/landing/tech-badges";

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
  const m = landing.wegroceryProduct.meta[lang];
  return buildMetadata(lang, {
    title: m.title,
    description: m.description,
    path: "/wegrocery",
    ogImage: `/products/wegrocery/social-og-${lang}.png`,
  });
}

export default async function WeGroceryProductPage({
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
    demo,
    code,
    how,
    get,
    pricing,
    media,
    mediaTitle,
    screensTitle,
    screensIntro,
    phoneScreens,
    desktopScreens,
    featuresTitle,
    featuresIntro,
    featureGroups,
    changelog,
    faqTitle,
    faq,
    techTitle,
    tech,
    caseLink,
    contact,
    back,
  } = landing.wegroceryProduct;
  const siteUrl = await getSiteUrl();

  return (
    <PageShell lang={lang}>
      <JsonLd
        data={siteBreadcrumbLd(siteUrl, lang, [
          { name: landing.products.kicker[lang], path: "/products" },
          { name: title[lang], path: "/wegrocery" },
        ])}
      />

      <PageHeader
        back={{ href: `/${lang}/products`, label: landing.products.kicker[lang] }}
        logo={
          <p className="flex items-center gap-3">
            <Image src={logo} alt="" width={40} height={40} className="object-contain" />
            <span className="font-display text-lg font-semibold">{title[lang]}</span>
          </p>
        }
        title={hero.title[lang]}
        intro={hero.intro[lang]}
      >
        <div className="mt-7 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
          <a
            href={demo.href[lang]}
            {...EXTERNAL}
            className="btn-accent rounded-lg px-6 py-3.5 text-center text-base font-semibold"
          >
            {demo.label[lang]}
            <NewTabNote lang={lang} />
          </a>
          <a
            href={code.href}
            {...EXTERNAL}
            className="py-2.5 text-center text-base font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
          >
            {code.label[lang]}
            <NewTabNote lang={lang} />
          </a>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">{hero.note[lang]}</p>
      </PageHeader>

      <section id="how" className="border-b border-line bg-white py-16 md:py-[88px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="font-display text-3xl font-semibold leading-tight">{how.title[lang]}</h2>
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {how.steps.map((step, i) => (
              <li key={step.title.it} className="border-t-2 border-accent/25 pt-5">
                <span aria-hidden className="font-display text-lg font-semibold text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold">{step.title[lang]}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{step.body[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-[88px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <Reveal>
            <div className="mx-auto w-full max-w-[720px]">
              <h2 className="font-display text-2xl font-semibold">{mediaTitle[lang]}</h2>
              <div className="mt-8">
                <div className="overflow-hidden rounded-xl border border-line bg-ink">
                  {/* Il video non ha audio: niente <track> (vuoto annunciava
                      sottotitoli inesistenti). L'alternativa testuale è la
                      trascrizione qui sotto (WCAG 1.2.1). */}
                  <video
                    key={lang}
                    src={media.launchVideo.src[lang]}
                    poster={media.launchVideo.poster[lang]}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    aria-describedby="wegrocery-video-trascrizione"
                    className="aspect-square w-full"
                  />
                  <p className="stamp px-4 py-3 text-white/60">
                    {media.launchVideo.caption[lang]}
                  </p>
                </div>
                <p
                  id="wegrocery-video-trascrizione"
                  className="mt-4 text-[14px] leading-relaxed text-muted"
                >
                  {media.launchVideo.transcript[lang]}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-[88px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold">{screensTitle[lang]}</h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-muted">
              {screensIntro[lang]}
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4">
              {phoneScreens.map((screen) => (
                <li key={screen.src[lang]}>
                  <figure>
                    <div className="overflow-hidden rounded-[26px] border-[5px] border-ink bg-white shadow-lg">
                      <Image
                        src={screen.src[lang]}
                        alt={screen.alt[lang]}
                        width={600}
                        height={1298}
                        sizes="(min-width: 768px) 250px, 45vw"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 text-center text-[13px] font-medium text-ink/80">
                      {screen.caption[lang]}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {desktopScreens.map((screen) => (
                <li key={screen.src[lang]}>
                  <figure>
                    <div className="overflow-hidden rounded-xl border border-line bg-paper shadow-lg">
                      <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-line bg-paper px-3">
                        <span className="h-2 w-2 rounded-full bg-ink/15" />
                        <span className="h-2 w-2 rounded-full bg-ink/15" />
                        <span className="h-2 w-2 rounded-full bg-ink/15" />
                      </div>
                      <Image
                        src={screen.src[lang]}
                        alt={screen.alt[lang]}
                        width={1200}
                        height={942}
                        sizes="(min-width: 768px) 540px, 100vw"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 text-[13px] font-medium text-ink/80">
                      {screen.caption[lang]}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="get" className="bg-paper py-16 md:py-[88px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="font-display text-3xl font-semibold leading-tight">{get.title[lang]}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-line bg-white p-7">
              <h3 className="font-display text-lg font-semibold">{get.self.title[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/80">
                {get.self.before[lang]}
                <a
                  href={get.self.href}
                  {...EXTERNAL}
                  className="font-medium text-accent underline underline-offset-2"
                >
                  {get.self.guide[lang]}
                  <NewTabNote lang={lang} />
                </a>
                {get.self.after[lang]}
              </p>
            </div>
            {get.options.map((option) => (
              <div key={option.title.it} className="rounded-xl border border-line bg-white p-7">
                <h3 className="font-display text-lg font-semibold">{option.title[lang]}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{option.body[lang]}</p>
              </div>
            ))}
          </div>

          <h2 id="pricing" className="mt-16 font-display text-3xl font-semibold leading-tight">
            {pricing.title[lang]}
          </h2>
          {/* Da telefono le tre colonne non ci stanno: ogni riga si impila. I
              ruoli espliciti tengono la tabella tale anche con display block. */}
          <table role="table" className="mt-8 block w-full overflow-hidden rounded-xl border border-line bg-white text-left md:table md:border-separate md:border-spacing-0">
            <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
              <tr role="row">
                <td role="cell" className="px-7 py-4" />
                <th role="columnheader" scope="col" className="px-7 py-4 text-sm font-medium text-muted">
                  {pricing.columns.price[lang]}
                </th>
                <th role="columnheader" scope="col" className="px-7 py-4 text-sm font-medium text-muted">
                  {pricing.columns.includes[lang]}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {pricing.rows.map((row) => (
                <tr
                  key={row.title.it}
                  role="row"
                  className="block border-t border-line px-6 py-5 first:border-t-0 md:table-row md:p-0"
                >
                  <th
                    role="rowheader"
                    scope="row"
                    className="block font-display text-lg font-semibold md:table-cell md:border-t md:border-line md:px-7 md:py-5"
                  >
                    {row.title[lang]}
                  </th>
                  <td
                    role="cell"
                    className="mt-1 block font-semibold text-accent md:table-cell md:border-t md:border-line md:px-7 md:py-5"
                  >
                    {row.price[lang]}
                  </td>
                  <td
                    role="cell"
                    className="mt-1 block text-[15px] leading-relaxed text-ink/80 md:table-cell md:border-t md:border-line md:px-7 md:py-5"
                  >
                    {row.includes[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 max-w-[75ch] text-[15px] leading-relaxed text-muted">{pricing.note[lang]}</p>
        </div>
      </section>

      <section id="features" className="border-t border-line bg-paper py-16 md:py-[88px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold">
              {featuresTitle[lang]}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-muted">
              {featuresIntro[lang]}{" "}
              <a
                href={changelog.href[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline"
              >
                {changelog.label[lang]}
              </a>
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {featureGroups.map((group) => (
                <div
                  key={group.title[lang]}
                  className="rounded-xl border border-line bg-white p-7"
                >
                  <h3 className="flex items-center gap-3 font-display text-lg font-semibold">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Icon icon={group.icon} className="text-[18px]" aria-hidden />
                    </span>
                    {group.title[lang]}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((line) => (
                      <li key={line[lang]} className="flex gap-3">
                        <span aria-hidden className="mt-0.5 shrink-0 text-accent">
                          ✓
                        </span>
                        <span className="text-[15px] leading-relaxed text-ink/80">
                          {line[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="border-t border-line bg-white py-16 md:py-[88px]">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-10 font-display text-3xl font-semibold leading-tight">{faqTitle[lang]}</h2>
          <Accordion
            id="wegrocery-faq"
            items={faq.map((item) => ({ q: item.q[lang], a: item.a[lang] }))}
          />
        </div>
      </section>

      <section id="contact" className="dark-section py-16 text-white md:py-[88px]">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="max-w-[22ch] font-display text-3xl font-semibold leading-tight md:text-4xl">
            {contact.title[lang]}
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-white/70">
            {contact.before[lang]}
            <a
              href={`mailto:${contact.email}`}
              className="font-semibold text-white underline underline-offset-4"
            >
              {contact.email}
            </a>
            {contact.after[lang]}
          </p>
          <a
            href={demo.href[lang]}
            {...EXTERNAL}
            className="btn-accent btn-accent-dark mt-8 inline-block rounded-lg px-6 py-3.5 text-base font-semibold"
          >
            {demo.label[lang]}
            <NewTabNote lang={lang} />
          </a>
          <p className="mt-8">
            <Link
              href={`/${lang}/products`}
              className="text-sm font-medium text-white/60 transition-colors hover:text-white"
            >
              {back[lang]}
            </Link>
          </p>
        </div>
      </section>

      {/* Dettagli tecnici in fondo: a chi organizza gli ordini non servono. */}
      <section id="tech" className="bg-paper py-12">
        <div className="mx-auto max-w-[1120px] px-6">
          <h2 className="stamp text-muted">{techTitle[lang]}</h2>
          <TechBadges tech={[...tech]} className="mt-4" />
          <Link
            href={`/${lang}${caseLink.href}`}
            className="mt-8 inline-block text-sm font-medium text-accent hover:underline"
          >
            <WithArrow>{caseLink.label[lang]}</WithArrow>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
