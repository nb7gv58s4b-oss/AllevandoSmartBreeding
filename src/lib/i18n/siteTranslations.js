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

const SEO_COPY = {
 en: {
  products:["Catalogue | ALLEVANDO Smart Breeding™","Explore NFC Smart Cards and breeding kits for ornithological breeders."],
  cart:["Order request | ALLEVANDO Smart Breeding™","Send an order request for ALLEVANDO NFC Smart Cards and kits."],
  contact:["Contact | ALLEVANDO Smart Breeding™","Contact ALLEVANDO for information about NFC Smart Cards, kits and support."],
  faq:["Frequently asked questions | ALLEVANDO Smart Breeding™","Answers about NFC Smart Cards, kits, the management system, orders, payments and shipping."],
  privacy:["Privacy Policy | ALLEVANDO Smart Breeding™","Privacy information about personal data processing on the ALLEVANDO website."],
  cookies:["Cookie Policy | ALLEVANDO Smart Breeding™","Information about cookies, Google Analytics and local storage used by ALLEVANDO."],
  product:["Product | ALLEVANDO Smart Breeding™","Product information for ALLEVANDO Smart Breeding NFC cards and kits."], how:["How it works | ALLEVANDO Smart Breeding™","How NFC Smart Cards connect breeding pairs to their digital records."], technology:["Technology | ALLEVANDO Smart Breeding™","NFC technology and digital tools for ornithological breeding."], about:["About us | ALLEVANDO Smart Breeding™","Discover the ALLEVANDO Smart Breeding project for ornithology."],
 },
 es: {
  products:["Catálogo | ALLEVANDO Smart Breeding™","Descubre las Smart Cards NFC y los kits para criadores de aves."],
  cart:["Solicitud de pedido | ALLEVANDO Smart Breeding™","Envía una solicitud de pedido de Smart Cards NFC y kits ALLEVANDO."],
  contact:["Contacto | ALLEVANDO Smart Breeding™","Contacta con ALLEVANDO para información sobre Smart Cards NFC, kits y asistencia."],
  faq:["Preguntas frecuentes | ALLEVANDO Smart Breeding™","Respuestas sobre Smart Cards NFC, kits, gestión, pedidos, pagos y envíos."],
  privacy:["Política de privacidad | ALLEVANDO Smart Breeding™","Información sobre el tratamiento de datos personales en el sitio ALLEVANDO."],
  cookies:["Política de cookies | ALLEVANDO Smart Breeding™","Información sobre cookies, Google Analytics y almacenamiento local en ALLEVANDO."],
  product:["Producto | ALLEVANDO Smart Breeding™","Información sobre productos y kits NFC ALLEVANDO Smart Breeding."], how:["Cómo funciona | ALLEVANDO Smart Breeding™","Cómo conectan las Smart Cards NFC las parejas con sus registros digitales."], technology:["Tecnología | ALLEVANDO Smart Breeding™","Tecnología NFC y herramientas digitales para la cría ornitológica."], about:["Quiénes somos | ALLEVANDO Smart Breeding™","Descubre el proyecto ALLEVANDO Smart Breeding dedicado a la ornitología."],
 },
 fr: {
  products:["Catalogue | ALLEVANDO Smart Breeding™","Découvrez les Smart Cards NFC et les kits destinés aux éleveurs d'oiseaux."],
  cart:["Demande de commande | ALLEVANDO Smart Breeding™","Envoyez une demande de commande de Smart Cards NFC et de kits ALLEVANDO."],
  contact:["Contact | ALLEVANDO Smart Breeding™","Contactez ALLEVANDO pour toute information sur les Smart Cards NFC, les kits et l'assistance."],
  faq:["Questions fréquentes | ALLEVANDO Smart Breeding™","Réponses sur les Smart Cards NFC, les kits, la gestion, les commandes, les paiements et la livraison."],
  privacy:["Politique de confidentialité | ALLEVANDO Smart Breeding™","Informations sur le traitement des données personnelles sur le site ALLEVANDO."],
  cookies:["Politique relative aux cookies | ALLEVANDO Smart Breeding™","Informations sur les cookies, Google Analytics et le stockage local utilisés par ALLEVANDO."],
  product:["Produit | ALLEVANDO Smart Breeding™","Informations sur les produits et kits NFC ALLEVANDO Smart Breeding."], how:["Comment ça marche | ALLEVANDO Smart Breeding™","Comment les Smart Cards NFC relient les couples à leurs dossiers numériques."], technology:["Technologie | ALLEVANDO Smart Breeding™","Technologie NFC et outils numériques pour l’élevage ornithologique."], about:["À propos | ALLEVANDO Smart Breeding™","Découvrez le projet ALLEVANDO Smart Breeding consacré à l’ornithologie."],
 },
 de: {
  products:["Katalog | ALLEVANDO Smart Breeding™","Entdecken Sie NFC-Smart-Cards und Pakete für Vogelzüchter."],
  cart:["Bestellanfrage | ALLEVANDO Smart Breeding™","Senden Sie eine Bestellanfrage für ALLEVANDO NFC-Smart-Cards und Pakete."],
  contact:["Kontakt | ALLEVANDO Smart Breeding™","Kontaktieren Sie ALLEVANDO für Informationen zu NFC-Smart-Cards, Paketen und Support."],
  faq:["Häufig gestellte Fragen | ALLEVANDO Smart Breeding™","Antworten zu NFC-Smart-Cards, Paketen, Verwaltung, Bestellungen, Zahlung und Versand."],
  privacy:["Datenschutzerklärung | ALLEVANDO Smart Breeding™","Informationen zur Verarbeitung personenbezogener Daten auf der ALLEVANDO-Website."],
  cookies:["Cookie-Richtlinie | ALLEVANDO Smart Breeding™","Informationen zu Cookies, Google Analytics und lokalem Speicher bei ALLEVANDO."],
  product:["Produkt | ALLEVANDO Smart Breeding™","Informationen zu ALLEVANDO Smart Breeding NFC-Produkten und Paketen."], how:["So funktioniert es | ALLEVANDO Smart Breeding™","Wie NFC-Smart-Cards Zuchtpaare mit ihren digitalen Datensätzen verbinden."], technology:["Technologie | ALLEVANDO Smart Breeding™","NFC-Technologie und digitale Werkzeuge für die Vogelzucht."], about:["Über uns | ALLEVANDO Smart Breeding™","Entdecken Sie das ausschließlich der Ornithologie gewidmete ALLEVANDO-Projekt."],
 },
 pt: {
  products:["Catálogo | ALLEVANDO Smart Breeding™","Descubra Smart Cards NFC e kits para criadores de aves."],
  cart:["Pedido de encomenda | ALLEVANDO Smart Breeding™","Envie um pedido de encomenda de Smart Cards NFC e kits ALLEVANDO."],
  contact:["Contacto | ALLEVANDO Smart Breeding™","Contacte a ALLEVANDO para informações sobre Smart Cards NFC, kits e apoio."],
  faq:["Perguntas frequentes | ALLEVANDO Smart Breeding™","Respostas sobre Smart Cards NFC, kits, gestão, encomendas, pagamentos e envios."],
  privacy:["Política de privacidade | ALLEVANDO Smart Breeding™","Informações sobre o tratamento de dados pessoais no site ALLEVANDO."],
  cookies:["Política de cookies | ALLEVANDO Smart Breeding™","Informações sobre cookies, Google Analytics e armazenamento local na ALLEVANDO."],
  product:["Produto | ALLEVANDO Smart Breeding™","Informações sobre produtos e kits NFC ALLEVANDO Smart Breeding."], how:["Como funciona | ALLEVANDO Smart Breeding™","Como as Smart Cards NFC ligam os casais aos respetivos registos digitais."], technology:["Tecnologia | ALLEVANDO Smart Breeding™","Tecnologia NFC e ferramentas digitais para a criação ornitológica."], about:["Sobre nós | ALLEVANDO Smart Breeding™","Conheça o projeto ALLEVANDO Smart Breeding dedicado à ornitologia."],
 },
};
export function getLocalizedSeo(locale,page){
 return SEO_COPY[locale]?.[page] || SEO_COPY.en[page] || SEO_COPY.en.products;
}
