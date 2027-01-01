export const SITE_LOCALES = ["it", "en", "es", "fr", "de", "pt"];

export const SITE_MESSAGES = {
  it: {
    language: "Italiano", home: "Home", products: "Kit", howItWorks: "Come funziona",
    technology: "Tecnologia", about: "Chi siamo", faq: "FAQ", contact: "Contatti",
    cart: "Carrello", viewKits: "Vedi i kit", orderRequest: "Richiesta d'ordine",
    support: "Supporto", privacy: "Privacy Policy", cookies: "Cookie Policy",
    brandStatement: "Il futuro dell'allevamento, a portata di smartphone.",
    ornithology: "Progetto dedicato esclusivamente all'ornitologia.",
  },
  en: {
    language: "English", home: "Home", products: "Kits", howItWorks: "How it works",
    technology: "Technology", about: "About us", faq: "FAQ", contact: "Contact",
    cart: "Cart", viewKits: "Explore the kits", orderRequest: "Order request",
    support: "Support", privacy: "Privacy Policy", cookies: "Cookie Policy",
    brandStatement: "The future of bird breeding, at your fingertips.",
    ornithology: "A project dedicated exclusively to ornithology.",
  },
  es: {
    language: "Español", home: "Inicio", products: "Kits", howItWorks: "Cómo funciona",
    technology: "Tecnología", about: "Quiénes somos", faq: "FAQ", contact: "Contacto",
    cart: "Carrito", viewKits: "Ver los kits", orderRequest: "Solicitud de pedido",
    support: "Asistencia", privacy: "Política de privacidad", cookies: "Política de cookies",
    brandStatement: "El futuro de la cría de aves, al alcance de tu smartphone.",
    ornithology: "Un proyecto dedicado exclusivamente a la ornitología.",
  },
  fr: {
    language: "Français", home: "Accueil", products: "Kits", howItWorks: "Fonctionnement",
    technology: "Technologie", about: "Qui sommes-nous", faq: "FAQ", contact: "Contact",
    cart: "Panier", viewKits: "Voir les kits", orderRequest: "Demande de commande",
    support: "Assistance", privacy: "Politique de confidentialité", cookies: "Politique relative aux cookies",
    brandStatement: "L'avenir de l'élevage ornithologique, à portée de smartphone.",
    ornithology: "Un projet exclusivement consacré à l'ornithologie.",
  },
  de: {
    language: "Deutsch", home: "Startseite", products: "Pakete", howItWorks: "So funktioniert es",
    technology: "Technologie", about: "Über uns", faq: "FAQ", contact: "Kontakt",
    cart: "Warenkorb", viewKits: "Pakete ansehen", orderRequest: "Bestellanfrage",
    support: "Hilfe", privacy: "Datenschutzerklärung", cookies: "Cookie-Richtlinie",
    brandStatement: "Die Zukunft der Vogelzucht – direkt auf Ihrem Smartphone.",
    ornithology: "Ein Projekt, das ausschließlich der Ornithologie gewidmet ist.",
  },
  pt: {
    language: "Português", home: "Início", products: "Kits", howItWorks: "Como funciona",
    technology: "Tecnologia", about: "Sobre nós", faq: "FAQ", contact: "Contacto",
    cart: "Carrinho", viewKits: "Ver os kits", orderRequest: "Pedido de encomenda",
    support: "Apoio", privacy: "Política de privacidade", cookies: "Política de cookies",
    brandStatement: "O futuro da criação de aves, à distância de um smartphone.",
    ornithology: "Um projeto dedicado exclusivamente à ornitologia.",
  },
};

export function getSiteMessages(locale) {
  return SITE_MESSAGES[locale] || SITE_MESSAGES.it;
}

export function getLocaleFromPath(pathname) {
  const match = pathname.match(/^\/(en|es|fr|de|pt)(?:\/|$)/);
  return match ? match[1] : "it";
}

export function localizePath(pathname, locale) {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withoutLocale = cleanPath.replace(/^\/(en|es|fr|de|pt)(?=\/|$)/, "") || "/";
  return locale === "it" ? withoutLocale : `/${locale}${withoutLocale === "/" ? "" : withoutLocale}`;
}

export function getAlternateLinks(pathname) {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return [
    { rel: "canonical", href: `https://www.allevandosmartbreeding.it${cleanPath}` },
    ...SITE_LOCALES.map((locale) => ({
      rel: "alternate",
      hrefLang: locale,
      href: `https://www.allevandosmartbreeding.it${localizePath(cleanPath, locale)}`,
    })),
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: `https://www.allevandosmartbreeding.it${cleanPath}`,
    },
  ];
}
