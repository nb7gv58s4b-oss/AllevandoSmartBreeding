
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6afbe902735418e3d0251319/6ff297592_generated_image.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-deep text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_22%_35%,rgba(24,92,69,0.75)_0%,rgba(13,61,45,0.25)_42%,rgba(13,61,45,0)_72%)]"
      />

      <div className="relative border-b border-ivory/15 bg-forest/70">
        <div className="wrap flex flex-col items-center justify-between gap-3 py-4 text-center sm:flex-row sm:text-left">
          <p className="text-[12px] leading-relaxed text-ivory/90">
            <strong>Promo lancio 10+5:</strong> 15 Smart Card a 30,00 € invece
            di 49,90 €, dal 15 al 31 dicembre 2026. Massimo un pacchetto per
            allevatore.
          </p>
          <Link
            to="/contatti"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-deep transition hover:bg-white"
          >
            Prenota la promo
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      <div className="wrap relative">
        <div className="grid items-center gap-10 py-14 lg:grid-cols-[1fr_45%] lg:gap-14 lg:py-20">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="eyebrow flex flex-wrap items-center gap-3 text-ivory/65">
              <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-3 py-1 tracking-[0.16em]">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                Schede di cova NFC + gestionale web
              </span>
            </p>

            <h1 className="mt-7 max-w-[18ch] font-heading text-[clamp(2.6rem,7.4vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.015em]">
              La scheda di cova che si apre con un tocco.
            </h1>

            <div className="mt-8 max-w-[58ch]">
              <p className="text-[16px] leading-relaxed text-ivory/80">
                Avvicina lo smartphone alla Smart Card appesa alla gabbia: si
                apre la scheda della coppia, con deposizioni, covate, schiuse,
                anelli e note. Scrivi una volta sola, davanti alla gabbia,
                senza ricopiare nulla la sera.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/prodotti"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ivory/55 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:border-ivory hover:bg-ivory/10"
                >
                  Vedi i kit
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>

                <Link
                  to="/come-funziona"
                  className="inline-flex items-center gap-2 rounded-full px-2 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory/80 underline-offset-4 transition hover:text-ivory hover:underline"
                >
                  Guarda come funziona
                </Link>
              </div>

              <p className="mt-6 text-[12px] leading-relaxed tracking-wide text-ivory/65">
                Kit da 16,90 € <span className="mx-2">·</span>
                Nessun abbonamento, mai <span className="mx-2">·</span>
                Schede già disponibili
              </p>
            </div>
          </div>

          <figure className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-ivory/15 bg-forest/40">
              <Image
                src={HERO_IMAGE}
                alt="Immagine illustrativa della Smart Card ALLEVANDO e dello smartphone utilizzato per la scansione NFC"
                className="h-full min-h-[320px] w-full object-contain lg:aspect-[602/628]"
              />
            </div>

            <figcaption className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ivory/45">
              <span>Smart Card NFC + gestionale web ALLEVANDO</span>
              <span>01 / 04</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
