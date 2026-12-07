import Reveal from "./Reveal";
import { site } from "@/content/site";

const { story } = site;

export default function Story() {
  return (
    <section
      id="story"
      data-watch-stop
      data-az="-156"
      data-el="14"
      data-scale="1.04"
      className="relative py-24 md:py-40"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 md:px-10">
        <div className="md:max-w-[47%]">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-steel/55">
              <span className="inline-block h-px w-10 bg-steel/35" />
              {story.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="mt-7 max-w-[26rem] font-display text-[clamp(2.1rem,4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.015em] text-cream">
              {story.headline.lead}{" "}
              <em className="italic text-brand-soft">{story.headline.emphasis}</em>{" "}
              {story.headline.tail}
            </h2>
          </Reveal>

          <div className="mt-9 space-y-6">
            {story.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={140 + index * 60}>
                <p className="max-w-[27rem] text-[14.5px] leading-[1.9] text-steel/70">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6">
            {story.details.map((detail, index) => (
              <Reveal key={detail} delay={260 + index * 70}>
                <div className="border-t border-steel/15 pt-4">
                  <span className="font-display text-xs tracking-[0.3em] text-steel/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-[11px] uppercase leading-relaxed tracking-[0.2em] text-cream/80">
                    {detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
