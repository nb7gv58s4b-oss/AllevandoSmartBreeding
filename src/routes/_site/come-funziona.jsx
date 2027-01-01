import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Info } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/site/PageHeader";

const STEPS = [
  {
    n: "01",
    title: "Ricevi le Smart Card pronte all'uso",
    text: "Le tue Smart Card NFC arrivano già preparate e pronte per essere utilizzate. Ogni scheda è progettata per essere associata a una coppia di riproduttori e collegata al gestionale web ALLEVANDO Smart Breeding. Non devi programmare nulla: pensiamo a tutto noi.",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/17ad19f8d_generated_image.png",
    alt: "Smart Card NFC ALLEVANDO Smart Breeding"
  },
  {
    n: "02",
    title: "Avvicina lo smartphone",
    text: "Avvicina il telefono alla Smart Card: il chip NFC ti collega direttamente al gestionale ALLEVANDO Smart Breeding™, aprendo la scheda digitale della coppia. Non devi installare applicazioni, cercare indirizzi o utilizzare menu complicati. Basta un semplice gesto, come per un pagamento contactless.",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/98a974083_Scansione_NFC_in_voliera_con_ALLEVANDO.png",
    alt: "Scansione NFC di una Smart Card ALLEVANDO con smartphone"
  },
  {
    n: "03",
    title: "Accedi al gestionale web",
    text: "La scansione ti porta direttamente alla pagina riservata della tua coppia all'interno di ALLEVANDO Smart Breeding. Qui trovi tutte le informazioni relative ai riproduttori e alla loro attività riproduttiva. I dati vengono registrati, organizzati e conservati nel gestionale web, sempre accessibile online.",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/470fdeca4_generated_image.png",
    alt: "Accesso al gestionale web ALLEVANDO Smart Breeding"
  },
  {
    n: "04",
    title: "Registra e consulta i dati della covata",
    text: "All'interno del gestionale puoi registrare le deposizioni, controllare le uova, annotare le schiuse, seguire la crescita dei pulli e aggiungere le tue note. Tutte le informazioni vengono salvate nel sistema digitale e rimangono consultabili nel tempo, anche per confrontare le diverse stagioni riproduttive.",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/27b90c33b_sheets-page-1.png",
    alt: "Gestione digitale delle informazioni riproduttive"
  }
];

export const Route = createFileRoute("/_site/come-funziona")({
  head: () => ({
    links: getAlternateLinks("/come-funziona"),
    meta: [
      {
        title: "Come funziona Smart Breeding | Gestionale web per allevatori"
      },
      {
        name: "description",
        content:
          "Scopri come funziona ALLEVANDO Smart Breeding: Smart Card NFC pronte all'uso, accesso immediato al gestionale web e gestione digitale di coppie, covate e pulli."
      },
      {
        property: "og:title",
        content: "Come funziona ALLEVANDO Smart Breeding™"
      },
      {
        property: "og:description",
        content:
          "Dalla Smart Card NFC al gestionale web: gestisci e conserva i dati del tuo allevamento con un semplice gesto."
      }
    ]
  }),
  component: HowItWorksPage
});

function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Come funziona"
        title="Quattro passaggi, nessuna competenza tecnica."
        intro="Smart Breeding™ è pensato per chi lavora in allevamento, non per chi ama i gestionali. Se sai usare uno smartphone, sai usare Smart Breeding."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/prodotti"
            className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-deep transition hover:bg-white"
          >
            Scopri le Smart Card
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contatti"
            className="inline-flex items-center rounded-full border border-ivory/35 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:bg-ivory/10"
          >
            Fai una domanda
          </Link>
        </div>
      </PageHeader>

      <section className="bg-ivory">
        <div className="wrap divide-y divide-deep/10 py-8 lg:py-12">
          {STEPS.map((step, index) => (
            <article
              key={step.n}
              className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="eyebrow text-terracotta">
                  Passaggio {step.n}
                </p>
                <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.8vw,2.8rem)] font-medium leading-[1.05] text-deep">
                  {step.title}
                </h2>
                <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.75] text-muted-foreground">
                  {step.text}
                </p>
              </div>

              <figure className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="overflow-hidden rounded-2xl border border-deep/10 bg-white">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    className="aspect-[4/3] w-full"
                  />
                </div>
              </figure>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-deep/10 bg-white">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-3 lg:py-20">
          <div className="lg:col-span-2">
            <p className="eyebrow text-forest">
              Serve sapere qualcosa di tecnologia?
            </p>
            <h2 className="mt-4 max-w-[26ch] font-heading text-[clamp(1.7rem,3.4vw,2.4rem)] font-medium leading-[1.08] text-deep">
              No. Se il telefono legge i tag NFC, il resto è automatico.
            </h2>
            <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-muted-foreground">
              La maggior parte degli smartphone moderni legge i tag NFC senza
              installare nulla. In allevamento basta un gesto: la Smart Card
              resta vicino alla coppia, il telefono fa il resto.
            </p>
          </div>

          <div className="rounded-2xl border border-deep/10 bg-ivory p-6">
            <Info
              className="h-5 w-5 text-terracotta"
              strokeWidth={1.6}
            />
            <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
              Le Smart Card NFC arrivano già pronte all'utilizzo. Non devi
              programmarle o configurarle: sono preparate per essere associate
              alle tue coppie e collegate al gestionale web ALLEVANDO Smart
              Breeding. Con una semplice scansione accedi ai tuoi dati e puoi
              iniziare a utilizzare il sistema. Per qualsiasi necessità,
              siamo a tua disposizione prima e dopo l'acquisto.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
