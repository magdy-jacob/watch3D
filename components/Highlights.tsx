import { Clock3, Gem, Sparkles, UserRound } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/content/site";

const ICONS = [Sparkles, Gem, Clock3, UserRound];
const { highlights } = site;

export default function Highlights() {
  return (
    <section
      id="highlights"
      data-watch-stop
      data-az="-68"
      data-el="2"
      data-scale="0.9"
      className="relative py-24 md:py-36"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <div className="md:max-w-[50%]">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-steel/55">
              <span className="inline-block h-px w-10 bg-steel/35" />
              {highlights.eyebrow}
            </p>
            <h2 className="mt-7 max-w-[25rem] font-display text-[clamp(2rem,3.5vw,3.2rem)] font-light leading-[1.06] tracking-[-0.01em] text-cream">
              {highlights.headline.lead}{" "}
              <em className="italic text-brand-soft">{highlights.headline.emphasis}</em>{" "}
              {highlights.headline.tail}
            </h2>
            <p className="mt-7 max-w-[28rem] text-[15px] leading-[1.85] text-steel/70">
              {highlights.body}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {highlights.items.map((item, index) => {
              const Icon = ICONS[index] ?? Sparkles;
              return (
                <Reveal key={item.no} delay={index * 90}>
                  <div className="group border-t border-steel/15 pt-6 transition-colors duration-500 hover:border-brand-soft/60">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm tracking-[0.3em] text-steel/45">{item.no}</span>
                      <Icon
                        className="h-4 w-4 text-steel/35 transition-colors duration-500 group-hover:text-brand-soft"
                        strokeWidth={1.3}
                      />
                    </div>
                    <h3 className="mt-5 text-[13px] uppercase tracking-[0.22em] text-cream">{item.title}</h3>
                    <p className="mt-3 text-[14px] leading-[1.8] text-steel/60">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
