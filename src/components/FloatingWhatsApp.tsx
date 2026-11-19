import React from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { buildWhatsAppUrl } from "../data/siteData";

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-50 lg:bottom-7 lg:right-7 lg:z-40 group flex items-center gap-3">
      <span
        aria-hidden="true"
        className="hidden md:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 bg-[#010F32] text-white text-xs tracking-[0.04em] font-medium px-4 py-2 rounded-full shadow-lg border border-[#B9A57B]/30 pointer-events-none"
      >
        Agendar avaliação
      </span>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar avaliação odontológica pelo WhatsApp"
        className="w-14 h-14 rounded-full bg-[#010F32] hover:bg-[#091B47] text-white border border-[#B9A57B]/70 shadow-[0_12px_30px_rgba(1,15,50,0.32)] flex items-center justify-center transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9A57B]"
      >
        <WhatsAppIcon className="w-6 h-6 text-[#B9A57B]" />
      </a>
    </div>
  );
};
