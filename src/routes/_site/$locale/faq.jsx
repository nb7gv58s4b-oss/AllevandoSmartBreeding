import { createFileRoute, useParams } from "@tanstack/react-router";
import FaqAccordion from "@/components/faq/FaqAccordion";
import FAQ from "@/lib/i18n/faqTranslations";
import { localizePath, getAlternateLinks, getLocalizedSeo } from "@/lib/i18n/siteTranslations";

export const Route=createFileRoute("/_site/$locale/faq")({head: ({ params }) => { const [title, description] = getLocalizedSeo(params.locale, "faq"); return { meta: [{ title }, { name: "description", content: description }], links: getAlternateLinks("/faq") }; }, component:LocalizedFaqPage});
function LocalizedFaqPage(){
 const {locale}=useParams({from:"/_site/$locale/faq"});const data=FAQ[locale]||FAQ.en;
 const items=data.items.map(([title,body,caption])=>({title,body,caption}));
 return <><section className="bg-deep py-20 text-ivory"><div className="wrap"><p className="eyebrow text-ivory/60">{data.eyebrow}</p><h1 className="mt-4 font-heading text-5xl sm:text-6xl">{data.title}</h1><p className="mt-6 max-w-2xl leading-8 text-ivory/75">{data.intro}</p></div></section><section className="bg-ivory"><div className="wrap py-14 lg:py-20"><FaqAccordion items={items}/><div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-deep/10 bg-white px-6 py-7 sm:flex-row sm:items-center"><div><p className="eyebrow text-forest">{data.more}</p><p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">{data.moreBody}</p></div><a href={localizePath("/contatti",locale)} className="shrink-0 rounded-full bg-forest px-6 py-3 text-xs font-medium uppercase tracking-wider text-ivory">{data.contact}</a></div></div></section></>;
}
