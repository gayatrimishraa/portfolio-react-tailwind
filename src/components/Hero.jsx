import { ArrowDownRight, Download, FileText, Github, Linkedin, MapPin } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/portfolioData";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const github = socialLinks.find((s) => s.name === "GitHub");
  const linkedin = socialLinks.find((s) => s.name === "LinkedIn");

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-[72px] bg-[#0A0A0B] overflow-hidden"
    >
      {/* Subtle architectural grid background faded toward edges */}
      <div
        className="absolute inset-0 bg-architectural-grid opacity-70 pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 65% at 50% 42%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 50% 42%, #000 35%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Main editorial hero grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 flex-1 flex items-center py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-enter inline-flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                {personalInfo.eyebrow}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="hero-enter hero-delay-1 font-display text-[clamp(3.2rem,8vw,6.25rem)] font-bold tracking-[-0.04em] leading-[0.94] text-[#F5F5F5]">
                {personalInfo.name}
              </h1>
              <p className="hero-enter hero-delay-2 font-display text-[clamp(1.4rem,3vw,2.25rem)] font-medium tracking-[-0.025em] text-[#60A5FA]">
                {personalInfo.role}
              </p>
            </div>

            <p className="hero-enter hero-delay-3 text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-[1.7]">
              {personalInfo.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter hero-delay-4 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F5F5] text-[#0A0A0B] text-sm font-medium hover:bg-[#60A5FA] transition-colors duration-200"
              >
                Explore Projects
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#27272A] bg-[#141417] text-[#F5F5F5] text-sm font-medium hover:border-[#60A5FA]/60 hover:text-[#60A5FA] transition-colors duration-200"
              >
                <FileText className="w-4 h-4" />
                View Resume
              </a>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeDownloadName}
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#27272A] bg-[#111113] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#F5F5F5] transition-colors duration-200"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Technical Visual */}
          <div className="lg:col-span-5 hero-enter hero-delay-3">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Bottom Hairline Meta Bar */}
      <div className="relative z-10 border-t border-[#27272A]/80 bg-[#0A0A0B]/70">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#A1A1AA]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              {personalInfo.location}
            </span>
            <span className="hidden sm:inline text-[#27272A]" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-xs tracking-wide text-[#A1A1AA]">
              {personalInfo.educationStatus}
            </span>
          </div>

          <div className="flex items-center gap-5">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                GitHub
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
