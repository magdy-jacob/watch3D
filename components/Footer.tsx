"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/content/site";

const { footer, brand } = site;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setStatus(valid ? "done" : "error");
  };

  return (
    <footer id="contact" className="relative z-10 overflow-hidden border-t border-steel/10 bg-ink">
      <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <div className="grid gap-12 border-b border-steel/10 py-16 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <p className="eyebrow text-steel/50">{footer.newsletter.eyebrow}</p>
            <h2 className="mt-6 max-w-md font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-light leading-[1.06] text-cream">
              {footer.newsletter.heading}
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <form onSubmit={onSubmit} noValidate className="w-full">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  {footer.newsletter.placeholder}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={footer.newsletter.placeholder}
                  aria-invalid={status === "error"}
                  className="w-full border border-steel/20 bg-transparent px-5 py-4 text-[13px] text-cream placeholder:text-steel/35 focus:border-brand-soft focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 bg-cream px-7 py-4 text-[10px] uppercase tracking-[0.26em] text-ink transition-colors hover:bg-brand-soft hover:text-white"
                >
                  {status === "done" ? "Subscribed" : footer.newsletter.button}
                  {status === "done" ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  ) : (
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  )}
                </button>
              </div>
              <p
                className={`mt-3 text-[11px] tracking-[0.08em] ${
                  status === "error" ? "text-[#ff9c8a]" : "text-steel/40"
                }`}
                role="status"
              >
                {status === "error"
                  ? footer.newsletter.errorNote
                  : status === "done"
                    ? footer.newsletter.successNote
                    : footer.newsletter.idleNote}
              </p>
            </form>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Logo className="text-cream" />
            <p className="mt-6 max-w-[15rem] text-[13px] leading-[1.8] text-steel/55">{footer.description}</p>
            <p className="mt-6 font-display text-lg italic text-brand-soft">{brand.tagline}</p>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title}>
              <p className="text-[9.5px] uppercase tracking-[0.3em] text-steel/40">{column.title}</p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="text-[13px] text-steel/70 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <span
                        className="cursor-default text-[13px] text-steel/30"
                        title={footer.comingSoonTitle}
                      >
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative select-none">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink via-ink/85 to-transparent" />
        <p
          aria-hidden="true"
          className="translate-y-[18%] whitespace-nowrap text-center font-display text-[clamp(4.5rem,17vw,15rem)] font-light leading-none tracking-[0.06em] text-cream/[0.07]"
        >
          {brand.wordmark}
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-10 md:px-10">
        <div className="hairline" />
        <div className="mt-6 flex flex-col gap-4 text-[10.5px] uppercase tracking-[0.22em] text-steel/35 md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          <p className="normal-case tracking-[0.08em] text-steel/30">{footer.closing}</p>
          <p className="normal-case tracking-[0.02em] text-steel/25">{brand.credit}</p>
        </div>
        <p className="mt-3 max-w-[52ch] text-[10.5px] leading-relaxed text-steel/25">
          {brand.affiliation}
        </p>
      </div>
    </footer>
  );
}
