
import { useEffect, useState } from "react";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { CartProvider } from "@/components/cart/CartContext";
import { SiteContentProvider } from "@/components/site/SiteContentContext";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import promoImage from "@/assets/products/22DBC8A7-278B-4106-B1E7-D0A412747D86.png";

const staticContent = {};

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
    const alreadyClosed = localStorage.getItem("allevando-promo-natale-closed");

    if (!alreadyClosed) {
      const timer = setTimeout(() => {
        setShowPromo(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  function closePromo() {
    localStorage.setItem("allevando-promo-natale-closed", "true");
    setShowPromo(false);
  }

  useEffect(() => {
    if (!showPromo) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        closePromo();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showPromo]);

  return (
    <SiteContentProvider value={staticContent}>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-background">
          <SiteHeader />

          <main className="flex-1">
            <Outlet />
          </main>

          <SiteFooter />
        </div>

        {showPromo && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 sm:p-6"
            onClick={closePromo}
            role="presentation"
          >
            <div
              className="relative max-h-[92vh] w-full max-w-[900px]"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Promozione lancio ALLEVANDO"
            >
              <button
                type="button"
                onClick={closePromo}
                aria-label="Chiudi promozione"
                className="absolute -right-2 -top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl font-bold text-black shadow-lg transition hover:scale-105"
              >
                ×
              </button>

              <img
                src={promoImage}
                alt="Promozione lancio ALLEVANDO Smart Breeding"
                className="mx-auto max-h-[92vh] w-full rounded-xl object-contain shadow-2xl"
              />
            </div>
          </div>
        )}
      </CartProvider>
    </SiteContentProvider>
  );
}
