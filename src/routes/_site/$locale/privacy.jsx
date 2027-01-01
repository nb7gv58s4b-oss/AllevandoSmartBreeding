import { createFileRoute, useParams } from "@tanstack/react-router";
import { LEGAL } from "@/lib/i18n/legalTranslations";
import { getAlternateLinks } from "@/lib/i18n/siteTranslations";

export const Route=createFileRoute("/_site/$locale/privacy")({head:()=>({meta:[{title:"ALLEVANDO Smart Breeding™ | Privacy Policy"},{name:"description",content:"Privacy information about personal data processing on the ALLEVANDO Smart Breeding website."}],links:getAlternateLinks("/privacy")}),component:LocalizedPrivacy});
function LocalizedPrivacy(){
 const {locale}=useParams({from:"/_site/$locale/privacy"});const data=LEGAL[locale]?.privacy||LEGAL.en.privacy;
 return <><section className="bg-deep py-20 text-ivory"><div className="wrap"><p className="eyebrow text-ivory/60">{locale==="de"?"Rechtliches":locale==="fr"?"Mentions légales":locale==="es"?"Información legal":locale==="pt"?"Informações legais":"Legal"}</p><h1 className="mt-4 font-heading text-5xl sm:text-6xl">{data.title}</h1><p className="mt-6 max-w-3xl leading-8 text-ivory/75">{data.intro}</p></div></section><section className="bg-ivory"><div className="wrap max-w-3xl space-y-9 py-14 lg:py-20">{data.sections.map(([title,body])=><article key={title} className="border-t border-deep/10 pt-8 first:border-t-0 first:pt-0"><h2 className="font-heading text-2xl font-medium text-deep">{title}</h2><p className="mt-3 whitespace-pre-line text-sm leading-8 text-muted-foreground">{body}</p></article>)}</div></section></>;
}
