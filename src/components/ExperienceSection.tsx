import React from "react";
import { HeartHandshake, Sparkles, MessageCircle, ShieldCheck } from "lucide-react";
import { EXPERIENCE_PILLARS, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

const ICONS = [HeartHandshake, Sparkles, MessageCircle, ShieldCheck];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="atendimento"
      className="relative bg-[#010F32] text-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Elemento sutil de identidade em arco */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#B9A57B]/10"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Coluna Esquerda: Título e Contexto */}
          <div className="lg:col-span-5 reveal-item">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#B9A57B]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#B9A57B] font-semibold">
                Experiência de Atendimento
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-white mb-6">
              Cada paciente é único. Cada cuidado também.
            </h2>

            <p className="text-white/75 text-base sm:text-[17px] leading-[1.75] font-light mb-9 max-w-md">
              Acreditamos que uma consulta odontológica tranquila nasce da atenção
              verdadeira, do tempo dedicado sem pressa e da clareza em cada orientação.
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#B9A57B]/60 hover:border-[#B9A57B] hover:bg-[#B9A57B] text-white hover:text-[#010F32] text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3.5 rounded-full transition-all duration-300"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Agendar minha consulta</span>
            </a>
          </div>

          {/* Coluna Direita: 4 Pilares Refinados */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EXPERIENCE_PILLARS.map((pillar, idx) => {
              const Icon = ICONS[idx];
              return (
                <div
                  key={pillar.number}
                  className="reveal-item bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#B9A57B]/40 rounded-2xl p-7 sm:p-8 transition-all duration-400"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-10 h-10 rounded-full border border-[#B9A57B]/35 flex items-center justify-center text-[#B9A57B]">
                      <Icon className="w-[18px] h-[18px] stroke-[1.35]" />
                    </span>
                    <span className="font-serif text-sm text-[#B9A57B]/70 tracking-widest">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl text-white mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
