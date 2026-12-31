import { ArrowUpRight, Github } from "lucide-react";
import { projects, socialLinks } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";

export function ProjectShowcase() {
  const [featuredProject, ...otherProjects] = projects;
  const github = socialLinks.find((s) => s.name === "GitHub");

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[#0A0A0B] border-t border-[#27272A]/60"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 sm:mb-16">
          <SectionHeader
            index="01"
            label="Selected Work"
            title="Selected Projects"
            description="A selection of projects spanning cloud infrastructure, machine learning, intelligent automation and distributed systems."
          />

          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-[#F5F5F5] border-b border-[#27272A] hover:border-[#60A5FA] pb-1.5 transition-colors self-start md:self-auto"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              All repositories
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="space-y-8">
          {/* Featured Project 01 */}
          {featuredProject && (
            <ProjectCard project={featuredProject} featured delay={0} />
          )}

          {/* Secondary Featured Grid: NEXEL & RTaaS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                delay={(index + 1) * 90}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
