import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, type Locale } from "./lib/i18n";

// La root "/" e gli indirizzi scritti senza lingua (/stellar-reviews invece di
// /it/stellar-reviews, come si leggono in un messaggio o su un biglietto) non
// hanno una pagina (il root layout vive sotto [locale]): qui si sceglie la
// lingua dal browser. Tra le lingue che il sito supporta vince
// quella con la preferenza più alta in Accept-Language; se nessuna è
// supportata (o l'header manca) si va sulla lingua di default.
function preferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  const ranked = acceptLanguage
    .split(",")
    .map((entry, index) => {
      const [tag = "", ...params] = entry.trim().split(";");
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const q = qParam ? Number(qParam.slice(2)) : 1;
      return { lang: tag.trim().toLowerCase().split("-")[0], q, index };
    })
    .filter(({ q }) => Number.isFinite(q) && q > 0)
    // A parità di q conta l'ordine dell'header.
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { lang } of ranked) {
    if (isLocale(lang)) return lang;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const locale = preferredLocale(request.headers.get("accept-language"));
  const { pathname } = request.nextUrl;
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  // 307: temporaneo, il browser non lo memorizza (la lingua può cambiare).
  // La query string (es. UTM) resta nell'URL clonato.
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  // La root e le pagine pubbliche senza lingua, elencate una per una: il resto
  // (pagine con la lingua, /studio, /api/*, i file di /products/*) non passa di
  // qui. /products solo esatto, perché sotto ci sono immagini e video.
  matcher: [
    "/",
    "/stellar-reviews",
    "/gpt-chatbot",
    "/wegrocery",
    "/products",
    "/services",
    "/stack",
    "/work/:path*",
    "/privacy",
    "/cookie-policy",
    "/terms",
  ],
};
