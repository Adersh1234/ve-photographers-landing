"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { FadeInView } from "@/components/motion/FadeInView";
import { StaggerChildren, staggerItem } from "@/components/motion/StaggerChildren";
import { copy } from "@/config/copy";

const icons = [
  <svg key="0" width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="9" r="3" stroke="#299FD2" strokeWidth="1.5" /><circle cx="15" cy="15" r="3" stroke="#299FD2" strokeWidth="1.5" /><path d="M11.5 11.5l1 1" stroke="#299FD2" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  <svg key="1" width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="#299FD2" strokeWidth="1.5" /><path d="M3 9l9 4 9-4" stroke="#299FD2" strokeWidth="1.5" /><circle cx="12" cy="13" r="2" fill="#299FD2" opacity="0.3" /></svg>,
  <svg key="2" width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /></svg>,
  <svg key="3" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" stroke="#299FD2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];

export function Features() {
  return (
    <LazyMotion features={domAnimation}>
      <section id="features" className="bg-dark text-white px-5 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <FadeInView>
            <p className="text-sm uppercase tracking-wider text-cyan font-medium mb-3">{copy.features.eyebrow}</p>
            <h2 className="text-h2 text-white mb-12">{copy.features.h2}</h2>
          </FadeInView>
          <StaggerChildren className="grid gap-5 md:grid-cols-2" stagger={0.1}>
            {copy.features.cards.map((card, i) => (
              <m.div key={card.title} variants={staggerItem} className="group rounded-2xl bg-dark-card border border-dark-border p-7 md:p-8 h-full transition-all duration-300 hover:border-dark-border-hover">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan/10 border border-cyan/10 mb-5">{icons[i]}</div>
                <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{card.body}</p>
              </m.div>
            ))}
          </StaggerChildren>
          <FadeInView delay={0.3}>
            <p className="mt-10 text-center text-xl font-medium text-cyan">{copy.features.tagline}</p>
          </FadeInView>
        </div>
      </section>
    </LazyMotion>
  );
}
