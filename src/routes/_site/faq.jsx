
import { createFileRoute, Link } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import FaqAccordion from "@/components/faq/FaqAccordion";

const FAQ_ITEMS = [
  {
    title: "Quale kit devo scegliere in base al numero di coppie?",
    body: "Serve una Smart Card per ogni coppia di riproduttori. Se prevedi di allargare l'allevamento, scegli un kit con qualche scheda di scorta: le schede si riutilizzano e si riassegnano a nuove coppie quando serve.\n\nStarter 5 schede: 16,90 €.\nPlus 10 schede: 33,90 €.\nBreeder 15 schede: 49,90 €.\nExpert 25 schede: 79,90 €.\nProfessional 50 schede: 149,90 €.\nProfessional Plus 75 schede: 214,90 €.\nMaster 100 schede: 279,90 €.\n\nSe hai già un kit o il gestionale attivo e ti servono altre schede, puoi aggiungere un'espansione: +5 schede 16,90 €, +10 schede 32,90 €, +25 schede 74,90 €.\n\nDal 15 al 31 dicembre 2026 è attiva la promo lancio 10+5: 15 Smart Card a 30,00 € invece di 49,90 €, massimo un pacchetto per allevatore. La Dashboard NFC non è inclusa nella promo e può essere aggiunta a 5,00 €. Le espansioni non sono cumulabili con la promo nello stesso ordine. La promo è sotto la soglia di spedizione gratuita, quindi la spedizione si aggiunge al totale.\n\nVuoi le schede con il logo del tuo allevamento? La personalizzazione costa 0,50 € a scheda e include l'anteprima digitale prima della stampa.",
    caption: "Kit da 5 a 100 Smart Card",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/a0a92aab2_generated_image.png",
    imageAlt: "Confezione di Smart Card NFC ALLEVANDO",
  },
  {
    title: "Che cos'è la Dashboard NFC e quando è inclusa?",
    body: "La Dashboard NFC è una scheda aggiuntiva, diversa da quelle delle singole coppie: avvicinando il telefono si apre la Dashboard del tuo allevamento, con la panoramica delle coppie e delle covate in corso, senza dover cercare la scheda di una gabbia precisa.\n\nÈ inclusa gratuitamente nei kit Breeder, Expert, Professional, Professional Plus e Master. Nei kit Starter e Plus e nella promo lancio 10+5 non è compresa, ma può essere aggiunta a 5,00 €.",
    caption: "Dashboard NFC in regalo dal Breeder",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Smartphone utilizzato con una scheda NFC ALLEVANDO",
  },
  {
    title: "Quali telefoni sono compatibili con le Smart Card?",
    body: "Serve uno smartphone con NFC. La maggior parte dei telefoni Android recenti ha l'NFC: per verificarlo apri le Impostazioni e cerca “NFC”, assicurandoti che sia attivo. Gli iPhone recenti leggono le schede NFC senza bisogno di attivare nulla nelle impostazioni.\n\nCover molto spesse o con parti metalliche possono ostacolare la lettura: in quel caso prova ad avvicinare il telefono senza cover. Se hai dubbi sul tuo modello, scrivici prima dell'ordine e lo verifichiamo insieme.",
    caption: "Smartphone con tecnologia NFC",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Telefono avvicinato a una Smart Card NFC",
  },
  {
    title: "Serve una connessione a internet? Come si accede al gestionale?",
    body: "Sì, serve una connessione a internet per aprire e aggiornare la scheda della coppia: la Smart Card contiene l'identificativo della coppia, mentre i dati sono custoditi nel gestionale web ALLEVANDO.\n\nNon devi installare nessuna app. Avvicini il telefono alla Smart Card sulla gabbia e si apre la scheda della coppia nel browser. Scan, apri, scrivi, chiudi: deposizioni, covate e schiuse si scrivono una volta sola, davanti alla gabbia, senza ricopiare nulla la sera.\n\nCon la conferma dell'ordine ricevi le istruzioni per accedere al tuo spazio nel gestionale, dove trovi coppie, genealogia e grado di consanguineità già visibile in fase di formazione della coppia. L'accesso è incluso nel kit, senza scadenza e senza canone annuale.",
    caption: "NFC e connessione internet",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/7a7497797_generated_image.png",
    imageAlt: "Utilizzo di uno smartphone per aprire una scheda NFC",
  },
  {
    title: "Le Smart Card sono disponibili? Come posso ordinarle?",
    body: "Sì, le Smart Card sono già disponibili: nessuna lista d'attesa. Scegli il kit sul sito e invia la richiesta d'ordine, indicando eventuali espansioni, Dashboard NFC e personalizzazione con logo.\n\nEntro 24 ore lavorative ricevi la conferma con disponibilità, tempi e totale completo di spedizione. Il pagamento avviene dopo la conferma, con PayPal oppure in contrassegno alla consegna a domicilio.\n\nPer la promo lancio 10+5, le richieste inviate prima del 15 dicembre 2026 valgono come prenotazione; dal 15 al 31 dicembre la promo è ordinabile direttamente, massimo un pacchetto per allevatore.",
    caption: "Smart Card disponibili e ordinabili",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/a0a92aab2_generated_image.png",
    imageAlt: "Confezione di Smart Card NFC ALLEVANDO",
  },
  {
    title: "A chi appartengono i dati? Posso esportarli e riutilizzare le schede?",
    body: "I dati sono tuoi. Restano nel tuo spazio nel gestionale e puoi consultarli quando vuoi. È prevista anche la possibilità di esportarli in PDF per conservarne una copia o condividerli.\n\nLe Smart Card si riutilizzano: quando una coppia viene sciolta, la scheda si riassegna a una nuova coppia e la scheda precedente viene archiviata, senza perdere la storia dell'allevamento.\n\nSe perdi o danneggi una scheda, i dati della coppia restano nel gestionale. Contattaci per ricevere assistenza sulla sostituzione della Smart Card.",
    caption: "Dati nel gestionale ALLEVANDO",
    image:
      "https://media.base44.com/images/public/6afbe902735418e3d0251319/4b8de3e3a_generated_image.png",
    imageAlt: "Materiale per la gestione e l'organizzazione dell'allevamento",
  },
  {
    title: "Pagamenti, spedizioni e abbonamento: come funziona?",
    body: "Puoi pagare con PayPal, valido sia per il ritiro in locker o punto di ritiro sia per la consegna a domicilio. In alternativa puoi pagare in contrassegno, disponibile solo con consegna a domicilio, con un supplemento di 4,90 € dovuto anche quando la spedizione è gratuita.\n\nSpedizioni: ritiro in locker o punto 4,90 €, consegna a domicilio 6,90 €, spedizione gratuita per ordini da 49,90 € in su.\n\nNessun abbonamento, mai. L'accesso al gestionale web ALLEVANDO è incluso nel kit, senza scadenza e senza canone annuale: paghi le schede una volta sola e i dati restano tuoi.",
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
