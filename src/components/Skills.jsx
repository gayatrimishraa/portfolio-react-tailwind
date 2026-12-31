import { BrainCircuit, Cloud, Code2, Layers, Terminal } from "lucide-react";
import { skillCategories } from "@/data/portfolioData";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

const iconMap = {
  brain: BrainCircuit,
  cloud: Cloud,
  layers: Layers,
  code: Code2,
  terminal: Terminal,
};

function SkillCategoryCard({ category, delay, spanWide = false }) {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });
  const Icon = iconMap[category.icon] || Code2;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "reveal rounded-2xl border border-[#27272A] bg-[#141417] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 hover:border-[#3F3F46]",
        spanWide && "md:col-span-2 lg:col-span-2",
        isVisible && "is-visible"
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#27272A] bg-[#0E0E11] text-[#60A5FA]">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="font-mono text-xs text-[#52525B]">{category.index}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-[#F5F5F5] tracking-[-0.02em] mb-4">
          {category.title}
        </h3>

        <ul className="flex flex-wrap gap-2" aria-label={category.title}>
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="font-mono text-[12px] text-[#D4D4D8] px-2.5 py-1.5 rounded-md border border-[#27272A] bg-[#0C0C0E] hover:border-[#60A5FA]/40 hover:text-[#F5F5F5] transition-colors"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-32 bg-[#0A0A0B] border-t border-[#27272A]/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="Capabilities"
          title="Technical Expertise"
          description="Tools, cloud services, frameworks and languages across AI/ML, cloud infrastructure, DevOps and software engineering."
          className="mb-14 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <SkillCategoryCard
              key={category.title}
              category={category}
              delay={idx * 60}
              spanWide={category.title === "Cloud Computing"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
