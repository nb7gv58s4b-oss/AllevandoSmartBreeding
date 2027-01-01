import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { SITE_LOCALES } from "@/lib/i18n/siteTranslations";

const META = {
 en: ["ALLEVANDO Smart Breeding™ | Smart breeding cards", "NFC Smart Cards and digital breeding management designed for ornithological breeders."],
 es: ["ALLEVANDO Smart Breeding™ | Fichas inteligentes de cría", "Smart Cards NFC y gestión digital de cría diseñadas para criadores de aves."],
 fr: ["ALLEVANDO Smart Breeding™ | Fiches d'élevage intelligentes", "Smart Cards NFC et gestion numérique conçues pour les éleveurs ornithologiques."],
 de: ["ALLEVANDO Smart Breeding™ | Intelligente Zuchtkarten", "NFC-Smart-Cards und digitale Zuchtverwaltung für Vogelzüchter."],
 pt: ["ALLEVANDO Smart Breeding™ | Fichas inteligentes de criação", "Smart Cards NFC e gestão digital concebidas para criadores de aves."],
};
const PATHS = ["/", "/prodotti", "/come-funziona", "/tecnologia", "/chi-siamo", "/contatti", "/faq", "/privacy", "/cookie-policy"];
const localPath = (path, locale) => `/${locale}${path === "/" ? "" : path}`;

export const Route = createFileRoute("/_site/$locale")({
  beforeLoad: ({ params }) => {
    if (!SITE_LOCALES.includes(params.locale) || params.locale === "it") throw redirect({ to: "/" });
  },
  head: ({ params }) => {
    const [title, description] = META[params.locale] || META.en;
    const origin = "https://www.allevandosmartbreeding.it";
    const path = typeof window === "undefined" ? "/" : window.location.pathname.replace(/^\/(en|es|fr|de|pt)/, "") || "/";
    const links = [
      { rel: "canonical", href: origin + localPath(path, params.locale) },
      ...SITE_LOCALES.map((lang) => ({ rel: "alternate", hrefLang: lang, href: origin + (lang === "it" ? path : localPath(path, lang)) })),
      { rel: "alternate", hrefLang: "x-default", href: origin + path },
    ];
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:locale", content: ({en:"en_US",es:"es_ES",fr:"fr_FR",de:"de_DE",pt:"pt_PT"})[params.locale] }], links };
  },
  component: () => <Outlet />,
});
