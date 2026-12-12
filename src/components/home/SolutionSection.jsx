
import { Image } from "@/components/ui/image";
import { Check } from "lucide-react";

const POINTS = [
  "Niente doppio lavoro: scrivi una volta sola, davanti alla gabbia.",
  "Nessuna app da installare: il gestionale si apre dal browser del telefono.",
  "Genealogia e consanguineità sotto controllo prima dell'accoppiamento.",
  "I dati sono tuoi e puoi esportarli in PDF.",
];

export default function SolutionSection() {
  return (
    <section className="border-b border-deep/10 bg-white">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[0.9fr_1fr] lg:items-center lg:gap-16 lg:py-28">
        <figure className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-2xl border border-deep/10 bg-ivory">
            <Image
              src="https://media.base44.com/images/public/6afbe902735418e3d0251319/17ad19f8d_generated_image.png"
              alt="Illustrazione della Smart Card NFC ALLEVANDO per la gestione digitale di una coppia di riproduttori"
              className="aspect-square w-full"
            />
          </div>
          <figcaption className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Una scheda sulla gabbia · il gestionale web
          </figcaption>
        </figure>

        <div className="order-1 lg:order-2">
          <p className="eyebrow text-forest">02 — La soluzione</p>

          <h2 className="mt-5 max-w-[20ch] font-heading text-[clamp(2rem,4.6vw,3.5rem)] font-medium leading-[1.02] text-deep">
            Una scheda sulla gabbia, il tuo allevamento nel gestionale.
          </h2>

          <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.75] text-muted-foreground">
            ALLEVANDO unisce la scheda fisica sulla gabbia e il gestionale
            web. La Smart Card resta appesa alla gabbia, i dati restano nel
            tuo spazio nel gestionale: coppie, covate, genealogia e grado di
            consanguineità visibile già in fase di formazione della coppia.
          </p>

          <ul className="mt-8 space-y-4">
            {POINTS.map((point) => (
              <li key={point} className="flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
                <span className="text-[15px] leading-relaxed text-deep/80">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-8 border-l-2 border-terracotta pl-4 text-[13px] leading-relaxed text-muted-foreground">
            Pensato per l'allevamento ornitologico: canarini, fringillidi,
            esotici e psittacidi.
          </p>
        </div>
      </div>
    </section>
  );
}
