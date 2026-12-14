import { createFileRoute, Link } from "@tanstack/react-router";
import FaqAccordion from "@/components/site/FaqAccordion";

const FAQ_ITEMS = [
  {
    title: "Quale kit devo scegliere in base al numero di coppie?",
    body: `Scegli il kit in base al numero di coppie di riproduttori che vuoi seguire: Kit Starter 5 schede a 16,90 €, Kit Plus 10 schede a 33,90 €, Kit Breeder 15 schede a 49,90 €, Kit Expert 25 schede a 79,90 €, Kit Professional 50 schede a 149,90 €, Kit Professional Plus 75 schede a 214,90 €, Kit Master 100 schede a 279,90 €.

Dal Kit Breeder in su la Dashboard NFC è in regalo. La scheda singola costa 3,50 €. La scheda principale misura circa 12 × 8,5 cm; la Smart Card Mini misura 8 × 6 cm, è disponibile solo su ordinazione e costa come il kit corrispondente, da 16,90 €.

Se hai già un kit ALLEVANDO, con l'accesso al gestionale incluso, puoi aggiungere un'espansione +5 a 16,90 €, +10 a 32,90 € o +15 a 47,90 €, anche nello stesso ordine del kit; le espansioni non sono cumulabili con la promo lancio 10+5 nello stesso ordine.

Dal 15 al 31 dicembre 2026 è attiva la promo lancio 10+5: 15 schede a 30,00 € invece di 49,90 €, massimo un pacchetto per allevatore, Dashboard non inclusa ma aggiungibile a 5,00 €, spedizione a pagamento perché l'importo è sotto la soglia di spedizione gratuita di 49,90 €.

La personalizzazione con il logo del tuo allevamento costa 0,50 € a scheda.`,
    caption: "Kit ALLEVANDO: scegli la soluzione più adatta al tuo allevamento.",
  },
  {
    title: "Che cos'è la Dashboard NFC e quando è inclusa?",
    body: `La Dashboard NFC è la scheda di accesso rapido al gestionale ALLEVANDO: avvicini lo smartphone e apri la panoramica delle coppie e delle covate in corso, senza cercare la scheda di una gabbia precisa.

Costa 5,00 € ed è inclusa gratuitamente dal Kit Breeder in su. Può essere aggiunta ai kit Starter e Plus e alla promo lancio 10+5.`,
    caption: "Dashboard NFC: accesso rapido al gestionale.",
  },
  {
    title: "Su quali telefoni funziona la lettura NFC?",
    body: `La lettura NFC funziona sugli smartphone compatibili con tecnologia NFC. Sugli iPhone recenti la lettura avviene avvicinando il telefono alla scheda, senza attivare nulla. Su Android è necessario che l'NFC sia attivo nelle impostazioni del telefono.

Se hai dubbi sulla compatibilità del tuo smartphone, contattaci prima dell'ordine e lo verifichiamo insieme.`,
    caption: "Tecnologia NFC: utilizzo con smartphone compatibili.",
  },
  {
    title: "Come accedo al gestionale? Serve un'app?",
    body: `Non serve installare nessuna app. Avvicini lo smartphone alla Smart Card appesa alla gabbia e si apre la scheda della coppia: scan, apri, scrivi, chiudi.

Registri deposizioni, covate e schiuse direttamente davanti alla gabbia e i dati finiscono nel gestionale, senza ricopiare nulla la sera.

Il gestionale mostra le parentele tra i soggetti e il grado di consanguineità è visibile già in fase di formazione della coppia.

Con il kit ricevi le istruzioni per accedere al tuo account personale nel gestionale web ALLEVANDO. L'accesso al gestionale è incluso nel kit, senza scadenza e senza canone annuale. Nessun abbonamento. Mai.`,
    caption: "Gestionale web ALLEVANDO: scan, apri, scrivi, chiudi.",
  },
  {
    title: "Come posso ordinarle?",
    body: `Scegli i prodotti dal catalogo e invia la richiesta d'ordine dal sito, via email o WhatsApp. Entro 24 ore lavorative ricevi la conferma con disponibilità, tempi, totale completo di spedizione e modalità di pagamento.

Le richieste per la promo lancio 10+5 inviate prima del 15 dicembre 2026 valgono come prenotazione a prezzo bloccato.

Puoi pagare con PayPal oppure in contrassegno. Il contrassegno è disponibile solo con consegna a domicilio, con supplemento di 4,90 €, anche quando la spedizione è gratuita.`,
    caption: "Ordini ALLEVANDO: richiesta e conferma.",
  },
  {
    title: "I miei dati sono al sicuro? Posso esportarli?",
    body: `I dati del tuo allevamento restano tuoi e non vengono ceduti a terzi.

Per l'esportazione dei tuoi dati contattaci: ti indicheremo le modalità disponibili al momento della richiesta.

Se perdi o danneggi una scheda, contattaci: ti indicheremo come procedere per la sostituzione e i relativi costi di scheda e spedizione prima di confermare l'ordine.`,
    caption: "I dati del tuo allevamento restano tuoi.",
  },
  {
    title: "Quali pagamenti e spedizioni sono disponibili?",
    body: `Puoi pagare con PayPal oppure in contrassegno. Il contrassegno è disponibile solo con consegna a domicilio, con supplemento di 4,90 €, anche quando la spedizione è gratuita.

La spedizione con ritiro in locker o punto costa 4,90 €, la consegna a domicilio costa 6,90 € e la spedizione è gratuita per ordini da 49,90 € in su.

La promo lancio 10+5 da 30,00 € è sotto la soglia di spedizione gratuita, quindi la spedizione si aggiunge al totale: 34,90 € con ritiro in locker o punto, 36,90 € con consegna a domicilio, 41,80 € con contrassegno a domicilio.`,
    caption: "Pagamenti e spedizioni: tutti i costi sono indicati chiaramente.",
  },
];

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      {
        title: "Domande frequenti | ALLEVANDO Smart Breeding™",
      },
      {
        name: "description",
        content:
          "Domande frequenti su kit ALLEVANDO, Smart Card NFC, Dashboard, gestionale web, ordini, pagamenti e spedizioni.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <section className="border-b border-deep/10 bg-deep text-ivory">
        <div className="wrap py-14 lg:py-20">
          <p className="eyebrow text-ivory/60">
            ALLEVANDO Smart Breeding™
          </p>

          <h1 className="mt-5 max-w-[18ch] font-heading text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.02]">
            Domande frequenti
          </h1>

          <p className="mt-5 max-w-[55ch] text-[15px] leading-relaxed text-ivory/70">
            Tutte le informazioni su Smart Card, kit, Dashboard NFC,
            gestionale web, ordini, pagamenti e spedizioni.
          </p>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="wrap py-14 lg:py-20">
          <FaqAccordion items={FAQ_ITEMS} />

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-xl border border-deep/10 bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow text-forest">
                Hai bisogno di informazioni?
              </p>

              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                Contattaci: ti risponderemo entro 24 ore lavorative.
              </p>
            </div>

            <Link
              to="/contatti"
              className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:bg-deep"
            >
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
