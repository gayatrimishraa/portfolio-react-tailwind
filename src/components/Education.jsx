import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolioData";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });
  const [university, ...secondary] = education;

  return (
    <section
      id="education"
      className="py-24 sm:py-32 bg-[#111113] border-t border-[#27272A]/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeader
              index="04"
              label="Academic"
              title="Education"
              description="Foundational computer science training with specialization in cloud computing."
            />
          </div>

          <div
            ref={ref}
            className={cn(
              "lg:col-span-8 space-y-6 reveal",
              isVisible && "is-visible"
            )}
          >
            {/* Primary University Entry */}
            {university && (
              <div className="rounded-2xl border border-[#27272A] bg-[#16161A] p-7 sm:p-9 relative overflow-hidden">
                <div
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#60A5FA]/70 via-[#60A5FA]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl border border-[#60A5FA]/30 bg-[#60A5FA]/10 flex items-center justify-center text-[#60A5FA] shrink-0">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F5] tracking-[-0.025em]">
                        {university.institution}
                      </h3>
                      <p className="mt-1 text-base text-[#D4D4D8]">
                        {university.degree}
                      </p>
                      {university.specialization && (
                        <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                          Specialization: {university.specialization}
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#A1A1AA] border border-[#27272A] bg-[#0E0E11] px-3 py-1.5 rounded-full self-start shrink-0">
                    {university.period}
                  </span>
                </div>

                <div className="pt-5 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-4 text-sm">
                  <span className="inline-flex items-center gap-2 text-[#A1A1AA]">
                    <MapPin className="w-4 h-4 text-[#71717A]" aria-hidden="true" />
                    {university.location}
                  </span>
                  <span className="font-mono text-sm font-medium text-[#F5F5F5]">
                    {university.score}
                  </span>
                </div>
              </div>
            )}

            {/* Secondary Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {secondary.map((entry) => (
                <div
                  key={entry.institution}
                  className="rounded-xl border border-[#27272A] bg-[#141417]/70 p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-[#71717A]">
                        {entry.period}
                      </span>
                      <span className="font-mono text-xs text-[#D4D4D8]">
                        {entry.score}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-medium text-[#F5F5F5]">
                      {entry.institution}
                    </h4>
                    <p className="mt-1 text-sm text-[#A1A1AA]">{entry.degree}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
