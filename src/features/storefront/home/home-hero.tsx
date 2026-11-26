"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";

type Slide = { title: string; subtitle: string; primary: string; secondary: string };

export function HomeHero({ locale, slides }: { locale: Locale; slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const move = (step: number) => setActive((active + step + slides.length) % slides.length);

  return (
    <section className="fresh-hero relative isolate flex min-h-[390px] items-center overflow-hidden text-white">
      <div aria-hidden="true" className="fresh-hero__produce absolute inset-0 -z-10" />
      <Button type="button" variant="ghost" size="icon-lg" aria-label="Previous slide" onClick={() => move(-1)} className="hero-arrow absolute left-4 top-1/2 z-10 size-12 -translate-y-1/2 rounded-full bg-white text-primary shadow-md hover:bg-white/90">
        <ChevronLeft className="size-6" />
      </Button>
      <div className="fresh-hero__content mx-auto w-full max-w-[1800px] px-8 py-12 sm:px-12 lg:px-16 2xl:px-20">
        <div className="max-w-[440px]">
          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl">{slide.title}</h1>
          <p className="mt-4 text-base sm:text-[17px]">{slide.subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={"/" + locale + "/products"} className="inline-flex h-11 items-center justify-center rounded-md bg-white px-6 text-sm font-semibold text-primary shadow-sm transition hover:bg-white/90">{slide.primary}</Link>
            <Link href={"/" + locale + "/deals"} className="inline-flex h-11 items-center justify-center rounded-md border border-white/60 px-6 text-sm font-semibold text-white transition hover:bg-white/10">{slide.secondary}</Link>
          </div>
        </div>
      </div>
      <Button type="button" variant="ghost" size="icon-lg" aria-label="Next slide" onClick={() => move(1)} className="hero-arrow absolute right-4 top-1/2 z-10 size-12 -translate-y-1/2 rounded-full bg-white text-primary shadow-md hover:bg-white/90">
        <ChevronRight className="size-6" />
      </Button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, index) => <button key={item.title} type="button" aria-label={"Show slide " + (index + 1)} aria-current={active === index} onClick={() => setActive(index)} className={"h-2.5 rounded-full transition-all " + (index === active ? "w-8 bg-white" : "w-2.5 bg-white/50")} />)}
      </div>
    </section>
  );
}
