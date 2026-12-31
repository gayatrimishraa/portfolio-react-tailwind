import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, personalInfo } from "@/data/portfolioData";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection("projects");
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHomePage]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setIsMenuOpen(false);

    if (!isHomePage) {
      navigate(`/${item.href}`);
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(item.id);
    }
  };

  const handleBrandClick = (event) => {
    event.preventDefault();
    setIsMenuOpen(false);
    if (!isHomePage) {
      navigate("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("home");
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          isScrolled || isMenuOpen
            ? "bg-[#0A0A0B]/90 backdrop-blur-md border-b border-[#27272A]/80"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#60A5FA] focus:text-[#0A0A0B] focus:font-medium"
        >
          Skip to main content
        </a>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between">
          {/* Monogram Identity */}
          <a
            href="#home"
            onClick={handleBrandClick}
            className="font-display text-2xl font-bold tracking-[-0.05em] text-[#F5F5F5] hover:opacity-85 transition-opacity inline-flex items-baseline"
            aria-label={`${personalInfo.name} — Home`}
          >
            <span>GM</span>
            <span className="text-[#60A5FA]">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={isHomePage ? item.href : `/${item.href}`}
                      onClick={(e) => handleNavClick(e, item)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative py-1 text-sm font-medium transition-colors duration-200",
                        isActive
                          ? "text-[#F5F5F5]"
                          : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                      )}
                    >
                      {item.name}
                      <span
                        className={cn(
                          "absolute left-0 -bottom-0.5 h-px bg-[#60A5FA] transition-all duration-300",
                          isActive ? "w-full opacity-100" : "w-0 opacity-0"
                        )}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={isHomePage ? "#contact" : "/#contact"}
              onClick={(e) =>
                handleNavClick(e, { id: "contact", href: "#contact", name: "Contact" })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border border-[#27272A] bg-[#141417] text-[#F5F5F5] hover:border-[#60A5FA]/60 hover:text-[#60A5FA] transition-colors duration-200"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#27272A] bg-[#111113] text-[#F5F5F5] hover:border-[#3F3F46] transition-colors cursor-pointer"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Overlay Navigation (rendered outside backdrop-blur header) */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={cn(
          "md:hidden fixed inset-x-0 bottom-0 top-[72px] z-40 bg-[#0A0A0B]/98 backdrop-blur-lg transition-all duration-300 flex flex-col justify-between px-6 py-10 overflow-y-auto",
          isMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        )}
      >
        <nav aria-label="Mobile navigation">
          <ul className="divide-y divide-[#27272A]/80 border-y border-[#27272A]/80">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={isHomePage ? item.href : `/${item.href}`}
                    tabIndex={isMenuOpen ? 0 : -1}
                    onClick={(e) => handleNavClick(e, item)}
                    className={cn(
                      "flex items-center justify-between py-5 font-display text-2xl font-medium transition-colors",
                      isActive ? "text-[#60A5FA]" : "text-[#F5F5F5]"
                    )}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-xs text-[#71717A]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-4 pt-8">
          <a
            href={isHomePage ? "#contact" : "/#contact"}
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={(e) =>
              handleNavClick(e, { id: "contact", href: "#contact", name: "Contact" })
            }
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#F5F5F5] text-[#0A0A0B] font-medium text-sm hover:bg-[#60A5FA] transition-colors"
          >
            Let&apos;s Talk
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <p className="font-mono text-xs text-[#71717A] text-center">
            {personalInfo.location} · {personalInfo.educationStatus}
          </p>
        </div>
      </div>
    </>
  );
}
