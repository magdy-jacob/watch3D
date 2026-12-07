import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/content/site";

const { featured } = site;

export default function Featured() {
  return (
    <section id="featured" data-watch-hide className="relative overflow-hidden bg-paper py-24 text-ink md:py-36">
      <div className="relative mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] uppercase tracking-[0.5em] text-ink/45">{featured.eyebrow}</p>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,5vw,4.4rem)] font-light leading-[1.02] tracking-[-0.01em]">
              {featured.productName}
            </h2>
            <p className="mt-4 font-display text-[clamp(1.1rem,2vw,1.6rem)] italic text-brand">
              {featured.headline}
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto -mt-2 flex max-w-3xl items-center justify-center">
            <div className="pointer-events-none absolute h-[58%] w-[58%] rounded-full bg-[radial-gradient(circle,rgba(31,75,170,0.18)_0%,rgba(31,75,170,0)_70%)] blur-2xl" />
            <Image
              src={featured.image}
              alt={`${featured.productName} — two-tone steel and gold case with blued hands`}
              width={1600}
              height={1600}
              className="relative h-auto w-full max-w-[600px] drop-shadow-[0_40px_60px_rgba(10,23,46,0.18)]"
            />
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-2 max-w-xl text-center text-[14.5px] leading-[1.85] text-ink/65">
            {featured.body}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {featured.specs.map((spec) => (
              <div key={spec.label} className="border-t border-ink/10 pt-4">
                <p className="text-[9.5px] uppercase tracking-[0.26em] text-ink/40">{spec.label}</p>
                <p className="mt-2 text-[13px] leading-snug text-ink/80">{spec.value}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-14 flex flex-col items-center gap-4">
            <a
              href={featured.cta.href}
              className="group inline-flex items-center gap-3 bg-ink px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-cream transition-colors hover:bg-brand"
            >
              {featured.cta.label}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
            <p className="text-[11px] tracking-[0.16em] text-ink/40">{featured.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
