import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { createFileRoute, Link } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";

const EMAIL = "info@allevandosmartbreeding.it";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    links: getAlternateLinks("/privacy"),
    meta: [
      { title: "Privacy Policy | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Informativa sul trattamento dei dati personali del sito ALLEVANDO Smart Breeding™ ai sensi del Regolamento UE 2016/679.",
      },
    ],
  }),
  component: PrivacyPage,
});

function Section({ title, children }) {
  return (
    <section className="border-t border-deep/10 py-8 first:border-t-0 first:pt-0">
      <h2 className="font-heading text-2xl font-medium text-deep">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legale"
        title="Informativa privacy"
        intro="Questa informativa descrive le modalità di trattamento dei dati personali in relazione alla navigazione e all'utilizzo del sito ALLEVANDO Smart Breeding™, ai sensi del Regolamento (UE) 2016/679 (GDPR)."
      />

      <section className="bg-ivory">
        <div className="wrap max-w-3xl py-14 lg:py-20">
          <Section title="1. Titolare del trattamento">
            <p>
              Il titolare del trattamento è il soggetto responsabile del
              progetto ALLEVANDO Smart Breeding™. I relativi dati
              identificativi e l'indirizzo della sede dovranno essere
              indicati in questa sezione prima della pubblicazione
              definitiva dell'informativa.
            </p>
            <p>
              Per le richieste relative alla privacy è possibile scrivere a{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="text-forest underline underline-offset-2"
              >
                {EMAIL}
              </a>
              .
            </p>
          </Section>

          <Section title="2. Quali dati raccogliamo">
            <p>
              Attraverso il modulo di contatto possiamo raccogliere nome,
              indirizzo email, oggetto e contenuto del messaggio e gli
              eventuali altri dati inseriti volontariamente dall'utente.
            </p>
            <p>
              Attraverso il carrello e il modulo di richiesta prodotti
              possiamo raccogliere nome, indirizzo email, numero di telefono,
              nome dell'allevamento, paese, prodotti selezionati, quantità
              richieste ed eventuali messaggi o note.
            </p>
            <p>
              Il carrello memorizza temporaneamente nel browser i prodotti
              selezionati e le relative quantità, utilizzando la memoria
              locale del dispositivo.
            </p>
            <p>
              Durante la navigazione possono inoltre essere trattati dati
              tecnici necessari al funzionamento e alla sicurezza del sito.
              Previo consenso, Google Analytics può raccogliere informazioni
              statistiche sulla navigazione, secondo quanto descritto nella
              Cookie Policy.
            </p>
          </Section>

          <Section title="3. Finalità e base giuridica">
            <p>
              I dati personali sono trattati per:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>rispondere alle richieste di informazioni e contatto;</li>
              <li>gestire le richieste relative ai prodotti e agli ordini;</li>
              <li>gestire le attività precontrattuali e commerciali richieste;</li>
              <li>fornire assistenza successiva all'acquisto;</li>
              <li>gestire eventuali problemi, segnalazioni e reclami;</li>
              <li>adempiere agli obblighi previsti dalla legge.</li>
            </ul>
            <p>
              La base giuridica è, a seconda dei casi, l'esecuzione di
              misure precontrattuali adottate su richiesta dell'interessato
              o l'esecuzione di un contratto (art. 6, par. 1, lett. b GDPR),
              l'adempimento di obblighi legali (art. 6, par. 1, lett. c GDPR)
              oppure il consenso, quando richiesto (art. 6, par. 1, lett. a
              GDPR).
            </p>
            <p>
              Per le statistiche di navigazione tramite Google Analytics,
              il trattamento avviene esclusivamente dopo aver espresso il
              consenso ai cookie statistici.
            </p>
          </Section>

          <Section title="4. Modalità e tempi di conservazione">
            <p>
              I dati trasmessi attraverso i moduli del sito vengono registrati
              in archivi digitali gestiti tramite Supabase. Le richieste
              ricevute sono consultabili esclusivamente nell'area
              amministrativa riservata.
            </p>
            <p>
              Per le notifiche relative alle richieste di contatto e agli
              ordini viene utilizzato il servizio email Resend, che consente
              l'invio di comunicazioni all'indirizzo
              { " " }
              {EMAIL}.
            </p>
            <p>
              I dati delle richieste non concluse vengono conservati per un
              periodo massimo di un mese, salvo necessità di ulteriore
              conservazione per gestire contestazioni o adempiere a obblighi
              di legge.
            </p>
            <p>
              I dati operativi relativi agli ordini conclusi vengono
              conservati per un periodo di 12 mesi, salvo necessità di
              ulteriore conservazione.
            </p>
            <p>
              I documenti fiscali e contabili sono conservati per i periodi
              previsti dalla normativa applicabile, anche quando superiori
              ai termini sopra indicati.
            </p>
            <p>
              I dati vengono trattati con strumenti informatici e misure
              tecniche e organizzative finalizzate a proteggerli da accessi
              non autorizzati, perdita o utilizzo improprio.
            </p>
          </Section>

          <Section title="5. Fornitori e comunicazione a terzi">
            <p>
              Per la gestione del sito e delle richieste vengono utilizzati
              i seguenti fornitori:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Supabase:</strong> gestione e archiviazione dei dati
                delle richieste di contatto e degli ordini;
              </li>
              <li>
                <strong>Resend:</strong> servizio per l'invio delle notifiche
                email relative alle richieste ricevute.
              </li>
            </ul>
            <p>
              I dati possono essere trattati da tali fornitori nei limiti
              necessari all'erogazione dei rispettivi servizi e secondo i
              ruoli e le condizioni applicabili in materia di protezione
              dei dati personali.
            </p>
            <p>
              I dati personali non vengono venduti a terzi. Eventuali
              comunicazioni ad altri soggetti avvengono soltanto quando
              necessarie per obblighi di legge o per la gestione delle
              richieste dell'interessato.
            </p>
          </Section>

          <Section title="6. I tuoi diritti">
            <p>
              Nei casi previsti dal GDPR, l'interessato può esercitare i
              diritti di accesso, rettifica, cancellazione, limitazione
              del trattamento, opposizione e portabilità dei dati.
              Quando il trattamento si basa sul consenso, questo può
              essere revocato in qualsiasi momento, senza pregiudicare
              la liceità del trattamento precedente alla revoca.
            </p>
            <p>
              Per esercitare i propri diritti è possibile scrivere a{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="text-forest underline underline-offset-2"
              >
                {EMAIL}
              </a>
              . È inoltre possibile proporre reclamo al Garante per la
              protezione dei dati personali.
            </p>
          </Section>

          <Section title="7. Cookie e memorizzazioni locali">
            <p>
              Il sito utilizza memorizzazioni tecniche locali necessarie
              per alcune funzionalità, tra cui la conservazione del carrello
              e delle preferenze relative alla chiusura del messaggio
              promozionale.
            </p>
            <p>
              Google Analytics 4 viene caricato esclusivamente dopo il
              consenso dell'utente ai cookie statistici. In assenza di
              consenso, il servizio non viene caricato.
            </p>
            <p>
              È possibile accettare o rifiutare i cookie statistici e
              modificare successivamente la propria scelta tramite il
              pulsante "Impostazioni cookie" presente sul sito.
            </p>
            <p>
              Per informazioni dettagliate sulle tecnologie utilizzate,
              consulta la{" "}
              <Link
                to="/cookie-policy"
                className="text-forest underline underline-offset-2"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </Section>
        </div>
      </section>
    </>
  );
}
