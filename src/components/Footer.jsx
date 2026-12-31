import { useLocation, useNavigate } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { navItems, personalInfo, socialLinks } from "@/data/portfolioData";

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  const handleNavClick = (event, item) => {
    event.preventDefault();
    if (!isHomePage) {
      navigate(`/${item.href}`);
      return;
    }
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[#0A0A0B] border-t border-[#27272A]/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-[#27272A]/70">
          <div className="space-y-2">
            <a
              href={isHomePage ? "#home" : "/#home"}
              onClick={(e) =>
                handleNavClick(e, { id: "home", href: "#home", name: "Home" })
              }
              className="font-display text-2xl font-bold tracking-[-0.05em] text-[#F5F5F5] inline-flex items-baseline"
            >
              GM<span className="text-[#60A5FA]">.</span>
            </a>
            <p className="text-sm text-[#A1A1AA]">
              {personalInfo.name} — {personalInfo.role}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={isHomePage ? item.href : `/${item.href}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="self-start md:self-auto inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#27272A] bg-[#141417] text-[#A1A1AA] hover:border-[#60A5FA]/60 hover:text-[#60A5FA] transition-colors cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#71717A]">
          <p>
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono hover:text-[#D4D4D8] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
