"use client";

import { m, LazyMotion, domAnimation } from "framer-motion";
import { FadeInView } from "@/components/motion/FadeInView";
import { StaggerChildren, staggerItem } from "@/components/motion/StaggerChildren";
import { copy } from "@/config/copy";

export function Pricing() {
  return (
    <LazyMotion features={domAnimation}>
      <section id="pricing" className="bg-dark text-white px-5 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <FadeInView>
            <div className="text-center mb-14">
              <p className="text-sm uppercase tracking-wider text-cyan font-medium mb-3">{copy.pricing.eyebrow}</p>
              <h2 className="text-h2 text-white">{copy.pricing.h2}</h2>
              <p className="mt-4 text-text-muted text-lg">{copy.pricing.subhead}</p>
            </div>
          </FadeInView>

          <StaggerChildren className="grid gap-6 md:grid-cols-3 items-stretch" stagger={0.1}>
            {copy.pricing.plans.map((plan) => (
              <m.div
                key={plan.name}
                variants={staggerItem}
                className={`relative rounded-3xl p-8 md:p-9 flex flex-col transition-all duration-300 ${
                  plan.popular
                    ? "bg-dark-card border-2 border-cyan text-white shadow-2xl shadow-cyan/10 md:-my-4 md:py-12"
                    : "bg-dark-card border border-dark-border text-white hover:border-dark-border-hover"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-5 right-5 bg-cyan text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <h3 className={`text-sm font-semibold uppercase tracking-wider mb-5 ${plan.popular ? "text-cyan" : "text-text-muted"}`}>
                  {plan.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`text-4xl md:text-5xl font-bold ${plan.popular ? "text-white" : "text-white"}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`text-base ${plan.popular ? "text-white/40" : "text-text-muted"}`}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className={`text-sm mb-8 ${plan.popular ? "text-white/40" : "text-text-muted"}`}>
                  {plan.storage}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5">
                        <path d="M3 8l4 4 6-7" stroke={plan.popular ? "#299FD2" : "#299FD2"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className={`text-sm ${plan.popular ? "text-white/60" : "text-white/60"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.ctaLink}
                  className={`group w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-sm transition-all duration-300 active:scale-[0.99] ${
                    plan.popular
                      ? "bg-cyan text-white hover:bg-cyan/90 hover:shadow-lg hover:shadow-cyan/20"
                      : plan.cta === "Talk to Sales"
                        ? "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                        : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {plan.cta}
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </m.div>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </LazyMotion>
  );
}
