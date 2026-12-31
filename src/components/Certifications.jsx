import { BookOpenCheck } from "lucide-react";
import { certifications } from "@/data/portfolioData";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Certifications() {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });

  return (
    <div ref={ref} className={cn("reveal", isVisible && "is-visible")}>
      <SectionHeader
        index="06"
        label="Coursework"
        title="Certifications"
        className="mb-10"
      />

      <ul className="divide-y divide-[#27272A] border-y border-[#27272A]">
        {certifications.map((cert) => (
          <li
            key={cert.index}
            className="group py-5 flex items-start justify-between gap-4 transition-colors"
          >
            <div className="flex items-start gap-4">
              <span className="font-mono text-xs text-[#60A5FA] pt-1 shrink-0">
                {cert.index}
              </span>
              <div>
                <h3 className="font-display text-base sm:text-lg font-medium text-[#F5F5F5] group-hover:text-[#60A5FA] transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  {cert.provider}
                </p>
              </div>
            </div>

            <BookOpenCheck
              className="w-4 h-4 text-[#52525B] group-hover:text-[#60A5FA] transition-colors mt-1 shrink-0"
              aria-hidden="true"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
