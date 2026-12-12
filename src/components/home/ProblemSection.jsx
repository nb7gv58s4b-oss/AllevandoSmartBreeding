
import { Image } from "@/components/ui/image";
import { X } from "lucide-react";

const PAINS = [
  "In allevamento annoti deposizioni, covate e schiuse su carta.",
  "Quando torni al computer devi ricopiare tutto nel gestionale.",
  "Lo stesso lavoro viene fatto due volte, con altro tempo da dedicare alla gestione.",
];

export default function ProblemSection() {
  return (
    <section className="border-b border-deep/10 bg-ivory">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16 lg:py-28">
        <div>
          <p className="eyebrow text-terracotta">01 — Il problema</p>

          <h2 className="mt-5 max-w-[18ch] font-heading text-[clamp(2rem,4.6vw,3.5rem)] font-medium leading-[1.02] text-deep">
            Perché fare due volte lo stesso lavoro?
          </h2>

          <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.75] text-muted-foreground">
            Durante la giornata segni in allevamento deposizioni, covate,
            schiuse e osservazioni su carta. Poi, quando hai un momento,
            devi riportare tutte le informazioni nel software. La gestione
            si divide così in due passaggi: prima annoti, poi ricopi.
          </p>

          <ul className="mt-8 space-y-4">
            {PAINS.map((pain) => (
              <li key={pain} className="flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-terracotta/30 text-terracotta">
                  <X className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <span className="text-[15px] leading-relaxed text-deep/80">
                  {pain}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative">
          <div className="overflow-hidden rounded-2xl border border-deep/10 bg-white">
            <Image
              src="https://media.base44.com/images/public/6afbe902735418e3d0251319/c40ee687f_generated_aabd7209.png"
              alt="Schede cartacee e quaderno utilizzati per annotare i dati dell'allevamento"
              className="aspect-[4/3] w-full"
            />
          </div>

          <figcaption className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Metodo tradizionale · annotare e poi ricopiare
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
