
import { createFileRoute, Link } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import FaqAccordion from "@/components/faq/FaqAccordion";

const FAQ_ITEMS = [
  {
    title: "Quale kit devo scegliere in base al numero di coppie?",
    body: "La regola è semplice: una Smart Card per ogni coppia. Se prevedi di ampliare il tuo allevamento, puoi scegliere un kit con qualche scheda di scorta.\n\nStarter – 5 schede: 16,90 €.\nPlus – 10 schede: 33,90 €.\nBreeder – 15 schede: 49,90 €.\nExpert – 25 schede: 79,90 €.\nProfessional – 50 schede: 149,90 €.\nProfessional Plus – 75 schede: 214,90 €.\nMaster – 100 schede: 279,90 €.\n\nPer allevamenti con più di 100 coppie sono disponibili espansioni: +5 schede a 16,90 €, +10 schede a 32,90 € oppure +25 schede a 74,90 €.\n\nPROMO LANCIO 10+5: dal 15 al 31 dicembre 2026 puoi ricevere 15 Smart Card a 30,00 € invece di 49,90 €. È previsto un massimo di un pacchetto promozionale per allevatore. La Dashboard NFC non è inclusa, ma può essere aggiunta a 5,00 €. Le espansioni non sono cumulabili con la promozione nello stesso ordine.\n\nPuoi personalizzare le Smart Card con il logo del tuo allevamento al costo aggiuntivo di 0,50 € per scheda. L'anteprima digitale è inclusa prima della stampa.",
    caption: "Kit da 5 a 100 Smart Card",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/a0a92aab2_generated_image.png",
    imageAlt: "Confezione di Smart Card NFC ALLEVANDO",
  },
  {
    title: "Che cos'è la Dashboard NFC e quando è inclusa?",
    body: "La Dashboard NFC è una scheda dedicata che permette di accedere alla Dashboard del tuo allevamento, dove puoi consultare le informazioni raccolte nel gestionale web ALLEVANDO.\n\nÈ inclusa in regalo con i kit Breeder, Expert, Professional, Professional Plus e Master. Non è compresa nei kit Starter e Plus, ma può essere aggiunta al prezzo di 5,00 €.\n\nAnche nella promo lancio 10+5 la Dashboard NFC non è inclusa: puoi aggiungerla a 5,00 €.",
    caption: "Dashboard NFC in regalo dal Breeder",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Smartphone utilizzato con una scheda NFC ALLEVANDO",
  },
  {
    title: "Quali telefoni sono compatibili con le Smart Card?",
    body: "Per utilizzare una Smart Card serve uno smartphone dotato di tecnologia NFC, con la funzione attiva.\n\nPer verificarlo, apri le Impostazioni del telefono e cerca la voce NFC. Se disponibile, controlla che sia attivata. La posizione dell'impostazione può cambiare in base al modello e al sistema operativo.\n\nLe cover molto spesse o con parti metalliche possono ostacolare la lettura: se riscontri difficoltà, prova a rimuoverle temporaneamente. Se hai dubbi sulla compatibilità del tuo telefono, scrivici prima di effettuare l'ordine.",
    caption: "Smartphone con tecnologia NFC",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Telefono avvicinato a una Smart Card NFC",
  },
  {
    title: "Serve una connessione a internet? Come si accede al gestionale?",
    body: "Non devi installare un'app per utilizzare la Smart Card: avvicinando lo smartphone compatibile al chip NFC si apre il collegamento associato alla coppia. Per utilizzare il gestionale web ALLEVANDO è necessaria una connessione a internet.\n\nIl gestionale prevede modalità di accesso dedicate, distinte dalla semplice lettura della Smart Card. Le indicazioni operative vengono riportate nella conferma d'ordine.\n\n[DA COMPLETARE: descrizione sintetica delle modalità di accesso da mostrare prima dell'acquisto].",
    caption: "NFC e connessione internet",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Utilizzo di uno smartphone per aprire una scheda NFC",
  },
  {
    title: "Le Smart Card sono disponibili? Come posso ordinarle?",
    body: "Sì, le Smart Card ALLEVANDO sono già disponibili e ordinabili: non devi iscriverti a una lista d'attesa.\n\nPer inviare una richiesta d'ordine, scegli il kit o i prodotti desiderati sul sito e completa l'invio della richiesta. Riceverai una risposta e la conferma dell'ordine entro 24 ore lavorative.",
    caption: "Smart Card disponibili e ordinabili",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/a0a92aab2_generated_image.png",
    imageAlt: "Confezione di Smart Card NFC ALLEVANDO",
  },
  {
    title: "A chi appartengono i dati? Posso esportarli e riutilizzare le schede?",
    body: "I dati registrati nel gestionale web ALLEVANDO appartengono all'allevatore e sono esportabili per consentire il backup o il trasferimento delle informazioni. Sarà possibile esportare i dati dell'allevamento in formato PDF.\n\n[DA COMPLETARE: eventuali altri formati di esportazione].\n\nLe Smart Card sono riutilizzabili e possono essere riassegnate a una nuova coppia quando necessario. Se una scheda viene smarrita o danneggiata, contattaci: possiamo aiutarti anche a distanza nella riprogrammazione o nella gestione della riparazione fisica.",
    caption: "Dati nel gestionale ALLEVANDO",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/4b8de3e3a_generated_image.png",
    imageAlt: "Materiale per la gestione e l'organizzazione dell'allevamento",
  },
  {
    title: "Pagamenti, spedizioni e abbonamento: come funziona?",
    body: "Per la spedizione puoi scegliere locker o punto di ritiro al costo di 4,90 €, oppure la consegna a domicilio a 6,90 €. La spedizione è gratuita per ordini da 49,90 € in su.\n\nPuoi pagare con PayPal oppure con contrassegno, disponibile esclusivamente per la consegna a domicilio. Il contrassegno prevede un supplemento di 4,90 €, dovuto anche quando la spedizione è gratuita. Non è disponibile per locker o punti di ritiro.\n\nNon è previsto alcun abbonamento: l'accesso al gestionale web ALLEVANDO è incluso nel kit, senza scadenza e senza canone annuale.",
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
          "Informazioni su kit, prezzi, Dashboard NFC, compatibilità, gestione dei dati, ordini, pagamenti e spedizioni ALLEVANDO Smart Breeding.",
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
        intro="Informazioni pratiche sulle Smart Card NFC, sui kit e sul gestionale web ALLEVANDO."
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
