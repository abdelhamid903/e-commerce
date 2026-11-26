import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
type Promo = {title:string;name:string;description:string;badge:string;code:string};
export function PromoBanners({locale,deal,arrival,shopNow,arrivalAction}:{locale:Locale;deal:Promo;arrival:Promo;shopNow:string;arrivalAction:string}) {
 return <section className="mx-auto grid max-w-[1800px] gap-5 px-4 pb-12 md:grid-cols-2 md:px-5">
  <PromoCard locale={locale} item={deal} shopNow={shopNow} tone="deal"/>
  <PromoCard locale={locale} item={arrival} shopNow={arrivalAction} tone="arrival"/>
 </section>;
}
function PromoCard({locale,item,shopNow,tone}:{locale:Locale;item:Promo;shopNow:string;tone:"deal"|"arrival"}) {
 return <article className={"promo-card promo-"+tone+" relative isolate min-h-[250px] overflow-hidden rounded-xl px-6 py-7 text-white sm:px-9"}>
  <div className="relative z-10 max-w-[68%]"><p className="text-sm font-medium">{item.title}</p><h3 className="mt-2 text-2xl font-bold">{item.name}</h3><p className="mt-2 text-sm leading-6 text-white/90">{item.description}</p><span className="mt-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-foreground">{item.badge}</span><p className="mt-3 text-xs text-white/90">{item.code}</p><Link href={"/"+locale+"/products"} className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-foreground">{shopNow}<ArrowUpRight size={15}/></Link></div>
  <span className={"promo-visual promo-visual-"+tone} aria-hidden="true"/>
 </article>;
}
