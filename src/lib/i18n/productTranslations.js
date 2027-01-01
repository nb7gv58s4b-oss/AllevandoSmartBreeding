const NAMES={
 "scheda cova singola":{en:"Single breeding card",es:"Ficha de cría individual",fr:"Fiche d'élevage individuelle",de:"Einzelne Zuchtkarte",pt:"Ficha de criação individual"},
 "scheda dashboard nfc":{en:"NFC Dashboard card",es:"Tarjeta Dashboard NFC",fr:"Carte Dashboard NFC",de:"NFC-Dashboard-Karte",pt:"Cartão Dashboard NFC"},
 "kit starter 5 schede":{en:"Starter Kit · 5 cards",es:"Kit Starter · 5 tarjetas",fr:"Kit Starter · 5 cartes",de:"Starter-Paket · 5 Karten",pt:"Kit Starter · 5 cartões"},
 "kit plus 10 schede":{en:"Plus Kit · 10 cards",es:"Kit Plus · 10 tarjetas",fr:"Kit Plus · 10 cartes",de:"Plus-Paket · 10 Karten",pt:"Kit Plus · 10 cartões"},
 "kit breeder 15 schede":{en:"Breeder Kit · 15 cards",es:"Kit Breeder · 15 tarjetas",fr:"Kit Breeder · 15 cartes",de:"Breeder-Paket · 15 Karten",pt:"Kit Breeder · 15 cartões"},
 "kit expert 25 schede":{en:"Expert Kit · 25 cards",es:"Kit Expert · 25 tarjetas",fr:"Kit Expert · 25 cartes",de:"Expert-Paket · 25 Karten",pt:"Kit Expert · 25 cartões"},
 "kit professional 50 schede":{en:"Professional Kit · 50 cards",es:"Kit Professional · 50 tarjetas",fr:"Kit Professional · 50 cartes",de:"Professional-Paket · 50 Karten",pt:"Kit Professional · 50 cartões"},
 "kit professional plus 75 schede":{en:"Professional Plus Kit · 75 cards",es:"Kit Professional Plus · 75 tarjetas",fr:"Kit Professional Plus · 75 cartes",de:"Professional-Plus-Paket · 75 Karten",pt:"Kit Professional Plus · 75 cartões"},
 "kit master 100 schede":{en:"Master Kit · 100 cards",es:"Kit Master · 100 tarjetas",fr:"Kit Master · 100 cartes",de:"Master-Paket · 100 Karten",pt:"Kit Master · 100 cartões"},
};
const LOCALE_TAGS={en:"en-GB",es:"es-ES",fr:"fr-FR",de:"de-DE",pt:"pt-PT"};
export function localizeProductName(name,locale){
 const key=String(name||"").trim().toLocaleLowerCase("it");
 return NAMES[key]?.[locale]||name;
}
export function localizeProductUnit(unit,locale){
 const value=String(unit||"").trim();
 if(!value)return value;
 const key=value.toLocaleLowerCase("it");
 const map={
  scheda:{en:"card",es:"tarjeta",fr:"carte",de:"Karte",pt:"cartão"},
  schede:{en:"cards",es:"tarjetas",fr:"cartes",de:"Karten",pt:"cartões"},
  pezzo:{en:"piece",es:"unidad",fr:"pièce",de:"Stück",pt:"unidade"},
  pezzi:{en:"pieces",es:"unidades",fr:"pièces",de:"Stück",pt:"unidades"},
 };
 return map[key]?.[locale]||unit;
}
export function formatLocalizedPrice(price,locale){
 if(typeof price!=="number"||price<=0)return ({en:"Price on request",es:"Precio bajo petición",fr:"Prix sur demande",de:"Preis auf Anfrage",pt:"Preço sob consulta"}[locale]||"Prezzo su richiesta");
 return new Intl.NumberFormat(LOCALE_TAGS[locale]||"it-IT",{style:"currency",currency:"EUR",minimumFractionDigits:2}).format(price);
}

export function localizeAvailability(status,locale){
 const labels={
  in_preparazione:{en:"Available on request",es:"Disponible bajo pedido",fr:"Disponible sur demande",de:"Auf Anfrage erhältlich",pt:"Disponível mediante pedido"},
  disponibile:{en:"Available",es:"Disponible",fr:"Disponible",de:"Verfügbar",pt:"Disponível"},
  su_ordine:{en:"Made to order",es:"Por encargo",fr:"Sur commande",de:"Auf Bestellung",pt:"Por encomenda"},
  esaurito:{en:"Out of stock",es:"Agotado",fr:"Épuisé",de:"Ausverkauft",pt:"Esgotado"},
 };
 return labels[status]?.[locale] || labels.in_preparazione[locale] || "Available on request";
}
