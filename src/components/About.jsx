import { aboutContent } from "@/data/portfolioData";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });

  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#111113] border-t border-[#27272A]/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeader
              index="02"
              label="Background"
              title={aboutContent.heading}
            />

            <div className="space-y-5 text-base sm:text-[17px] text-[#A1A1AA] leading-[1.75]">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "text-[#E4E4E7] text-lg sm:text-xl leading-[1.6]" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Focus Areas List */}
          <div
            ref={ref}
            className={cn(
              "lg:col-span-6 lg:pt-20 reveal",
              isVisible && "is-visible"
            )}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#71717A]">
                Core Focus Areas
              </span>
              <span className="font-mono text-xs text-[#52525B]">01 — 05</span>
            </div>

            <ul className="divide-y divide-[#27272A] border-y border-[#27272A]">
              {aboutContent.focusAreas.map((area) => (
                <li
                  key={area.index}
                  className="group py-5 flex items-start gap-5 transition-colors"
                >
                  <span className="font-mono text-xs text-[#60A5FA] pt-1 shrink-0">
                    {area.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-medium text-[#F5F5F5] group-hover:text-[#60A5FA] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
