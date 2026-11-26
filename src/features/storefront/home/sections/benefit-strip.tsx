import { Headphones, PackageCheck, RotateCcw, ShieldCheck } from "lucide-react";

const icons = [PackageCheck, ShieldCheck, RotateCcw, Headphones];
export function BenefitStrip({ benefits }: { benefits: { title:string; description:string }[] }) {
  return <section aria-label="Store benefits" className="benefit-grid mx-auto grid max-w-[1800px] grid-cols-1 gap-3 px-4 py-6 sm:px-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:border-b lg:border-border lg:bg-white lg:px-10 2xl:px-16">
    {benefits.map((item,index) => { const Icon=icons[index] ?? PackageCheck; return <article key={item.title} className="flex items-center gap-4 rounded-xl border border-border bg-white px-5 py-4 lg:rounded-none lg:border-0 lg:border-r lg:last:border-r-0">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#eff6ff] text-[#3985f6]"><Icon size={22} strokeWidth={1.8}/></span>
      <span><strong className="block text-sm font-semibold">{item.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{item.description}</span></span>
    </article>; })}
  </section>;
}
