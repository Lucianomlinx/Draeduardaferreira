import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";

export const LocationSection: React.FC = () => {
  const waHref = buildWhatsAppUrl();

  return (
    <section id="contato" className="bg-[#F7F7F5] py-20 sm:py-28 lg:py-32">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Informações de Contato */}
          <div className="w-full reveal-item">
            <div>
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-[#B9A57B]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#B9A57B] font-semibold">
                  Contato e Redes
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.16] text-[#010F32] mb-5">
                Entre em contato.
              </h2>

              <p className="text-[15px] sm:text-base text-[#010F32]/75 leading-relaxed mb-8">
                Agende sua avaliação pelo WhatsApp ou acompanhe os conteúdos no
                Instagram profissional.
              </p>

              {/* Cards objetivos de Contato */}
              <div className="space-y-4">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-2xl p-5 sm:p-6 border border-[#010F32]/8 hover:border-[#B9A57B]/60 transition-all duration-300 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-full bg-[#010F32] text-white group-hover:bg-[#B9A57B] group-hover:text-[#010F32] transition-colors flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-[18px] h-[18px]" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#B9A57B] font-semibold mb-1">
                        Agendamento direto
                      </p>
                      <p className="font-serif text-lg text-[#010F32]">
                        WhatsApp para avaliações
                      </p>
                      <p className="text-xs sm:text-sm text-[#010F32]/65 mt-0.5">
                        {SITE_CONFIG.whatsappDisplay} · Atendimento com hora marcada
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#010F32]/40 group-hover:text-[#B9A57B] transition-colors shrink-0" />
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-2xl p-5 sm:p-6 border border-[#010F32]/8 hover:border-[#B9A57B]/60 transition-all duration-300 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-full bg-[#F7F7F5] text-[#010F32] group-hover:bg-[#010F32] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-[18px] h-[18px]" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#B9A57B] font-semibold mb-1">
                        Instagram profissional
                      </p>
                      <p className="font-serif text-lg text-[#010F32]">
                        {SITE_CONFIG.instagramHandle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#010F32]/65 mt-0.5">
                        Conteúdos educativos e informações do consultório
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#010F32]/40 group-hover:text-[#B9A57B] transition-colors shrink-0" />
                </a>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
};
