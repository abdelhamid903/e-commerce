import Link from "next/link";
import type { ReactNode } from "react";
import { Apple, Play } from "lucide-react";

type Content = {
 newsletter:{eyebrow:string;title:string;description:string;subscribers:string;placeholder:string;button:string;note:string};
 app:{eyebrow:string;title:string;description:string;appStore:string;playStore:string;rating:string};
};
export function NewsletterAndApp({content}:{content:Content}) {
 return <section className="bg-[#f5f8f4]">
  <div className="mx-auto grid max-w-[1800px] gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:px-5 md:py-14">
   <div><p className="text-xs font-bold tracking-[.18em] text-primary">{content.newsletter.eyebrow}</p><h2 className="mt-3 text-2xl font-bold md:text-3xl">{content.newsletter.title}</h2><p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">{content.newsletter.description}</p><p className="mt-3 text-xs font-medium text-primary">{content.newsletter.subscribers}</p>
    <form className="mt-5 flex max-w-lg gap-2"><input type="email" required placeholder={content.newsletter.placeholder} className="h-11 min-w-0 flex-1 rounded-md border border-border bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"/><button className="h-11 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">{content.newsletter.button}</button></form><p className="mt-2 text-xs text-muted-foreground">{content.newsletter.note}</p>
   </div>
   <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8"><p className="text-xs font-bold tracking-widest text-primary">{content.app.eyebrow}</p><h3 className="mt-3 text-2xl font-bold">{content.app.title}</h3><p className="mt-2 text-sm text-muted-foreground">{content.app.description}</p><div className="mt-5 flex flex-wrap gap-3"><StoreButton icon={<Apple size={20}/>} label={content.app.appStore}/><StoreButton icon={<Play size={19}/>} label={content.app.playStore}/></div><p className="mt-4 text-xs text-amber-600">{content.app.rating}</p></div>
  </div>
 </section>;
}
function StoreButton({icon,label}:{icon:ReactNode;label:string}) { return <Link href="#" className="inline-flex items-center gap-2 rounded-lg bg-[#202a31] px-4 py-2.5 text-xs font-semibold text-white">{icon}{label}</Link>; }
