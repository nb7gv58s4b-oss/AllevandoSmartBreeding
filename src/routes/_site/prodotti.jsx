import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import ProductCard from "@/components/shop/ProductCard";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/_site/prodotti")({
  head: () => ({
    links: getAlternateLinks("/prodotti"),
    meta: [
      { title: "Catalogo prodotti | ALLEVANDO Smart Breeding™" },
      {
        name: "description",
        content:
          "Scopri le schede di cova intelligenti NFC e i kit ALLEVANDO Smart Breeding per l'allevamento ornitologico.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("active", true)
          .order("sort_order", { ascending: true });

        if (error) throw error;

        if (!cancelled) {
          setProducts(data ?? []);
          setError(false);
        }
      } catch (err) {
        console.error("Errore caricamento catalogo prodotti:", err);
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Catalogo"
        title="Schede di cova intelligenti."
        intro="La tecnologia NFC incontra l'esperienza dell'allevatore. Scegli il formato più adatto al tuo allevamento e scopri come semplificare la gestione delle covate."
      />

      <section className="bg-ivory">
        <div className="wrap py-16 lg:py-24">
          <div className="mb-10 flex flex-col gap-3 border-b border-deep/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="eyebrow text-forest">I nostri formati</p>
            <p className="max-w-[52ch] text-[13px] leading-relaxed text-muted-foreground">
              Le Smart Card sono pronte e disponibili su richiesta. Scegli un formato e aggiungilo alla selezione:
              ti invieremo il preventivo via email.
            </p>
          </div>

          {loading ? (
            <p className="py-10 text-center text-[13px] text-muted-foreground">
              Caricamento prodotti…
            </p>
          ) : error ? (
            <p className="py-10 text-center text-[13px] text-muted-foreground">
              Non è stato possibile caricare il catalogo. Riprova più tardi.
            </p>
          ) : products.length === 0 ? (
            <p className="py-10 text-center text-[13px] text-muted-foreground">
              Al momento non ci sono prodotti disponibili.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
