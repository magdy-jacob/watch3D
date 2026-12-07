"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { site } from "@/content/site";

const { hero } = site;

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = el.querySelectorAll<HTMLElement>("[data-hero]");
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.fromTo(items, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, stagger: 0.12, delay: 0.15 });
    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <section
      ref={root}
      id="hero"
      data-watch-stop
      data-az="-24"
      data-el="8"
      data-scale="1"
      className="relative flex min-h-[116svh] flex-col justify-start pb-8 pt-28 md:min-h-[100svh] md:justify-center md:pb-32 md:pt-36"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <div className="max-w-[33rem]">
          <p data-hero className="eyebrow flex items-center gap-4 text-steel/60">
            <span className="inline-block h-px w-10 bg-steel/40" />
            {hero.eyebrow}
          </p>

          <h1
            data-hero
            className="mt-7 font-display text-[clamp(2.9rem,7.4vw,6.2rem)] font-light leading-[0.93] tracking-[-0.02em] text-cream"
          >
            {hero.headline.lead}
            <br />
            <em className="italic text-brand-soft">{hero.headline.emphasis}</em> {hero.headline.tail}
          </h1>

          <p data-hero className="mt-8 max-w-[28rem] text-[15px] leading-[1.85] text-steel/75">
            {hero.body}
          </p>

          <div data-hero className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-3 bg-cream px-7 py-4 text-[10px] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-brand-soft hover:text-white"
            >
              {hero.primaryCta.label}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="group inline-flex items-center gap-3 border border-steel/25 px-7 py-4 text-[10px] uppercase tracking-[0.28em] text-cream transition-colors hover:border-cream/60"
            >
              {hero.secondaryCta.label}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>

          <p data-hero className="mt-12 text-[10px] uppercase tracking-[0.3em] text-steel/40">
            {hero.footnote}
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
          <div className="hairline" />
          <div className="flex items-center justify-between gap-6 py-6 text-[10px] uppercase tracking-[0.3em] text-steel/45">
            <div className="scroll-cue flex items-center gap-3 overflow-hidden">
              <span className="block h-8 w-px bg-gradient-to-b from-transparent via-steel/60 to-transparent" />
              {hero.scrollCue}
            </div>
            <div className="hidden items-center gap-10 md:flex">
              {hero.strip.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
