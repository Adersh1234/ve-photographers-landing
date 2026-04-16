"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { FadeInView } from "@/components/motion/FadeInView";
import { StaggerChildren, staggerItem } from "@/components/motion/StaggerChildren";
import { copy } from "@/config/copy";

export function Problem() {
  return (
    <LazyMotion features={domAnimation}>
      <section className="bg-dark text-white px-5 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <FadeInView>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-sm uppercase tracking-wider text-cyan font-medium mb-4">{copy.problem.eyebrow}</p>
              <h2 className="text-h2 text-white">{copy.problem.h2}</h2>
              <p className="mt-4 text-text-muted text-lg">{copy.problem.subhead}</p>
            </div>
          </FadeInView>
          <StaggerChildren className="grid gap-3 md:grid-cols-2 max-w-2xl mx-auto" stagger={0.08}>
            {copy.problem.items.map((item) => (
              <m.div key={item} variants={staggerItem} className="flex items-center gap-3 rounded-xl bg-dark-card border border-dark-border px-5 py-4 transition-all duration-300 hover:border-dark-border-hover">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0"><path d="M4 4l8 8M12 4l-8 8" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" /></svg>
                <p className="text-text-muted text-sm">{item}</p>
              </m.div>
            ))}
          </StaggerChildren>
          <FadeInView delay={0.3}>
            <p className="mt-10 text-center text-xl md:text-2xl font-bold text-cyan">{copy.problem.punchline}</p>
          </FadeInView>
        </div>
      </section>
    </LazyMotion>
  );
}
