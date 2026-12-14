import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  const promoSlug = "PROMO LANCIO 10+5 — 15 Smart Card NFC";

  return (
    <section className="bg-forest text-ivory">
      <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:py-20">
        <div>
          <p className="eyebrow text-ivory/55">Promo lancio 10+5</p>

          <h2 className="mt-4 max-w-[24ch] font-heading text-[clamp(1.9rem,4.2vw,3.1rem)] font-medium leading-[1.05]">
            15 Smart Card NFC a 30,00 €.
          </h2>

          <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-ivory/75">
            Scopri la promozione di lancio ALLEVANDO: 15 Smart Card al prezzo
            speciale di 30,00 €, invece di 49,90 €. Promozione valida dal 15
            al 31 dicembre 2026.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link
            to="/prodotti/$slug"
            params={{ slug: promoSlug }}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-deep transition hover:bg-white"
          >
            Scopri la promozione
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>

          <Link
            to="/prodotti"
            className="inline-flex items-center justify-center rounded-full border border-ivory/40 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:bg-ivory/10"
          >
            Vedi i formati
          </Link>
        </div>
      </div>
    </section>
  );
}
