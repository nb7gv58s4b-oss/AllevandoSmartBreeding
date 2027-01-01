import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  Mail,
  Instagram,
  Facebook,
  Phone,
  MessageCircle,
} from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { supabase } from "@/lib/supabase";

const CONTACT_EMAIL = "info@allevandosmartbreeding.it";

// Inserisci il numero completo con prefisso internazionale, ad esempio +39...
const CONTACT_PHONE = "3520080492";

// Inserisci lo stesso numero senza +, spazi o trattini, ad esempio 393331234567.
const WHATSAPP_NUMBER = "+39 3520080492";

const EMPTY_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  privacy_consent: false,
};

export const Route = createFileRoute("/_site/contatti")({
  head: () => ({
    links: getAlternateLinks("/contatti"),
    meta: [
      { title: "Contatti | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Contatta ALLEVANDO Smart Breeding™ per informazioni sulle Smart Card NFC, sui kit e sul gestionale. Risposta entro 24 ore.",
      },
      { property: "og:title", content: "Contatti — ALLEVANDO Smart Breeding™" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [emailWarning, setEmailWarning] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSent(false);
    setEmailWarning(false);

    if (submitting) return;

    if (!form.privacy_consent) {
      setError("Per inviare il messaggio devi accettare l'informativa privacy.");
      return;
    }

    setSubmitting(true);

    try {
      const name = form.name.trim();
      const email = form.email.trim();
      const subject = form.subject.trim();
      const message = form.message.trim();

      const { error: insertError } = await supabase
        .from("contact_messages")
        .insert({
          name,
          email,
          subject: subject || null,
          message,
          privacy_consent: true,
          status: "nuovo",
        });

      if (insertError) {
        console.error("Errore salvataggio messaggio:", insertError);
        throw new Error(
          "Non è stato possibile salvare il messaggio. Riprova tra qualche istante."
        );
      }

      let notificationFailed = false;

      try {
        const { data, error: notificationError } =
          await supabase.functions.invoke("send-contact-notification-", {
            body: {
              name,
              email,
              subject,
              message,
            },
          });

        if (notificationError || !data?.success) {
          console.error(
            "Errore notifica email:",
            notificationError || data
          );
          notificationFailed = true;
        }
      } catch (notificationError) {
        console.error("Errore chiamata notifica:", notificationError);
        notificationFailed = true;
      }

      setForm(EMPTY_FORM);
      setSent(true);
      setEmailWarning(notificationFailed);
    } catch (err) {
      console.error("Errore modulo contatti:", err);
      setError(
        err.message || "Si è verificato un errore durante l'invio."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contatti"
        title="Parliamo del tuo allevamento."
        intro="Hai una domanda sui kit ALLEVANDO, sulla promozione o sulla compatibilità del tuo smartphone con le Smart Card NFC? Scrivici: ti risponderemo entro 24 ore."
      />

      <section className="bg-ivory">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:py-20">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-deep/10 bg-white p-6 lg:p-8"
          >
            <h2 className="font-heading text-2xl font-medium text-deep">
              Scrivici
            </h2>

            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Nome *"
                  value={form.name}
                  onChange={update("name")}
                  required
                />

                <Field
                  label="Email *"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  required
                />
              </div>

              <Field
                label="Oggetto"
                value={form.subject}
                onChange={update("subject")}
              />

              <div>
                <label
                  className="eyebrow text-muted-foreground"
                  htmlFor="contact-message"
                >
                  Messaggio *
                </label>

                <textarea
                  id="contact-message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={update("message")}
                  className="mt-2 w-full rounded-xl border border-deep/15 bg-ivory/50 px-3.5 py-3 text-[14px] text-deep outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
                  placeholder="Raccontaci il tuo allevamento e cosa ti interessa sapere…"
                />
              </div>

              <label className="flex items-start gap-3 text-[12px] leading-relaxed text-muted-foreground">
                <input
                  type="checkbox"
                  checked={form.privacy_consent}
                  onChange={update("privacy_consent")}
                  className="mt-0.5 h-4 w-4 rounded border-deep/30 accent-forest"
                  required
                />

                <span>
                  Ho letto l'
                  <Link
                    to="/privacy"
                    className="text-forest underline underline-offset-2"
                  >
                    informativa privacy
                  </Link>{" "}
                  e acconsento al trattamento dei dati. *
                </span>
              </label>
            </div>

            {sent && (
              <div className="mt-4 rounded-xl border border-forest/25 bg-forest/5 px-4 py-3 text-[13px] text-forest">
                <p className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  Messaggio inviato correttamente! Grazie per averci
                  contattato. Ti risponderemo all'indirizzo email indicato
                  entro 24 ore.
                </p>

                {emailWarning && (
                  <p className="mt-2 text-amber-800">
                    Il messaggio è stato registrato, ma la notifica email
                    interna non è partita. La richiesta è comunque presente
                    nell'area amministrativa.
                  </p>
                )}
              </div>
            )}

            {error && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-forest px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:bg-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Invio in corso..." : "Invia messaggio"}
            </button>
          </form>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-deep/10 bg-white p-6">
              <p className="eyebrow text-forest">Contatti diretti</p>

              <ul className="mt-4 space-y-4 text-[14px]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-deep hover:text-forest"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  {CONTACT_PHONE ? (
                    <a
                      href={`tel:${CONTACT_PHONE.replace(/[^\d+]/g, "")}`}
                      className="text-deep hover:text-forest"
                    >
                      {CONTACT_PHONE}
                    </a>
                  ) : (
                    <span className="text-deep/70">
                      Telefono: numero in aggiornamento
                    </span>
                  )}
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  {WHATSAPP_NUMBER ? (
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-deep hover:text-forest"
                    >
                      Contattaci su WhatsApp
                    </a>
                  ) : (
                    <span className="text-deep/70">
                      WhatsApp: numero in aggiornamento
                    </span>
                  )}
                </li>
              </ul>

              <p className="mt-5 rounded-xl bg-forest/5 px-4 py-3 text-[13px] font-medium text-forest">
                Rispondiamo alle richieste entro 24 ore.
              </p>

              <div className="mt-5 flex gap-2">
                <a
                  href="https://www.instagram.com/allevandosmartbreeding/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-deep/15 text-deep transition hover:bg-deep/5"
                >
                  <Instagram className="h-4 w-4" />
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61596574475169"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-deep/15 text-deep transition hover:bg-deep/5"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-deep/10 bg-deep p-6 text-ivory">
              <p className="eyebrow text-ivory/55">Stato del progetto</p>
              <p className="mt-3 text-[14px] leading-relaxed text-ivory/80">
                Le Smart Card ALLEVANDO sono disponibili su richiesta.
                Scrivici per informazioni su formati, disponibilità e
                preventivi.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="eyebrow text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-2 w-full rounded-xl border border-deep/15 bg-ivory/50 px-3.5 py-2.5 text-[14px] text-deep outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
      />
    </div>
  );
}
