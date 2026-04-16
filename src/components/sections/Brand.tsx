"use client";

import { FadeInView } from "@/components/motion/FadeInView";
import { copy } from "@/config/copy";

export function Brand() {
  return (
    <section className="bg-chartreuse text-dark px-5 py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <FadeInView>
          <h2 className="text-h2 text-dark">{copy.brand.h2}</h2>
          <p className="mt-6 text-lg md:text-xl text-dark/60 leading-relaxed">{copy.brand.body}</p>
        </FadeInView>
      </div>
    </section>
  );
}
