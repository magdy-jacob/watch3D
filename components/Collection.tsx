"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/content/site";

type Item = (typeof site.collection.items)[number];
const { collection, brand } = site;

export default function Collection() {
  const [active, setActive] = useState<Item | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active]);

  return (
    <section id="collection" className="relative bg-paper pb-24 pt-4 text-ink md:pb-36">
      <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-t border-ink/10 pt-14 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-ink/45">{collection.eyebrow}</p>
              <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.04] tracking-[-0.01em]">
                {collection.headline}
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-[1.85] text-ink/60">{collection.body}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collection.items.map((item, index) => (
            <Reveal key={item.no} delay={index * 90}>
              <article className="group flex h-full flex-col border border-ink/10 bg-white/40 transition-colors duration-500 hover:border-ink/25">
                <div
                  className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-gradient-to-b ${item.tint}`}
                >
                  <div className="pointer-events-none absolute h-2/3 w-2/3 rounded-full bg-[radial-gradient(circle,rgba(120,160,255,0.22)_0%,rgba(31,75,170,0)_70%)] blur-xl" />
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={1100}
                    height={1100}
                    className="relative h-[86%] w-[86%] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute left-4 top-4 font-display text-xs tracking-[0.3em] text-cream/50">
                    {item.no}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-light">{item.name}</h3>
                  <p className="mt-3 flex-1 text-[13.5px] leading-[1.75] text-ink/60">{item.body}</p>
                  <p className="mt-5 text-[9.5px] uppercase tracking-[0.26em] text-ink/35">{item.detail}</p>
                  <button
                    type="button"
                    onClick={() => setActive(item)}
                    className="mt-5 inline-flex items-center justify-between border-t border-ink/10 pt-4 text-[10px] uppercase tracking-[0.26em] text-ink/75 transition-colors hover:text-brand"
                  >
                    {collection.cardCta}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.name}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden bg-paper text-ink shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper/80 text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="grid sm:grid-cols-2">
              <div className={`flex items-center justify-center bg-gradient-to-b ${active.tint} p-8`}>
                <Image
                  src={active.image}
                  alt={active.name}
                  width={1100}
                  height={1100}
                  className="h-auto w-full max-w-[280px] object-contain"
                />
              </div>
              <div className="p-8 sm:p-10">
                <p className="text-[9.5px] uppercase tracking-[0.3em] text-ink/40">
                  {collection.dialog.pieceLabel} {active.no}
                </p>
                <h3 className="mt-4 font-display text-3xl font-light">{active.name}</h3>
                <p className="mt-4 text-[14px] leading-[1.8] text-ink/65">{active.body}</p>
                <dl className="mt-6 space-y-2 text-[12px] text-ink/55">
                  <div className="flex justify-between border-t border-ink/10 pt-2">
                    <dt className="text-[9.5px] uppercase tracking-[0.2em]">{collection.dialog.specsLabel}</dt>
                    <dd>{active.detail}</dd>
                  </div>
                  <div className="flex justify-between border-t border-ink/10 pt-2">
                    <dt className="text-[9.5px] uppercase tracking-[0.2em]">{collection.dialog.priceLabel}</dt>
                    <dd>{collection.dialog.priceValue}</dd>
                  </div>
                  <div className="flex justify-between border-t border-ink/10 pt-2">
                    <dt className="text-[9.5px] uppercase tracking-[0.2em]">{collection.dialog.availabilityLabel}</dt>
                    <dd>{collection.dialog.availabilityValue}</dd>
                  </div>
                </dl>
                <a
                  href={brand.mailto}
                  className="mt-8 inline-flex w-full items-center justify-between bg-ink px-6 py-4 text-[10px] uppercase tracking-[0.26em] text-cream transition-colors hover:bg-brand"
                >
                  {collection.dialog.enquire}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
