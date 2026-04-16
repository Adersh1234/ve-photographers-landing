"use client";

import { useState } from "react";
import { VeLogo } from "@/components/icons/VeLogo";
import { copy } from "@/config/copy";

export default function SalesPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send to API/webhook here
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-dvh bg-dark flex items-center justify-center px-5">
        <div className="max-w-lg text-center">
          <a href="/" aria-label="Ve home" className="inline-block mb-8">
            <VeLogo className="h-10" variant="blue" />
          </a>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{copy.thankYou.h2}</h1>
          <p className="text-text-muted text-lg leading-relaxed mb-8">{copy.thankYou.body}</p>
          <a
            href={copy.thankYou.ctaLink}
            className="group inline-flex items-center gap-2 rounded-full bg-cyan px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-cyan/90 hover:scale-[1.02] active:scale-[0.98]"
          >
            {copy.thankYou.cta}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-1 transition-transform duration-300 group-hover:translate-x-1"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-dark flex flex-col">
      {/* Header */}
      <nav className="flex items-center justify-between px-5 md:px-8 py-4">
        <a href="/" aria-label="Ve home"><VeLogo className="h-8 md:h-10" variant="blue" /></a>
        <a href="/" className="text-sm text-text-muted hover:text-white transition-colors">← Back to home</a>
      </nav>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">{copy.salesForm.h2}</h1>
          <p className="text-text-muted text-lg mb-10">{copy.salesForm.subhead}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white mb-1.5">Full name <span className="text-cyan">*</span></label>
              <input id="name" name="name" type="text" required className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm placeholder:text-text-muted/50 focus:border-cyan focus:ring-0 focus:outline-none transition-colors" placeholder="Jane Smith" />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white mb-1.5">Email <span className="text-cyan">*</span></label>
              <input id="email" name="email" type="email" required className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm placeholder:text-text-muted/50 focus:border-cyan focus:ring-0 focus:outline-none transition-colors" placeholder="jane@studio.com" />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-white mb-1.5">Phone number</label>
              <input id="phone" name="phone" type="tel" className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm placeholder:text-text-muted/50 focus:border-cyan focus:ring-0 focus:outline-none transition-colors" placeholder="+1 (555) 000-0000" />
            </div>

            {/* Business name */}
            <div>
              <label htmlFor="business" className="block text-sm font-medium text-white mb-1.5">Business name</label>
              <input id="business" name="business" type="text" className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm placeholder:text-text-muted/50 focus:border-cyan focus:ring-0 focus:outline-none transition-colors" placeholder="Smith Photography" />
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-white mb-1.5">Role <span className="text-cyan">*</span></label>
              <select id="role" name="role" required className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm focus:border-cyan focus:ring-0 focus:outline-none transition-colors appearance-none">
                <option value="">Select your role</option>
                <option value="solo">Solo photographer</option>
                <option value="studio">Studio owner</option>
                <option value="agency">Agency</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Shoots per month */}
            <div>
              <label htmlFor="shoots" className="block text-sm font-medium text-white mb-1.5">How many shoots per month? <span className="text-cyan">*</span></label>
              <select id="shoots" name="shoots" required className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm focus:border-cyan focus:ring-0 focus:outline-none transition-colors appearance-none">
                <option value="">Select range</option>
                <option value="1-5">1-5</option>
                <option value="6-15">6-15</option>
                <option value="16-30">16-30</option>
                <option value="30+">30+</option>
              </select>
            </div>

            {/* Current tool */}
            <div>
              <label htmlFor="currentTool" className="block text-sm font-medium text-white mb-1.5">What do you use today?</label>
              <select id="currentTool" name="currentTool" className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm focus:border-cyan focus:ring-0 focus:outline-none transition-colors appearance-none">
                <option value="">Select tool</option>
                <option value="pixieset">Pixieset</option>
                <option value="shootproof">ShootProof</option>
                <option value="gdrive">Google Drive</option>
                <option value="wetransfer">WeTransfer</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-white mb-1.5">Anything else we should know?</label>
              <textarea id="notes" name="notes" rows={3} className="w-full rounded-xl bg-dark-card border border-dark-border px-4 py-3 text-white text-sm placeholder:text-text-muted/50 focus:border-cyan focus:ring-0 focus:outline-none transition-colors resize-none" placeholder="Tell us about your needs..." />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan py-3.5 font-semibold text-white transition-all duration-300 hover:bg-cyan/90 hover:shadow-lg hover:shadow-cyan/20 active:scale-[0.99]"
            >
              {copy.salesForm.submitButton} →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
