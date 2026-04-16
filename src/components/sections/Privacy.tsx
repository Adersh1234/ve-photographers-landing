"use client";

import { FadeInView } from "@/components/motion/FadeInView";
import { copy } from "@/config/copy";

export function Privacy() {
  return (
    <section className="bg-dark text-white px-5 py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <FadeInView>
          <h2 className="text-h2 text-white">{copy.privacy.h2}</h2>
          <div className="mt-8 flex flex-col gap-3 items-center">
            {copy.privacy.points.map((p) => (
              <div key={p} className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-7" stroke="#299FD2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p className="text-text-muted text-sm">{p}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg font-medium text-cyan">{copy.privacy.closer}</p>
        </FadeInView>
      </div>
    </section>
  );
}
