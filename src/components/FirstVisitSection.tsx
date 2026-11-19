import React from "react";
import { FIRST_VISIT_STEPS, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const FirstVisitSection: React.FC = () => {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Coluna Esquerda: Etapas da Primeira Consulta */}
          <div className="lg:col-span-7 reveal-item order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#B9A57B]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#B9A57B] font-semibold">
                Primeira Consulta
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.16] text-[#010F32] mb-10">
              Como acontece a sua avaliação.
            </h2>

            <div className="space-y-6">
              {FIRST_VISIT_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="group relative flex gap-5 sm:gap-7 p-6 sm:p-7 rounded-2xl bg-[#F7F7F5] border border-[#010F32]/6 hover:border-[#B9A57B]/50 transition-all duration-300"
                >
                  <div className="shrink-0 flex flex-col items-center">
                    <span className="w-12 h-12 rounded-full bg-[#010F32] text-white font-serif text-lg flex items-center justify-center group-hover:bg-[#B9A57B] group-hover:text-[#010F32] transition-colors duration-300">
                      {item.step}
                    </span>
                    {idx < FIRST_VISIT_STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:block w-px h-6 bg-[#B9A57B]/40 mt-2"
                      />
                    )}
                  </div>

                  <div className="pt-0.5">
                    <h3 className="font-serif text-xl sm:text-[1.35rem] text-[#010F32] mb-1.5">
                      {item.step} — {item.title}
                    </h3>
                    <p className="text-[15px] sm:text-base text-[#010F32]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#010F32] hover:bg-[#091B47] text-white font-medium text-sm tracking-[0.04em] px-7 py-4 rounded-full transition-all duration-300 shadow-[0_12px_30px_rgba(1,15,50,0.16)] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#B9A57B]" />
                <span>Agendar primeira avaliação pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita: Fotografia Acolhedora */}
          <div className="lg:col-span-5 reveal-item order-1 lg:order-2">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#B9A57B]/45 rounded-2xl pointer-events-none"
              />
              <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(1,15,50,0.1)] aspect-[4/5]">
                <img
                  src="/images/final.jpeg"
                  alt="Dra. Maria Eduarda Ferreira realizando escuta e acolhimento durante primeira consulta"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#010F32]/75 via-[#010F32]/20 to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B9A57B] mb-1">
                    Tempo dedicado a você
                  </p>
                  <p className="font-serif text-lg leading-snug">
                    Clareza nas orientações desde o primeiro encontro.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
