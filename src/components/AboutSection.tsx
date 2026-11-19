import React from "react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/siteData";
import { ArrowUpRight } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Fotografia à Esquerda */}
          <div className="lg:col-span-6 reveal-item">
            <div className="relative max-w-xl mx-auto lg:mx-0">
              {/* Fundo arquitetônico suave */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -left-5 w-4/5 h-4/5 bg-[#F7F7F5] rounded-2xl -z-0"
              />
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(1,15,50,0.08)] aspect-[4/3]">
                <img
                  src="/images/sobre-consultorio.jpg"
                  alt="Ambiente acolhedor e sofisticado do consultório odontológico"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              {/* Cartão editorial discreto */}
              <div className="relative z-20 sm:absolute sm:-bottom-6 sm:right-6 mt-4 sm:mt-0 bg-[#010F32] text-white px-6 py-4 rounded-xl shadow-lg border border-[#B9A57B]/30">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B9A57B] mb-1">
                  Filosofia de cuidado
                </p>
                <p className="font-serif text-base text-white/95">
                  Escuta atenta &amp; planejamento individualizado
                </p>
              </div>
            </div>
          </div>

          {/* Texto à Direita */}
          <div className="lg:col-span-6 reveal-item">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#B9A57B]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#B9A57B] font-semibold">
                Sobre a Doutora
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.16] text-[#010F32] mb-7">
              Cuidado que começa pela confiança.
            </h2>

            <div className="space-y-5 text-[#010F32]/80 text-base sm:text-[17px] leading-[1.8] font-normal">
              <p>
                Para a Dra. Maria Eduarda Ferreira, a odontologia vai além dos
                procedimentos. Cada atendimento começa pela escuta, pelo
                entendimento das necessidades do paciente e pela construção de um
                planejamento individualizado.
              </p>
              <p>
                Seu compromisso é proporcionar uma experiência acolhedora, com
                atenção aos detalhes, comunicação transparente e responsabilidade
                profissional.
              </p>
            </div>

            {/* Bloco institucional sóbrio sem credenciais fictícias */}
            <div className="mt-9 pt-7 border-t border-[#010F32]/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B9A57B] font-semibold mb-1">
                  Identificação profissional
                </p>
                <p className="font-serif text-lg text-[#010F32]">
                  {SITE_CONFIG.professionalName}
                </p>
                <p className="text-sm text-[#010F32]/65">
                  {SITE_CONFIG.role} · {SITE_CONFIG.cro}
                </p>
              </div>

              <div className="flex sm:justify-end items-center">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#010F32] hover:text-[#B9A57B] transition-colors border-b border-[#B9A57B] pb-1.5"
                >
                  <span>Agendar conversa inicial</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
