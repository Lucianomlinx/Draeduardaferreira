import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { HeaderLogo } from "./LogoMark";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { NAV_LINKS, buildWhatsAppUrl } from "../data/siteData";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const waHref = buildWhatsAppUrl();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#010F32]/10 py-3 shadow-[0_8px_30px_rgba(1,15,50,0.05)]"
          : "bg-[#010F32]/85 backdrop-blur-sm border-b border-white/10 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
        <HeaderLogo variant={scrolled ? "dark" : "light"} />

        {/* Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[13px] tracking-[0.04em] font-medium transition-colors duration-300 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#B9A57B] after:transition-all after:duration-300 hover:after:w-full ${
                scrolled
                  ? "text-[#010F32]/80 hover:text-[#010F32]"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.04em] px-5 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-[#010F32] text-white hover:bg-[#091B47] shadow-sm"
                : "bg-[#B9A57B] text-[#010F32] hover:bg-[#D4C5A3]"
            }`}
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Agendar avaliação</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-full transition-colors ${
              scrolled
                ? "text-[#010F32] hover:bg-[#010F32]/5"
                : "text-white hover:bg-white/10"
            }`}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[69px] bg-[#010F32] text-white border-t border-white/10 transition-all duration-300 ease-out overflow-hidden ${
          mobileOpen ? "max-h-[calc(100vh-69px)] opacity-100 py-8" : "max-h-0 opacity-0 py-0 pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-xl text-white/90 hover:text-[#B9A57B] transition-colors py-1.5 border-b border-white/10"
            >
              {link.label}
            </a>
          ))}

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2.5 bg-[#B9A57B] text-[#010F32] font-semibold text-sm tracking-[0.04em] px-6 py-3.5 rounded-full hover:bg-[#D4C5A3] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Agendar avaliação</span>
          </a>
        </div>
      </div>
    </header>
  );
};
