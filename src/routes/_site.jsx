
import { useEffect, useState } from "react";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { CartProvider } from "@/components/cart/CartContext";
import { SiteContentProvider } from "@/components/site/SiteContentContext";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import LocaleSiteHeader from "@/components/site/LocaleSiteHeader";
import LocaleSiteFooter from "@/components/site/LocaleSiteFooter";
import { getLocaleFromPath, localizePath } from "@/lib/i18n/siteTranslations";
import { COOKIE_TEXT } from "@/lib/i18n/cookieMessages";
import promoImage from "@/assets/products/promo-allevando-2027.png";

const staticContent = {};
const GA_ID = "G-PTMZNQKHCL";
const CONSENT_KEY = "allevando-cookie-consent";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function readConsent() {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function SiteLayout() {
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const isLocalized = locale !== "it";
  const cookieText = COOKIE_TEXT[locale] || null;
  const [showPromo, setShowPromo] = useState(false);
  const [consent, setConsent] = useState(readConsent);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(
    consent?.analytics === true
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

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

  // Carica Google Analytics soltanto dopo il consenso statistico.
  useEffect(() => {
    if (!consent?.analytics || window.__allevandoAnalyticsLoaded) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      send_page_view: false,
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    window.__allevandoAnalyticsLoaded = true;
  }, [consent]);

  // Registra anche le navigazioni interne del sito.
  useEffect(() => {
    if (
      !consent?.analytics ||
      !window.__allevandoAnalyticsLoaded ||
      !window.gtag
    ) {
      return;
    }

    window.gtag("event", "page_view", {
      page_path: location.pathname,
      page_location: window.location.href,
    });
  }, [consent, location.pathname]);

  function saveConsent(analytics) {
    const newConsent = {
      necessary: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(CONSENT_KEY, JSON.stringify(newConsent));
    setConsent(newConsent);
    setAnalyticsChoice(analytics);
    setShowPreferences(false);
  }

  function openPreferences() {
    setAnalyticsChoice(consent?.analytics === true);
    setShowPreferences(true);
  }

  return (
    <SiteContentProvider value={staticContent}>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-background">
          {isLocalized ? <LocaleSiteHeader /> : <SiteHeader />}

          <main className="flex-1">
            <Outlet />
          </main>

          {isLocalized ? <LocaleSiteFooter /> : <SiteFooter />}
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

        {!consent && !showPreferences && (
          <div
            className="fixed inset-x-0 bottom-0 z-[10000] border-t border-gray-200 bg-white p-5 shadow-2xl sm:p-6"
            role="dialog"
            aria-label={cookieText?.preferencesTitle || "Preferenze cookie"}
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="mb-2 text-lg font-semibold text-gray-900">
                  {cookieText?.bannerTitle || "La tua privacy è importante"}
                </h2>
                <p className="text-sm leading-relaxed text-gray-600">
                  {cookieText?.bannerBody || "Utilizziamo cookie tecnici necessari al funzionamento del sito. Con il tuo consenso possiamo utilizzare anche Google Analytics per raccogliere statistiche sull'utilizzo del sito e migliorare il servizio. Puoi accettare, rifiutare o personalizzare le tue preferenze."}
                </p>
                <a
                  href={localizePath("/privacy", locale)}
                  className="mt-2 inline-block text-sm text-[#0d3d2d] underline"
                >
                  {cookieText?.privacy || "Informativa sulla privacy"}
                </a>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => saveConsent(false)}
                  className="rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  {cookieText?.reject || "Rifiuta tutti"}
                </button>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  {cookieText?.customize || "Personalizza"}
                </button>
                <button
                  type="button"
                  onClick={() => saveConsent(true)}
                  className="rounded-lg bg-[#0d3d2d] px-4 py-3 text-sm font-semibold text-white hover:bg-[#15543e]"
                >
                  {cookieText?.accept || "Accetta tutti"}
                </button>
              </div>
            </div>
          </div>
        )}

        {showPreferences && (
          <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/60 p-4">
            <div
              className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-preferences-title"
            >
              <h2
                id="cookie-preferences-title"
                className="mb-3 text-xl font-semibold text-gray-900"
              >
                {cookieText?.preferencesTitle || "Preferenze cookie"}
              </h2>

              <p className="mb-5 text-sm leading-relaxed text-gray-600">
                {cookieText?.preferencesBody || "Puoi scegliere quali categorie di cookie autorizzare. Le preferenze possono essere modificate in qualsiasi momento."}
              </p>

              <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4">
                <div>
                  <p className="font-medium text-gray-900">
                    {cookieText?.necessary || "Cookie necessari"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {cookieText?.necessaryBody || "Indispensabili per il funzionamento del sito."}
                  </p>
                </div>
                <span className="text-sm font-semibold text-green-700">
                  {cookieText?.always || "Sempre attivi"}
                </span>
              </div>

              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-900">
                    {cookieText?.statistics || "Cookie statistici"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {cookieText?.statisticsBody || "Google Analytics per le statistiche di navigazione."}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsChoice}
                  onChange={(event) =>
                    setAnalyticsChoice(event.target.checked)
                  }
                  className="h-5 w-5 accent-[#0d3d2d]"
                  aria-label={cookieText?.analyticsLabel || "Consenti cookie statistici"}
                />
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowPreferences(false)}
                  className="rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium text-gray-700"
                >
                  {cookieText?.cancel || "Annulla"}
                </button>
                <button
                  type="button"
                  onClick={() => saveConsent(analyticsChoice)}
                  className="rounded-lg bg-[#0d3d2d] px-4 py-3 text-sm font-semibold text-white"
                >
                  {cookieText?.save || "Salva preferenze"}
                </button>
              </div>
            </div>
          </div>
        )}

        {consent && !showPreferences && (
          <button
            type="button"
            onClick={openPreferences}
            className="fixed bottom-3 right-3 z-[9998] rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 shadow-lg hover:bg-gray-50"
          >
            {cookieText?.settings || "Impostazioni cookie"}
          </button>
        )}
      </CartProvider>
    </SiteContentProvider>
  );
}
