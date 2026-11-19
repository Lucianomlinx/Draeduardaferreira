import React from "react";
import { LogoMark } from "./LogoMark";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { buildWhatsAppUrl, SITE_CONFIG } from "../data/siteData";

export const FinalCtaSection: React.FC = () => {
  const waHref = buildWhatsAppUrl(SITE_CONFIG.defaultWhatsappMessage);

  return (
    <section className="relative bg-[#010F32] text-white py-24 sm:py-32 overflow-hidden">
      {/* Marca d'água sutil da logomarca oficial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
      >
        <LogoMark variant="light" className="w-[460px] h-[460px] sm:w-[560px] sm:h-[560px]" />
      </div>

      {/* Linha decorativa em dourado acetinado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-[#B9A57B]/50"
      />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center reveal-item">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-[#B9A57B]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#B9A57B]" />
          <span className="h-px w-8 bg-[#B9A57B]" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] leading-[1.15] text-white mb-6">
          Seu sorriso merece atenção em cada detalhe.
        </h2>

        <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-xl mx-auto mb-10">
          Agende sua avaliação e conheça uma odontologia baseada no cuidado
          individualizado.
        </p>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#B9A57B] hover:bg-[#D4C5A3] text-[#010F32] font-semibold text-sm sm:text-[15px] tracking-[0.04em] px-8 py-4 rounded-full transition-all duration-300 shadow-[0_14px_35px_rgba(0,0,0,0.3)] hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Agendar pelo WhatsApp</span>
        </a>
      </div>
    </section>
  );
};
