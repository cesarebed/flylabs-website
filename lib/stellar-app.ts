import { defaultLocale, type Locale } from "./i18n";

const STELLAR_APP = "https://stellar.flylabs.ai";

/**
 * Link alla web app di Stellar Reviews nella lingua della pagina: l'app legge
 * `?lang=en|es|fr`, l'italiano è il suo default e resta senza parametro.
 */
export function stellarAppUrl(path: string, lang: Locale): string {
  const url = new URL(path, STELLAR_APP);
  if (lang !== defaultLocale) url.searchParams.set("lang", lang);
  return url.toString();
}
