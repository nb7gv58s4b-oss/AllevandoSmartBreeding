import { createFileRoute, useParams } from "@tanstack/react-router";
import { localizePath } from "@/lib/i18n/siteTranslations";
import { getSiteMessages, getAlternateLinks } from "@/lib/i18n/siteTranslations";

export const Route = createFileRoute("/_site/$locale/")({
  head: ({ params }) => ({ meta: [{ title: "ALLEVANDO Smart Breeding™ | " + ({en:"Smart breeding records connected",es:"Registros de cría conectados",fr:"Données d’élevage connectées",de:"Digital vernetzte Zuchtdaten",pt:"Registos de criação ligados"}[params.locale] || "Smart breeding") }, { name: "description", content: ({en:"NFC Smart Cards and digital breeding management designed for bird breeders.",es:"Smart Cards NFC y gestión digital para criadores de aves.",fr:"Smart Cards NFC et gestion numérique pour les éleveurs d’oiseaux.",de:"NFC-Smart-Cards und digitale Zuchtverwaltung für Vogelzüchter.",pt:"Smart Cards NFC e gestão digital para criadores de aves."}[params.locale]) }], links: getAlternateLinks("/") }),
  component: LocalizedHomePage,
});

const COPY = {
  en: {
    eyebrow: "SMART BREEDING · NFC TECHNOLOGY",
    title: "Your breeding records, connected.",
    intro: "ALLEVANDO Smart Breeding combines practical NFC Smart Cards with a digital management system designed for bird breeders.",
    primary: "Explore the kits", secondary: "How it works",
    problem: "Less paperwork. More time for your birds.",
    body: "Keep the familiar breeding card and connect it to the digital record with a simple NFC scan. The physical card remains part of your daily routine.",
    steps: ["Choose your Smart Cards", "Place a card by each breeding pair", "Scan the card to open its digital record"],
    dedicated: "Designed exclusively for ornithology.",
  },
  es: {
    eyebrow: "CRÍA INTELIGENTE · TECNOLOGÍA NFC",
    title: "Tus registros de cría, conectados.",
    intro: "ALLEVANDO Smart Breeding combina prácticas Smart Cards NFC con un sistema digital de gestión diseñado para criadores de aves.",
    primary: "Ver los kits", secondary: "Cómo funciona",
    problem: "Menos papeleo. Más tiempo para tus aves.",
    body: "Conserva la ficha de cría de siempre y conéctala al registro digital con un simple escaneo NFC. La tarjeta física sigue formando parte de tu rutina.",
    steps: ["Elige tus Smart Cards", "Coloca una tarjeta junto a cada pareja", "Escanea la tarjeta para abrir su ficha digital"],
    dedicated: "Diseñado exclusivamente para la ornitología.",
  },
  fr: {
    eyebrow: "ÉLEVAGE CONNECTÉ · TECHNOLOGIE NFC",
    title: "Vos données d'élevage, connectées.",
    intro: "ALLEVANDO Smart Breeding associe des Smart Cards NFC pratiques à un outil numérique de gestion conçu pour les éleveurs d'oiseaux.",
    primary: "Découvrir les kits", secondary: "Comment ça marche",
    problem: "Moins de paperasse. Plus de temps pour vos oiseaux.",
    body: "Conservez votre fiche d'élevage habituelle et reliez-la à son dossier numérique d'un simple scan NFC. La carte physique reste au cœur de votre routine.",
    steps: ["Choisissez vos Smart Cards", "Placez une carte près de chaque couple", "Scannez la carte pour ouvrir son dossier numérique"],
    dedicated: "Conçu exclusivement pour l'ornithologie.",
  },
  de: {
    eyebrow: "SMART BREEDING · NFC-TECHNOLOGIE",
    title: "Ihre Zuchtdaten – digital verbunden.",
    intro: "ALLEVANDO Smart Breeding verbindet praktische NFC-Smart-Cards mit einer digitalen Verwaltungssoftware für Vogelzüchter.",
    primary: "Pakete entdecken", secondary: "So funktioniert es",
    problem: "Weniger Papierkram. Mehr Zeit für Ihre Vögel.",
    body: "Nutzen Sie weiterhin Ihre gewohnte Zuchtkarte und verbinden Sie sie mit einem einfachen NFC-Scan mit dem digitalen Datensatz. Die physische Karte bleibt Teil Ihres Alltags.",
    steps: ["Wählen Sie Ihre Smart-Cards", "Bringen Sie eine Karte an jedem Zuchtpaar an", "Scannen Sie die Karte, um den digitalen Datensatz zu öffnen"],
    dedicated: "Ausschließlich für die Ornithologie entwickelt.",
  },
  pt: {
    eyebrow: "CRIAÇÃO INTELIGENTE · TECNOLOGIA NFC",
    title: "Os seus registos de criação, ligados.",
    intro: "ALLEVANDO Smart Breeding combina Smart Cards NFC práticas com um sistema digital de gestão concebido para criadores de aves.",
    primary: "Conhecer os kits", secondary: "Como funciona",
    problem: "Menos papelada. Mais tempo para as suas aves.",
    body: "Continue a utilizar a sua ficha de criação habitual e ligue-a ao registo digital com uma simples leitura NFC. O cartão físico continua a fazer parte da sua rotina.",
    steps: ["Escolha as suas Smart Cards", "Coloque um cartão junto de cada casal", "Leia o cartão para abrir o respetivo registo digital"],
    dedicated: "Concebido exclusivamente para a ornitologia.",
  },
};

export function LocalizedHomePage() {
  const { locale } = useParams({ from: "/_site/$locale/" });
  const t = getSiteMessages(locale);
  const c = COPY[locale];
  return (
    <div>
      <section className="relative overflow-hidden bg-deep text-ivory">
        <div className="wrap grid min-h-[560px] items-center gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6 text-ivory/60">{c.eyebrow}</p>
            <h1 className="font-heading text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{c.title}</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-ivory/75">{c.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={localizePath("/prodotti", locale)} className="rounded-full bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-wider text-deep">{c.primary}</a>
              <a href={`/${locale}/come-funziona`} className="rounded-full border border-ivory/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory">{c.secondary}</a>
            </div>
          </div>
          <div className="rounded-2xl border border-ivory/15 bg-ivory/5 p-8">
            <p className="font-heading text-3xl leading-snug">{t.brandStatement}</p>
            <div className="mt-8 border-t border-ivory/15 pt-6">
              <p className="text-sm leading-7 text-ivory/70">{c.body}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap py-20">
        <p className="eyebrow text-forest">ALLEVANDO SMART BREEDING</p>
        <h2 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-deep sm:text-5xl">{c.problem}</h2>
        <p className="mt-5 max-w-2xl leading-8 text-deep/65">{c.body}</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {c.steps.map((step, index) => <div key={step} className="rounded-xl border border-deep/10 bg-white p-6"><span className="font-heading text-3xl text-terracotta">0{index + 1}</span><p className="mt-5 text-sm font-medium leading-6 text-deep">{step}</p></div>)}
        </div>
      </section>
      <section className="bg-ivory py-16"><div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"><div><h2 className="font-heading text-3xl text-deep">{c.dedicated}</h2><p className="mt-2 text-sm text-deep/60">{t.ornithology}</p></div><a href={localizePath("/prodotti", locale)} className="rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ivory">{c.primary}</a></div></section>
    </div>
  );
}

