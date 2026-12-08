
import { useEffect, useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronRight,
  Nfc,
  ShieldCheck,
  Recycle,
  Sparkles,
} from "lucide-react";
import ProductPurchase from "@/components/shop/ProductPurchase";
import { Image } from "@/components/ui/image";
import { supabase } from "@/lib/supabase";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const USE_STEPS = [
  "Associa la Smart Card alla coppia di riproduttori attraverso il gestionale ALLEVANDO Smart Breeding.",
  "Appendi la scheda alla gabbia o al box, dove serve durante la stagione riproduttiva.",
  "Avvicina lo smartphone alla scheda per accedere direttamente ai dati della coppia.",
  "Registra e consulta deposizioni, schiuse, informazioni riproduttive e note direttamente nel gestionale.",
];

const FAQ = [
  {
    q: "Serve un'app da installare?",
    a: "No. Basta uno smartphone compatibile con la tecnologia NFC: avvicinandolo alla Smart Card si apre direttamente la pagina della coppia nel gestionale.",
  },
  {
    q: "La scheda è riutilizzabile?",
    a: "Sì. La Smart Card può essere riutilizzata nelle stagioni successive o associata a una nuova coppia.",
  },
  {
    q: "Su quali specie si può usare?",
    a: "Su tutti i tipi di allevamento ornitologico: canarini, fringillidi, esotici, psittacidi e altre specie.",
  },
  {
    q: "I dati sono personalizzati con il mio marchio?",
    a: "Il modello digitale è personalizzato con il marchio ALLEVANDO e prevede l'integrazione del marchio dell'allevatore.",
  },
  {
    q: "Posso ordinare adesso?",
    a: "Le Smart Card sono disponibili su richiesta. Puoi inviare la richiesta d'ordine dal sito: ti confermeremo disponibilità, prezzo e modalità di pagamento.",
  },
];

const FEATURE_ICONS = [Nfc, ShieldCheck, Recycle, Sparkles];

export const Route = createFileRoute("/_site/prodotti_/$slug")({
  head: () => ({
    meta: [
      { title: "Prodotti | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Scopri i prodotti ALLEVANDO Smart Breeding™ per l'allevamento ornitologico.",
      },
    ],
  }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const router = useRouter();
  const { slug } = Route.useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      setLoading(true);
      setError(false);

      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("slug", slug)
          .eq("active", true)
          .maybeSingle();

        if (error) throw error;

        if (!cancelled) {
          setProduct(data);
        }
      } catch (err) {
        console.error("Errore caricamento prodotto:", err);

        if (!cancelled) {
          setError(true);
          setProduct(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="bg-ivory">
        <div className="wrap py-20 text-center">
          <p className="text-muted-foreground">
            Caricamento prodotto…
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-ivory">
        <div className="wrap py-20 text-center">
          <h1 className="font-heading text-3xl text-deep">
            Errore nel caricamento
          </h1>
          <p className="mt-4 text-muted-foreground">
            Non è stato possibile caricare il prodotto. Riprova più tardi.
          </p>
          <Link
            to="/prodotti"
            className="mt-7 inline-flex rounded-full bg-forest px-6 py-3 text-xs uppercase tracking-wider text-ivory"
          >
            Torna al catalogo
          </Link>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="bg-ivory">
        <div className="wrap py-20 text-center">
          <h1 className="font-heading text-3xl text-deep">
            Prodotto non trovato
          </h1>
          <p className="mt-4 text-muted-foreground">
            Il prodotto richiesto non è disponibile.
          </p>
          <Link
            to="/prodotti"
            className="mt-7 inline-flex rounded-full bg-forest px-6 py-3 text-xs uppercase tracking-wider text-ivory"
          >
            Torna al catalogo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-deep/10 bg-ivory">
        <div className="wrap flex items-center gap-2 py-5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <Link to="/prodotti" className="hover:text-forest">
            Catalogo
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-deep/70">{product.name}</span>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-deep/10 bg-ivory">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Nfc
                  className="h-24 w-24 text-forest/40"
                  strokeWidth={1}
                />
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {FEATURE_ICONS.slice(0, 3).map((Icon, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center rounded-xl border border-deep/10 bg-ivory py-4"
                >
                  <Icon
                    className="h-5 w-5 text-forest"
                    strokeWidth={1.5}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-terracotta">
              Smart Breeding™ · {product.unit}
            </p>

            <h1 className="mt-4 font-heading text-[clamp(2.1rem,4.6vw,3.5rem)] font-medium leading-[1.02] text-deep">
              {product.name}
            </h1>

            <p className="mt-5 text-[16px] leading-[1.75] text-muted-foreground">
              {product.description}
            </p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {(product.features ?? []).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[14px] text-deep/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ProductPurchase product={product} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-deep/10 bg-ivory">
        <div className="wrap py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1fr] lg:gap-16">
            <div>
              <p className="eyebrow text-forest">Modalità di utilizzo</p>
              <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.6vw,2.7rem)] font-medium leading-[1.05] text-deep">
                Come si usa, in pratica.
              </h2>
              <p className="mt-4 max-w-[40ch] text-[14px] leading-relaxed text-muted-foreground">
                La Smart Card collega la coppia al gestionale digitale,
                permettendoti di consultare e aggiornare le informazioni
                direttamente dal tuo smartphone.
              </p>
            </div>

            <ol className="divide-y divide-deep/10 border-y border-deep/10">
              {USE_STEPS.map((step, index) => (
                <li key={step} className="flex gap-5 py-5">
                  <span className="font-heading text-xl text-forest/50">
                    0{index + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-deep/80">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[0.6fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow text-forest">Domande frequenti</p>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.6vw,2.7rem)] font-medium leading-[1.05] text-deep">
              Le risposte essenziali.
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {FAQ.map((item) => (
              <AccordionItem
                key={item.q}
                value={item.q}
                className="border-deep/10"
              >
                <AccordionTrigger className="text-left font-body text-[15px] font-medium text-deep hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[14px] leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-forest text-ivory">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-ivory/55">
              Smart Card disponibili su richiesta
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.6rem,3.4vw,2.4rem)] font-medium leading-tight">
              Invia la tua richiesta d'ordine.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contatti"
              className="rounded-full bg-ivory px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-deep transition hover:bg-white"
            >
              Richiedi informazioni
            </Link>

            <button
              type="button"
              onClick={() => router.history.back()}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ivory transition hover:bg-ivory/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Indietro
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
