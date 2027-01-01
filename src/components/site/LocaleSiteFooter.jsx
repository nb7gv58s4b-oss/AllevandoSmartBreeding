import { Mail, Instagram, Facebook } from "lucide-react";
import Logo from "@/components/site/Logo";
import { useLocation } from "@tanstack/react-router";
import { getLocaleFromPath, getSiteMessages, localizePath } from "@/lib/i18n/siteTranslations";

const EMAIL = "info@allevandosmartbreeding.it";

export default function LocaleSiteFooter() {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);
  const t = getSiteMessages(locale);
  const columns = [
    { title: locale === "it" ? "Prodotto" : locale === "es" ? "Producto" : locale === "fr" ? "Produit" : locale === "de" ? "Produkt" : locale === "pt" ? "Produto" : "Product", links: [[t.products, "/prodotti"], [t.howItWorks, "/come-funziona"], [t.technology, "/tecnologia"]] },
    { title: "ALLEVANDO", links: [[t.about, "/chi-siamo"], [t.faq, "/faq"], [t.contact, "/contatti"], [t.orderRequest, "/carrello"]] },
    { title: locale === "it" ? "Legale" : locale === "es" ? "Legal" : locale === "fr" ? "Mentions légales" : locale === "de" ? "Rechtliches" : locale === "pt" ? "Legal" : "Legal", links: [[t.privacy, "/privacy"], [t.cookies, "/cookie-policy"]] },
  ];
  return (
    <footer className="bg-deep text-ivory">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs font-heading text-2xl leading-snug text-ivory/90">{t.brandStatement}</p>
          <div className="mt-6 flex items-center gap-3">
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10"><Mail className="h-4 w-4" /></a>
            <a href="https://www.instagram.com/allevandosmartbreeding/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10"><Instagram className="h-4 w-4" /></a>
            <a href="https://www.facebook.com/profile.php?id=61596574475169" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
        {columns.map((column) => <div key={column.title}><p className="eyebrow text-ivory/50">{column.title}</p><ul className="mt-4 space-y-2.5">{column.links.map(([label, path]) => <li key={path}><a href={localizePath(path, locale)} className="text-sm text-ivory/80 hover:text-ivory">{label}</a></li>)}</ul></div>)}
      </div>
      <div className="border-t border-ivory/15"><div className="wrap flex flex-col gap-2 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} ALLEVANDO Smart Breeding™ — {locale === "it" ? "Tutti i diritti riservati." : locale === "es" ? "Todos los derechos reservados." : locale === "fr" ? "Tous droits réservés." : locale === "de" ? "Alle Rechte vorbehalten." : locale === "pt" ? "Todos os direitos reservados." : "All rights reserved."}</p><p>{t.ornithology}</p></div></div>
    </footer>
  );
}
