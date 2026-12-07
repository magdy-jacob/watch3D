"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { site } from "@/content/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-steel/10 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center justify-between px-6 md:px-10">
        <a href="#hero" aria-label={`${site.brand.name} — home`} className="text-cream transition-opacity hover:opacity-80">
          <Logo />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-[11px] uppercase tracking-[0.3em] text-steel/75 transition-colors hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.brand.mailto}
            className="hidden items-center gap-2 border border-steel/25 px-5 py-3 text-[10px] uppercase tracking-[0.28em] text-cream transition-colors hover:border-cream/60 hover:bg-cream hover:text-ink md:inline-flex"
          >
            {site.navCta}
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center border border-steel/20 text-cream md:hidden"
          >
            {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <div className={`md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          className={`fixed inset-0 top-[76px] bg-ink/95 backdrop-blur-xl transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col px-6 py-10">
            {site.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-steel/10 py-5 font-display text-3xl font-light text-cream"
              >
                {link.label}
              </a>
            ))}
            <a
              href={site.brand.mailto}
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex items-center justify-between border border-steel/25 px-5 py-4 text-[11px] uppercase tracking-[0.28em] text-cream"
            >
              {site.navCta}
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
