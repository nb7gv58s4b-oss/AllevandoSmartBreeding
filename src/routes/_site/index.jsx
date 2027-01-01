import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import ProblemSection from "@/components/home/ProblemSection";
import SolutionSection from "@/components/home/SolutionSection";
import StepsSection from "@/components/home/StepsSection";
import ProductShowcase from "@/components/home/ProductShowcase";
import BenefitsSection from "@/components/home/BenefitsSection";
import WhySection from "@/components/home/WhySection";
import CtaSection from "@/components/home/CtaSection";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ALLEVANDO Smart Breeding",
  slogan: "Il futuro dell'allevamento, a portata di smartphone.",
  description:
    "Smart Card NFC collegate a un gestionale digitale per organizzare e gestire l'attività riproduttiva degli allevatori ornitologici.",
  knowsAbout: [
    "Allevamento ornitologico",
    "Tecnologia NFC",
    "Gestione digitale dell'allevamento",
    "Gestione delle coppie e delle covate",
  ],
};

export const Route = createFileRoute("/_site/")({
  head: () => ({
    links: getAlternateLinks("/"),
    meta: [
      { title: "ALLEVANDO Smart Breeding™ | Gestionale digitale per allevatori" },
      {
        name: "description",
        content:
          "ALLEVANDO Smart Breeding™ unisce Smart Card NFC e gestionale digitale per organizzare e gestire coppie, covate e pulli del tuo allevamento ornitologico.",
      },
      { property: "og:title", content: "ALLEVANDO Smart Breeding™ — L'allevamento evolve" },
      {
        property: "og:description",
        content:
          "Smart Card NFC collegate al gestionale ALLEVANDO Smart Breeding™: la gestione digitale del tuo allevamento, semplice e immediata.",
      },
      { property: "og:type", content: "website" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SCHEMA) }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <StepsSection />
      <ProductShowcase />
      <BenefitsSection />
      <WhySection />
      <CtaSection />
    </>
  );
}
