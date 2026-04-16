"use client";

import { FadeInView } from "@/components/motion/FadeInView";
import { copy } from "@/config/copy";

export function Hero() {
  return (
    <section id="hero" className="relative bg-chartreuse text-dark overflow-hidden px-5 min-h-dvh flex flex-col items-center justify-center pt-20 pb-16">
      <div className="relative mx-auto max-w-5xl text-center px-1">
        <FadeInView>
          <p className="text-sm uppercase tracking-wider text-cyan font-semibold mb-4">{copy.hero.eyebrow}</p>
        </FadeInView>
        <FadeInView delay={0.1}>
          <h1 className="text-hero text-cyan">{copy.hero.h1Line1}<br />{copy.hero.h1Line2}</h1>
        </FadeInView>
        <FadeInView delay={0.3}>
          <p className="mt-6 text-lg md:text-xl text-dark/60 max-w-2xl mx-auto leading-relaxed">{copy.hero.subhead}</p>
        </FadeInView>
        <FadeInView delay={0.45}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={copy.hero.ctaPrimaryLink} className="group inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3.5 md:px-8 md:py-4 font-semibold text-sm md:text-base text-white transition-all duration-300 hover:bg-cyan/90 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]">
              {copy.hero.ctaPrimary}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-1 transition-transform duration-300 group-hover:translate-x-1"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href={copy.hero.ctaSecondaryLink} className="inline-flex items-center gap-2 rounded-full border-2 border-dark/20 px-6 py-3.5 md:px-8 md:py-4 font-semibold text-sm md:text-base text-dark/70 transition-all duration-300 hover:border-dark/40 hover:text-dark">
              {copy.hero.ctaSecondary} →
            </a>
          </div>
          <p className="mt-4 text-sm text-dark/50">{copy.hero.priceLine}</p>
        </FadeInView>
      </div>
    </section>
  );
}
