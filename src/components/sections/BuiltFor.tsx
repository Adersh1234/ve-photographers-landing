"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { FadeInView } from "@/components/motion/FadeInView";
import { StaggerChildren, staggerItem } from "@/components/motion/StaggerChildren";
import { copy } from "@/config/copy";

const icons = [
  <svg key="0" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="#299FD2" strokeWidth="1.5" /></svg>,
  <svg key="1" width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#299FD2" strokeWidth="1.5" /><path d="M12 8v4l2.5 2.5" stroke="#299FD2" strokeWidth="1.5" strokeLinecap="round" /></svg>,
  <svg key="2" width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="#299FD2" strokeWidth="1.5" /></svg>,
];

export function BuiltFor() {
  return (
    <LazyMotion features={domAnimation}>
      <section className="bg-dark text-white px-5 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <FadeInView>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <p className="text-sm uppercase tracking-wider text-cyan font-medium mb-3">{copy.builtFor.eyebrow}</p>
              <h2 className="text-h2 text-white">{copy.builtFor.h2}</h2>
            </div>
          </FadeInView>
          <StaggerChildren className="grid gap-6 md:grid-cols-3" stagger={0.1}>
            {copy.builtFor.personas.map((p, i) => (
              <m.div key={p.role} variants={staggerItem} className="group rounded-2xl bg-dark-card border border-dark-border p-7 transition-all duration-300 hover:border-dark-border-hover">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-cyan/10 mb-5">{icons[i]}</div>
                <h3 className="text-lg font-bold text-cyan mb-3">{p.role}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{p.body}</p>
                {p.hasSalesCta && (
                  <a href="/sales" className="text-sm font-medium text-cyan hover:text-white transition-colors">Talk to Sales →</a>
                )}
              </m.div>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </LazyMotion>
  );
}
