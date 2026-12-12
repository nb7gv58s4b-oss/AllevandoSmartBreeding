
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import { useCart } from "@/components/cart/CartContext";

const NAV = [
  { label: "Kit", to: "/prodotti" },
  { label: "Come funziona", to: "/come-funziona" },
  { label: "Tecnologia", to: "/tecnologia" },
  { label: "Chi siamo", to: "/chi-siamo" },
  { label: "FAQ", to: "/faq" },
  { label: "Contatti", to: "/contatti" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  return (
    <header
      translate="no"
      className="notranslate sticky top-0 z-40 border-b border-deep/10 bg-ivory"
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="ALLEVANDO — pagina iniziale"
          onClick={() => setMenuOpen(false)}
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[11px] font-medium uppercase tracking-[0.13em] text-deep/70 transition hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/carrello"
            aria-label={`Carrello: ${count} articoli`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-deep transition hover:bg-forest/10"
          >
            <ShoppingBag className="h-5 w-5" />

            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          <Link
            to="/prodotti"
            className="hidden rounded-full bg-forest px-5 py-3 text-[10px] font-medium uppercase tracking-[0.13em] text-ivory transition hover:bg-forest/90 sm:inline-flex"
          >
            Vedi i kit
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-deep transition hover:bg-forest/10 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-deep/10 bg-ivory px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="text-[12px] font-medium uppercase tracking-[0.13em] text-deep/80 transition hover:text-forest"
              >
                {item.label}
              </Link>
            ))}

            <Link
              to="/carrello"
              onClick={() => setMenuOpen(false)}
              className="text-[12px] font-medium uppercase tracking-[0.13em] text-forest"
            >
              Il tuo carrello ({count})
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
