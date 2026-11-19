import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TREATMENTS, buildWhatsAppUrl } from "../data/siteData";

export const TreatmentsSection: React.FC = () => {
  return (
    <section id="tratamentos" className="bg-[#F7F7F5] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Cabeçalho da Seção */}
        <div className="max-w-2xl mb-14 sm:mb-16 reveal-item">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#B9A57B]" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#B9A57B] font-semibold">
              Tratamentos
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.16] text-[#010F32] mb-4">
            Cuidados odontológicos para suas necessidades.
          </h2>
          <p className="text-base text-[#010F32]/70 leading-relaxed">
            Procedimentos planejados de forma criteriosa e individualizada, sempre a
            partir de uma avaliação clínica atenta.
          </p>
        </div>

        {/* Grade de 6 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {TREATMENTS.map((treatment, index) => (
            <article
              key={treatment.id}
              className="reveal-item group bg-white rounded-2xl overflow-hidden border border-[#010F32]/8 shadow-[0_8px_30px_rgba(1,15,50,0.03)] hover:shadow-[0_18px_45px_rgba(1,15,50,0.08)] transition-all duration-500 flex flex-col"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#010F32]/5">
                <img
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#010F32] text-[11px] font-semibold tracking-[0.18em] px-3 py-1 rounded-full border border-[#010F32]/10"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="p-7 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif text-[1.4rem] leading-snug text-[#010F32] mb-2.5 group-hover:text-[#091B47] transition-colors">
                    {treatment.title}
                  </h3>
                  <p className="text-[15px] text-[#010F32]/75 leading-relaxed mb-6">
                    {treatment.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#010F32]/8">
                  <a
                    href={buildWhatsAppUrl(treatment.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs uppercase tracking-[0.18em] font-semibold text-[#010F32] group-hover:text-[#B9A57B] transition-colors"
                  >
                    <span>Saiba mais</span>
                    <span className="w-8 h-8 rounded-full border border-[#010F32]/15 group-hover:border-[#B9A57B] group-hover:bg-[#B9A57B] group-hover:text-[#010F32] flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Nota informativa ética */}
        <p className="mt-10 text-xs sm:text-[13px] text-[#010F32]/60 text-center max-w-2xl mx-auto">
          A indicação de qualquer procedimento é definida exclusivamente após avaliação
          clínica presencial, respeitando as necessidades individuais de cada paciente.
        </p>
      </div>
    </section>
  );
};
