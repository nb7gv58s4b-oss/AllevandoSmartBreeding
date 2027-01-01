import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/site/PageHeader";

const VALUES = [
  {
    title: "Nato dall'esperienza",
    text: "Ogni idea nasce da un'esigenza vissuta direttamente in allevamento. Non funzioni pensate a tavolino, ma soluzioni sviluppate partendo dalle necessità reali degli allevatori."
  },
  {
    title: "Semplice e immediato",
    text: "Niente doppi passaggi, niente informazioni da ricopiare. Con una semplice scansione della Smart Card NFC accedi al gestionale web direttamente davanti alla gabbia."
  },
  {
    title: "La tradizione incontra l'innovazione",
    text: "La praticità della scheda fisica da gabbia incontra le possibilità del digitale. Non cambiamo il gesto dell'allevatore: lo rendiamo più completo."
  }
];

export const Route = createFileRoute("/_site/chi-siamo")({
  head: () => ({
    links: getAlternateLinks("/chi-siamo"),
    meta: [
      { title: "Chi siamo | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "ALLEVANDO Smart Breeding nasce dall'esperienza diretta nell'allevamento ornitologico: Smart Card NFC e gestionale web per organizzare e conservare i dati dell'allevamento."
      },
      {
        property: "og:title",
        content: "Chi siamo — ALLEVANDO Smart Breeding™"
      }
    ]
  }),
  component: AboutPage
});

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Chi siamo"
        title="Dalla carta al dato, senza perdere il gesto."
        intro="Un'idea nata da un'esigenza vissuta in prima persona: semplificare il lavoro quotidiano dell'allevatore, unendo la praticità delle schede tradizionali alle possibilità della tecnologia."
      />

      <section className="bg-white">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[0.95fr_1fr] lg:items-center lg:gap-16 lg:py-24">
          <figure>
            <div className="overflow-hidden rounded-2xl border border-deep/10 bg-ivory">
              <Image
                src="https://media.base44.com/images/public/6afbe902735418e3d0251319/1e29768c1_Allevando__tecnologia_tra_i_fringuelli.png"
                alt="Il mondo dell'allevamento ornitologico e la tecnologia ALLEVANDO"
                className="aspect-[16/11] w-full"
              />
            </div>
            <figcaption className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Un progetto nato direttamente in allevamento
            </figcaption>
          </figure>

          <div className="prose-brand max-w-[56ch] space-y-4">
            <p className="eyebrow text-forest">Come nasce il progetto</p>

            <h2 className="font-heading font-medium leading-[1.05] text-deep text-2xl">
              Tutto è iniziato da un problema che conoscevo bene.
            </h2>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Per molti anni ho allevato utilizzando diversi programmi
              gestionali, cercando uno strumento che mi permettesse di
              organizzare e conservare tutte le informazioni relative
              ai miei riproduttori e alle loro covate.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Con il tempo, però, mi sono reso conto che spesso questi
              strumenti finivano per complicare un'attività che avrebbe
              dovuto essere più semplice. Software costosi, programmi
              poco intuitivi e piattaforme che, con l'evoluzione delle
              applicazioni web, hanno progressivamente introdotto
              formule di abbonamento per accedere ai propri servizi.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              A questo si aggiungevano le difficoltà legate alla
              sincronizzazione tra computer e smartphone. Ma il vero
              problema, quello che mi ha fatto riflettere, era un altro.
            </p>

            <h2 className="pt-3 font-heading font-medium leading-[1.05] text-deep text-2xl">
              Continuavo a compilare le schede di cova su carta.
            </h2>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Le utilizzavo direttamente davanti alle gabbie, annotando
              deposizioni, uova, schiuse e tutti quei particolari che
              fanno parte della gestione quotidiana di un allevamento.
              Successivamente, però, dovevo ricopiare ogni informazione
              all'interno del gestionale.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Era un doppio lavoro. E proprio durante quel passaggio
              capitava che qualche annotazione, un dettaglio particolare
              o un'informazione importante finisse per andare persa.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Mi sono chiesto: perché dover scegliere tra la praticità
              di una scheda cartacea e le possibilità offerte dalla
              tecnologia? Perché continuare a scrivere due volte
              le stesse informazioni?
            </p>

            <h2 className="pt-3 font-heading font-medium leading-[1.05] text-deep text-2xl">
              La soluzione doveva partire dalla scheda tradizionale.
            </h2>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Ho immaginato un sistema capace di mantenere la semplicità
              della scheda tradizionale, ma di offrire tutte le possibilità
              di un gestionale digitale. Uno strumento da utilizzare
              direttamente con lo smartphone, davanti alla gabbia,
              senza dover passare da un dispositivo all'altro e senza
              ricopiare successivamente le annotazioni.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              È così che sono nate le Smart Card NFC di ALLEVANDO:
              schede fisiche pronte all'utilizzo, da associare alle
              proprie coppie di riproduttori. Con una semplice scansione
              dello smartphone si accede alla pagina riservata della
              coppia all'interno del gestionale web, dove registrare,
              organizzare e ritrovare nel tempo tutte le informazioni.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              La carta non viene abbandonata: evolve. La tecnologia
              entra nell'allevamento per accompagnare il gesto quotidiano,
              non per sostituirlo.
            </p>

            <h2 className="pt-3 font-heading font-medium leading-[1.05] text-deep text-2xl">
              Pensato da chi alleva, per chi alleva.
            </h2>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              ALLEVANDO nasce dalla mia esperienza personale e da una
              passione per l'ornitologia che mi accompagna da sempre.
              Dopo le prime esperienze con gli ondulati di colore,
              da circa 15 anni mi dedico principalmente agli estrildidi,
              ai Passeri del Giappone, ai Diamanti di Gould e ai
              Diamanti di Tanimbar.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Non volevo realizzare un gestionale in più, né una
              piattaforma ricca di funzioni difficili da utilizzare.
              Volevo creare uno strumento concreto, intuitivo e
              accessibile, capace di rispondere alle esigenze reali
              di chi alleva.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Perché ogni allevatore ha il proprio metodo, le proprie
              abitudini e la propria esperienza. La tecnologia deve
              rispettarli e valorizzarli.
            </p>

            <p className="pt-2 font-heading text-lg font-medium leading-relaxed text-forest">
              ALLEVANDO Smart Breeding™ nasce così: da un'esigenza
              vissuta in prima persona, dall'esperienza diretta
              nell'allevamento ornitologico e dalla volontà di
              trasformare un metodo tradizionale in un sistema
              più semplice, organizzato e innovativo.
            </p>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Un progetto nato dalla passione per l'ornitologia e
              sviluppato per aiutare gli allevatori a gestire e
              conservare digitalmente i dati del proprio allevamento.
            </p>

            <p className="pt-3 font-heading text-lg font-medium text-deep">
              Alessandro Dugo
              <span className="block font-sans text-sm font-normal text-muted-foreground">
                Ideatore e fondatore di ALLEVANDO Smart Breeding™
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-deep/10 bg-ivory">
        <div className="wrap py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow text-terracotta">La nostra filosofia</p>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,4vw,2.9rem)] font-medium leading-[1.05] text-deep">
              Innovare senza complicare.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              La tecnologia ha valore quando risolve un problema reale.
              Ogni scelta di ALLEVANDO parte da questo principio:
              rendere più semplice il lavoro dell'allevatore,
              senza fargli perdere ciò che conta davvero.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VALUES.map((value, index) => (
              <article
                key={value.title}
                className="rounded-2xl border border-deep/10 bg-white p-7"
              >
                <span className="font-heading text-3xl text-forest/25">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-heading text-xl font-medium text-deep">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest text-ivory">
        <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow text-ivory/55">
              Dedicato all'ornitologia
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.7rem,3.6vw,2.5rem)] font-medium leading-tight">
              La passione per l'allevamento incontra un nuovo modo di organizzarsi.
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ivory/75">
              ALLEVANDO è dedicato esclusivamente al mondo ornitologico:
              canarini, fringillidi, esotici, psittacidi e tutte le specie
              allevate con passione, attenzione e metodo.
              Un progetto nato da un allevatore, pensato per accompagnare
              ogni giorno il lavoro di altri allevatori.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <Link
              to="/contatti"
              className="inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-deep transition hover:bg-white"
            >
              Scrivici
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
