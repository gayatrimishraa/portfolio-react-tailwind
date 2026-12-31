import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/useReveal";
import { CarbonSchedulerVisual } from "./illustrations/CarbonSchedulerVisual";
import { NexelVisual } from "./illustrations/NexelVisual";
import { RtaasVisual } from "./illustrations/RtaasVisual";

const illustrationMap = {
  "carbon-aware-serverless-scheduler": CarbonSchedulerVisual,
  "nexel-cloud-deployment-platform": NexelVisual,
  "rtaas-red-team-as-a-service": RtaasVisual,
};

export function ProjectCard({ project, featured = false, delay = 0 }) {
  const { ref, isVisible } = useReveal({ threshold: 0.08 });
  const Visual = illustrationMap[project.slug];

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "reveal group relative rounded-2xl border border-[#27272A] bg-[#141417] overflow-hidden transition-colors duration-300",
        project.accent.borderHover,
        isVisible && "is-visible",
        featured && "lg:grid lg:grid-cols-12"
      )}
    >
      {/* Visual Panel */}
      <Link
        to={`/projects/${project.slug}`}
        className={cn(
          "block relative overflow-hidden border-b border-[#27272A]",
          featured
            ? "lg:col-span-7 lg:border-b-0 lg:border-r lg:border-[#27272A]"
            : "aspect-[16/10]"
        )}
        aria-label={`View case study for ${project.title}`}
      >
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {Visual && <Visual />}
        </div>
      </Link>

      {/* Content Panel */}
      <div
        className={cn(
          "flex flex-col justify-between p-6 sm:p-8",
          featured && "lg:col-span-5 lg:p-10"
        )}
      >
        <div className="space-y-5">
          {/* Index & Metadata row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="font-mono text-xs font-medium tracking-[0.14em]"
                style={{ color: project.accent.primary }}
              >
                {project.id}
              </span>
              <span className="h-px w-5 bg-[#27272A]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                {project.year}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71717A]">
              <Users className="w-3 h-3" aria-hidden="true" />
              {project.teamSize}
            </span>
          </div>

          {/* Category Pill */}
          <div>
            <span
              className={cn(
                "inline-block font-mono text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-md border",
                project.accent.badgeBg,
                project.accent.badgeText
              )}
            >
              {project.category}
            </span>
          </div>

          {/* Title & Description */}
          <div className="space-y-3">
            <h3
              className={cn(
                "font-display font-semibold tracking-[-0.025em] text-[#F5F5F5] leading-[1.16]",
                featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
              )}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="hover:text-[#60A5FA] transition-colors duration-200"
              >
                {project.title}
              </Link>
            </h3>

            <p className="text-sm sm:text-[15px] text-[#A1A1AA] leading-[1.68]">
              {project.description}
            </p>
          </div>

          {/* Tech Stack Tags */}
          <ul
            className="flex flex-wrap gap-1.5 pt-1"
            aria-label={`Technologies used in ${project.title}`}
          >
            {project.technologies.slice(0, featured ? 10 : 7).map((tech) => (
              <li
                key={tech}
                className="font-mono text-[11px] text-[#A1A1AA] px-2.5 py-1 rounded border border-[#27272A] bg-[#0F0F12]"
              >
                {tech}
              </li>
            ))}
            {project.technologies.length > (featured ? 10 : 7) && (
              <li className="font-mono text-[11px] text-[#71717A] px-2 py-1">
                +{project.technologies.length - (featured ? 10 : 7)} more
              </li>
            )}
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t border-[#27272A] flex items-center justify-between gap-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F5] group-hover:text-[#60A5FA] transition-colors"
          >
            View Project
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            Source
          </a>
        </div>
      </div>
    </article>
  );
}
