import Link from "next/link";
import { Baby, BookOpen, HeartPulse, Home, Leaf, Music2, Shirt, Smartphone, ShoppingBag, Sparkles } from "lucide-react";
import type { Locale } from "@/i18n/config";
const icons=[Music2,Shirt,Shirt,Leaf,Baby,Home,BookOpen,HeartPulse,Smartphone,ShoppingBag];
const colors=["#f0f4ff","#f8f1ff","#fff0f2","#eff9ee","#fff6e8","#f4f3ef","#fff5ea","#fdf0f4","#eff6ff","#f3f4f6"];
export function CategoryGrid({locale,title,viewAll,categories}:{locale:Locale;title:string;viewAll:string;categories:string[]}) {
 return <section id="categories" className="mx-auto w-full max-w-[1800px] px-4 py-11 md:px-5 md:py-14">
  <div className="mb-6 flex items-center justify-between"><h2 className="text-xl font-bold tracking-tight md:text-2xl">{title}</h2><Link className="text-sm font-semibold text-primary hover:underline" href={"/"+locale+"/categories"}>{viewAll}<span aria-hidden="true"> →</span></Link></div>
  <div className="category-strip flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:gap-5 lg:grid-cols-6">
   {categories.map((name,index)=>{const Icon=icons[index%icons.length] ?? Sparkles;return <Link href={"/"+locale+"/categories"} key={name} className="group flex min-w-[128px] flex-col items-center gap-3 rounded-xl border border-border bg-white px-3 py-5 text-center transition hover:-translate-y-1 hover:shadow-md md:min-w-0 md:border-0 md:bg-transparent">
    <span style={{backgroundColor:colors[index%colors.length]}} className="grid size-[88px] shrink-0 place-items-center rounded-full transition group-hover:scale-105"><Icon className="size-8 text-primary" strokeWidth={1.6}/></span><span className="text-sm font-medium">{name}</span>
   </Link>;})}
  </div>
 </section>;
}
