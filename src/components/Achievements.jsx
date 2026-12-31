import { Award } from "lucide-react";
import { achievements } from "@/data/portfolioData";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Achievements() {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });

  return (
    <div ref={ref} className={cn("reveal", isVisible && "is-visible")}>
      <SectionHeader
        index="05"
        label="Recognition"
        title="Achievements"
        className="mb-10"
      />

      {/* Primary Technical Achievement */}
      <div className="rounded-2xl border border-[#27272A] bg-[#141417] p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg border border-[#60A5FA]/30 bg-[#60A5FA]/10 flex items-center justify-center text-[#60A5FA] shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                {achievements.technical.title}
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#60A5FA]">
                {achievements.technical.tag}
              </span>
            </div>
          </div>
        </div>

        <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
          {achievements.technical.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span
                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#60A5FA] shrink-0"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Secondary Extracurricular Achievements */}
      <div className="mt-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-3">
          Additional Activities
        </p>
        <ul className="divide-y divide-[#27272A] border-y border-[#27272A]">
          {achievements.extracurricular.map((item) => (
            <li
              key={item}
              className="py-3.5 text-sm text-[#D4D4D8] flex items-center justify-between gap-4"
            >
              <span>{item}</span>
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#3F3F46] shrink-0"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
