import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/useReveal";

export function SectionHeader({ index, label, title, description, className }) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      className={cn("reveal", isVisible && "is-visible", className)}
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="font-mono text-xs tracking-[0.16em] text-[#60A5FA]">
          {index}
        </span>
        <span className="h-px w-8 bg-[#27272A]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
