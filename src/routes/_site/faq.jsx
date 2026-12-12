
import { createFileRoute, Link } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import FaqAccordion from "@/components/faq/FaqAccordion";

const FAQ_ITEMS = [
  {
    title: "Quale kit devo scegliere in base al numero di coppie?",
    body: "ALLEVANDO propone kit da 5, 10, 15, 25, 50, 75 e 100 Smart Card. Puoi scegliere il formato in base al numero di coppie che vuoi gestire. Starter comprende 5 schede, Plus 10, Breeder 15, Expert 25, Professional 50, Professional Plus 75 e Master 100.",
    caption: "Kit da 5 a 100 Smart Card",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/a0a92aab2_generated_image.png",
    imageAlt: "Confezione di Smart Card NFC ALLEVANDO",
  },
  {
    title: "La Dashboard NFC è compresa nel kit?",
    body: "La Dashboard NFC è inclusa in regalo dal Kit Breeder in su: Breeder, Expert, Professional, Professional Plus e Master. Non è inclusa nei kit Starter e Plus. Può essere acquistata separatamente al prezzo di 5,00 €.",
    caption: "Dashboard NFC in regalo dal Breeder",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Smartphone utilizzato con una scheda NFC ALLEVANDO",
  },
  {
    title: "Quali telefoni sono compatibili con le Smart Card?",
    body: "Per utilizzare la Smart Card serve uno smartphone dotato di tecnologia NFC. La compatibilità dipende dal dispositivo e dalla possibilità di utilizzare la funzione NFC. Se non sai se il tuo telefono è compatibile, contattaci prima di inviare la richiesta d'ordine.",
    caption: "Smartphone con tecnologia NFC",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Telefono avvicinato a una Smart Card NFC",
  },
  {
    title: "Serve una connessione a internet?",
    body: "Sì. La scansione NFC apre il collegamento alla scheda della coppia, mentre per accedere e utilizzare il gestionale web ALLEVANDO è necessaria una connessione a internet. Non serve installare un'app per utilizzare la Smart Card.",
    caption: "NFC e connessione internet",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Utilizzo di uno smartphone per aprire una scheda NFC",
  },
  {
    title: "A chi appartengono i dati? Posso esportarli?",
    body: "body: "Le informazioni vengono registrate nel gestionale web ALLEVANDO e raccolte nella Dashboard. Sarà possibile esportare i dati dell'allevamento in formato PDF. Le modalità e le funzionalità di backup sono [DA COMPLETARE].",",
    caption: "Dati nel gestionale ALLEVANDO",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/4b8de3e3a_generated_image.png",
    imageAlt: "Materiale per la gestione e l'organizzazione dell'allevamento",
  },
  {
    title: "Cosa succede se perdo o danneggio una Smart Card? Posso riutilizzarla?",
    body: "La Smart Card è riutilizzabile e può essere riassegnata a una nuova coppia quando necessario. Procedura in caso di smarrimento o danneggiamento e modalità di recupero o sostituzione: [DA COMPLETARE].",
    caption: "Smart Card riutilizzabile",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/4b8de3e3a_generated_image.png",
    imageAlt: "Smart Card NFC ALLEVANDO",
  },
  {
    title: "Quali sono i pagamenti, le spedizioni? È previsto un abbonamento?",
    body: "Non è previsto alcun abbonamento: l'accesso al gestionale è incluso nel kit, senza scadenza e senza canone annuale. Puoi pagare con PayPal oppure con contrassegno, disponibile solo per la consegna a domicilio e con supplemento di 4,90 €, anche in caso di spedizione gratuita. La spedizione costa 4,90 € per locker o punto di ritiro e 6,90 € per la consegna a domicilio. È gratuita per ordini da 49,90 € in su.",
    caption: "Pagamenti e spedizioni",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/a8629f467_generated_image.png",
    imageAlt: "Smart Card NFC per l'allevamento",
  },
];

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      { title: "Domande frequenti | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Scopri come funzionano le Smart Card NFC ALLEVANDO, quale kit scegliere, come utilizzare la Dashboard e quali sono pagamenti e spedizioni.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Supporto"
        title="Domande frequenti"
        intro="Tutto quello che devi sapere sulle Smart Card NFC, sui kit e sul gestionale web ALLEVANDO."
      />

      <section className="bg-ivory">
        <div className="wrap py-14 lg:py-20">
          <FaqAccordion items={FAQ_ITEMS} />

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-deep/10 bg-white px-6 py-7 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow text-forest">Non trovi la risposta?</p>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted-foreground">
                Scrivici: rispondiamo e confermiamo le richieste entro 24 ore lavorative.
              </p>
            </div>
            <Link
              to="/contatti"
              className="shrink-0 rounded-full bg-forest px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:bg-deep"
            >
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
