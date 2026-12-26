// Google Analytics 4: ID e revoca del consenso nella sessione corrente.
// Solo lato client (usa window/document): chiamare da event handler.

// L'ID vive in NEXT_PUBLIC_GA_ID (non hardcodato).
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    // Definita dallo snippet inline di components/consent/google-analytics.tsx.
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    // Opt-out ufficiale di gtag.js: con true la libreria smette di inviare hit.
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

// Nomi dei cookie di GA4: _ga e _ga_<ID senza "G-">.
const GA_COOKIE = /^_ga($|_)/;

// Cancella i cookie il cui nome corrisponde a `pattern`. gtag.js li scrive sul
// dominio più alto possibile (es. .flylabs.ai anche se la pagina è
// www.flylabs.ai), quindi proviamo tutte le varianti: senza domain (cookie
// host-only) e con ogni suffisso dell'host. Usata anche per il widget
// dell'assistente (revoca della categoria "assistant").
export function deleteCookiesMatching(pattern: RegExp) {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name) && pattern.test(name));
  if (names.length === 0) return;

  const parts = window.location.hostname.split(".");
  const domains: (string | null)[] = [null];
  for (let i = 0; i < parts.length - 1; i++) {
    domains.push(`.${parts.slice(i).join(".")}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

// Revoca delle Statistiche nella sessione corrente: gli <Script> già eseguiti
// restano in memoria anche quando <GoogleAnalytics> restituisce null, quindi
// fermiamo gtag esplicitamente (opt-out + consent update), cancelliamo i cookie
// e lasciamo al chiamante il reload che scarica la libreria.
export function revokeGoogleAnalytics() {
  if (GA_ID) window[`ga-disable-${GA_ID}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  deleteCookiesMatching(GA_COOKIE);
}

// Revoca dell'assistente: il widget di gpt-trainer scrive cookie con
// "-chatbot-" nel nome (messaggi iniziali mostrati, sessione della chat) e la
// lingua dell'interfaccia in localStorage (vedi la cookie policy).
export function revokeAssistantStorage() {
  deleteCookiesMatching(/-chatbot-/);
  try {
    window.localStorage.removeItem("i18nextLng");
  } catch {
    // storage non disponibile: niente da cancellare
  }
}

// Eventi di conversione verso GA4. Partono solo se gtag esiste, cioè solo
// dopo il consenso alle Statistiche: senza consenso la chiamata non fa nulla.
// Nomi: `generate_lead` è l'evento consigliato da GA4 per i lead (da segnare
// come evento chiave in GA); gli altri sono nostri e descrivono il funnel.
export type ConversionEvent =
  | "generate_lead" // form contatti inviato con successo
  | "book_call_click" // click su un link di prenotazione (TidyCal)
  | "chatbot_open" // apertura dell'assistente AI
  | "case_open" // click verso la pagina di un caso studio
  | "stellar_click" // click verso la web app di Stellar Reviews
  | "stellar_style_try"; // cambio di stile nel pannello dell'hero di Stellar

export function trackEvent(
  name: ConversionEvent,
  params: Record<string, string | number | undefined> = {}
) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);
}
