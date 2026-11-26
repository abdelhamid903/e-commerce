import Link from "next/link";
import { Headphones, Mail, MapPin, Phone, ShieldCheck, ShoppingBasket, Truck, RotateCcw } from "lucide-react";
import type { Locale } from "@/i18n/config";

type FooterContent = {
 tagline:string;description:string;phone:string;email:string;address:string;
 shop:string;account:string;support:string;legal:string;
 shopLinks:string[];accountLinks:string[];supportLinks:string[];legalLinks:string[];
 copyright:string;payments:string;benefits:{title:string;description:string}[];
};
const trustIcons=[Truck,RotateCcw,ShieldCheck,Headphones];
export function StoreFooter({locale,content}:{locale:Locale;content:FooterContent}) {
 const prefix="/"+locale;
 const groups=[[content.shop,content.shopLinks],[content.account,content.accountLinks],[content.support,content.supportLinks],[content.legal,content.legalLinks]] as const;
 return <footer className="mt-10 border-t border-border bg-white">
  <div className="footer-benefits mx-auto grid max-w-[1800px] grid-cols-2 gap-y-4 border-b border-border px-4 py-7 md:grid-cols-4 md:gap-0 md:px-5">
   {content.benefits.map((benefit,i)=>{const Icon=trustIcons[i]??Truck;return <div key={benefit.title} className="flex items-center gap-3 md:justify-center md:border-e md:last:border-e-0"><Icon size={25} className="text-primary"/><div><strong className="block text-sm">{benefit.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{benefit.description}</span></div></div>;})}
  </div>
  <div className="mx-auto grid max-w-[1800px] gap-8 px-4 py-10 sm:grid-cols-2 md:px-5 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
   <div><Link href={prefix} className="inline-flex items-center gap-2 text-xl font-bold text-[#202a31]"><ShoppingBasket className="size-6 text-primary"/>FreshCart</Link><p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">{content.description}</p><div className="mt-5 grid gap-3 text-sm text-muted-foreground"><a href={"tel:"+content.phone} className="inline-flex items-center gap-2"><Phone size={15}/>{content.phone}</a><a href={"mailto:"+content.email} className="inline-flex items-center gap-2"><Mail size={15}/>{content.email}</a><span className="inline-flex items-center gap-2"><MapPin size={15}/>{content.address}</span></div></div>
   {groups.map(([title,links])=><div key={title}><h3 className="mb-4 text-sm font-bold">{title}</h3><ul className="grid gap-3 text-sm text-muted-foreground">{links.map((label,index)=><li key={label}><Link className="hover:text-primary" href={linkFor(prefix,title,index)}>{label}</Link></li>)}</ul></div>)}
  </div>
  <div className="border-t border-border"><div className="mx-auto flex max-w-[1800px] flex-col gap-3 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-5"><span>© 2026 FreshCart. {content.copyright}</span><span className="font-semibold tracking-wide">{content.payments}</span></div></div>
 </footer>;
}
function linkFor(prefix:string,title:string,index:number) {
 if(title.toLowerCase().includes("shop")||title==="تسوق") return index===1?prefix+"/categories":index===2?prefix+"/brands":prefix+"/products";
 if(title.toLowerCase().includes("account")||title==="الحساب") return index===0?prefix+"/account/settings":index===1?prefix+"/orders":index===2?prefix+"/wishlist":index===3?prefix+"/cart":index===4?prefix+"/login":prefix+"/signup";
 if(title.toLowerCase().includes("support")||title==="الدعم") return prefix+"/contact";
 return prefix;
}