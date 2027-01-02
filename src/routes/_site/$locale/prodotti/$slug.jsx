import { useEffect, useState } from "react";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/components/cart/CartContext";
import { formatLocalizedPrice, localizeProductName, localizeAvailability } from "@/lib/i18n/productTranslations";
import { localizeProductContent } from "@/lib/i18n/productContentTranslations";
import { AVAILABILITY } from "@/lib/productMeta";
import { Image } from "@/components/ui/image";
import { localizePath, getAlternateLinks, getLocalizedSeo } from "@/lib/i18n/siteTranslations";

export const Route = createFileRoute("/_site/$locale/prodotti/$slug")({ head: ({ params }) => { const [title, description] = getLocalizedSeo(params.locale, "product"); return { meta: [{ title }, { name: "description", content: description }], links: getAlternateLinks("/prodotti/" + params.slug) }; }, component: LocalizedProductDetail });
const COPY={
 en:{back:"Back to kits",loading:"Loading product…",missing:"Product not found or no longer available.",add:"Add to selection",added:"Added to your selection.",features:"Features",description:"Description"},
 es:{back:"Volver a los kits",loading:"Cargando producto…",missing:"Producto no encontrado o ya no disponible.",add:"Añadir a la selección",added:"Añadido a tu selección.",features:"Características",description:"Descripción"},
 fr:{back:"Retour aux kits",loading:"Chargement du produit…",missing:"Produit introuvable ou indisponible.",add:"Ajouter à la sélection",added:"Ajouté à votre sélection.",features:"Caractéristiques",description:"Description"},
 de:{back:"Zurück zu den Paketen",loading:"Produkt wird geladen…",missing:"Produkt nicht gefunden oder nicht mehr verfügbar.",add:"Zur Auswahl hinzufügen",added:"Zur Auswahl hinzugefügt.",features:"Merkmale",description:"Beschreibung"},
 pt:{back:"Voltar aos kits",loading:"A carregar produto…",missing:"Produto não encontrado ou já não está disponível.",add:"Adicionar à seleção",added:"Adicionado à sua seleção.",features:"Características",description:"Descrição"},
};
function LocalizedProductDetail(){
 const {locale,slug}=useParams({from:"/_site/$locale/prodotti/$slug"}); const c=COPY[locale]; const {addItem}=useCart();
 const [product,setProduct]=useState(null);const [loading,setLoading]=useState(true);const [added,setAdded]=useState(false);
 useEffect(()=>{let cancelled=false;async function load(){try{const {data,error}=await supabase.from("products").select("*").eq("slug",slug).eq("active",true).maybeSingle();if(error)throw error;if(!cancelled)setProduct(data);}catch(e){console.error("Product load failed",e);}finally{if(!cancelled)setLoading(false);}}load();return()=>{cancelled=true;};},[slug]);
 if(loading)return <div className="wrap py-24 text-center text-sm">{c.loading}</div>;
 if(!product)return <div className="wrap py-24 text-center"><p>{c.missing}</p><a className="mt-6 inline-block text-sm text-forest underline" href={localizePath("/prodotti",locale)}>{c.back}</a></div>;
 const localized=localizeProductContent(product,locale);
 return <section className="wrap py-16"><a href={localizePath("/prodotti",locale)} className="text-xs font-semibold uppercase tracking-wider text-forest">← {c.back}</a><div className="mt-8 grid gap-12 lg:grid-cols-2"><div className="overflow-hidden rounded-2xl bg-ivory">{product.image_url?<Image src={product.image_url} alt={product.name} className="aspect-square w-full object-cover"/>:null}</div><div><h1 className="font-heading text-4xl text-deep sm:text-5xl">{localizeProductName(product.name,locale)}</h1><div className="mt-5 flex flex-wrap items-center gap-3"><p className="text-lg font-medium text-deep">{formatLocalizedPrice(product.price,locale)}</p><span className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${(AVAILABILITY[product.availability]||AVAILABILITY.in_preparazione).className}`}>{localizeAvailability(product.availability,locale)}</span></div><p className="mt-6 whitespace-pre-line text-sm leading-7 text-muted-foreground">{localized.description||localized.short_description}</p><button type="button" onClick={()=>{addItem(product,1);setAdded(true);}} className="mt-8 rounded-full bg-forest px-7 py-3 text-xs font-semibold uppercase tracking-wider text-ivory">{c.add}</button>{added&&<p className="mt-3 text-sm text-forest">{c.added}</p>}{Array.isArray(product.features)&&product.features.length>0&&<div className="mt-10"><h2 className="font-heading text-2xl text-deep">{c.features}</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{localized.features.map((feature,index)=><li key={index}>{feature}</li>)}</ul></div>}</div></div></section>;
}
