import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Users,
} from "lucide-react";
import { personalInfo, projects } from "@/data/portfolioData";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CarbonSchedulerVisual } from "@/components/illustrations/CarbonSchedulerVisual";
import { NexelVisual } from "@/components/illustrations/NexelVisual";
import { RtaasVisual } from "@/components/illustrations/RtaasVisual";
import { cn } from "@/lib/utils";

const illustrationMap = {
  "carbon-aware-serverless-scheduler": CarbonSchedulerVisual,
  "nexel-cloud-deployment-platform": NexelVisual,
  "rtaas-red-team-as-a-service": RtaasVisual,
};

export function ProjectDetail() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (project) {
      document.title = `${project.shortTitle} | ${personalInfo.name}`;
    }
    return () => {
      document.title = `${personalInfo.name} | ${personalInfo.role}`;
    };
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F5] flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-[72px]">
          <div className="text-center space-y-5 max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              404 / Project not found
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
              Case study unavailable
            </h1>
            <p className="text-sm text-[#A1A1AA]">
              The project you requested could not be located. Explore the featured projects on the home page.
            </p>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F5] text-[#0A0A0B] text-sm font-medium hover:bg-[#60A5FA] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const Visual = illustrationMap[project.slug];

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F5] flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 pt-[72px]">
        {/* Header Hero */}
        <section className="py-14 sm:py-20 border-b border-[#27272A]/80">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors mb-10"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Projects
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span
                className="font-mono text-xs font-medium tracking-[0.14em]"
                style={{ color: project.accent.primary }}
              >
                PROJECT {project.id}
              </span>
              <span className="text-[#27272A]" aria-hidden="true">
                /
              </span>
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-md border",
                  project.accent.badgeBg,
                  project.accent.badgeText
                )}
              >
                {project.category}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.03] text-[#F5F5F5] max-w-4xl">
              {project.title}
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#A1A1AA] leading-relaxed max-w-3xl">
              {project.overview}
            </p>

            {/* Metadata strip */}
            <div className="mt-10 pt-7 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] mb-1">
                    Year
                  </span>
                  <span className="font-mono text-sm text-[#F5F5F5]">
                    {project.year}
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] mb-1">
                    Team Size
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm text-[#F5F5F5]">
                    <Users className="w-3.5 h-3.5 text-[#71717A]" aria-hidden="true" />
                    {project.teamSize}
                  </span>
                </div>
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F5] text-[#0A0A0B] text-sm font-medium hover:bg-[#60A5FA] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                View on GitHub
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Architecture Visual */}
        <section className="py-12 sm:py-16 bg-[#111113] border-b border-[#27272A]/80">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="rounded-2xl border border-[#27272A] overflow-hidden shadow-2xl shadow-black/40">
              {Visual && <Visual detailed />}
            </div>
          </div>
        </section>

        {/* Case Study Content */}
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                  Problem
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                  Challenge addressed
                </h2>
                <p className="text-base text-[#A1A1AA] leading-[1.75]">
                  {project.problem}
                </p>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                  Solution
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                  Engineering approach
                </h2>
                <p className="text-base text-[#A1A1AA] leading-[1.75]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* System Architecture Breakdown */}
            <div className="pt-12 border-t border-[#27272A] space-y-8">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                  Architecture
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F5] tracking-[-0.025em]">
                  System flow &amp; components
                </h2>
                <p className="text-base text-[#A1A1AA] leading-[1.75]">
                  {project.architectureSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.architectureNodes.map((node, idx) => (
                  <div
                    key={node.label}
                    className="rounded-xl border border-[#27272A] bg-[#141417] p-5 space-y-2"
                  >
                    <span
                      className="font-mono text-xs"
                      style={{ color: project.accent.primary }}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#F5F5F5]">
                      {node.label}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features & Contributions */}
            <div className="pt-12 border-t border-[#27272A] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA] mb-2">
                    Capabilities
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                    Key Features
                  </h2>
                </div>
                <ul className="space-y-3">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#D4D4D8] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-1 shrink-0"
                        style={{ color: project.accent.primary }}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA] mb-2">
                    Implementation
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                    My Contributions
                  </h2>
                </div>
                <ul className="divide-y divide-[#27272A] border-y border-[#27272A]">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="py-3 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Technologies */}
            <div className="pt-12 border-t border-[#27272A] space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA] mb-2">
                  Stack
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#F5F5F5] tracking-[-0.02em]">
                  Technologies Used
                </h2>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-xs sm:text-sm text-[#E4E4E7] px-3.5 py-2 rounded-lg border border-[#27272A] bg-[#141417]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Project Navigation */}
            {nextProject && (
              <div className="pt-12 border-t border-[#27272A]">
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group rounded-2xl border border-[#27272A] bg-[#141417] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 hover:border-[#60A5FA]/50 transition-colors"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#71717A]">
                      Next Project — {nextProject.id}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F5] group-hover:text-[#60A5FA] transition-colors">
                      {nextProject.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA]">{nextProject.category}</p>
                  </div>
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#27272A] bg-[#0A0A0B] text-[#F5F5F5] group-hover:border-[#60A5FA] group-hover:text-[#60A5FA] transition-colors shrink-0">
                    <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
