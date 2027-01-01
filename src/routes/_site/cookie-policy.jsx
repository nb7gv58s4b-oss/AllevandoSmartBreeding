import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { createFileRoute, Link } from "@tanstack/react-router";

import PageHeader from "@/components/site/PageHeader";

export const Route = createFileRoute("/_site/cookie-policy")({
  head: () => ({
    links: getAlternateLinks("/cookie-policy"),
    meta: [
      { title: "Cookie Policy | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Informazioni sui cookie, Google Analytics e sulle memorizzazioni locali utilizzate dal sito ALLEVANDO Smart Breeding™.",
      },
    ],
  }),
  component: CookiePolicyPage,
});

function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legale"
        title="Cookie Policy"
        intro="Questa pagina descrive i cookie e le tecnologie di memorizzazione utilizzate durante la navigazione sul sito ALLEVANDO Smart Breeding™ e le modalità per gestire le proprie preferenze."
      />

      <section className="bg-ivory">
        <div className="wrap max-w-3xl py-14 lg:py-20">
          <div className="space-y-8 text-[15px] leading-[1.75] text-muted-foreground">
            <div>
              <h2 className="font-heading text-2xl font-medium text-deep">
                Cosa sono i cookie
              </h2>
              <p className="mt-3">
                I cookie sono piccoli file di testo che i siti web possono
                salvare nel browser. Esistono anche tecnologie analoghe,
                come la memoria locale del browser, che permettono di
                conservare informazioni sul dispositivo dell'utente.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-medium text-deep">
                Tecnologie utilizzate dal sito
              </h2>

              <p className="mt-3">
                ALLEVANDO Smart Breeding™ utilizza tecnologie tecniche
                necessarie al funzionamento del sito e, soltanto previo
                consenso, strumenti statistici per analizzare la navigazione.
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-deep/10">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead className="bg-white text-[11px] uppercase tracking-[0.12em] text-deep/60">
                    <tr>
                      <th className="px-4 py-3 font-medium">Tecnologia</th>
                      <th className="px-4 py-3 font-medium">Finalità</th>
                      <th className="px-4 py-3 font-medium">Durata</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-deep/10 bg-white/60">
                    <tr>
                      <td className="px-4 py-3 text-deep">
                        Carrello (memoria locale)
                      </td>
                      <td className="px-4 py-3">
                        Conserva nel browser i prodotti selezionati e le
                        relative quantità per consentire di preparare
                        una richiesta.
                      </td>
                      <td className="px-4 py-3">
                        Fino alla cancellazione dei dati o alla loro
                        rimozione dal carrello.
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 text-deep">
                        Preferenze cookie
                      </td>
                      <td className="px-4 py-3">
                        Memorizza la scelta dell'utente relativa al consenso
                        o al rifiuto dei cookie statistici.
                      </td>
                      <td className="px-4 py-3">
                        Fino alla cancellazione dei dati del browser o
                        all'aggiornamento della scelta.
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 text-deep">
                        Popup promozionale
                      </td>
                      <td className="px-4 py-3">
                        Ricorda la chiusura del messaggio promozionale per
                        evitare che venga mostrato nuovamente.
                      </td>
                      <td className="px-4 py-3">
                        Fino alla cancellazione dei dati del browser.
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 text-deep">
                        Google Analytics 4
                      </td>
                      <td className="px-4 py-3">
                        Raccoglie statistiche sull'utilizzo del sito,
                        sulle pagine visitate e sulla navigazione, per
                        consentire di migliorarne contenuti e funzionalità.
                      </td>
                      <td className="px-4 py-3">
                        Secondo le impostazioni del servizio Google
                        Analytics e del browser.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-medium text-deep">
                Cookie statistici e Google Analytics
              </h2>

              <p className="mt-3">
                Il sito utilizza Google Analytics 4, un servizio di analisi
                statistica fornito da Google, per comprendere come gli
                utenti utilizzano il sito e migliorare l'esperienza di
                navigazione.
              </p>

              <p>
                Il servizio è identificato dal codice di misurazione
                <strong> G-PTMZNQKHCL</strong>.
              </p>

              <p>
                Google Analytics viene caricato esclusivamente dopo che
                l'utente ha espresso il consenso alla categoria dei cookie
                statistici. In caso di rifiuto, il codice di Google
                Analytics non viene caricato.
              </p>

              <p>
                Il consenso può essere modificato in qualsiasi momento
                attraverso il pulsante "Impostazioni cookie" presente
                sul sito.
              </p>

              <p>
                Per maggiori informazioni sulle modalità di trattamento
                dei dati da parte di Google è possibile consultare
                l'informativa sulla privacy di Google.
              </p>

              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest underline underline-offset-2"
              >
                Informativa sulla privacy di Google
              </a>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-medium text-deep">
                Gestione del consenso
              </h2>

              <p className="mt-3">
                Al primo accesso al sito viene mostrato un banner che
                consente di:
              </p>

              <ul className="list-disc space-y-2 pl-6">
                <li>accettare tutte le categorie di cookie;</li>
                <li>rifiutare i cookie statistici;</li>
                <li>personalizzare le preferenze, scegliendo se autorizzare Google Analytics.</li>
              </ul>

              <p>
                I cookie e le tecnologie strettamente necessari al
                funzionamento del sito non richiedono il consenso
                dell'utente.
              </p>

              <p>
                La scelta effettuata viene memorizzata per evitare
                di riproporre il banner a ogni visita. È comunque
                possibile riaprire le preferenze in qualsiasi momento
                utilizzando il pulsante "Impostazioni cookie".
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-medium text-deep">
                Come gestire le memorizzazioni
              </h2>

              <p className="mt-3">
                È possibile cancellare i dati memorizzati dal browser
                attraverso le impostazioni di privacy del dispositivo.
                La cancellazione dei dati del carrello comporta la perdita
                dei prodotti selezionati. La cancellazione delle preferenze
                cookie comporta la nuova visualizzazione del banner al
                successivo accesso.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-medium text-deep">
                Riferimenti
              </h2>

              <p className="mt-3">
                Per informazioni sul trattamento dei dati personali
                consulta la{" "}
                <Link
                  to="/privacy"
                  className="text-forest underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <p>
                Per informazioni o richieste relative alla gestione
                delle preferenze cookie è possibile contattare:
                {" "}
                <a
                  href="mailto:info@allevandosmartbreeding.it"
                  className="text-forest underline underline-offset-2"
                >
                  info@allevandosmartbreeding.it
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
