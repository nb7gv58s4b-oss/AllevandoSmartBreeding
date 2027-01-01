import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import { useCart } from "@/components/cart/CartContext";
import { getLocaleFromPath, getSiteMessages, localizePath, SITE_LOCALES } from "@/lib/i18n/siteTranslations";

const NAV_PATHS = [
  ["products", "/prodotti"],
  ["howItWorks", "/come-funziona"],
  ["technology", "/tecnologia"],
  ["about", "/chi-siamo"],
  ["faq", "/faq"],
  ["contact", "/contatti"],
];

const LANGUAGE_NAMES = {
  it: "IT", en: "EN", es: "ES", fr: "FR", de: "DE", pt: "PT",
};

export default function LocaleSiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const t = getSiteMessages(locale);
  const labels = {
    it: { language: "Lingua", open: "Apri menu", close: "Chiudi menu" },
    en: { language: "Language", open: "Open menu", close: "Close menu" },
    es: { language: "Idioma", open: "Abrir menú", close: "Cerrar menú" },
    fr: { language: "Langue", open: "Ouvrir le menu", close: "Fermer le menu" },
    de: { language: "Sprache", open: "Menü öffnen", close: "Menü schließen" },
    pt: { language: "Idioma", open: "Abrir menu", close: "Fechar menu" },
  }[locale] || { language: "Language", open: "Open menu", close: "Close menu" };
  const { count } = useCart();

  function changeLanguage(nextLocale) {
    window.location.assign(localizePath(location.pathname, nextLocale));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-deep/10 bg-ivory">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a href={localizePath("/", locale)} aria-label="ALLEVANDO Smart Breeding — Home">
          <Logo />
        </a>
        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_PATHS.map(([key, path]) => (
            <a key={path} href={localizePath(path, locale)} className="text-[11px] font-medium uppercase tracking-[0.1em] text-deep/70 transition hover:text-forest">
              {t[key]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <select aria-label={labels.language} value={locale} onChange={(event) => changeLanguage(event.target.value)} className="rounded-full border border-deep/15 bg-transparent px-2 py-2 text-xs font-semibold text-deep">
            {SITE_LOCALES.map((code) => <option key={code} value={code}>{LANGUAGE_NAMES[code]}</option>)}
          </select>
          <a href={localizePath("/carrello", locale)} aria-label={`${t.cart}: ${count}`} className="relative flex h-10 w-10 items-center justify-center rounded-full text-deep hover:bg-forest/10">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-semibold text-white">{count}</span>}
          </a>
          <a href={localizePath("/prodotti", locale)} className="hidden rounded-full bg-forest px-4 py-3 text-[10px] font-medium uppercase tracking-[0.1em] text-ivory sm:inline-flex">{t.viewKits}</a>
          <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? labels.close : labels.open} aria-expanded={menuOpen} className="flex h-10 w-10 items-center justify-center rounded-full text-deep hover:bg-forest/10 lg:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen && <div className="border-t border-deep/10 bg-ivory px-6 py-5 lg:hidden"><nav className="flex flex-col gap-4">
        {NAV_PATHS.map(([key, path]) => <a key={path} href={localizePath(path, locale)} onClick={() => setMenuOpen(false)} className="text-xs font-medium uppercase tracking-[0.12em] text-deep/80">{t[key]}</a>)}
        <a href={localizePath("/carrello", locale)} onClick={() => setMenuOpen(false)} className="text-xs font-medium uppercase tracking-[0.12em] text-forest">{t.cart} ({count})</a>
      </nav></div>}
    </header>
  );
}
